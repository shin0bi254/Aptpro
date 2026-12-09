import { Intro, Section, Work, End } from "@/components/Commercial";
import { createRouteMetadata } from "@/lib/site-config";

export const metadata = createRouteMetadata("/projects");
export default function Page() {
  return (
    <>
      <div className="hero-band">
        <Intro
          path="/projects"
          label="Our Work"
          title="Engineering work in practice."
          text="Two examples show how AptPro approaches real operating requirements, what was implemented and where development continues."
        />
      </div>
      <Section title="Selected case studies">
        <Work />
      </Section>
      <End />
    </>
  );
}
