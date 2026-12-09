import {
  ArrowRight,
  ArrowUpRight,
  Database,
  Workflow,
  PanelsTopLeft,
  ShieldCheck,
  ChartNoAxesCombined,
  Network,
  Inbox,
  ClipboardCheck,
  Send,
} from "lucide-react";
import { services, type Service } from "@/lib/services";
import { prices, approvedForPublication } from "@/lib/pricing";
import { FlagshipWork } from "./Portfolio";
import { serviceActions } from "@/lib/services";
import { Breadcrumbs, ServiceSchema } from "./SeoSections";
import { HeroNetwork } from "./BrandMotif";
const icons = [
  PanelsTopLeft,
  Workflow,
  Database,
  ChartNoAxesCombined,
  ShieldCheck,
  Network,
];
export function Quote({
  service,
  project,
  label,
}: {
  service?: string;
  project?: string;
  label?: string;
}) {
  const params = new URLSearchParams();
  if (service) params.set("service", service);
  if (project) params.set("project", project);
  const action = serviceActions.find((a) => a.slug === service);
  return (
    <a
      data-quote
      className="button"
      href={params.size ? "/contact?" + params : "/contact"}
    >
      {label ||
        (project ? "Discuss a similar project" : action?.label) ||
        "Get a Project Quote"}
      <ArrowUpRight size={17} />
    </a>
  );
}
export function Intro({
  path,
  label,
  title,
  text,
  parent,
}: {
  path: string;
  label: string;
  title: string;
  text: string;
  parent?: [string, string];
}) {
  return (
    <div className="wrap">
      <Breadcrumbs
        items={[
          ...(parent ? [{ label: parent[0], href: parent[1] }] : []),
          { label, href: path },
        ]}
      />
      <div className="intro">
        <p className="eyebrow">{label}</p>
        <h1>{title}</h1>
        <p className="lead">{text}</p>
      </div>
    </div>
  );
}
export function Flow({
  labels,
  caption,
}: {
  labels: readonly string[];
  caption: string;
}) {
  return (
    <figure className="flow">
      <HeroNetwork />
      <figcaption>{caption}</figcaption>
      <ol>
        {labels.map((label, i) => {
          const Icon = [Inbox, ClipboardCheck, Send][i % 3];
          return (
            <li key={label}>
              <Icon aria-hidden="true" size={22} />
              {label}
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
export function Cards({
  items,
}: {
  items: readonly { title: string; text: string; href?: string }[];
}) {
  return (
    <div className="cards">
      {items.map((i) => (
        <article key={i.title}>
          <h3>
            {i.href ? (
              <a href={i.href}>
                {i.title}
                <ArrowUpRight size={19} />
              </a>
            ) : (
              i.title
            )}
          </h3>
          <p>{i.text}</p>
        </article>
      ))}
    </div>
  );
}
export function Pillars() {
  return (
    <div className="pillars">
      {services.map((s, i) => {
        const Icon = icons[i];
        return (
          <a href={"/" + s.slug} key={s.slug}>
            <Icon size={27} />
            <h3>{s.name}</h3>
            <p>{s.headline}</p>
            <ArrowRight size={20} />
          </a>
        );
      })}
    </div>
  );
}
export function Problems() {
  return (
    <div className="rows">
      {services.map((s) => (
        <a key={s.slug} href={"/" + s.slug}>
          <strong>{s.problem}</strong>
          <span>
            {s.name} <ArrowRight size={17} />
          </span>
        </a>
      ))}
    </div>
  );
}
export function Work() {
  return <FlagshipWork />;
}
export function Section({
  title,
  children,
  kicker,
}: {
  title: string;
  children: React.ReactNode;
  kicker?: string;
}) {
  return (
    <section className="wrap section">
      {kicker && <p className="eyebrow">{kicker}</p>}
      <h2>{title}</h2>
      {children}
    </section>
  );
}
export function Pricing({ service }: { service?: string }) {
  const show =
    approvedForPublication ||
    (process.env.NODE_ENV === "development" &&
      process.env.APTPRO_PREVIEW_PRICING === "1");
  const rows = prices.filter((p) => !service || p.service === service);
  return (
    <Section
      title={show ? "Starting prices" : "What goes into your quote"}
      kicker="Project scope"
    >
      <p className="measure">
        Your quotation sets out deliverables, acceptance checks and ownership.
        Hosting, maintenance, subscriptions, messaging and API usage are costed
        separately where applicable.
      </p>
      <div className="price-list">
        {rows.map((p) => (
          <div key={p.name}>
            <strong>{p.name}</strong>
            <span>{p.scope}</span>
            {show && (
              <b>
                {p.kes
                  ? "From KES " +
                    p.kes.toLocaleString("en-KE") +
                    (p.monthly ? " per month" : " once")
                  : "Custom quotation"}
              </b>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
export function End({
  service,
  project,
  title = "What would you like to improve?",
}: {
  service?: string;
  project?: string;
  title?: string;
}) {
  return (
    <section className="wrap closing">
      <div>
        <p className="eyebrow">Discuss your project</p>
        <h2>{title}</h2>
      </div>
      <Quote service={service} project={project} />
    </section>
  );
}
export function Lifecycle({
  steps,
}: {
  steps: readonly { title: string; text: string }[];
}) {
  return (
    <ol className="lifecycle">
      {steps.map((s) => (
        <li key={s.title}>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
export function ServicePage({ service: s }: { service: Service }) {
  const path = "/" + s.slug;
  return (
    <>
      <ServiceSchema
        path={path}
        name={s.name}
        description={s.headline}
        serviceType={s.name}
      />
      <div
        className={s.slug === "cybersecurity" ? "dark hero-band" : "hero-band"}
      >
        <div className="wrap">
          <Breadcrumbs
            items={[
              { href: "/services", label: "Services" },
              { href: path, label: s.name },
            ]}
          />
          <div className="split">
            <div>
              <p className="eyebrow">Available service</p>
              <h1>{s.name}</h1>
              <p className="lead">{s.headline}</p>
              <Quote service={s.slug} />
            </div>
            <Flow labels={s.flow} caption="Illustrative workflow" />
          </div>
        </div>
      </div>
      <Section title={s.problem}>
        <p className="lead">{s.audience}</p>
        <Cards items={s.deliverables} />
      </Section>
      <Section title="How delivery works">
        <Lifecycle steps={s.stages} />
      </Section>
      {s.slug === "data-intelligence" && (
        <Section
          title="How a procurement decision model works"
          kicker="Illustrative scenario"
        >
          <p className="measure">
            A buyer compares two suppliers for 100 units. A lower unit price can
            still produce a higher landed cost once delivery is included. These
            figures are invented for this example.
          </p>
          <table className="scenario">
            <caption>Example order in Kenyan shillings</caption>
            <thead>
              <tr>
                <th scope="col">Option</th>
                <th scope="col">Unit price</th>
                <th scope="col">Delivery</th>
                <th scope="col">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Supplier A</th>
                <td>950</td>
                <td>8,000</td>
                <td>103,000</td>
              </tr>
              <tr>
                <th scope="row">Supplier B</th>
                <td>1,000</td>
                <td>1,000</td>
                <td>101,000</td>
              </tr>
            </tbody>
          </table>
          <p className="measure">
            Supplier B costs KES 2,000 less for this order. At 140 units the
            totals are equal. A decision dashboard can make that break-even
            volume visible alongside lead time and supplier risk.
          </p>
        </Section>
      )}
      <Section title="Related work">
        <div className="rows">
          {serviceActions
            .find((a) => a.slug === s.slug)
            ?.work.map(([name, href]) => (
              <a key={href} href={href}>
                <strong>{name}</strong>
                <ArrowRight size={18} />
              </a>
            ))}
        </div>
      </Section>
      <div className="wrap evidence">
        <a href={s.href}>
          {s.evidence} <ArrowRight size={18} />
        </a>
      </div>
      <Pricing service={s.slug} />
      <End
        service={s.slug}
        title={"Scope your " + s.name.toLowerCase() + " project"}
      />
    </>
  );
}
