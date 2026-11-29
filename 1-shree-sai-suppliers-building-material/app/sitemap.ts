import type { MetadataRoute } from "next";
import { nav } from "@/lib/site";
import { BASE } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...nav.map((n) => n.href), "/terms-and-conditions", "/privacy-policy"];
  return paths.map((p) => ({
    url: p === "/" ? BASE : `${BASE}${p}`,
    lastModified: new Date(),
    changeFrequency: p === "/" ? "weekly" : "monthly",
    priority: p === "/" ? 1 : p === "/contact" ? 0.9 : p.includes("terms") || p.includes("privacy") ? 0.3 : 0.7,
  }));
}
