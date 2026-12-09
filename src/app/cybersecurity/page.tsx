import { ServicePage } from "@/components/Commercial";
import { services } from "@/lib/services";
import { createRouteMetadata } from "@/lib/site-config";
export const metadata = createRouteMetadata("/cybersecurity");
export default function Page() {
  return <ServicePage service={services[4]} />;
}
