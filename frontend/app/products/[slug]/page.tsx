import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { BreadcrumbList, Product, Graph } from "schema-dts";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { CATALOG_PRODUCTS } from "@/config/catalog";
import { LiveWhatsAppLink } from "@/components/providers/SitePhoneProvider";
import { isProductionDomainConfigured, siteConfig } from "@/config/seo";

export function generateStaticParams() {
  return CATALOG_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = CATALOG_PRODUCTS.find((p) => p.slug === slug);
  if (!product) {
    return {
      title: "Product Not Found | Vape Shop Bangalore",
    };
  }

  const title = `${product.name} (${product.price}) | Vape Shop Bangalore`;
  const description = `${product.description} Available for 30-60 min express delivery in Bangalore.`;

  return {
    title,
    description,
    ...(isProductionDomainConfigured
      ? {
          alternates: {
            canonical: `/products/${product.slug}`,
          },
        }
      : {}),
    openGraph: {
      title,
      description,
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.brandName,
      images: [
        {
          url: product.image,
          alt: product.name,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = CATALOG_PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = CATALOG_PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  ).slice(0, 4);

  const fallbackRelated =
    relatedProducts.length > 0
      ? relatedProducts
      : CATALOG_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const whatsappMessage = `Hi Vape Shop Bangalore, I want to order ${product.name} (${product.price}) for same-day delivery.`;

  const baseUrl = isProductionDomainConfigured ? siteConfig.siteUrl : undefined;
  const productSchema: Product = {
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: `VSB-${product.id}`,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    image: baseUrl ? `${baseUrl}${product.image}` : product.image,
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: String(product.priceValue),
      availability: "https://schema.org/InStock",
      ...(baseUrl ? { url: `${baseUrl}/products/${product.slug}` } : {}),
    },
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
        name: "Products",
        ...(baseUrl ? { item: `${baseUrl}/#products` } : {}),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
      },
    ],
  };

  const graph: Graph = {
    "@context": "https://schema.org",
    "@graph": [productSchema, breadcrumbSchema],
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

      <main className="flex-1 bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-500 sm:text-sm">
            <Link href="/" className="transition hover:text-red-600">
              Home
            </Link>
            <span>/</span>
            <Link href="/#products" className="transition hover:text-red-600">
              Products
            </Link>
            <span>/</span>
            <span className="font-semibold text-neutral-900">{product.name}</span>
          </nav>

          {/* Product Main Grid */}
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Image Column */}
            <div className="lg:col-span-6">
              <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-red-100 bg-gradient-to-br from-white via-red-50/30 to-rose-50/40 p-6 shadow-xs">
                <span className="absolute left-5 top-5 z-10 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white">
                  {product.badge}
                </span>
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-6"
                />
              </div>
            </div>

            {/* Details Column */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-red-700">
                <span>{product.brand}</span>
                <span>•</span>
                <span>{product.category}</span>
              </div>

              <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl lg:text-4xl">
                {product.name}
              </h1>

              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <span className="text-3xl font-extrabold text-red-600">
                  {product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-lg font-semibold text-neutral-400 line-through">
                    {product.originalPrice}
                  </span>
                )}
                <span className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700">
                  100% Authentic • QR Verified
                </span>
              </div>

              <p className="mt-4 text-sm font-semibold text-neutral-700 sm:text-base">
                {product.specs}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                {product.description}
              </p>

              {/* Highlights */}
              <div className="mt-6 rounded-2xl border border-neutral-200 bg-neutral-50/70 p-5">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-neutral-900">
                  Key Highlights
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {product.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-700">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bangalore Delivery Trust Row */}
              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl border border-red-100 bg-white p-3">
                  <ShieldCheck className="mx-auto h-5 w-5 text-red-600" aria-hidden="true" />
                  <p className="mt-1 text-xs font-bold text-neutral-900">QR Verified</p>
                </div>
                <div className="rounded-xl border border-red-100 bg-white p-3">
                  <Clock className="mx-auto h-5 w-5 text-red-600" aria-hidden="true" />
                  <p className="mt-1 text-xs font-bold text-neutral-900">30-60m BLR</p>
                </div>
                <div className="rounded-xl border border-red-100 bg-white p-3">
                  <PackageCheck className="mx-auto h-5 w-5 text-red-600" aria-hidden="true" />
                  <p className="mt-1 text-xs font-bold text-neutral-900">Discreet Pack</p>
                </div>
              </div>

              {/* CTAs */}
              <div className="mt-7 flex flex-wrap gap-3">
                <LiveWhatsAppLink
                  message={whatsappMessage}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-red-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Order Now on WhatsApp ({product.price})</span>
                </LiveWhatsAppLink>
                <Link
                  href="/#products"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-5 py-3.5 text-sm font-semibold text-neutral-800 transition hover:border-red-300 hover:text-red-600"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>All Products</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <section className="mt-16 border-t border-red-100 pt-12">
            <h2 className="text-xl font-extrabold text-neutral-900 sm:text-2xl">
              More Authentic Products in Bangalore
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {fallbackRelated.map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.slug}`}
                  className="group rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs transition hover:border-red-400"
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-red-50/30">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-contain p-2 transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase text-red-600">
                      {item.brand}
                    </span>
                    <span className="text-sm font-extrabold text-neutral-900">
                      {item.price}
                    </span>
                  </div>
                  <h3 className="mt-1 text-sm font-bold text-neutral-900 group-hover:text-red-600">
                    {item.name}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

