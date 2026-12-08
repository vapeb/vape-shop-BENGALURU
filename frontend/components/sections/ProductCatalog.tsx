"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Search, ShieldCheck } from "lucide-react";
import {
  CATALOG_PRODUCTS,
  CATEGORIES,
  type ProductCategory,
} from "@/config/catalog";
import { useSitePhone } from "@/components/providers/SitePhoneProvider";

export function ProductCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>("All");
  const [query, setQuery] = useState<string>("");
  const { buildWhatsAppUrl } = useSitePhone();

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return CATALOG_PRODUCTS.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch =
        !normalized ||
        item.name.toLowerCase().includes(normalized) ||
        item.brand.toLowerCase().includes(normalized) ||
        item.specs.toLowerCase().includes(normalized) ||
        item.price.toLowerCase().includes(normalized);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, query]);

  return (
    <section id="products" className="bg-neutral-50/60 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600">
              <span className="h-2 w-2 rounded-full bg-red-600" aria-hidden="true" />
              <span>Verified 100% Authentic Catalog</span>
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl">
              Trending Devices &amp; Flavors
            </h2>
            <p className="mt-1 text-sm text-neutral-600">
              Showing {CATALOG_PRODUCTS.length} verified products with same-day Bangalore
              dispatch (30-60 Mins Delivery)
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search brand, device, puffs..."
              aria-label="Search vape products by brand, device, or puffs"
              className="w-full rounded-xl border border-neutral-200 bg-white py-2.5 pl-10 pr-4 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.label;
            return (
              <button
                key={cat.label}
                type="button"
                onClick={() => setSelectedCategory(cat.label)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                  active
                    ? "border-red-600 bg-red-600 text-white shadow-xs"
                    : "border-neutral-200 bg-white text-neutral-700 hover:border-red-300 hover:text-red-600"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[11px] ${
                    active ? "bg-red-700 text-white" : "bg-neutral-100 text-neutral-600"
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-red-100 bg-white p-10 text-center">
            <p className="text-base font-bold text-neutral-900">
              No matching devices found in this filter
            </p>
            <p className="mt-1 text-sm text-neutral-600">
              Try clearing your search or message us on WhatsApp for live Bangalore stock.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
            {filteredProducts.map((product) => {
              const orderLink = buildWhatsAppUrl(
                `Hi Vape Shop Bangalore, I want to order ${product.name} (${product.price}).`
              );
              const detailHref = `/products/${product.slug}`;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-2 shadow-xs transition hover:border-red-400 hover:shadow-md sm:rounded-2xl sm:p-2.5"
                >
                  <div>
                    <Link
                      href={detailHref}
                      className="relative block h-32 w-full overflow-hidden rounded-lg bg-red-50/30 sm:h-44 sm:rounded-xl"
                    >
                      <span className="absolute left-1.5 top-1.5 z-10 rounded-full bg-red-600 px-1.5 py-0.5 text-[9px] font-bold text-white shadow-xs sm:left-2 sm:top-2 sm:px-2 sm:text-[10px]">
                        {product.badge}
                      </span>
                      <span className="absolute right-1.5 top-1.5 z-10 rounded-md border border-neutral-200/80 bg-white/95 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-neutral-700 backdrop-blur-xs sm:right-2 sm:top-2 sm:px-2 sm:text-[10px]">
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

                    <div className="mt-2 px-0.5 sm:mt-2.5 sm:px-1">
                      <p className="truncate text-[9px] font-bold uppercase tracking-wider text-red-600 sm:text-[10px]">
                        {product.category}
                      </p>

                      <h3 className="mt-0.5 line-clamp-2 text-xs font-extrabold leading-snug text-neutral-900 sm:text-sm">
                        <Link
                          href={detailHref}
                          className="transition hover:text-red-600"
                        >
                          {product.name}
                        </Link>
                      </h3>

                      <p className="mt-0.5 truncate text-[10px] text-neutral-500 sm:text-[11px]">
                        {product.specs}
                      </p>
                    </div>
                  </div>

                  <div className="mt-2 border-t border-neutral-100 pt-2 sm:mt-2.5 sm:pt-2.5">
                    <div className="mb-1.5 flex items-center justify-between gap-1 px-0.5 sm:mb-2 sm:gap-2">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-sm font-extrabold tracking-tight text-neutral-900 sm:text-lg">
                          {product.price}
                        </span>
                        {product.originalPrice && (
                          <span className="text-[11px] font-medium text-neutral-400 line-through sm:text-xs">
                            {product.originalPrice}
                          </span>
                        )}
                        <span className="hidden items-center gap-0.5 text-[10px] font-semibold text-red-600 sm:inline-flex">
                          <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                          <span>Authentic</span>
                        </span>
                      </div>
                      <Link
                        href={detailHref}
                        className="inline-flex items-center gap-0.5 rounded-md bg-red-50 px-1.5 py-0.5 text-[10px] font-bold text-red-600 transition hover:bg-red-100 sm:px-2 sm:py-1 sm:text-[11px]"
                      >
                        <span>Details</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    </div>
                    <a
                      href={orderLink}
                      target={orderLink.startsWith("http") ? "_blank" : undefined}
                      rel={orderLink.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="inline-flex w-full items-center justify-center gap-1 rounded-lg bg-red-600 px-2 py-1.5 text-[11px] font-bold text-white transition hover:bg-red-700 sm:gap-1.5 sm:rounded-xl sm:px-3 sm:py-2 sm:text-xs"
                    >
                      <MessageCircle className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      <span className="truncate">Order on WhatsApp</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

