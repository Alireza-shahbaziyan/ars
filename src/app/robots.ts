import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/** Allow indexing of all public portfolio pages. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
