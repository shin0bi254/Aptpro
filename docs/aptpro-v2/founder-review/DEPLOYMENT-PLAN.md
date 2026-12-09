# Deployment procedure

Work from `D:\aptpro-dash` with Node 24. The established production branch is `main`. Before release, record its remote SHA and the previous Cloudflare Worker version in the dashboard if account access is available. The pre-release Git revision was `7d55a3026407df21d0c26831ff8fc42aa96ac19f`.

```powershell
npm ci
npm run build
npm run typecheck
npm run lint
npm test
python tools/seo-audit.py
npx wrangler@4.137.0 deploy --dry-run
git fetch origin main
git switch main
git merge --ff-only origin/main
git merge --no-ff feature/aptpro-v2-commercial-transformation -m "Release AptPro commercial website"
git push origin main
```

Monitor the Workers Builds check for the pushed SHA. If branch protection requires review, use the normal pull-request path. A second manual deploy is unnecessary if the connected build succeeds. If the build connection is unavailable, an authorised Cloudflare operator can deploy the already validated export with `npx wrangler@4.137.0 deploy` from the release checkout. [Cloudflare build configuration](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)

Verify a unique new case page, robots, sitemap, legacy redirects, security headers, 404 behaviour and the availability endpoint over HTTPS on the canonical domain. When worker email is unavailable, verify the direct contact options. Check production acceptance separately from the Git merge.
