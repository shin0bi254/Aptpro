# Security review

The final production build keeps content static and uses the existing bounded Worker endpoints. Public assets have CSP, framing restrictions, nosniff, Permissions-Policy, HSTS and a referrer policy. A build step computes page-specific script hashes. No new third-party browser script was added.

GET /api/enquiries/status returns a non-cacheable boolean. It discloses neither configuration values nor mailbox details. The form is shown only when the provider settings and enquiry rate limiter are present. Server checks cover origin, method, JSON content type, length, control characters, honeypot, enumerated contexts, consent and the idempotency key. A provider failure cannot produce an acceptance message. Browser context travels through a fixed service and project allowlist. An arbitrary query string cannot become a case name in the mail.

The telemetry endpoint writes only explicitly selected dimensions. Do Not Track suppresses the client calls. Coarse source classification does not transmit referrer URLs, arbitrary campaign values or enquiry fields. Rate limiting applies separately to enquiries and events. No application lead database or persisted abandoned draft was added.

The full dependency audit reported zero known vulnerabilities on this machine on 9 December 2026. Security checks cover recognised patterns, reviewed code, local Worker behaviour and headers. No production intrusion test was performed. The Zoho mailbox, Resend processing/retention and delivery logs require an authorised business owner. No private project dataset, customer logo, credential or original application code was copied into the case pages.
