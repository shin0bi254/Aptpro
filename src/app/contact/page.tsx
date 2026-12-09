import { Intro } from "@/components/Commercial";
import { QuoteRequest } from "@/components/QuoteRequest";
import {
  createRouteMetadata,
  getWhatsAppUrl,
  getMailToUrl,
  getPhoneUrl,
  siteConfig,
} from "@/lib/site-config";
export const metadata = createRouteMetadata("/contact");
export default function Page() {
  return (
    <>
      <div className="hero-band">
        <Intro
          path="/contact"
          label="Contact"
          title="Tell us what you need to improve."
          text="Describe the work, the people involved and what a successful first phase would look like."
        />
      </div>
      <div className="wrap contact-grid">
        <QuoteRequest />
        <aside>
          <h2>Talk to AptPro</h2>
          <a href={getWhatsAppUrl()}>Message on WhatsApp ↗</a>
          <a href={getMailToUrl()}>{siteConfig.contact.email}</a>
          <a href={getPhoneUrl()}>{siteConfig.contact.phoneNumber}</a>
          <p>Nairobi, Kenya</p>
          <h2>Your enquiry details</h2>
          <p>
            AptPro uses the details you submit to scope your project and
            respond. Cloudflare processes the form and Resend delivers it to the
            business mailbox when the form is available. We count page views and
            enquiry actions in aggregate. Please leave out passwords, patient
            records and financial account details.
          </p>
          <p>
            Form drafts stay in this page until you submit or leave. Contact the
            business email above to request access, correction or deletion of an
            enquiry.
          </p>
          <noscript>
            <p>
              Please use email, telephone or WhatsApp if JavaScript is disabled.
            </p>
          </noscript>
        </aside>
      </div>
    </>
  );
}
