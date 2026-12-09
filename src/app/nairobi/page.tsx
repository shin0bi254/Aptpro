import { Intro, Section, Cards, End } from "@/components/Commercial";
import { createRouteMetadata } from "@/lib/site-config";

export const metadata = createRouteMetadata("/nairobi");
export default function Page() {
  return (
    <>
      <div className="hero-band">
        <Intro
          path="/nairobi"
          label="Nairobi"
          title="Technology services for Nairobi businesses."
          text="A mobile customer, a branch manager and an accounts team can all touch the same sale. We design around those handovers and the connectivity available at each location."
        />
      </div>
      <Section title="Plan around your operating sites">
        <Cards
          items={[
            {
              title: "Retail and service counters",
              text: "Match till or online orders to M-Pesa references and agree how accounts handles payments that arrive without a matching order.",
              href: "/resources/mpesa-websites",
            },
            {
              title: "Consultancies and institutions",
              text: "Define reporting periods and permissions before combining departmental assessments for an executive dashboard.",
              href: "/data-intelligence",
            },
            {
              title: "Clinics and branch offices",
              text: "Review Wi-Fi coverage, local system access and backup recovery when shared services depend on power or a single connection.",
              href: "/it-infrastructure",
            },
          ]}
        />
      </Section>
      <Section title="When should you commission custom software?">
        <p className="measure">
          Start with one handover that your current tools cannot handle. For a
          consulting firm, that might be tracing a recommendation back to an
          assessment score. For a clinic, it might be finding the right imaging
          study during a consultation. A short discovery phase can establish
          whether configuration, integration or a custom build fits.
        </p>
        <a href="/projects">
          See how the project scope differs across industries ↗
        </a>
      </Section>
      <Section title="Prepare for a Nairobi scoping session">
        <p className="measure">
          List the sites involved, the tools staff already use and the task that
          causes delays. Discovery can begin remotely. Where a site survey is
          needed, agree access, dates and travel costs as part of the quote.
        </p>
      </Section>
      <End />
    </>
  );
}
