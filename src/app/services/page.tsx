import { Intro, Section, Pillars, End } from "@/components/Commercial";
import { createRouteMetadata } from "@/lib/site-config";

export const metadata = createRouteMetadata("/services");
export default function Page() {
  return (
    <>
      <div className="hero-band">
        <Intro
          path="/services"
          label="Services"
          title="Find the right starting point."
          text="Start with a website or a recurring task. Bring us in for a wider engagement when the work spans systems, data and infrastructure."
        />
      </div>
      <Section title="Our services">
        <Pillars />
      </Section>
      <End />
    </>
  );
}
