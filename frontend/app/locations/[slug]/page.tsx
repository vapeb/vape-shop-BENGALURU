import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { BreadcrumbList, Graph, LocalBusiness } from "schema-dts";
import { ArrowLeft, CheckCircle2, Clock, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { LiveWhatsAppLink } from "@/components/providers/SitePhoneProvider";
import { CATALOG_PRODUCTS } from "@/config/catalog";
import { BANGALORE_HUB_LOCATIONS } from "@/config/locations";
import { isProductionDomainConfigured, siteConfig } from "@/config/seo";

export function generateStaticParams() {
  return BANGALORE_HUB_LOCATIONS.map((hub) => ({
    slug: hub.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const hub = BANGALORE_HUB_LOCATIONS.find((item) => item.slug === slug);
  if (!hub) {
    return { title: "Location Not Found | Vape Shop Bangalore" };
  }

  const title = `Vape Shop in ${hub.name} Bangalore | 30-Min Vape Delivery`;
  const description = `${hub.description} Covering pin codes ${hub.pincodes.join(", ")} (${hub.keyAreas}). Order 100% authentic vapes on WhatsApp.`;

  return {
    title,
    description,
    ...(isProductionDomainConfigured
      ? {
          alternates: {
            canonical: `/locations/${hub.slug}`,
          },
        }
      : {}),
    openGraph: {
      title,
      description,
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.brandName,
    },
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const hub = BANGALORE_HUB_LOCATIONS.find((item) => item.slug === slug);

  if (!hub) {
    notFound();
  }

  const baseUrl = isProductionDomainConfigured ? siteConfig.siteUrl : undefined;
  const waMessage = `Hi Vape Shop Bangalore, I want to order for delivery in ${hub.name} (${hub.pincodes.join(", ")}).`;

  const localBusinessSchema: LocalBusiness = {
    "@type": "Store",
    name: `${siteConfig.brandName} — ${hub.name}`,
    description: hub.description,
    telephone: "+91-8053196885",
    areaServed: {
      "@type": "Place",
      name: `${hub.name}, ${siteConfig.cityAlt}`,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: hub.name,
      addressRegion: siteConfig.region,
      postalCode: hub.pincodes[0],
      addressCountry: siteConfig.country,
    },
    ...(baseUrl ? { url: `${baseUrl}/locations/${hub.slug}` } : {}),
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
        name: "Locations",
        ...(baseUrl ? { item: `${baseUrl}/locations` } : {}),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: hub.name,
      },
    ],
  };

  const graph: Graph = {
    "@context": "https://schema.org",
    "@graph": [localBusinessSchema, breadcrumbSchema],
  };

  const featuredProducts = CATALOG_PRODUCTS.slice(0, 4);
  const otherHubs = BANGALORE_HUB_LOCATIONS.filter((item) => item.slug !== hub.slug).slice(0, 6);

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
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-500 sm:text-sm"
          >
            <Link href="/" className="inline-flex items-center gap-1 transition hover:text-red-600">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <span>&rsaquo;</span>
            <Link href="/locations" className="transition hover:text-red-600">
              Locations
            </Link>
            <span>&rsaquo;</span>
            <span className="font-bold text-red-600">{hub.name}</span>
          </nav>

          <section className="mt-6 rounded-3xl border border-neutral-200 bg-white p-6 shadow-xs sm:p-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold text-red-700">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{hub.eta} Express Delivery</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-semibold text-neutral-700">
                <MapPin className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
                <span>{hub.hubName}</span>
              </span>
            </div>

            <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
              Vape Shop in <span className="text-red-600">{hub.name}</span>, Bangalore
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
              {hub.description}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-neutral-200 bg-neutral-50/70 p-4">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-neutral-500">
                  Pin Codes Covered in {hub.name}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {hub.pincodes.map((pin) => (
                    <span
                      key={pin}
                      className="rounded-lg border border-red-200 bg-white px-2.5 py-1 text-xs font-bold text-red-700"
                    >
                      {pin}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-neutral-50/70 p-4">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-neutral-500">
                  Key Landmarks &amp; Roads
                </p>
                <p className="mt-2 text-xs font-medium leading-relaxed text-neutral-700 sm:text-sm">
                  {hub.keyAreas}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <LiveWhatsAppLink
                message={waMessage}
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-extrabold text-white shadow-xs transition hover:bg-red-700"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Order in {hub.name} on WhatsApp</span>
              </LiveWhatsAppLink>
              <Link
                href="/#catalog"
                className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-5 py-3 text-sm font-bold text-neutral-800 transition hover:border-red-300 hover:text-red-600"
              >
                <span>Browse All Products</span>
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-4 border-t border-neutral-100 pt-5 text-xs font-medium text-neutral-600">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-red-600" aria-hidden="true" />
                <span>100% QR-Verified Authentic Stock</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-red-600" aria-hidden="true" />
                <span>Discreet Unbranded Packaging</span>
              </span>
            </div>
          </section>

          <section className="mt-8 rounded-2xl border border-neutral-200 bg-white p-6">
            <h2 className="text-lg font-extrabold text-neutral-900">
              Popular Vapes Delivered to {hub.name}
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {featuredProducts.map((product) => (
                <Link
                  key={product.slug}
                  href={`/products/${product.slug}`}
                  className="flex items-center justify-between rounded-xl border border-neutral-200 p-3.5 transition hover:border-red-300 hover:bg-red-50/30"
                >
                  <div>
                    <p className="text-sm font-bold text-neutral-900">{product.name}</p>
                    <p className="text-xs text-neutral-500">{product.specs}</p>
                  </div>
                  <span className="text-sm font-extrabold text-red-600">{product.price}</span>
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-8 rounded-2xl border border-neutral-200 bg-white p-6">
            <h2 className="text-lg font-extrabold text-neutral-900">
              Nearby Bangalore Delivery Hubs
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {otherHubs.map((other) => (
                <Link
                  key={other.slug}
                  href={`/locations/${other.slug}`}
                  className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-bold text-neutral-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                >
                  {other.name} ({other.eta})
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
