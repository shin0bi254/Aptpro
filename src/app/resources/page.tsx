import { Intro, Section, Cards } from "@/components/Commercial";
import { createRouteMetadata } from "@/lib/site-config";
import { articles } from "@/lib/editorial";
export const metadata = createRouteMetadata("/resources");
export default function Page() {
  return (
    <>
      <div className="hero-band">
        <Intro
          path="/resources"
          label="Resources"
          title="Practical guides for technology buyers."
          text="Use these guides to prepare a brief, compare implementation options and ask better questions before committing to a system."
        />
      </div>
      <Section title="Business technology guides">
        <Cards
          items={articles.map((a) => ({
            title: a.title,
            text: a.description,
            href: "/resources/" + a.slug,
          }))}
        />
      </Section>
    </>
  );
}
