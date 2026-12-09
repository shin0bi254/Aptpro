import { Intro, Section, Flow } from "@/components/Commercial";
import { createRouteMetadata } from "@/lib/site-config";

export const metadata = createRouteMetadata("/labs/netafande");
export default function Page() {
  return (
    <>
      <div className="dark hero-band">
        <Intro
          path="/labs/netafande"
          label="NETAFANDE"
          title="Endpoint visibility for the investigating analyst."
          text="NETAFANDE is an in-development security engineering project. It explores how endpoint events can be collected, grouped and reviewed before an analyst authorises a response."
        />
      </div>
      <Section title="Research workflow">
        <Flow
          caption="Research illustration"
          labels={["Endpoint event", "Analyst review", "Controlled response"]}
        />
        <p className="measure">
          The research considers the information an analyst needs to assess an
          alert and record a decision. Product availability, customer deployment
          and measured detection performance have yet to be established.
        </p>
        <a href="/labs/defensive-engineering">
          Explore related defensive research ↗
        </a>
      </Section>
    </>
  );
}
