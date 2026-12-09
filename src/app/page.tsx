import { createRouteMetadata } from "@/lib/site-config";
import {
  Cards,
  End,
  Flow,
  Lifecycle,
  Pillars,
  Pricing,
  Problems,
  Quote,
  Section,
} from "@/components/Commercial";
import { FaqSection } from "@/components/SeoSections";
import { HomeProjectHighlights } from "@/components/Portfolio";
import { Founder } from "@/components/Founder";
export const metadata = createRouteMetadata("/");
export default function Home() {
  return (
    <>
      <div className="hero-band">
        <div className="wrap split home">
          <div>
            <p className="eyebrow">
              <i />
              Technology built for Kenyan businesses.
            </p>
            <h1>
              Build smarter.
              <br />
              Operate better.
              <br />
              <em>Stay secure.</em>
            </h1>
            <p className="lead">
              AptPro designs websites, automates business processes and builds
              secure business systems that help organisations operate more
              efficiently, serve customers better and grow with confidence.
            </p>
            <div className="actions">
              <Quote />
              <a className="text-link" href="/projects">
                Explore Our Work ↗
              </a>
            </div>
          </div>
          <Flow
            labels={[
              "Customer enquiry",
              "Quotation approved",
              "Payment reconciled",
            ]}
            caption="From enquiry to payment · illustrative workflow"
          />
        </div>
      </div>
      <Section
        title="Technology built for real business challenges."
        kicker="Our work"
      >
        <HomeProjectHighlights />
      </Section>
      <Section title="Where does work slow down?" kicker="Business problems">
        <Problems />
      </Section>
      <Section title="Six ways we can help" kicker="Services">
        <Pillars />
      </Section>
      <Section title="Built around the way Kenya does business">
        <Cards
          items={[
            {
              title: "M-Pesa and reconciliation",
              text: "Scope a Daraja or gateway connection around order references, payment confirmations and accounts exceptions.",
              href: "/resources/mpesa-websites",
            },
            {
              title: "WhatsApp Business",
              text: "Give mobile customers a clear route from a product question to a quotation and a member of staff.",
              href: "/resources/whatsapp-automation",
            },
            {
              title: "eTIMS and KES reporting",
              text: "Map the invoice lifecycle, connectivity and local-currency reports before choosing an integration route.",
              href: "/resources/etims-integration",
            },
            {
              title: "Privacy and access",
              text: "Review collection, retention and access against Kenya Data Protection Act requirements and relevant ODPC guidance.",
              href: "/cybersecurity",
            },
          ]}
        />
      </Section>
      <Section
        title="From a working problem to a working system"
        kicker="Delivery"
      >
        <Lifecycle
          steps={[
            {
              title: "Understand the work",
              text: "Walk through one real task with the people who do it.",
            },
            {
              title: "Agree a first release",
              text: "Set deliverables, responsibilities and acceptance checks together.",
            },
            {
              title: "Build and validate",
              text: "Exercise the solution with representative records and staff.",
            },
            {
              title: "Hand over",
              text: "Document ownership, train users and agree the support window.",
            },
          ]}
        />
      </Section>
      <Pricing />
      <section className="wrap section">
        <Founder />
      </section>
      <FaqSection
        faqs={[
          {
            question: "Can we start with one small change?",
            answer:
              "Yes. A service page, a booking reminder or a single operational report can be scoped as a first release.",
          },
          {
            question: "Can AptPro work with our existing IT team?",
            answer:
              "Yes. We can agree interface ownership, access, test environments and handover with your internal team or current supplier.",
          },
          {
            question: "What should we include in a quote request?",
            answer:
              "Describe the task, who uses it, current tools and any deadline. A budget range helps us propose a workable first phase.",
          },
        ]}
      />
      <End />
    </>
  );
}
