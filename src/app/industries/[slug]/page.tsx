import { notFound } from "next/navigation";
import { industries } from "@/lib/seo-content";
import { createRouteMetadata } from "@/lib/site-config";
import { Cards, Intro, Section, End } from "@/components/Commercial";
export const dynamicParams = false;
export const generateStaticParams = () =>
  industries.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = industries.find((entry) => entry.slug === slug);
  if (!page) notFound();
  return createRouteMetadata(`/industries/${page.slug}`);
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const a = industries.find((a) => a.slug === slug);
  if (!a) notFound();
  const matches = {
    veterinary: "erp-systems",
    "property-management": "automation",
    "professional-services": "data-intelligence",
    "energy-solar": "website-design",
    smes: "website-design",
  };
  return (
    <>
      <div className="hero-band">
        <Intro
          path={"/industries/" + slug}
          parent={["Industries", "/industries"]}
          label={a.label}
          title={a.title}
          text={a.challenge}
        />
      </div>
      <Section title="Where technology can help">
        <Cards items={a.blocks} />
      </Section>
      <Section title="Before implementation">
        <Cards items={a.planning} />
      </Section>
      <div className="wrap evidence">
        <a href={"/" + matches[a.slug]}>Explore the related service ↗</a>
      </div>
      <End service={matches[a.slug]} />
    </>
  );
}
