import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { handle } from "../worker/index.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("../.tools/seo-browser/node_modules/playwright");
const evidence = fileURLToPath(
  new URL("../docs/aptpro-v2/founder-review/", import.meta.url),
);
const base = localOrigin(
  process.env.APTPRO_PREVIEW_URL || "http://127.0.0.1:8787",
);
const pricing = localOrigin(
  process.env.APTPRO_PRICING_URL || "http://127.0.0.1:8792",
);
const widths = [1440, 390];
const pages = [
  ["homepage", "/"],
  ["services", "/services"],
  ["websites", "/website-design"],
  ["automation", "/automation"],
  ["erp", "/erp-systems"],
  ["intelligence", "/data-intelligence"],
  ["cybersecurity", "/cybersecurity"],
  ["infrastructure", "/it-infrastructure"],
  ["industries", "/industries"],
  ["our-work", "/projects"],
  ["prochain", "/projects/prochain-intelligence"],
  ["nascah", "/projects/veterinary-systems"],
  ["afya360", "/projects/afya360-intelligence"],
  ["additional-projects", "/projects#additional-projects"],
  ["about", "/about"],
  ["contact", "/contact"],
  ["labs", "/labs"],
];
const journeys = [
  {
    name: "SME website",
    width: 390,
    path: ["/website-design"],
    service: "website-design",
    budget: "Under KES 50,000",
    brief:
      "We need a mobile website and a WhatsApp enquiry handover for our retail shop.",
  },
  {
    name: "Growing retailer",
    width: 1440,
    path: ["/erp-systems", "/projects/veterinary-systems"],
    service: "erp-systems",
    project: "veterinary-systems",
    budget: "KES 150,000–500,000",
    brief:
      "We need to reconcile M-Pesa receipts against invoices and update the stock ledger.",
  },
  {
    name: "Consulting director",
    width: 1440,
    path: ["/projects", "/projects/prochain-intelligence"],
    service: "data-intelligence",
    project: "prochain-intelligence",
    budget: "Over KES 500,000",
    brief:
      "Our consultants need traceable assessments and executive reporting across engagements.",
  },
  {
    name: "Healthcare institution",
    width: 390,
    path: ["/projects", "/projects/veterinary-systems"],
    service: "erp-systems",
    project: "veterinary-systems",
    budget: "To be agreed",
    brief:
      "We need a phased clinical workflow and imaging access review with role-based permissions.",
  },
  {
    name: "Corporate IT manager",
    width: 1440,
    path: ["/cybersecurity"],
    service: "cybersecurity",
    budget: "To be agreed",
    brief:
      "We need an authorised control assessment with remediation priorities and infrastructure support.",
  },
];
function localOrigin(origin) {
  const url = new URL(origin);
  assert.ok(
    ["127.0.0.1", "localhost", "[::1]"].includes(url.hostname),
    "Local previews only",
  );
  return url.origin;
}
const browser = await chromium.launch({ channel: "msedge", headless: true });
const summary = { captures: [], journeys: [], layout: [], errors: [] };
async function capture(page, name, width, part) {
  const filename = name + "-" + width + ".png";
  const path = evidence + "screenshots/" + filename;
  await page.evaluate(() => document.fonts.ready);
  const style =
    "main .section { content-visibility:visible!important } nextjs-portal { display:none!important }";
  if (part) await part.screenshot({ path, animations: "disabled", style });
  else
    await page.screenshot({
      path,
      animations: "disabled",
      style,
      fullPage: true,
    });
  summary.captures.push(filename);
}
async function follow(page, path) {
  const link = page.locator('main a[href="' + path + '"]:visible').first();
  await link.click();
  await page.waitForURL((url) => url.pathname === path);
}
async function exerciseJourney(journey) {
  const page = await browser.newPage({
    viewport: { width: journey.width, height: journey.width < 600 ? 844 : 960 },
    reducedMotion: "reduce",
  });
  const accepted = [];
  let enabled = false;
  await page.route("**/api/events", (r) => r.fulfill({ status: 204 }));
  try {
    await page.route("**/api/enquiries/status", (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ available: enabled }),
      }),
    );
    // Call the actual Worker handler but substitute the mail transport. No real message leaves this machine.
    await page.route("**/api/enquiries", async (route) => {
      const request = route.request();
      const fields = request.postDataJSON();
      const reply = await handle(
        new Request(request.url(), {
          method: "POST",
          headers: request.headers(),
          body: request.postData(),
        }),
        {
          ENQUIRY_LIMIT: { limit: async () => ({ success: true }) },
          RESEND_API_KEY: "fixture",
          ENQUIRY_FROM: "review@example.test",
          ENQUIRY_TO: "review@example.test",
        },
        async (_url, init) => {
          const mail = JSON.parse(init.body);
          accepted.push({
            service: fields.service,
            project: fields.project || "",
            emailBody: mail.text,
          });
          return Response.json({ id: "isolated-test-receipt" });
        },
      );
      await route.fulfill({
        status: reply.status,
        contentType: "application/json",
        body: await reply.text(),
      });
    });
    await page.goto(base);
    for (const item of journey.path) await follow(page, item);
    const quote = page
      .locator('main a[href^="/contact?service="]:visible')
      .first();
    await quote.click();
    await page.waitForURL((url) => url.pathname === "/contact");
    const contactUrl = page.url();
    const email = page.locator('main a[href^="mailto:"]:visible').first();
    const whatsapp = page
      .locator('main a[href^="https://wa.me/"]:visible')
      .first();
    await email.waitFor();
    await whatsapp.waitFor();
    if (journey.project)
      assert.match(
        decodeURIComponent((await whatsapp.getAttribute("href")) || ""),
        /NASCAH|Prochain/,
      );
    assert.equal(
      await page.locator("form").count(),
      0,
      "Unavailable mail transport offers direct contact",
    );
    enabled = true;
    await page.goto(contactUrl);
    await page.waitForFunction(
      (service) => document.querySelector("#service")?.value === service,
      journey.service,
    );
    if (journey.project)
      assert.equal(
        new URL(page.url()).searchParams.get("project"),
        journey.project,
      );
    await page.locator("#name").fill("Synthetic review");
    await page.locator("#email").fill("review@example.test");
    const company = page.locator("#company");
    if (await company.count()) await company.fill("Local QA");
    await page.locator("#budget").selectOption(journey.budget);
    await page.locator("#message").fill(journey.brief);
    await page.locator("#privacy").check();
    const response = page.waitForResponse((r) =>
      r.url().endsWith("/api/enquiries"),
    );
    await page
      .locator("form button[type=submit], form button.button")
      .first()
      .click();
    assert.equal((await response).status(), 202);
    await page
      .getByRole("status")
      .filter({ hasText: /accepted for delivery/i })
      .waitFor();
    assert.equal(accepted.length, 1);
    assert.equal(accepted[0].service, journey.service);
    if (journey.project) {
      assert.equal(accepted[0].project, journey.project);
      assert.ok(
        accepted[0].emailBody.includes(journey.project) ||
          /Prochain|NASCAH/i.test(accepted[0].emailBody),
      );
    }
    summary.journeys.push({
      buyer: journey.name,
      width: journey.width,
      path: [
        "/",
        ...journey.path,
        new URL(page.url()).pathname + new URL(page.url()).search,
      ],
      service: journey.service,
      project: journey.project || null,
      result:
        "Direct channels available with mail disabled; handler accepted with isolated mail transport",
    });
  } finally {
    await page.close();
  }
}
try {
  await mkdir(evidence + "screenshots", { recursive: true });
  const onlyPricing = process.argv.includes("--pricing-only");
  if (!onlyPricing) {
    for (const width of widths) {
      const height = width < 600 ? 844 : 960;
      const page = await browser.newPage({
        viewport: { width, height },
        reducedMotion: "reduce",
      });
      await page.route("**/api/events", (r) => r.fulfill({ status: 204 }));
      page.on("pageerror", (e) => summary.errors.push(e.message));
      for (const [key, path] of pages) {
        const res = await page.goto(base + path, { waitUntil: "load" });
        assert.equal(res.status(), 200, path);
        if (path === "/")
          assert.equal(await page.getByText(/from KES 25,000/i).count(), 0);
        const metrics = await page.evaluate(() => ({
          h1: document.querySelector("main h1")?.textContent.trim(),
          width: document.documentElement.scrollWidth,
          badImages: [...document.images].filter(
            (i) => i.complete && !i.naturalWidth,
          ).length,
          casePosition: [...document.querySelectorAll("h2")]
            .find((h) =>
              h.textContent.includes(
                "Technology built for real business challenges",
              ),
            )
            ?.getBoundingClientRect().top,
        }));
        assert.equal(metrics.width, width, path + " overflows at " + width);
        assert.equal(metrics.badImages, 0, path + " contains broken images");
        summary.layout.push({ path, width, ...metrics });
        const part = path.includes("#")
          ? page.locator("#additional-projects")
          : null;
        await capture(page, key, width, part);
      }
      await page.close();
    }
    for (const journey of journeys) await exerciseJourney(journey);
    assert.deepEqual(summary.errors, []);
    await writeFile(
      evidence + "browser-journeys.json",
      JSON.stringify(summary, null, 2) + "\n",
    );
  }
  if (onlyPricing || process.argv.includes("--pricing")) {
    assert.notEqual(
      pricing,
      base,
      "Use a separate development preview for provisional pricing",
    );
    for (const width of widths) {
      const page = await browser.newPage({
        viewport: { width, height: width < 600 ? 844 : 960 },
        reducedMotion: "reduce",
      });
      await page.goto(pricing);
      const section = page.locator("section").filter({
        has: page.getByRole("heading", {
          name: "Starting prices",
          exact: true,
        }),
      });
      await section.waitFor();
      await section.scrollIntoViewIfNeeded();
      await section.getByText(/25,000/).waitFor();
      assert.match(await section.textContent(), /25,000/);
      assert.match(await section.textContent(), /150,000/);
      await capture(page, "pricing-review-only", width, section);
      await page.close();
    }
  }
  console.log(
    JSON.stringify({
      captures: summary.captures.length,
      journeys: summary.journeys.length,
      errors: summary.errors,
    }),
  );
} finally {
  await browser.close();
}
