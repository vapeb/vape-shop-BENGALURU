import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/config/blog";
import { CATALOG_PRODUCTS } from "@/config/catalog";
import { CATEGORY_PAGES } from "@/config/categories";
import { BANGALORE_HUB_LOCATIONS } from "@/config/locations";
import { isProductionDomainConfigured, siteConfig } from "@/config/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isProductionDomainConfigured) {
    return [];
  }

  const lastModified = new Date();

  return [
    {
      url: siteConfig.siteUrl,
      lastModified,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${siteConfig.siteUrl}/locations`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.siteUrl}/blog`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.siteUrl}/contact`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.siteUrl}/privacy-policy`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${siteConfig.siteUrl}/terms-and-conditions`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${siteConfig.siteUrl}/shipping-policy`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${siteConfig.siteUrl}/refund-policy`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    ...CATEGORY_PAGES.map((cat) => ({
      url: `${siteConfig.siteUrl}/${cat.slug}`,
      lastModified,
      changeFrequency: "daily" as const,
      priority: 0.9,
    })),
    ...CATALOG_PRODUCTS.map((product) => ({
      url: `${siteConfig.siteUrl}/products/${product.slug}`,
      lastModified,
      changeFrequency: "daily" as const,
      priority: 0.9,
    })),
    ...BLOG_POSTS.map((post) => ({
      url: `${siteConfig.siteUrl}/blog/${post.slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    ...BANGALORE_HUB_LOCATIONS.map((hub) => ({
      url: `${siteConfig.siteUrl}/locations/${hub.slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
  ];
}
