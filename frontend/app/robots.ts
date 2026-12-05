import type { MetadataRoute } from "next";
import { isProductionDomainConfigured, siteConfig } from "@/config/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    ...(isProductionDomainConfigured
      ? { sitemap: `${siteConfig.siteUrl}/sitemap.xml` }
      : {}),
  };
}
