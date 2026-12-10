import type { Metadata } from "next";
import { CategoryPageView } from "@/components/sections/CategoryPageView";
import { getCategoryPageConfig } from "@/config/categories";
import { isProductionDomainConfigured, siteConfig } from "@/config/seo";

const cfg = getCategoryPageConfig("pod-kits");

export const metadata: Metadata = {
  title: cfg.metaTitle,
  description: cfg.metaDescription,
  ...(isProductionDomainConfigured ? { alternates: { canonical: `/${cfg.slug}` } } : {}),
  openGraph: {
    title: cfg.metaTitle,
    description: cfg.metaDescription,
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.brandName,
  },
};

export default function PodKitsPage() {
  return <CategoryPageView slug="pod-kits" />;
}
