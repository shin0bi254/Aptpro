import test from "node:test";
import assert from "node:assert/strict";
import { handle } from "./index.mjs";
const origin = "https://example.test";
const allow = { limit: async () => ({ success: true }) };
const env = {
  RESEND_API_KEY: "test",
  ENQUIRY_FROM: "sender@example.test",
  ENQUIRY_TO: "team@example.test",
  ENQUIRY_LIMIT: allow,
  EVENT_LIMIT: allow,
};
const valid = {
  name: "Test user",
  company: "Example",
  email: "buyer@example.test",
  telephone: "",
  service: "erp-systems",
  budget: "To be agreed",
  message: "We need a trial stock migration.",
  method: "Email",
  privacy: true,
  website: "",
  requestId: "450add44-620e-44fd-b139-7320d1c1c226",
};
function post(
  body = valid,
  config = env,
  send = () => {
    throw Error("Unexpected delivery");
  },
  path = "/api/enquiries",
  originHeader = origin,
) {
  return handle(
    new Request(origin + path, {
      method: "POST",
      headers: { Origin: originHeader, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
    config,
    send,
  );
}
test("valid delivery and retries use provider idempotency", async () => {
  const keys = [];
  const provider = async (url, init) => {
    assert.equal(url, "https://api.resend.com/emails");
    keys.push(init.headers["Idempotency-Key"]);
    const mail = JSON.parse(init.body);
    assert.equal(mail.to[0], env.ENQUIRY_TO);
    assert.equal(mail.reply_to, valid.email);
    assert.equal(mail.html, undefined);
    return Response.json({ id: "provider-test-id" });
  };
  assert.equal((await post(valid, env, provider)).status, 202);
  assert.equal((await post(valid, env, provider)).status, 202);
  assert.deepEqual(keys, [
    "enquiry/" + valid.requestId,
    "enquiry/" + valid.requestId,
  ]);
});
for (const [label, patch, field] of [
  ["email", { email: "bad" }, "email"],
  ["control characters", { name: "Test\nuser" }, "name"],
  ["message length", { message: "Short" }, "message"],
  ["budget", { budget: "invalid" }, "budget"],
  ["service", { service: "invalid" }, "service"],
  ["privacy", { privacy: false }, "privacy"],
  [
    "empty dial string",
    { telephone: "-------", method: "WhatsApp" },
    "telephone",
  ],
  ["phone preference", { method: "Telephone" }, "telephone"],
])
  test("rejects invalid " + label, async () => {
    const r = await post({ ...valid, ...patch });
    assert.equal(r.status, 422);
    assert.ok((await r.json()).fields[field]);
  });
test("rejects cross-origin submissions", async () =>
  assert.equal(
    (await post(valid, env, undefined, undefined, "https://other.test")).status,
    403,
  ));
test("requires delivery configuration", async () =>
  assert.equal((await post(valid, { ENQUIRY_LIMIT: allow })).status, 503));
test("does not confirm provider error or missing receipt", async () => {
  for (const r of [new Response(null, { status: 429 }), Response.json({})])
    assert.equal((await post(valid, env, async () => r)).status, 502);
});
test("rate limit, honeypot and body bound", async () => {
  assert.equal(
    (
      await post(valid, {
        ENQUIRY_LIMIT: { limit: async () => ({ success: false }) },
      })
    ).status,
    429,
  );
  assert.equal((await post({ ...valid, website: "bot" })).status, 422);
  assert.equal(
    (await post({ ...valid, message: "x".repeat(17000) })).status,
    400,
  );
});
test("conversion sink writes only allowlisted event and service", async () => {
  let point;
  const config = {
    ...env,
    CONVERSIONS: {
      writeDataPoint: (p) => {
        point = p;
      },
    },
  };
  const r = await post(
    {
      event: "service_select",
      service: "erp-systems",
      email: "private@example.test",
    },
    config,
    undefined,
    "/api/events",
  );
  assert.equal(r.status, 204);
  assert.deepEqual(point, {
    blobs: ["service_select", "erp-systems", "", "", ""],
    doubles: [1],
  });
  assert.equal(
    (await post({ event: "unknown" }, config, undefined, "/api/events")).status,
    400,
  );
});
test("disabled analytics acknowledges the request without recording a conversion", async () => {
  const response = await post({ event: "page_view" }, env, undefined, "/api/events");
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { recorded: false });
});

test("passes static requests through to asset binding", async () => {
  const r = await handle(new Request(origin + "/services"), {
    ASSETS: { fetch: () => new Response("asset") },
  });
  assert.equal(await r.text(), "asset");
});

test("availability exposes only the mail configuration state", async () => {
  const req = new Request(origin + "/api/enquiries/status");
  assert.deepEqual(await (await handle(req, { ENQUIRY_LIMIT: allow })).json(), {
    available: false,
  });
  assert.deepEqual(await (await handle(req, env)).json(), { available: true });
});
test("unknown project and raw analytics sources are rejected", async () => {
  const response = await post({ ...valid, project: "untrusted-context" });
  assert.equal(response.status, 422);
  assert.equal(
    (
      await post(
        { event: "page_view", source: "https://example.test/private" },
        env,
        undefined,
        "/api/events",
      )
    ).status,
    400,
  );
});
