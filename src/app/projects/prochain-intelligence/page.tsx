import { CaseStudy } from "@/components/CaseStudy";
import { caseStudies } from "@/lib/case-studies";
import { createRouteMetadata } from "@/lib/site-config";
export const metadata = createRouteMetadata("/projects/prochain-intelligence");
export default function Page() {
  return <CaseStudy study={caseStudies[0]} />;
}
