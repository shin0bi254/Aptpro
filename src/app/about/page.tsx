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
          Founder, cybersecurity engineer and software developer.
        </p>
        <p className="measure">
          Ted works across software development, cybersecurity, business systems
          implementation and IT operations. His engineering experience spans
          clinical workflows, imaging infrastructure, WordPress support and the
          devices and networks staff rely on each day.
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
