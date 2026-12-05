import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/config/blog";
import { CATALOG_PRODUCTS } from "@/config/catalog";
import { isProductionDomainConfigured, siteConfig } from "@/config/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isProductionDomainConfigured) {
    return [];
  }

  return [
    {
      url: `${siteConfig.siteUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.siteUrl}/locations`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.siteUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.siteUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...CATALOG_PRODUCTS.map((product) => ({
      url: `${siteConfig.siteUrl}/products/${product.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...BLOG_POSTS.map((post) => ({
      url: `${siteConfig.siteUrl}/blog/${post.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
