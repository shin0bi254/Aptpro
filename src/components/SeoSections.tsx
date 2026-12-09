import { absoluteUrl, siteConfig } from "@/lib/site-config";
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
const providerId = absoluteUrl("/#organization");
export function EntitySchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": ["Organization", "ProfessionalService"],
            "@id": providerId,
            name: siteConfig.businessName,
            url: absoluteUrl(),
            description: siteConfig.description,
            logo: absoluteUrl("/aptpro-logo.png"),
            email: siteConfig.contact.email,
            telephone: "+" + siteConfig.contact.whatsappNumber,
            founder: { "@type": "Person", name: "Ted Gachunu Nganga" },
            address: {
              "@type": "PostalAddress",
              addressLocality: "Nairobi",
              addressCountry: "KE",
            },
            areaServed: ["Nairobi", "Kenya"],
          },
          {
            "@type": "WebSite",
            name: siteConfig.businessName,
            url: absoluteUrl(),
            inLanguage: "en-KE",
            publisher: { "@id": providerId },
          },
        ],
      }}
    />
  );
}
export function Breadcrumbs({
  items,
}: {
  items: { label: string; href: string }[];
}) {
  const trail = [{ label: "Home", href: "/" }, ...items];
  return (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <ol>
          {trail.map((s, i) => (
            <li key={s.href}>
              {i === trail.length - 1 ? (
                <span aria-current="page">{s.label}</span>
              ) : (
                <a href={s.href}>{s.label}</a>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: s.label,
            item: absoluteUrl(s.href),
          })),
        }}
      />
    </>
  );
}
export function ServiceSchema({
  path,
  name,
  description,
  serviceType,
}: {
  path: string;
  name: string;
  description: string;
  serviceType: string;
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name,
        description,
        serviceType,
        url: absoluteUrl(path),
        provider: { "@id": providerId },
        areaServed: "Kenya",
      }}
    />
  );
}
export function FaqSection({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  return (
    <section className="wrap section faq">
      <h2>Frequently asked questions</h2>
      {faqs.map((f) => (
        <details key={f.question}>
          <summary>{f.question}</summary>
          <p>{f.answer}</p>
        </details>
      ))}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }}
      />
    </section>
  );
}
