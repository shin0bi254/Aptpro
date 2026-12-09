import Image from "next/image";
import {
  ArrowUpRight,
  Database,
  FileCheck2,
  Monitor,
  Layers3,
  ScanLine,
} from "lucide-react";
import { caseStudies, type ProjectStudy } from "@/lib/case-studies";
import "./portfolio.css";
export function ProjectVisual({ study }: { study: ProjectStudy }) {
  const { slug } = study;
  if (slug === "afya360-intelligence")
    return (
      <figure className="case-visual pharma">
        <figcaption>AFYA360 · demonstration interface</figcaption>
        <Image
          unoptimized
          src="/afya360-scenario-controls.png"
          width={469}
          height={277}
          alt="AFYA360 demonstration controls for import reduction, manufacturer utilisation and treatment coverage"
        />
        <small>Scenario inputs from the working MVP</small>
      </figure>
    );
  if (slug === "prochain-intelligence")
    return (
      <figure className="case-visual ledger">
        <figcaption>Consulting assessment · illustrative model</figcaption>
        <div className="ledger-paper">
          <strong>Procurement review</strong>
          <dl>
            {[
              ["Evidence", "Supplier records"],
              ["Finding", "Concentrated spend"],
              ["Decision", "Compare sourcing options"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <small>From a source record to a management decision</small>
      </figure>
    );
  const clinical = slug === "veterinary-systems";
  return (
    <figure className={"case-visual " + (clinical ? "clinical" : "solar")}>
      <figcaption>
        {clinical ? "Imaging infrastructure" : "Service website"} · illustration
      </figcaption>
      <div className="case-path">
        {(clinical
          ? [
              [ScanLine, "DICOM study"],
              [Database, "Orthanc PACS"],
              [Monitor, "Clinical workstation"],
            ]
          : [
              [Layers3, "Service catalogue"],
              [Monitor, "Buyer enquiry"],
              [FileCheck2, "Site survey"],
            ]
        ).map(([icon, label]) => {
          const Icon = icon as typeof Monitor;
          return (
            <div key={String(label)}>
              <Icon aria-hidden="true" />
              <span>{String(label)}</span>
            </div>
          );
        })}
      </div>
      <small>
        {clinical
          ? "Local storage and retrieval"
          : "Solar installation enquiries"}
      </small>
    </figure>
  );
}
export function FlagshipWork() {
  return (
    <div className="flagship-work">
      <nav aria-label="Flagship projects" className="project-index">
        {caseStudies.slice(0, 3).map((p) => (
          <a key={p.slug} href={"/projects/" + p.slug}>
            {p.title} ↗
          </a>
        ))}
      </nav>
      {caseStudies.slice(0, 3).map((c) => (
        <article className="project-feature" key={c.slug}>
          <ProjectVisual study={c} />
          <div>
            <p className="eyebrow">{c.sector}</p>
            <h3>
              <a href={"/projects/" + c.slug}>{c.title}</a>
            </h3>
            <p>{c.context}</p>
            <p className="delivery-status">{c.status}</p>
            <a className="text-link" href={"/projects/" + c.slug}>
              Read the case study <ArrowUpRight size={16} />
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
export function AdditionalWork() {
  return (
    <section id="additional-projects" className="wrap section">
      <p className="eyebrow">Further work</p>
      <h2>Websites, operations and research</h2>
      <div className="rows">
        {[
          [
            "Tesni Energies",
            "Implemented website support",
            "/projects/service-website",
          ],
          ["NETAFANDE", "Endpoint security research", "/labs/netafande"],
          [
            "QR phishing and endpoint monitoring",
            "Defensive prototypes",
            "/labs/defensive-engineering",
          ],
          ["Catalogue ordering and farm CCTV", "Planning concepts", "/labs"],
        ].map(([label, status, href]) => (
          <a key={href} href={href}>
            <strong>{label}</strong>
            <span>{status} ↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function HomeProjectHighlights() {
  const flagship = caseStudies[0];
  return (
    <div className="highlight-wrap">
      <ProjectVisual study={flagship} />
      <div className="highlight-links">
        {caseStudies.slice(0, 3).map((p) => (
          <a href={"/projects/" + p.slug} key={p.slug}>
            <small>{p.sector}</small>
            <h3>
              {p.title} <ArrowUpRight size={18} />
            </h3>
            <span>{p.status}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
