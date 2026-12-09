# Rollback

Before deployment, identify the previous stable Worker version with `npx wrangler@4.137.0 deployments list --name aptpro` in the authorised Cloudflare session. Local CLI authentication was unavailable during preparation. The previous public Git release is `7d55a3026407df21d0c26831ff8fc42aa96ac19f`.

If production smoke tests reveal a customer-impacting regression, the authorised operator can switch traffic to the recorded stable version:

```powershell
npx wrangler@4.137.0 rollback <PREVIOUS_WORKER_VERSION_ID> --name aptpro
```

For a durable repository rollback, revert the production merge and push the new commit through Workers Builds:

```powershell
git switch main
git pull --ff-only origin main
git revert -m 1 <RELEASE_MERGE_SHA>
git push origin main
```

Confirm the deployed version, homepage, existing contact channels and historical sitemap. A Worker rollback does not undo external DNS, mail-provider settings or storage changes. No destructive data migrations belong to this release. [Cloudflare rollback behaviour](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)
