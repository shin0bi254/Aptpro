# Release checklist

This is the phase-one record at commit 9ea7738. Refer to the [founder release report](founder-review/FINAL-RELEASE-REPORT.md) for current project attribution, approval and deployment information.


This branch is ready for founder review. Production release and live mail acceptance are outstanding.

## Verified locally

- [x] Existing homepage edits preserved separately on the feature branch.
- [x] Production static export, Worker route handling, headers, two permanent redirects, native 404 and canonical origin verified locally.
- [x] Six service pillars, five industry pages, Nairobi page, five resources, two anonymised cases and a separate Labs section included.
- [x] Unapproved price amounts, named client identities and internal design notes absent from the exported content.
- [x] Lint, types, 15 Worker tests, sitemap and structured data checks, keyboard interactions, 150 layouts and 43 accessibility scans passed.
- [x] Three representative pages reached all requested Lighthouse thresholds locally.
- [x] Proposed prices, implementation examples and research status reviewed against repository evidence. All requested page views and an additional infrastructure capture are in the screenshots directory.
- [x] No production deployment, merge, DNS changes or outbound test email.

## Required before enabling production enquiry delivery

- [ ] Founder approves public copy, contact channels and recipient ownership.
- [ ] Verify the Resend sending identity. Configure the three settings in [implementation notes](IMPLEMENTATION.md) for the intended environment. Preserve the existing business mail and DNS setup.
- [ ] Confirm availability of the Cloudflare rate-limiting and Analytics Engine bindings, namespace IDs and analytics permissions. Verify the seven event counts in an authorised test environment.
- [ ] Agree privacy disclosures, processor terms, access controls, retention, deletion and international transfer handling for mail and operational logs.
- [ ] Run a controlled delivery and retry against the approved test mailbox. Verify exactly one email, the correct reply address and receipt by the person responsible for enquiries.
- [ ] Complete founder UAT and authorise any future release separately. Maintain a prior known-good static build and Worker version for rollback.

## Content held for separate approval

- [ ] Approve or revise all nine proposed prices before enabling their publication.
- [ ] Supply a genuine founder portrait and approval to use it. Supply any legal details the founder wants published, with evidence.
- [ ] Obtain client permission for names, logos, visuals, testimonials, live URLs and the exact NASCAH affiliation. Collect acceptance records before updating any status or outcome.
- [ ] Verify Prochain deployment and acceptance, and AFYA360 prototype functionality and data provenance. Draft records are in [content verification](CONTENT-VERIFICATION.md).
- [ ] Confirm any completed e-commerce implementation before promoting it as delivered work. The catalogue concept remains in Labs.

## Follow-up after an authorised release

Verify HTTPS, the existing WWW redirect, live form delivery, Search Console ownership and sitemap retrieval against the canonical domain. Consider the Google Business Profile checklist in [SEO report](SEO-REPORT.md). Check real-user performance and accessibility feedback. No known failure remained in the scoped local test suite. Real mailbox delivery, production binding behaviour and assistive-technology acceptance remain unverified.
