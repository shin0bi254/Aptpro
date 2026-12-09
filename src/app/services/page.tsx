import { Cards, End, Intro, Section } from "@/components/Commercial";
import { createRouteMetadata } from "@/lib/site-config";
import { services } from "@/lib/services";
export const metadata = createRouteMetadata("/services");
const groups = [
  {
    title: "Digital Business Solutions",
    description:
      "Start with the buying journey. Make your services easy to find, capture an enquiry and follow up from the tools your team already uses.",
    slugs: ["website-design", "automation"],
  },
  {
    title: "Enterprise Business Systems",
    description:
      "Connect the systems behind a sale, stock movement or management report. Give operators, finance teams and decision-makers a shared record they can trust.",
    slugs: ["erp-systems", "data-intelligence"],
  },
  {
    title: "Strategic Intelligence and Technology Assurance",
    description:
      "Commission a decision model, review the controls that protect your organisation or plan infrastructure that can recover when a service fails.",
    slugs: ["data-intelligence", "cybersecurity", "it-infrastructure"],
  },
];
export default function Page() {
  return (
    <>
      <div className="hero-band">
        <Intro
          path="/services"
          label="Services"
          title="Start with the work you need to improve."
          text="AptPro designs, builds, secures and improves business systems for Kenyan SMEs, consulting firms and institutions. Choose an entry point that fits your next decision."
        />
      </div>
      {groups.map((g) => (
        <Section key={g.title} title={g.title}>
          <p className="measure">{g.description}</p>
          <Cards
            items={g.slugs.map((slug) => {
              const s = services.find((s) => s.slug === slug)!;
              return { title: s.name, text: s.headline, href: "/" + s.slug };
            })}
          />
        </Section>
      ))}
      <End />
    </>
  );
}
