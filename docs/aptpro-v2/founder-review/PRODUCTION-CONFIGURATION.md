# Production configuration

The site is exported by Next.js and served by the existing Cloudflare Worker named `aptpro`. The pre-release production commit had a successful GitHub check called Workers Builds: aptpro. The local Wrangler CLI had no authenticated account. Use the existing Git-connected production build for release.

The Worker exposes GET `/api/enquiries/status`. When delivery settings are missing, customers can quote by WhatsApp or email immediately, with project/service context. A provider receipt is required for HTTP 202. Direct contact availability does not verify a Resend-to-Zoho delivery.

## Configure transactional delivery

1. Sign into the business-controlled Resend account. Add a dedicated sending subdomain, for example `notify.aptpro.co.ke`. Check it is available before use.
2. Copy the exact hostnames, types, values and TTLs from the domain’s Records screen into the authorised DNS zone. Use the provider-generated DKIM and return-path records on their own names. Leave receiving disabled for the business domain. Preserve the Zoho records. [Resend DNS guidance](https://resend.com/docs/knowledge-base/how-do-i-avoid-conflicting-with-my-mx-records)
3. Verify the sending subdomain and generate a sending-only key scoped to it. Configure runtime values through Worker Settings or Wrangler secret prompts. Never pass a secret as a command argument.
4. Run `npx wrangler@4.137.0 secret put RESEND_API_KEY --name aptpro`, then repeat for `ENQUIRY_FROM` and `ENQUIRY_TO`. Use the verified sender, for example `AptPro Enquiries <enquiries@notify.aptpro.co.ke>`, and the authorised Zoho recipient `info@aptpro.co.ke`. Use a controlled test recipient first if verifying in a staging environment.
5. Check the availability response, send a labelled synthetic enquiry from the approved environment, match provider message ID and inbox receipt, retry with the same idempotency key, then confirm exactly one message and the correct reply address. Enable the production form only once the owner is satisfied with delivery.
6. Restrict mailbox and provider access, enable MFA and agree retention and deletion responsibilities. Monitor delivery failures and rate-limited requests using status codes. Keep personal message contents out of logs.

DNS was inspected read-only. The apex advertised three Zoho MX records, one SPF record including Zoho, a DMARC policy and a Zoho selector. No DNS edits were made. Production secrets, provider activation and mailbox access were not available to this session.
