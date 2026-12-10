import options from "../src/lib/enquiry-options.json" with { type: "json" };

const events = new Set([
  "page_view",
  "site_entry",
  "case_engaged",
  "quote_click",
  "whatsapp_click",
  "email_click",
  "service_select",
  "form_start",
  "submission_success",
  "submission_failure",
]);
const services = new Set([...options.services.map((s) => s.slug), "unsure"]);
const projects = new Map(options.projects.map((p) => [p.slug, p.name]));
function deliveryAvailable(env) {
  return Boolean(
    env.RESEND_API_KEY &&
      env.ENQUIRY_FROM &&
      env.ENQUIRY_TO &&
      env.ENQUIRY_LIMIT,
  );
}
const headers = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
};
function reply(status, message, extra = {}) {
  return Response.json({ message, ...extra }, { status, headers });
}

// Bound actual bytes, including requests without a Content-Length header.
async function readBody(request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0,
    text = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 16384) {
        await reader.cancel();
        return null;
      }
      text += decoder.decode(value, { stream: true });
    }
    const body = JSON.parse(text + decoder.decode());
    return body && typeof body === "object" && !Array.isArray(body)
      ? body
      : null;
  } catch {
    return null;
  }
}
function clean(value, max, multiline = false) {
  if (typeof value !== "string" || value.length > max) return "";
  const text = value.trim().normalize("NFC");
  const forbidden = multiline ? /[^\P{Cc}\n\r\t]/u : /\p{Cc}/u;
  return forbidden.test(text) ? "" : text;
}
function validate(b) {
  const name = clean(b.name, 100),
    company = clean(b.company, 150),
    email = clean(b.email, 254);
  const telephone = clean(b.telephone, 32),
    message = clean(b.message, 3000, true);
  const fields = {};
  if (!name) fields.name = "Enter your name (up to 100 characters).";
  if (b.company && !company)
    fields.company = "Enter a shorter organisation name.";
  if (b.project && !projects.has(b.project))
    fields.project = "Choose a recognised project.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    fields.email = "Enter a valid email address.";
  if (
    (b.telephone || b.method !== "Email") &&
    (!/^\+?[\d ()-]{7,30}$/.test(telephone) ||
      !/^\d{7,15}$/.test(telephone.replace(/\D/g, "")))
  )
    fields.telephone = "Enter a telephone number for this contact method.";
  if (!services.has(b.service)) fields.service = "Choose a service.";
  if (!options.budgets.includes(b.budget))
    fields.budget = "Choose a budget range.";
  if (!options.methods.includes(b.method))
    fields.method = "Choose a contact method.";
  if (message.length < 15)
    fields.message = "Describe your project in 15 to 3,000 characters.";
  if (b.privacy !== true)
    fields.privacy = "Acknowledge how we use your enquiry.";
  return {
    fields,
    body: {
      name,
      company,
      email,
      telephone,
      service: b.service,
      ...(b.project ? { project: projects.get(b.project) } : {}),
      budget: b.budget,
      method: b.method,
      message,
    },
  };
}
export async function handle(request, env, send = fetch) {
  const url = new URL(request.url);
  if (url.pathname === "/api/enquiries/status") {
    if (request.method !== "GET") return reply(405, "Use GET.");
    return Response.json({ available: deliveryAvailable(env) }, { headers });
  }
  if (!["/api/enquiries", "/api/events"].includes(url.pathname))
    return env.ASSETS.fetch(request);
  if (request.method !== "POST") return reply(405, "Use the enquiry form.");
  if (request.headers.get("Origin") !== url.origin)
    return reply(403, "This request could not be verified.");
  if (request.headers.get("Content-Type")?.split(";")[0] !== "application/json")
    return reply(415, "Use the enquiry form or email us.");
  const telemetry = url.pathname === "/api/events";
  const limiter = telemetry ? env.EVENT_LIMIT : env.ENQUIRY_LIMIT;
  if (!limiter) return reply(503, "Service temporarily unavailable.");
  const ip = request.headers.get("CF-Connecting-IP") || "local";
  if (!(await limiter.limit({ key: ip })).success)
    return reply(429, "Too many requests. Please try again in a minute.");
  const b = await readBody(request);
  if (!b) return reply(400, "Invalid or oversized request.");
  if (telemetry) {
    if (
      !events.has(b.event) ||
      (b.service !== undefined && !services.has(b.service)) ||
      (b.project !== undefined && !projects.has(b.project)) ||
      (b.source !== undefined && !options.sourceGroups.includes(b.source)) ||
      (b.page !== undefined && !options.pageGroups.includes(b.page))
    )
      return reply(400, "Unknown event.");
    if (!env.CONVERSIONS) return Response.json({ recorded: false }, { headers });
    env.CONVERSIONS.writeDataPoint({
      blobs: [
        b.event,
        b.service || "",
        b.project || "",
        b.source || "",
        b.page || "",
      ],
      doubles: [1],
    });
    return new Response(null, { status: 204, headers });
  }
  if (b.website) return reply(422, "Check the form and try again.");
  if (
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      b.requestId,
    )
  )
    return reply(400, "Refresh the form and retry.");
  const { fields, body } = validate(b);
  if (Object.keys(fields).length)
    return reply(422, "Check the highlighted fields.", { fields });
  if (!deliveryAvailable(env))
    return reply(
      503,
      "Email delivery is unavailable. Please retry later or use WhatsApp or email.",
    );
  try {
    const response = await send("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(10000),
      headers: {
        Authorization: "Bearer " + env.RESEND_API_KEY,
        "Content-Type": "application/json",
        "Idempotency-Key": "enquiry/" + b.requestId,
      },
      body: JSON.stringify({
        from: env.ENQUIRY_FROM,
        to: [env.ENQUIRY_TO],
        reply_to: body.email,
        subject: "AptPro project enquiry",
        text: Object.entries(body)
          .map(([k, v]) => k + ": " + v)
          .join("\n"),
      }),
    });
    if (response.ok && (await response.json()).id)
      return reply(
        202,
        "Your enquiry has been accepted for delivery. AptPro will use your preferred contact method.",
      );
  } catch {
    /* A timeout can follow provider acceptance. Retry with the same key. */
  }
  return reply(
    502,
    "We could not confirm delivery. Retry this enquiry or use the contact details alongside the form.",
  );
}
const worker = {
  async fetch(request, env) {
    try {
      return await handle(request, env);
    } catch {
      return reply(
        503,
        "Service temporarily unavailable. Please try again later.",
      );
    }
  },
};

export default worker;
