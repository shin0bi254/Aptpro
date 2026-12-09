# Commercial transformation

This is the phase-one record at commit 9ea7738. Refer to the [founder release report](founder-review/FINAL-RELEASE-REPORT.md) for current project attribution, approval and deployment information.


The feature branch is `feature/aptpro-v2-commercial-transformation`. Work stayed local. Next exports the public pages, metadata routes and social PNGs. The existing Cloudflare Workers asset deployment gains a small Worker for enquiries and conversion events. Pages Functions would require a different hosting target. A live Next server, lead database and external analytics script are unnecessary.

## Local preview

Use PowerShell and Node 24. If dependencies are missing, run `npm ci` first. Stop a running local Wrangler instance before rebuilding on Windows because its asset watcher holds the export directory open.

```powershell
Set-Location D:\aptpro-dash
$env:CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV = 'false'
npm run build
npm run preview
```

Open http://127.0.0.1:8787. The preview script pins Wrangler 4.137.0 and uses local bindings. The build runs a postbuild step that hashes each page’s inline scripts. The development server alone does not run the Worker.

## Content and pricing

Service specifications live in `src/lib/services.ts`. Industry profiles, editorial records and site metadata share static route descriptors. The two case studies publish only anonymised scope supported by the original repository. Illustrations are labelled. The founder photograph component renders only when supplied a photograph.

`src/lib/pricing.ts` holds the nine proposed entries and their scopes. `approvedForPublication` defaults to false. For a local pricing review, set `$env:APTPRO_PREVIEW_PRICING='1'` and run `npm run dev`. This environment switch only operates in development. After founder approval, review the amounts, taxes, inclusions and recurring charges in version control before changing the approval flag.

## Enquiry delivery

Configure `RESEND_API_KEY`, `ENQUIRY_FROM` and `ENQUIRY_TO` through Cloudflare's Worker secrets/settings for the intended environment. Use an authorised Resend sending identity and a controlled recipient. For isolated local provider testing, use an ignored `.dev.vars` file with test-only settings. Production credentials were unavailable and no real email was sent.

The Worker accepts same-origin JSON POSTs at `/api/enquiries`, validates the body and sends plain text through Resend. A provider receipt produces HTTP 202. Missing configuration produces 503. Failed or ambiguous delivery produces 502. The form retains entries in memory for retry. It reuses the request UUID while the payload stays the same. Resend retains idempotency keys for 24 hours. The browser cannot establish inbox receipt from provider acceptance. [Resend idempotency](https://resend.com/docs/dashboard/emails/idempotency-keys)

`/api/events` accepts seven allowlisted conversion names and an optional allowlisted service. Its Analytics Engine data point contains the event, service and a count. Confirm account entitlement, binding and dataset availability before enabling production measurement. Register the two rate-limit namespace IDs in the intended account context and confirm uniqueness. [Cloudflare rate limiting](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/)

## Validation commands

Run `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` and `python tools/seo-audit.py`. With Wrangler running locally and no mail credentials, run `node tools/seo-browser-check.mjs`. The browser harness uses Edge and Playwright under `.tools/seo-browser`, plus axe-core under `.tools/seo-qa`. These are local QA dependencies. On a fresh machine, install them with `npm install --prefix .tools/seo-browser --no-save playwright` and `npm install --prefix .tools/seo-qa --no-save axe-core lighthouse`.
