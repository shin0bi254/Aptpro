import { Intro, Section, Cards } from "@/components/Commercial";
import { createRouteMetadata } from "@/lib/site-config";

export const metadata = createRouteMetadata("/labs/defensive-engineering");
export default function Page() {
  return (
    <>
      <div className="dark hero-band">
        <Intro
          path="/labs/defensive-engineering"
          label="Defensive engineering"
          title="Tools for reviewing security signals."
          text="These research utilities explore narrow defensive tasks in authorised environments."
        />
      </div>
      <Section title="Defensive prototypes">
        <Cards
          items={[
            {
              title: "QR phishing detection",
              text: "A research utility inspects the destination encoded in a QR code so a reviewer can assess the link before opening it.",
            },
            {
              title: "Infostealer behavioural monitoring",
              text: "An endpoint research utility brings suspicious activity to an analyst’s attention for review. Analysts still need context to interpret a signal.",
            },
            {
              title: "Document triage",
              text: "Inspect document structure and flag unusual embedded content for an analyst to review.",
            },
            {
              title: "File integrity",
              text: "Compare file hashes against an agreed baseline and investigate unexpected changes.",
            },
            {
              title: "Transaction anomaly analysis",
              text: "Use simulated transaction patterns to explore alert prioritisation. The work uses demonstration data.",
            },
          ]}
        />
        <a href="/cybersecurity">View commercial security assessments ↗</a>
      </Section>
    </>
  );
}
