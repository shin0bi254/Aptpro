# Security and privacy review

The Worker processes a bounded 16 KiB JSON body, restricts methods and same-origin browser submissions, applies field lengths and enum checks, and rejects control characters in single-line fields. Only plain-text email content is assembled. Sender, recipient and subject are controlled by configuration. The honeypot rejects automated fill patterns. The IP-based Worker limiter allows six enquiry attempts per minute per Cloudflare location. The separate event route has a 60-per-minute limit. Rate limits are approximate and distributed. An Origin header alone is not proof of a human user. [Cloudflare rate limiting](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/)

Turnstile was evaluated. It would add a third-party script, site key, server-side token verification and another availability dependency. The first release uses origin checks, the honeypot and server rate limits. If abuse calls for a challenge, measure the failure rate, configure both keys and verify tokens on the server before accepting a submission.

## Stored data and access

There is no application lead database, abandoned-draft capture, browser persistence or request-body logging. Enquiries that are accepted leave the Worker for the configured mail provider and recipient mailbox. Access should be restricted to the founder or delegated enquiry handlers, with MFA. Confirm provider retention, geographic processing, transfer safeguards and a lawful basis with the business owner before release. Set a documented mailbox retention period based on the sales process and any applicable record-keeping duty. Assign an owner to review expiry, remove copies from the mailbox and provider where appropriate, and handle requests for access, correction and deletion. No timing guarantee is published before this policy is agreed. [ODPC data protection principles](https://odpc.go.ke/rights-of-a-data-subject/)

The conversion dataset records an allowlisted event and optional service key. It receives no contact fields, message, budget, IP address or URL from the application. Cloudflare infrastructure uses request metadata for processing and rate limiting. Review platform request logs and retention separately.

## Build and response controls

Cloudflare static asset headers restrict framing, MIME sniffing, referrers, device permissions, script origins and outbound connections. The per-page CSP generated after export additionally restricts inline scripts to SHA-256 hashes computed from the built page. Inline styling remains allowed for rendered components. Worker JSON responses disable caching and MIME sniffing. The public site loads its assets locally. External WhatsApp, email and source links are user-initiated.

Dependency remediation updated the lockfile within declared ranges. The baseline production audit returned three affected packages. The final full npm advisory audit reported zero at the time of the run. Local checks of the app, Worker and built assets found no matching private key, Resend key or credential-bearing database URL. The ignored local environment file was never committed. These checks cover recognisable patterns and published advisories.

## External controls awaiting verification

Confirm the sending identity, provider access, rate-limit namespaces, Analytics Engine entitlement, authorised recipient and access rules. Verify a controlled message reaches the intended mailbox and that repeating the same submission sends a single email. No live penetration testing, production changes or outbound test email took place.
