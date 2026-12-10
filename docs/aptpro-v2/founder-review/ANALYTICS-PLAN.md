# Conversion measurement

Production can serve the website and enquiries independently of the conversion dataset. Until the account owner enables measurement, valid event requests return HTTP 200 with `{"recorded":false}` and are discarded. Conversion reports begin at activation.

To activate measurement, confirm Analytics Engine is enabled for the Workers account, add the following top-level property to `wrangler.jsonc`, and redeploy through the connected production branch. Check that a valid event returns HTTP 204 and appears in the dataset.

```json
"analytics_engine_datasets": [{ "binding": "CONVERSIONS", "dataset": "aptpro_conversions" }]
```

With that binding, the same-origin event endpoint writes to Cloudflare Workers Analytics Engine. Its five string dimensions are event name, service, project, acquisition group and page group. The numeric dimension is a count. Input is restricted to known categories. No names, phone numbers, email, messages, complete URLs, raw referral hosts or query values are recorded. The browser stores a coarse acquisition group for the tab session and honours Do Not Track.

| Question | Measurement |
| --- | --- |
| How much traffic arrives? | site_entry counts entrance events. page_view counts rendered pages. Neither is a unique-person metric. |
| Which services get attention? | Filter page_view by page group service, then group by service slug. |
| Which cases drive action? | Compare case page views, case_engaged, project-attributed quotes and accepted enquiries. Engagement is recorded after ten visible seconds or a project CTA. |
| Which sources produce enquiries? | Group events by direct, search, social, campaign, referral or unknown. Campaign labels are not stored. |
| Where is the form losing customers? | Compare form_start, submission_success and submission_failure. Review email and WhatsApp clicks separately. A click does not demonstrate receipt. |
| How are acquisition trends changing? | Compare complete weeks, include event counts and track mix by source and service. For a directional entry-to-enquiry ratio divide successful submissions by site_entry. |

Example Analytics Engine SQL once the account dataset is active:

```sql
SELECT blob1 AS event, blob2 AS service, blob3 AS project, blob4 AS source,
       SUM(_sample_interval * double1) AS events
FROM aptpro_conversions
WHERE timestamp >= NOW() - INTERVAL '7' DAY
GROUP BY event, service, project, source
ORDER BY events DESC
```

The business owner needs dataset read permission. Delivery credentials are separate from measurement. When only direct contact is available, report channel intent as a separate funnel and reconcile actual enquiries in the business mailbox or customer records.
