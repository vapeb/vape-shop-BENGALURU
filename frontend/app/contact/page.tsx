import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { BANGALORE_NEIGHBORHOODS } from "@/config/catalog";
import { getWhatsAppOrderUrl, isProductionDomainConfigured, siteConfig } from "@/config/seo";

export const metadata: Metadata = {
  title: "Contact Vape Shop Bangalore — WhatsApp & Express Desk",
  description:
    "Contact Vape Shop Bangalore on WhatsApp or phone (+91 80531 96885) for instant stock checks and 30-60 minute same-day Bengaluru delivery.",
  ...(isProductionDomainConfigured
    ? {
        alternates: {
          canonical: "/contact",
        },
      }
    : {}),
  openGraph: {
    title: "Contact Vape Shop Bangalore — WhatsApp & Express Desk",
    description:
      "Fastest way to reach Vape Shop Bangalore is WhatsApp (+91 80531 96885) — instant replies during business hours.",
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.brandName,
  },
};

export default function ContactPage() {
  const whatsappUrl = getWhatsAppOrderUrl(
    "Hi Vape Shop Bangalore, I would like to inquire about placing an order."
  );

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
            <span className="font-semibold text-neutral-900">Contact</span>
          </nav>

          {/* Header */}
          <div className="mt-5">
            <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
              Contact <span className="text-red-600">Vape Shop Bangalore</span>
            </h1>
            <p className="mt-2 text-xs text-neutral-600 sm:text-sm">
              Fastest way to reach us is WhatsApp — instant replies during business hours.
            </p>
          </div>

          {/* 2-Column Contact Cards */}
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {/* Call or WhatsApp */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs">
              <h2 className="text-lg font-extrabold text-neutral-900">
                Call or WhatsApp
              </h2>
              <p className="mt-2 text-base font-bold text-neutral-800">
                {siteConfig.contactPhoneDisplay}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-red-700 sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href="tel:+918053196885"
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-5 py-2.5 text-xs font-bold text-neutral-800 transition hover:border-red-300 hover:text-red-600 sm:text-sm"
                >
                  <Phone className="h-4 w-4 text-red-600" aria-hidden="true" />
                  <span>Call now</span>
                </a>
              </div>
            </div>

            {/* Service Hub & Hours */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs">
              <h2 className="text-lg font-extrabold text-neutral-900">
                Service Hub &amp; Hours
              </h2>
              <p className="mt-2 text-sm text-neutral-700">
                Bengaluru Express Dispatch, Karnataka, India
              </p>
              <p className="mt-1 text-xs text-neutral-500">
                Hours: Mon–Sun, 10:00 AM – 11:00 PM
              </p>

              <div className="mt-5">
                <Link
                  href="/locations"
                  className="inline-flex items-center gap-1 text-xs font-bold text-red-600 transition hover:text-red-700 sm:text-sm"
                >
                  <span>View Bangalore Delivery Hubs</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Service Areas */}
          <div className="mt-10 border-t border-red-100 pt-8">
            <h2 className="text-lg font-extrabold text-neutral-900 sm:text-xl">
              Service Areas Across Bangalore
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {BANGALORE_NEIGHBORHOODS.map((area) => (
                <Link
                  key={area.name}
                  href="/locations"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-700 transition hover:border-red-300 hover:text-red-600"
                >
                  <MapPin className="h-3 w-3 text-red-600" aria-hidden="true" />
                  <span>{area.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
