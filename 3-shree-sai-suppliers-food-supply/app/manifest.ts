import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.contact.name, short_name: site.contact.name, description: site.seo.description,
    start_url: "/", display: "standalone", background_color: "#ffffff", theme_color: site.theme.primary,
    icons: [{ src: "/icon", sizes: "64x64", type: "image/png" }, { src: "/apple-icon", sizes: "180x180", type: "image/png" }],
  };
}
