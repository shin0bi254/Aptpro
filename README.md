# AptPro Business & IT Solutions

AptPro's consultancy website uses Next.js App Router with static export. A Cloudflare Worker receives project enquiries and records non-sensitive conversion events.

## Run locally

Use Node 24 and install the locked dependencies with `npm ci`. Run `npm run dev` to edit pages. To preview the complete application, including the local Worker, run these commands in PowerShell.

```powershell
$env:CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV = 'false'
npm run build
npm run preview
```

Open http://127.0.0.1:8787. Stop the local preview before rebuilding on Windows.

## Content and release

Public contact details, metadata and canonical routes live in `src/lib/site-config.ts`. Edit service scopes in `src/lib/services.ts`, articles in `src/lib/editorial.ts` and named case material in `src/lib/case-studies.ts`, and the approval-gated pricing schedule in `src/lib/pricing.ts`.

Cloudflare serves `out` and routes API requests to `worker/index.mjs`. Enquiry delivery requires provider credentials. Follow the [implementation notes](docs/aptpro-v2/IMPLEMENTATION.md) for configuration and the [release checklist](docs/aptpro-v2/RELEASE-CHECKLIST.md) for phase-one history. The [founder release report](docs/aptpro-v2/founder-review/FINAL-RELEASE-REPORT.md) records the current portfolio, production procedure and outstanding mail configuration. Existing domain and mail configuration is recorded in [production configuration](docs/production-configuration.md).
