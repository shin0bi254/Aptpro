import { type ProjectStudy } from "@/lib/case-studies";
import { services } from "@/lib/services";
import { Breadcrumbs } from "./SeoSections";
import { ProjectVisual } from "./Portfolio";
import { Cards, End, Quote, Section } from "./Commercial";
export function CaseStudy({ study: c }: { study: ProjectStudy }) {
  const path = "/projects/" + c.slug;
  const service = services.find((s) => s.slug === c.service)!;
  return (
    <>
      <div className="hero-band">
        <div className="wrap">
          <Breadcrumbs
            items={[
              { href: "/projects", label: "Our Work" },
              { href: path, label: c.title },
            ]}
          />
          <div className="split case-lede">
            <div>
              <p className="eyebrow">{c.sector}</p>
              <h1>{c.title}</h1>
              <p className="lead">{c.context}</p>
              <p className="delivery-status">{c.status}</p>
              <Quote service={c.service} project={c.slug} />
            </div>
            <ProjectVisual study={c} />
          </div>
        </div>
      </div>
      <Section title="The operating challenge">
        <p className="lead">{c.challenge}</p>
        <p className="measure">{c.solution}</p>
      </Section>
      <Section title="What the system covers">
        <Cards items={c.capabilities} />
      </Section>
      <div className="wrap editorial case-copy">
        <div>
          <h2>Implementation &amp; architecture</h2>
          <p>{c.implementation}</p>
        </div>
        <div>
          <h2>Delivery status</h2>
          <p>{c.outcome}</p>
          <a href={"/" + c.service}>Explore {service.name} ↗</a>
        </div>
      </div>
      <End
        service={c.service}
        project={c.slug}
        title="Discuss a similar project"
      />
    </>
  );
}
