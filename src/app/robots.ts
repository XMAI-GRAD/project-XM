import type { MetadataRoute } from "next";
import { siteUrl } from "@/i18n/server";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: ["/auth/"] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
