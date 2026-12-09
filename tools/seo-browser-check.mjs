import { handle } from "../worker/index.mjs";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
const require = createRequire(import.meta.url);
const { chromium } = require("../.tools/seo-browser/node_modules/playwright");
const axe = require.resolve(
  "../.tools/seo-qa/node_modules/axe-core/axe.min.js",
);
const base = process.env.APTPRO_PREVIEW_URL || "http://127.0.0.1:8787";
if (!["localhost", "127.0.0.1"].includes(new URL(base).hostname))
  throw Error("Run enquiry checks only on a local preview.");
const output = fileURLToPath(new URL("../docs/aptpro-v2/founder-review/", import.meta.url));
mkdirSync(output + "screenshots", { recursive: true });
const routes = [
  ...readFileSync("out/sitemap.xml", "utf8").matchAll(/<loc>([^<]+)<\/loc>/g),
].map((m) => new URL(m[1]).pathname);
const shots = new Set([
  "/",
  "/services",
  "/website-design",
  "/erp-systems",
  "/data-intelligence",
  "/cybersecurity",
  "/automation",
  "/about",
  "/projects",
  "/projects/veterinary-systems",
  "/projects/afya360-intelligence",
  "/projects/prochain-intelligence",
  "/contact",
  "/labs",
  "/it-infrastructure",
]);
const report = {
  routes: routes.length,
  layouts: 0,
  axeScans: 0,
  errors: [],
  interactions: [],

};
const browser = await chromium.launch({ channel: "msedge", headless: true });
let expectedFailure = false;
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.on("pageerror", (err) => report.errors.push(err.message));
  page.on("console", (msg) => {
    if (
      msg.type() === "error" &&
      !(
        expectedFailure &&
        msg.text().includes("503") &&
        msg.location().url.endsWith("/api/enquiries")
      )
    )
      report.errors.push(page.url() + " " + msg.text());
  });
  // The fast layout sweep is synthetic traffic; exercise real telemetry separately.
  await page.route("**/api/events", (r) => r.fulfill({ status: 204 }));
  for (const width of [360, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: width < 500 ? 844 : 960 });
    for (const route of routes) {
      const response = await page.goto(base + route, { waitUntil: "load" });
      assert.equal(response.status(), 200, route);
      const layout = await page.evaluate(() => ({
        width: document.documentElement.scrollWidth,
        h1: document.querySelectorAll("main h1").length,
        og: document.querySelector('meta[property="og:image"]')?.content,
      }));
      if (layout.width > width || layout.h1 !== 1)
        report.errors.push({ width, route, layout });
      const slug = route.slice(1).replaceAll("/", "-") || "home";
      if (!layout.og?.endsWith("/social/" + slug + ".png"))
        report.errors.push("Social image " + route + " " + layout.og);
      report.layouts++;
      if (width === 1440 || (width === 390 && shots.has(route))) {
        await page.evaluate(readFileSync(axe, "utf8"));
        const violations = await page.evaluate(async () => {
          const r = await window.axe.run(document, {
            runOnly: {
              type: "tag",
              values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
            },
          });
          return r.violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            targets: v.nodes.map((n) => n.target),
          }));
        });
        report.axeScans++;
        if (violations.length) report.errors.push({ width, route, violations });
      }
    }
  }
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(base + "/");
    await page.keyboard.press("Tab");
    assert.equal(await page.locator(":focus").innerText(), "Skip to content");
    if (width === 390) {
      await page.getByLabel("Navigation menu").focus();
      await page.keyboard.press("Enter");
    }
    const menu = page
      .locator("summary:visible")
      .filter({ hasText: "Services" });
    await menu.focus();
    await page.keyboard.press("Enter");
    const service = page
      .locator("header a:visible")
      .filter({ hasText: "ERP & Business Systems" });
    await service.focus();
    await page.keyboard.press("Escape");
    assert.equal(await service.isVisible(), false);
    await page.locator(".faq summary").first().click();
    assert.ok(
      (await page.locator(".faq details").first().getAttribute("open")) !==
        null,
    );
    report.interactions.push("Keyboard menu, escape and FAQ at " + width);
  }
  // Confirm user-initiated conversions without navigating to external channels.
  await page.unroute("**/api/events");
  const observed = new Set();
  page.on("request", (r) => {
    if (r.url() === base + "/api/events") {
      const payload = r.postDataJSON();
      assert.ok(
        Object.keys(payload).every((k) =>
          ["event", "service", "page", "source", "project"].includes(k),
        ),
      );
      observed.add(payload.event);
    }
  });
  await page.goto(base + "/contact");
  for (const [selector, event] of [
    ["[data-quote]", "quote_click"],
    ['a[href^="https://wa.me/"]', "whatsapp_click"],
    ['a[href^="mailto:"]', "email_click"],
  ]) {
    await page
      .locator(selector)
      .first()
      .evaluate((el) =>
        el.addEventListener("click", (e) => e.preventDefault(), { once: true }),
      );
    const response = page.waitForResponse(
      (r) =>
        r.url() === base + "/api/events" &&
        r.request().postDataJSON().event === event,
    );
    await page.locator(selector).first().click();
    assert.equal((await response).status(), 204);
  }
  await page.route("**/api/enquiries/status", (r) =>
    r.fulfill({
      status: 200,
      contentType: "application/json",
      body: '{"available":true}',
    }),
  );
  expectedFailure = true;
  await page.goto(base + "/contact?service=erp-systems");
  await page.waitForFunction(
    () => document.querySelector("#service").value === "erp-systems",
  );
  await page.getByRole("button", { name: "Send project enquiry" }).click();
  assert.ok((await page.locator("form :invalid").count()) > 0);
  await page.locator("#service").selectOption("automation");
  await page.locator("#service").selectOption("erp-systems");
  await page.locator("#name").fill("Synthetic Local");
  await page.locator("#company").fill("QA example");
  await page.locator("#email").fill("preview@example.test");
  await page.locator("#budget").selectOption("To be agreed");
  await page
    .locator("#message")
    .fill("Local synthetic test of the project enquiry form.");
  await page.locator("#privacy").check();
  const failure = page.waitForResponse((r) =>
    r.url().endsWith("/api/enquiries"),
  );
  await page.getByRole("button", { name: "Send project enquiry" }).click();
  assert.equal((await failure).status(), 503);
  await page.getByRole("status").filter({ hasText: "unavailable" }).waitFor();
  assert.equal(await page.locator("#name").inputValue(), "Synthetic Local");
  // Exercise the real handler with an isolated mail transport for acceptance.
  let accepted = 0;
  await page.route("**/api/enquiries", async (route) => {
    const req = route.request();
    const reply = await handle(
      new Request(req.url(), {
        method: "POST",
        headers: req.headers(),
        body: req.postData(),
      }),
      {
        ENQUIRY_LIMIT: { limit: async () => ({ success: true }) },
        RESEND_API_KEY: "fixture",
        ENQUIRY_FROM: "sender@example.test",
        ENQUIRY_TO: "recipient@example.test",
      },
      async (_url, init) => {
        const mail = JSON.parse(init.body);
        assert.equal(mail.reply_to, "preview@example.test");
        assert.match(mail.text, /erp-systems/);
        accepted++;
        return Response.json({ id: "local-provider-receipt" });
      },
    );
    await route.fulfill({
      status: reply.status,
      contentType: "application/json",
      body: await reply.text(),
    });
  });
  await page.getByRole("button", { name: "Send project enquiry" }).click();
  await page
    .getByRole("status")
    .filter({ hasText: "accepted for delivery" })
    .waitFor();
  assert.equal(await page.locator("form").count(), 0);
  assert.equal(accepted, 1);
  await page.waitForTimeout(100);
  assert.deepEqual(
    [...observed]
      .filter((e) => !["site_entry", "page_view", "case_engaged"].includes(e))
      .sort(),
    [
      "email_click",
      "form_start",
      "quote_click",
      "service_select",
      "submission_failure",
      "submission_success",
      "whatsapp_click",
    ],
  );
  report.interactions.push(
    "All seven enquiry events observed; only allowlisted dimensions transmitted",
  );
  report.interactions.push(
    "Service preselection, native validation, real unconfigured 503, retained retry, real handler acceptance with isolated provider",
  );
  for (const [from, to] of [
    ["/cybersecurity/netafande", "/labs/netafande"],
    ["/cybersecurity/engineering", "/labs/defensive-engineering"],
  ]) {
    const res = await fetch(base + from, { redirect: "manual" });
    assert.equal(res.status, 301);
    assert.equal(new URL(res.headers.get("location"), base).pathname, to);
  }
  assert.equal((await fetch(base + "/missing-aptpro-v2")).status, 404);
  report.interactions.push("Legacy redirects and unknown route status");
} catch (e) {
  report.errors.push(String(e));
} finally {
  await browser.close();
  writeFileSync(
    output + "browser-results.json",
    JSON.stringify(report, null, 2) + "\n",
  );
}
console.log(JSON.stringify(report));
if (report.errors.length) process.exitCode = 1;
