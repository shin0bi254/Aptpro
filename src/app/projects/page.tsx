import { Intro, End, Section, Work } from "@/components/Commercial";
import { AdditionalWork } from "@/components/Portfolio";
import { createRouteMetadata } from "@/lib/site-config";
export const metadata = createRouteMetadata("/projects");
export default function Page() {
  return (
    <>
      <div className="hero-band">
        <Intro
          path="/projects"
          label="Our Work"
          title="Technology built for real business challenges."
          text="Explore how a consulting engagement, a clinical imaging study and a pharmaceutical supply scenario become working software. Each case explains the people, the engineering and the delivery status."
        />
      </div>
      <Section title="Selected case studies">
        <Work />
      </Section>
      <AdditionalWork />
      <End />
    </>
  );
}
