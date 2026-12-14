import { notFound } from "next/navigation";
import { articles } from "@/lib/editorial";
import { JsonLd } from "@/components/SeoSections";
import {
  absoluteUrl,
  createRouteMetadata,
  siteConfig,
} from "@/lib/site-config";
import { Intro, Section, End } from "@/components/Commercial";
export const dynamicParams = false;
export const generateStaticParams = () =>
  articles.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = articles.find((entry) => entry.slug === slug);
  if (!page) notFound();
  return createRouteMetadata(`/resources/${page.slug}`);
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const a = articles.find((a) => a.slug === slug);
  if (!a) notFound();

  return (
    <>
      <div className="hero-band">
        <Intro
          path={"/resources/" + slug}
          parent={["Resources", "/resources"]}
          label={"Buyer guide"}
          title={a.title}
          text={a.description}
        />
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          description: a.description,
          inLanguage: "en-KE",
          mainEntityOfPage: absoluteUrl("/resources/" + slug),
          image: absoluteUrl("/social/resources-" + slug + ".png"),
          author: {
            "@type": "Organization",
            name: siteConfig.businessName,
            "@id": absoluteUrl("/#organization"),
          },
        }}
      />
      <article className="reader">
        {a.sections.map((s) => (
          <Section key={s.title} title={s.title}>
            <p>{s.text}</p>
          </Section>
        ))}
        {a.url && (
          <p>
            <a href={a.url}>{a.source} ↗</a>
          </p>
        )}
      </article>
      <End service={a.service} />
    </>
  );
}
