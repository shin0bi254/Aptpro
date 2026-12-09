import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { EntitySchema } from "@/components/SeoSections";
import { Footer, SiteHeader } from "@/components/SiteChrome";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.canonicalOrigin),
  title: { default: siteConfig.businessName, template: "%s | AptPro" },
  description: siteConfig.description,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-KE">
      <body>
        <EntitySchema />
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
