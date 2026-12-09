import { ImageResponse } from "next/og";
import { publicRoutes } from "@/lib/site-config";
export const dynamic = "force-static";
export const dynamicParams = false;
const cards = publicRoutes.map((r) => ({
  ...r,
  slug: (r.href.slice(1).replaceAll("/", "-") || "home") + ".png",
}));
const caseColours: Record<
  string,
  { background: string; accent: string; field: string }
> = {
  "/projects/prochain-intelligence": {
    background: "#172f42",
    accent: "#f5c37c",
    field: "Procurement and supply chain",
  },
  "/projects/veterinary-systems": {
    background: "#17483f",
    accent: "#bde0cf",
    field: "Veterinary operations",
  },
  "/projects/afya360-intelligence": {
    background: "#323551",
    accent: "#e5cac6",
    field: "Pharmaceutical decision intelligence",
  },
};
export const generateStaticParams = () => cards.map(({ slug }) => ({ slug }));
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const card = cards.find((c) => c.slug === slug);
  if (!card) return new Response(null, { status: 404 });
  const theme = caseColours[card.href];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: theme?.background ?? "#102e3b",
          color: "#fff",
          padding: 68,
        }}
      >
        <div style={{ fontSize: 32, color: theme?.accent ?? "#f4cc83" }}>
          AptPro Business &amp; IT Solutions
        </div>
        <div style={{ fontSize: 68, maxWidth: 1050, lineHeight: 1.1 }}>
          {card.title}
        </div>
        <div style={{ fontSize: 25 }}>
          {theme
            ? theme.field + " · AptPro case study"
            : "Nairobi, Kenya · aptpro.co.ke"}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
