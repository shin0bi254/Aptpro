import { industries } from "./seo-content";
export const industryRoutes = industries.map(
  ({ slug, label, title, description }) => ({
    slug,
    label,
    title,
    description,
  }),
);
