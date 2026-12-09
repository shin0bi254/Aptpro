import { Intro, Section, Cards, End } from "@/components/Commercial";
import { createRouteMetadata } from "@/lib/site-config";
import { industryRoutes } from "@/lib/industry-routes";
export const metadata = createRouteMetadata("/industries");
export default function Page() {
  return (
    <>
      <div className="hero-band">
        <Intro
          path="/industries"
          label="Industries"
          title="Technology shaped around the work."
          text="Choose your industry to explore operating requirements, handovers and a practical first project."
        />
      </div>
      <Section title="Explore an industry">
        <Cards
          items={industryRoutes.map((i) => ({
            title: i.label,
            text: i.description,
            href: "/industries/" + i.slug,
          }))}
        />
      </Section>
      <End />
    </>
  );
}
