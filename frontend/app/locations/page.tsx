import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ChevronRight, Clock, MapPin, MessageCircle, Sparkles } from "lucide-react";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { BANGALORE_HUB_LOCATIONS } from "@/config/locations";
import { getWhatsAppOrderUrl, isProductionDomainConfigured, siteConfig } from "@/config/seo";

export const metadata: Metadata = {
  title: "Bangalore Locations & Express Hubs | Vape Shop Bangalore",
  description:
    "Explore Vape Shop Bangalore express delivery hubs across Koramangala, Indiranagar, HSR Layout, Whitefield, MG Road, Bellandur, and Bengaluru pin codes.",
  ...(isProductionDomainConfigured
    ? {
        alternates: {
          canonical: "/locations",
        },
      }
    : {}),
  openGraph: {
    title: "Bangalore Locations & Express Hubs | Vape Shop Bangalore",
    description:
      "Local Bengaluru courier hubs offering 30-60 minute discreet delivery of 100% authentic vapes, pods, and kits.",
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.brandName,
  },
};

export default function LocationsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      <Header />

      <main className="flex-1 bg-neutral-50/50 py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-neutral-500 sm:text-sm"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 transition hover:text-red-600"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <span>&rsaquo;</span>
            <span className="font-bold text-red-600">Bangalore Locations</span>
          </nav>

          {/* Page Header */}
          <div className="mt-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3.5 py-1 text-xs font-semibold text-neutral-700">
              <Sparkles className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
              <span>Local Express Hub Network</span>
              <span className="text-red-300">•</span>
              <span className="font-bold text-red-600">
                {BANGALORE_HUB_LOCATIONS.length} Active Bangalore Corridors
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
              Vape Shop Bangalore —{" "}
              <span className="text-red-600">Store Locations &amp; Express Hubs</span>
            </h1>

            <p className="mt-3 max-w-3xl text-xs leading-relaxed text-neutral-600 sm:text-sm">
              We operate dedicated local logistics hubs across Bengaluru to guarantee
              30 to 60 minutes doorstep courier delivery. Select your neighborhood below
              to view specific pincode coverage, estimated dispatch times, and available
              inventory.
            </p>
          </div>

          {/* 3-Column Locations Grid */}
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {BANGALORE_HUB_LOCATIONS.map((hub) => {
              const waUrl = getWhatsAppOrderUrl(
                `Hi Vape Shop Bangalore, I want to order for delivery in ${hub.name} (${hub.pincodes.join(", ")}).`
              );

              return (
                <article
                  key={hub.slug}
                  className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs transition hover:border-red-400 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="text-lg font-extrabold text-neutral-900">
                        {hub.name}
                      </h2>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-bold text-red-700">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        <span>{hub.eta}</span>
                      </span>
                    </div>

                    <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-red-600">
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{hub.hubName}</span>
                    </p>

                    <p className="mt-3 text-xs leading-relaxed text-neutral-600">
                      {hub.description}
                    </p>

                    {/* Pincodes */}
                    <div className="mt-4">
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-neutral-500">
                        Pincodes Covered:
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {hub.pincodes.map((pin) => (
                          <span
                            key={pin}
                            className="rounded-md border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-[11px] font-bold text-neutral-800"
                          >
                            {pin}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Key Areas */}
                    <div className="mt-4">
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-neutral-500">
                        Key Areas:
                      </p>
                      <p className="mt-1 line-clamp-1 text-xs text-neutral-600">
                        {hub.keyAreas}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Actions */}
                  <div className="mt-5 flex items-center gap-2.5">
                    <Link
                      href="/#products"
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-xs font-bold text-neutral-900 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                    >
                      <span>Explore Hub</span>
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Order on WhatsApp for ${hub.name}`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white shadow-xs transition hover:bg-red-700"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
