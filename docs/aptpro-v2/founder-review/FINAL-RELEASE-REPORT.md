# AptPro V2 release review

Branch: `feature/aptpro-v2-commercial-transformation`. Baseline: `9ea7738e9e8aeda33e956c319d38b3343f26a523`. The later instruction to merge and go live authorises production publication. The seven phase-one reports describe the earlier branch state. This directory records the expanded release.

The static export contains 32 commercial and editorial routes, including four named cases. It preserves the original domain, stable project routes and redirects. Founder-authorised descriptions do not imply customer acceptance or grant new rights to client data. Pricing remains gated. The release uses labelled diagrams and a genuine AFYA360 demonstration crop.

## Validation

- Lint, type checking, Worker tests, Next static build, export security hardening and Wrangler bundle dry run were exercised.
- 18 Worker tests passed, including the optional analytics configuration. Five simulated commercial journeys reached the correct contact flow, exercised the unavailable-mail fallback and verified acceptance using the actual handler with an isolated mail transport.
- Link, metadata and structured-data validation passed across all 32 routes. The browser suite covers 160 route/viewport combinations at 360, 390, 768, 1024 and 1440 px. Keyboard interaction, responsive layout and automated accessibility results are in [browser results](browser-results.json).
- [Screenshots](screenshots/) cover 18 views at desktop and mobile sizes. Two local development captures contain provisional prices. Those captures are review documents outside the public export.
- [Lighthouse measurements](lighthouse-results.json) record actual lab scores. The baseline performance scores were 97 for Home, 92 for ERP and 99 for Contact. The first expanded homepage scored 87, prompting a shorter homepage selection while retaining full editorial features on Our Work. The final Home score was 93, four points below the previous baseline and six above the first expanded build. ERP scored 92, Contact 99 and Prochain 97. All four achieved 100 for accessibility, best practices and SEO.
- Dependency audit reported zero known vulnerabilities. Native-device and manual screen-reader acceptance remain outstanding. [Commercial score and deductions](COMMERCIAL-UAT.md)

## Reproduce locally

```powershell
Set-Location D:\aptpro-dash
$env:CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV = 'false'
npm run build
npm run preview
```

Open http://127.0.0.1:8787. Stop the existing preview before rebuilding on Windows. Use [deployment steps](DEPLOYMENT-PLAN.md) and [rollback steps](ROLLBACK-PLAN.md) for the authorised production release.

## Production verification on 10 December 2026

Cloudflare deployed the optional-analytics fix from main revision `e2e349896b3b356a776bffbac23baf24c8736a1d`. The first rollout failed with code 10089 because Analytics Engine was disabled for the account. The public domain passed checks on all 32 pages for status, headings, titles, canonical links and security headers. All three flagship sharing images loaded. Robots, sitemap, 404 handling and both legacy permanent redirects passed. The live mail availability response was false, and the conversion endpoint returned `{"recorded":false}`. On the Prochain case, the quote link carried the project name into the direct email and WhatsApp links.

Production browser inspection also found a Cloudflare-injected analytics beacon blocked by the site CSP. The static asset rules now request `no-transform` so the edge can serve the exported HTML without inserting a script. The public asset cache continues to revalidate. Worker API responses retain their separate no-store policy.

## Release boundaries

The public website can receive quote requests through its established email and WhatsApp channels. The Worker checks its mail configuration before presenting the form. Neither isolated provider acceptance nor a successful website deployment establishes delivery to Zoho. Follow [production configuration](PRODUCTION-CONFIGURATION.md) and verify one controlled delivery end to end. Budget approximately 1â€“3 hours of operator time once the account owner supplies access, plus provider/DNS verification time. Allow a further founder review session for package prices, recurring scopes, retention and the genuine portrait. Third-party asset approvals have no reliable time estimate.

Full enquiry-infrastructure classification: **NOT_READY** until real provider delivery and mailbox receipt are verified.
