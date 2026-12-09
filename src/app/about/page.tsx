import { Intro, Section, End } from "@/components/Commercial";
import { createRouteMetadata } from "@/lib/site-config";
import { FounderPhotograph } from "@/components/Founder";
export const metadata = createRouteMetadata("/about");
export default function Page() {
  return (
    <>
      <div className="hero-band">
        <Intro
          path="/about"
          label="About"
          title="A consultancy built around the people who run the system."
          text="AptPro Business & IT Solutions designs, builds, secures and improves business systems from Nairobi, Kenya."
        />
      </div>
      <Section title="Ted Gachunu Nganga">
        <FounderPhotograph />
        <p className="lead">
          Founder, cybersecurity engineer, software developer and technology
          implementation specialist.
        </p>
        <p className="measure">
          In his work at NASCAH Veterinary Hospital, Ted has supported the
          imaging systems and day-to-day IT operations that clinical teams
          depend on. That experience shapes how he approaches software: trace a
          real handover, understand who needs access and agree how people will
          work when a system is unavailable.
        </p>
        <p className="measure">
          His work on Prochain Intelligence brings the same discipline to
          procurement consulting, connecting assessment evidence to financial
          models and management review. AFYA360 explores how analysts can test
          pharmaceutical supply assumptions before presenting an investment or
          procurement scenario.
        </p>
      </Section>
      <Section title="Why AptPro exists">
        <p className="measure">
          A customer can send an enquiry in seconds. Inside the business,
          someone still has to check stock, approve a quotation, confirm payment
          and account for the sale. AptPro helps organisations connect those
          steps, whether the first change is a better website or a new business
          system.
        </p>
        <a href="/projects">Explore implementation work ↗</a>
      </Section>
      <End />
    </>
  );
}
