import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import "./globals.css";
import { site } from "@/lib/site";
import { BASE, OG } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AddressBar from "@/components/AddressBar";
import FloatingButtons from "@/components/FloatingButtons";
import EnquiryProvider from "@/components/EnquiryProvider";
import { underMaintenance } from "@/lib/preview";

const c = site.contact;
export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: { default: site.seo.title, template: `%s | ${c.name}` },
  description: site.seo.description,
  keywords: site.seo.keywords,
  applicationName: c.name,
  authors: [{ name: c.name }],
  alternates: { canonical: "/" },
  openGraph: { title: site.seo.title, description: site.seo.description, url: "/", siteName: c.name, locale: "en_IN", type: "website", images: OG },
  twitter: { card: "summary_large_image", title: site.seo.title, description: site.seo.description, images: ["/opengraph-image"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: true },
};
export const viewport: Viewport = { themeColor: site.theme.primary, width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const t = site.theme;
  const vars = { "--primary": t.primary, "--accent": t.accent, "--soft": t.soft, "--head": t.head } as CSSProperties;
  const ld = {
    "@context": "https://schema.org", "@type": "LocalBusiness", name: c.name, description: site.seo.description, url: BASE,
    image: `${BASE}/opengraph-image`, telephone: `+91${c.phones[0].number}`, email: c.email || undefined, areaServed: site.area,
    address: { "@type": "PostalAddress", streetAddress: c.address, addressCountry: "IN" },
    hasOfferCatalog: { "@type": "OfferCatalog", name: site.list.title, itemListElement: site.list.items.map((i) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: i.title, description: i.desc } })) },
  };
  if (underMaintenance) {
    return (
      <html lang="en">
        <body style={vars} className="grid min-h-screen place-items-center bg-[#f3efe6] px-6 text-center text-[#E65100]">
          <p className="font-head text-3xl font-black uppercase tracking-wide sm:text-5xl">Under maintenance</p>
        </body>
      </html>
    );
  }
  return (
    <html lang="en">
      <body style={vars}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <a href="#main" className="sr-only z-[70] rounded bg-accent px-4 py-2 font-bold text-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
        <EnquiryProvider>
          <Navbar />
          <main id="main">{children}</main>
          <AddressBar />
          <Footer />
          <FloatingButtons />
        </EnquiryProvider>
      </body>
    </html>
  );
}
