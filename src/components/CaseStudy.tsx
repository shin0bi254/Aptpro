import { caseStudies } from "@/lib/editorial";
import { Intro, End, Flow, Section } from "./Commercial";
export function CaseStudy({
  study: c,
}: {
  study: (typeof caseStudies)[number];
}) {
  return (
    <>
      <div className="hero-band">
        <Intro
          path={"/projects/" + c.slug}
          parent={["Our Work", "/projects"]}
          label={c.sector}
          title={c.title}
          text={c.context}
        />
      </div>
      <div className="wrap editorial">
        <aside>
          <strong>{c.status}</strong>
          <Flow labels={c.flow} caption="Workflow illustration" />
        </aside>
        <div>
          {[
            ["The challenge", c.challenge],
            ["The solution", c.solution],
            ["Technical implementation", c.implementation],
            ["Delivery status and outcomes", c.outcome],
          ].map(([heading, text]) => (
            <Section key={heading} title={heading}>
              <p>{text}</p>
            </Section>
          ))}
        </div>
      </div>
      <End service={c.service} />
    </>
  );
}
