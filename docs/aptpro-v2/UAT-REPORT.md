# User acceptance and release evidence

Tested on 9 December 2026 using the production export, local Cloudflare Wrangler and headless Microsoft Edge. The local preview used no delivery credentials.

| Check | Result |
| --- | --- |
| Lint and TypeScript | Passed |
| Production build and export hardening | Passed, 30 sitemap pages and 30 distinct 1200 × 630 social PNGs |
| Worker tests | 15 passed, including validation, duplicates, provider failure, rate limits, telemetry fields and static asset delegation |
| SEO validator | 30 routes, zero errors across links, canonical metadata, visible heading counts, JSON-LD and sitemap checks |
| Responsive layout | 150 visits covering all 30 routes at 360, 390, 768, 1024 and 1440 CSS pixels. One main heading per route, zero horizontal overflows |
| Browser runtime | No unexpected console or application errors in the final suite |
| Automated accessibility | 43 axe scans with WCAG A and AA tags through 2.2. Zero reported violations in the final run |
| Production dependency audit | Initial production audit identified three vulnerable package entries. Final full npm audit reported zero |
| Redirects and error page | Both historic cybersecurity paths returned 301 to the matching Labs page. Unknown route returned 404 |
| Contact channels and telemetry | All seven conversion events observed. Only allowed event and service fields appeared. External contact actions intercepted to avoid sending messages |
| Footer and floating WhatsApp link | At all five widths, the floating target was at least 44 × 44 px, inside the viewport and clear of footer links at the bottom of the page |
| Security headers | CSP and nosniff present on local asset responses. Page-specific script policy allowed normal hydration and form use |
| Screenshots | 14 rendered captures, including desktop and mobile homepages, all six service pages, service directory, founder, portfolio, case study, contact and Labs |

## Mobile Lighthouse

Lighthouse 13.7.0 used simulated mobile throttling on local production pages served by Wrangler. These are individual lab runs. They measure this build on this machine. Field performance on Kenyan networks remains unmeasured.

| Page | Performance | Accessibility | Best practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Original homepage | 78 | 96 | 96 | 100 |
| V2 homepage | 97 | 100 | 100 | 100 |
| V2 ERP | 92 | 100 | 100 | 100 |
| V2 Contact | 99 | 100 | 100 | 100 |

An intermediate run returned 89 on ERP and 88 on Contact for performance. The final build moved header and footer presentation to server components and reduced offscreen layout work. All three final representative pages met the requested targets. Machine-readable measurements and diagnostics are in [lighthouse-results.json](lighthouse-results.json).

## Interaction and accessibility review

The skip link received first keyboard focus. Native navigation disclosures opened from the keyboard and Escape closed the active group. The home FAQ expanded at desktop and mobile sizes. The responsive suite ran with reduced motion selected. The first accessibility pass found that the home link’s accessible name omitted part of the visible brand, affecting WCAG 2.5.3. The link now derives its name from visible text. All affected scans passed on retest.

A service enquiry link preselected the requested service. An empty submission triggered native validation. A valid synthetic enquiry reached the real local Worker without credentials and received 503. The form retained the draft. A retry through the real handler and an isolated mail transport produced provider acceptance and the confirmation state. Unit tests verify stable idempotency headers, failed or ambiguous responses, validation errors and absence of a false success state. No live provider or mailbox was used.

The [browser results](browser-results.json) and [screenshots](screenshots/) document the final pass. Manual assistive-technology testing with a screen reader, physical-device testing and customer acceptance remain open. Automated scores do not establish full WCAG conformance.
