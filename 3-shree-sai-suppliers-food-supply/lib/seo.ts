import type { Metadata } from "next";
import { site } from "./site";

export const BASE = (process.env.NEXT_PUBLIC_SITE_URL || site.domain).replace(/\/$/, "");
export const OG = [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.contact.name }];

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title: `${title} | ${site.contact.name}`, description, url: path, siteName: site.contact.name, locale: "en_IN", type: "website", images: OG },
  };
}
