import { CaseStudy } from "@/components/CaseStudy";
import { caseStudies } from "@/lib/editorial";
import { createRouteMetadata } from "@/lib/site-config";
export const metadata = createRouteMetadata("/projects/service-website");
export default function Page() {
  return <CaseStudy study={caseStudies[1]} />;
}
