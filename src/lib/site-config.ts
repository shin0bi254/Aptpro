import type { Metadata } from "next";
import { services } from "./services";
import { articles, caseStudies } from "./editorial";
import { industryRoutes } from "./industry-routes";

export const siteConfig = {
  businessName: "AptPro Business & IT Solutions",
  shortName: "AptPro",
  canonicalOrigin: "https://aptpro.co.ke",
  description:
    "A Nairobi technology consultancy that designs, builds, secures and improves business systems.",
  contact: {
    email: "info@aptpro.co.ke",
    phoneNumber: "0721494510",
    whatsappNumber: "254721494510",
    location: "Nairobi, Kenya",
  },
};
const mainRoutes = [
  [
    "/",
    "Home",
    "Technology consultancy for Kenyan businesses",
    "AptPro designs websites, automates business processes and builds secure business systems for Kenyan SMEs, consulting firms and institutions.",
  ],
  [
    "/services",
    "Services",
    "Business technology and IT services in Kenya",
    "Explore six engineering services, from a first business website to custom decision intelligence, secure infrastructure and managed support.",
  ],
  [
    "/solutions",
    "Solutions",
    "Solutions to everyday business system problems",
    "Find a practical starting point for missed enquiries, disconnected stock records, delayed management reporting and recurring IT faults.",
  ],
  [
    "/projects",
    "Our Work",
    "AptPro projects in enterprise software and decision intelligence",
    "See how AptPro approaches procurement analytics, veterinary systems, pharmaceutical decision intelligence and digital commerce. Explore each project's delivery status.",
  ],
  [
    "/industries",
    "Industries",
    "Business technology by industry in Kenya",
    "Explore veterinary operations, property management, consulting, energy and SME workflows with a service scope for each.",
  ],
  [
    "/about",
    "About",
    "Meet Ted Gachunu Nganga, founder of AptPro",
    "Meet the Nairobi cybersecurity engineer and software developer behind AptPro Business & IT Solutions and learn how he approaches business systems.",
  ],
  [
    "/contact",
    "Contact",
    "Request a technology project quote in Kenya",
    "Tell AptPro about your organisation, budget and project. Request a scoped quotation or discuss your requirements by email or WhatsApp.",
  ],
  [
    "/nairobi",
    "Nairobi",
    "Custom software development and IT consulting in Nairobi",
    "Plan mobile enquiries, branch connectivity, payment reconciliation and phased systems delivery with a Nairobi-based technology consultancy.",
  ],
  [
    "/resources",
    "Resources",
    "Practical technology guides for Kenyan businesses",
    "Read buyer guides on ERP selection, M-Pesa checkout, eTIMS integration, WhatsApp workflow design and SME security.",
  ],
  [
    "/labs",
    "Labs",
    "AptPro Labs and defensive engineering research",
    "Explore NETAFANDE endpoint research, defensive utilities and early-stage engineering concepts.",
  ],
  [
    "/labs/netafande",
    "NETAFANDE",
    "NETAFANDE endpoint security research",
    "A research project exploring endpoint visibility, analyst review and controlled response workflows.",
  ],
  [
    "/labs/defensive-engineering",
    "Defensive engineering",
    "Defensive security engineering research",
    "Explore document triage, file integrity and simulated transaction analysis as separate defensive research directions.",
  ],
];
export const publicRoutes = [
  ...mainRoutes.map(([href, label, title, description]) => ({
    href,
    label,
    title,
    description,
  })),
  ...services.map((s) => ({
    href: "/" + s.slug,
    label: s.name,
    title: s.name + " in Kenya",
    description: s.headline + " " + s.audience,
  })),
  ...industryRoutes.map((i) => ({ ...i, href: "/industries/" + i.slug })),
  ...articles.map((a) => ({
    href: "/resources/" + a.slug,
    label: a.title,
    title: a.title,
    description: a.description,
  })),
  ...caseStudies.map((c) => ({
    href: "/projects/" + c.slug,
    label: c.sector,
    title: c.title,
    description: c.context,
  })),
].map((r) => ({
  ...r,
  changeFrequency: "monthly" as const,
  priority: r.href === "/" ? 1 : 0.8,
}));
export function absoluteUrl(path = "/") {
  return siteConfig.canonicalOrigin + (path === "/" ? "" : path);
}
export function createRouteMetadata(path: string): Metadata {
  const page = publicRoutes.find((p) => p.href === path);
  if (!page) throw new Error("Missing metadata for " + path);
  const { title, description } = page;
  const image = absoluteUrl(
    "/social/" + (path.slice(1).replaceAll("/", "-") || "home") + ".png",
  );
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type:
        path.startsWith("/resources/") || path.startsWith("/projects/")
          ? "article"
          : "website",
      title,
      description,
      siteName: siteConfig.businessName,
      locale: "en_KE",
      url: absoluteUrl(path),
      images: [
        { url: image, width: 1200, height: 630, alt: title + " | AptPro" },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
export const getWhatsAppUrl = () =>
  "https://wa.me/" + siteConfig.contact.whatsappNumber;
export const getMailToUrl = () => "mailto:" + siteConfig.contact.email;
export const getPhoneUrl = () => "tel:+" + siteConfig.contact.whatsappNumber;
