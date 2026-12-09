# Repository and baseline audit

Reviewed on 9 December 2026 at the canonical Git root `D:\aptpro-dash`. The starting branch was main. Three working-tree edits affected the homepage, its network motif and its stylesheet. Commit `fd117ba` preserves those exact edits on the feature branch. The commercial hero reuses the network drawing.

The starting application used Next.js App Router 16.3.5, TypeScript, a static export to `out`, React Compiler, shared content modules, and a Cloudflare Worker serving static assets with native 404 handling. Graphify identified the shared chrome, metadata manifest, quote form and page sections. The existing repository contained the business logo, icons and illustrations. It contained no founder portrait, authorised customer screenshot pack or named-project acceptance records.

| Baseline | Observed result |
| --- | --- |
| ESLint, TypeScript and Next production build | Passed before implementation |
| Lighthouse mobile, local production homepage | Performance 78, accessibility 96, best practices 96, SEO 100 |
| Homepage diagnostics | First and largest contentful paint 1.1 s, total blocking time 1,010 ms, layout shift 0 |
| Production dependency advisory counts | One critical and two high package entries, affecting Next.js, sharp and source-map-js |
| Test scripts | No unit test script in the original package manifest |
| Lead capture | Prepared a WhatsApp or email draft. No server acceptance signal |
| Canonical origin | https://aptpro.co.ke |

## Route findings and disposition

| Routes reviewed | Finding | Implementation |
| --- | --- | --- |
| / | Generic offer, decorative indicators and catalogue-heavy layout | Buyer problems, six services, evidence, local integrations, delivery, pricing scope, founder and FAQs |
| /services, /solutions | Overlapping navigation and repetitive cards | Distinct service directory and problem-led routing |
| /website-design, /automation | Technical descriptions obscured the buying journey | Deliverables, examples, lifecycle and preselected enquiry |
| /erp-systems | Repeated implementation steps | Record mapping, workflow pilot, migration rehearsal and training |
| /cybersecurity | Design-brief copy and theatrical styling | Written authority, assessments, findings management and verification |
| /it-infrastructure | Repeated support descriptions | Distinct network, server, continuity and device scopes |
| /cybersecurity/netafande, /cybersecurity/engineering | Research competed with services | Permanent redirects to the corresponding Labs pages |
| /industries | Broad directory | Five operating contexts with sector-specific examples |
| /industries/veterinary | Mixed ERP and imaging status | Clinical handovers, imaging access and continuity |
| /industries/property-management | Generic service cross-links | Viewing coordination, unit identifiers and collections |
| /industries/professional-services | Little decision intelligence context | Assessment evidence, confidentiality and reproducible scoring |
| /industries/energy-solar | Named customer surfaced in promotional copy | Survey handover, quotation inputs and aftercare |
| /industries/smes | Broad service list | Mobile enquiries, daily reconciliation and running costs |
| /projects, /projects/veterinary-systems | Active and planned scopes presented together | Selected, anonymised work with explicit delivery status |
| /about, /contact, 404 | Founder identity missing, draft-only enquiries and mixed navigation | Founder attribution, validated submission and shared chrome |
