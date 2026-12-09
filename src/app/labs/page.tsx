import { Intro, Section, Cards } from "@/components/Commercial";
import { createRouteMetadata } from "@/lib/site-config";

export const metadata = createRouteMetadata("/labs");
export default function Page() {
  return (
    <>
      <div className="dark hero-band">
        <Intro
          path="/labs"
          label="Labs"
          title="Defensive engineering research."
          text="AptPro Labs explores how analysts interpret endpoint signals, review suspicious files and make operational decisions with limited data."
        />
      </div>
      <Section title="Research projects">
        <Cards
          items={[
            {
              title: "NETAFANDE",
              text: "Endpoint visibility and analyst-led response workflows in development.",
              href: "/labs/netafande",
            },
            {
              title: "Defensive engineering",
              text: "Research into document triage, file integrity and simulated transaction monitoring.",
              href: "/labs/defensive-engineering",
            },
          ]}
        />
      </Section>
      <Section title="Concept archive">
        <p className="measure">
          Earlier design work explored a pet-food catalogue with WhatsApp
          ordering and solar-powered farm CCTV. Both remain planning concepts.
        </p>
      </Section>
    </>
  );
}
