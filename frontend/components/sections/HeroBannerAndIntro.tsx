import Image from "next/image";
import { ArrowRight, ShieldCheck, Truck } from "lucide-react";
import { siteConfig } from "@/config/seo";

export function HeroBannerAndIntro() {
  return (
    <section className="bg-white">
      {/* Hero Banner — Desktop & Mobile */}
      <div className="w-full bg-white px-4 pt-4 sm:px-6 sm:pt-5 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-red-100 bg-white shadow-md sm:rounded-3xl">
          <Image
            src={siteConfig.bannerDesktopImage}
            alt={siteConfig.bannerAlt}
            width={1983}
            height={793}
            priority
            sizes="(max-width: 767px) 1px, 100vw"
            className="hidden h-auto w-full object-cover md:block"
          />
          <Image
            src={siteConfig.bannerMobileImage}
            alt={siteConfig.bannerAlt}
            width={1112}
            height={1415}
            priority
            sizes="(min-width: 768px) 1px, 100vw"
            className="block h-auto w-full object-cover md:hidden"
          />
        </div>
      </div>

      {/* Hero Content */}
      <div className="mx-auto max-w-7xl px-4 pb-6 pt-5 sm:px-6 lg:px-8 lg:pb-8 lg:pt-7">
        <div className="grid items-center gap-5 lg:grid-cols-12 lg:gap-8">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-[11px] font-semibold text-neutral-700 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-red-600" aria-hidden="true" />
              <span>100% Genuine Vape Shop</span>
              <span className="text-red-300">•</span>
              <span className="font-bold text-red-600">Bangalore Express Hub</span>
            </div>

            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl lg:text-[36px] lg:leading-[1.15]">
              Vape Shop Bangalore —{" "}
              <span className="text-red-600">#1 Authentic Store</span> &amp; 30-Min
              Fast Delivery
            </h1>

            <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-neutral-600 sm:text-sm">
              Looking for a verified vape shop in Bangalore? Get 100% genuine
              disposable vapes (Elf Bar, Lost Mary, iGET, Nasty Bolt), refillable
              pod kits (Caliburn, Vaporesso), coils, and premium imported nicotine
              salts delivered within 30-60 minutes across Bengaluru neighborhoods.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-5">
              <a
                href="#products"
                className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-red-700 sm:px-5 sm:text-sm"
              >
                <span>Explore Bestsellers</span>
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              </a>

              <a
                href="#locations"
                className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-xs font-semibold text-neutral-800 transition hover:border-red-300 hover:bg-red-50 sm:text-sm"
              >
                <Truck className="h-3.5 w-3.5 text-red-600 sm:h-4 sm:w-4" aria-hidden="true" />
                <span>Delivery Zones</span>
              </a>
            </div>
          </div>

          {/* Right Column: 3 Stat / Trust Cards */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:col-span-5">
            <div className="flex flex-col items-center justify-center rounded-xl border border-red-100 bg-white p-3 text-center shadow-xs sm:rounded-2xl sm:p-4">
              <span className="whitespace-nowrap text-xl font-extrabold text-red-600 sm:text-2xl">
                100%
              </span>
              <span className="mt-0.5 text-[11px] font-medium text-neutral-600 sm:text-xs">
                Authentic
              </span>
            </div>

            <div className="flex flex-col items-center justify-center rounded-xl border border-red-100 bg-white p-3 text-center shadow-xs sm:rounded-2xl sm:p-4">
              <span className="whitespace-nowrap text-xl font-extrabold text-neutral-900 sm:text-2xl">
                30-60m
              </span>
              <span className="mt-0.5 text-[11px] font-medium text-neutral-600 sm:text-xs">
                BLR Delivery
              </span>
            </div>

            <div className="flex flex-col items-center justify-center rounded-xl border border-red-100 bg-white p-3 text-center shadow-xs sm:rounded-2xl sm:p-4">
              <div className="flex items-center gap-1 whitespace-nowrap text-xl font-extrabold text-neutral-900 sm:text-2xl">
                <ShieldCheck className="h-5 w-5 text-red-600" aria-hidden="true" />
                <span>QR</span>
              </div>
              <span className="mt-0.5 text-[11px] font-medium text-neutral-600 sm:text-xs">
                Verified Stock
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
