import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { BlogCatalog } from "@/components/sections/BlogCatalog";
import { isProductionDomainConfigured, siteConfig } from "@/config/seo";

export const metadata: Metadata = {
  title: "Vape Blog — Guides & Bangalore Delivery Tips | Vape Shop Bangalore",
  description:
    "Buying guides, device reviews, e-liquid tips, and same-day Bangalore vape delivery advice from Vape Shop Bangalore.",
  ...(isProductionDomainConfigured
    ? {
        alternates: {
          canonical: "/blog",
        },
      }
    : {}),
  openGraph: {
    title: "Vape Blog — Guides & Bangalore Delivery Tips | Vape Shop Bangalore",
    description:
      "20 curated buying guides, device reviews, and Bengaluru delivery tips.",
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.brandName,
  },
};

export default function BlogPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      <Header />

      <main className="flex-1 bg-neutral-50/50 py-8 sm:py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-neutral-500 sm:text-sm"
          >
            <Link href="/" className="transition hover:text-red-600">
              Home
            </Link>
            <span>/</span>
            <span className="font-semibold text-neutral-900">Blog</span>
          </nav>

          {/* Header */}
          <div className="mt-5">
            <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
              Vape <span className="text-red-600">Blog</span>
            </h1>
            <p className="mt-2 text-xs text-neutral-600 sm:text-sm">
              Buying guides, brand comparisons and Bangalore delivery advice.
            </p>
          </div>

          <BlogCatalog />
        </div>
      </main>

      <Footer />
    </div>
  );
}
