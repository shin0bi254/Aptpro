import { Intro, Section, Problems, Cards, End } from "@/components/Commercial";
import { createRouteMetadata } from "@/lib/site-config";

export const metadata = createRouteMetadata("/solutions");
export default function Page() {
  return (
    <>
      <div className="hero-band">
        <Intro
          path="/solutions"
          label="Solutions"
          title="Start with the problem your team sees."
          text="A missing payment reference, an unanswered enquiry or a late report can point to a specific change. Choose the problem closest to yours."
        />
      </div>
      <Section title="Find a matching service">
        <Problems />
      </Section>
      <Section title="Decide what to change first">
        <Cards
          items={[
            {
              title: "Trace the delay",
              text: "Ask two people on either side of the handover to follow the same transaction.",
            },
            {
              title: "Check the smallest change",
              text: "Try a routing rule, a shared reference or a clearer approval step before replacing a system.",
            },
            {
              title: "Choose an acceptance check",
              text: "Write down what staff should be able to complete independently at handover.",
            },
          ]}
        />
      </Section>
      <End />
    </>
  );
}
