import Image from "next/image";
import Link from "next/link";
import type { BreadcrumbList, CollectionPage, FAQPage, Graph } from "schema-dts";
import { ArrowLeft, ArrowUpRight, MessageCircle, ShieldCheck } from "lucide-react";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { LiveWhatsAppLink } from "@/components/providers/SitePhoneProvider";
import { CATALOG_PRODUCTS } from "@/config/catalog";
import { CATEGORY_PAGES, getCategoryPageConfig, type CategoryPageConfig } from "@/config/categories";
import { BANGALORE_HUB_LOCATIONS } from "@/config/locations";
import { isProductionDomainConfigured, siteConfig } from "@/config/seo";

export function CategoryPageView({ slug }: { slug: CategoryPageConfig["slug"] }) {
  const config = getCategoryPageConfig(slug);
  const products = CATALOG_PRODUCTS.filter((p) => p.category === config.category);
  const otherCategories = CATEGORY_PAGES.filter((c) => c.slug !== config.slug);
  const topHubs = BANGALORE_HUB_LOCATIONS.slice(0, 8);
  const baseUrl = isProductionDomainConfigured ? siteConfig.siteUrl : undefined;

  const collectionSchema: CollectionPage = {
    "@type": "CollectionPage",
    name: config.h1,
    description: config.metaDescription,
    ...(baseUrl ? { url: `${baseUrl}/${config.slug}` } : {}),
  };

  const breadcrumbSchema: BreadcrumbList = {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        ...(baseUrl ? { item: `${baseUrl}/` } : {}),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: config.label,
      },
    ],
  };

  const faqSchema: FAQPage = {
    "@type": "FAQPage",
    mainEntity: config.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const graph: Graph = {
    "@context": "https://schema.org",
    "@graph": [collectionSchema, breadcrumbSchema, faqSchema],
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
        }}
      />
      <Header />

      <main className="flex-1 bg-neutral-50/50 py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-neutral-500 sm:text-sm"
          >
            <Link href="/" className="inline-flex items-center gap-1 transition hover:text-red-600">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <span>&rsaquo;</span>
            <span className="font-bold text-red-600">{config.label}</span>
          </nav>

          <div className="mt-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold text-red-700">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{products.length} Verified Products • 30–60 Min Bangalore Delivery</span>
            </span>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
              {config.h1}
            </h1>

            <p className="mt-3 max-w-3xl text-xs leading-relaxed text-neutral-600 sm:text-sm">
              {config.intro}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {products.map((product) => {
              const detailHref = `/products/${product.slug}`;
              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-2.5 shadow-xs transition hover:border-red-400 hover:shadow-md sm:rounded-2xl"
                >
                  <div>
                    <Link
                      href={detailHref}
                      className="relative block h-36 w-full overflow-hidden rounded-lg bg-red-50/30 sm:h-44 sm:rounded-xl"
                    >
                      <span className="absolute left-2 top-2 z-10 rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
                        {product.badge}
                      </span>
                      <span className="absolute right-2 top-2 z-10 rounded-md border border-neutral-200/80 bg-white/95 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-neutral-700">
                        {product.brand}
                      </span>
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition duration-300 group-hover:scale-105"
                      />
                    </Link>

                    <div className="mt-2.5 px-1">
                      <h2 className="line-clamp-2 text-xs font-extrabold leading-snug text-neutral-900 sm:text-sm">
                        <Link href={detailHref} className="transition hover:text-red-600">
                          {product.name}
                        </Link>
                      </h2>
                      <p className="mt-0.5 truncate text-[11px] text-neutral-500">
                        {product.specs}
                      </p>
                    </div>
                  </div>

                  <div className="mt-2.5 border-t border-neutral-100 pt-2.5">
                    <div className="mb-2 flex items-center justify-between gap-2 px-1">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-sm font-extrabold text-neutral-900 sm:text-lg">
                          {product.price}
                        </span>
                        {product.originalPrice && (
                          <span className="text-[11px] font-medium text-neutral-400 line-through sm:text-xs">
                            {product.originalPrice}
                          </span>
                        )}
                      </div>
                      <Link
                        href={detailHref}
                        className="inline-flex items-center gap-0.5 rounded-md bg-red-50 px-2 py-1 text-[11px] font-bold text-red-600 transition hover:bg-red-100"
                      >
                        <span>Details</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    </div>
                    <LiveWhatsAppLink
                      message={`Hi Vape Shop Bangalore, I want to order ${product.name} (${product.price}).`}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-red-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-red-700"
                    >
                      <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">Order on WhatsApp</span>
                    </LiveWhatsAppLink>
                  </div>
                </article>
              );
            })}
          </div>

          {/* FAQs */}
          <section className="mt-10 rounded-2xl border border-neutral-200 bg-white p-6">
            <h2 className="text-lg font-extrabold text-neutral-900">
              {config.label} — Frequently Asked Questions
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {config.faqs.map((faq) => (
                <div key={faq.question} className="rounded-xl border border-neutral-100 bg-neutral-50/70 p-4">
                  <h3 className="text-sm font-bold text-neutral-900">{faq.question}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Internal Links: Other Categories & Top Bangalore Hubs */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <section className="rounded-2xl border border-neutral-200 bg-white p-6">
              <h2 className="text-base font-extrabold text-neutral-900">
                Explore Other Categories
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {otherCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/${cat.slug}`}
                    className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-bold text-neutral-800 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                  >
                    {cat.label}
                  </Link>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-neutral-200 bg-white p-6">
              <h2 className="text-base font-extrabold text-neutral-900">
                Same-Day Delivery Hubs in Bangalore
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {topHubs.map((hub) => (
                  <Link
                    key={hub.slug}
                    href={`/locations/${hub.slug}`}
                    className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-bold text-neutral-800 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                  >
                    {hub.name}
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
