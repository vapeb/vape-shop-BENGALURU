import Image from "next/image";
import Link from "next/link";
import { MapPin, QrCode, ShieldCheck, Truck, Zap } from "lucide-react";
import {
  FOOTER_BRANDS,
  FOOTER_HUBS,
  TRENDING_SEARCHES,
} from "@/config/catalog";
import { CATEGORY_PAGES } from "@/config/categories";
import { siteConfig } from "@/config/seo";

export function Footer() {
  return (
    <footer className="border-t-4 border-red-600 bg-neutral-950 text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        {/* Top 4-Column Grid */}
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block focus:outline-none">
              <Image
                src={siteConfig.logoImage}
                alt={siteConfig.brandName}
                width={1024}
                height={682}
                className="h-16 w-36 rounded-xl object-cover sm:h-[72px] sm:w-40"
              />
            </Link>

            <p className="mt-4 text-xs leading-relaxed text-neutral-400 sm:text-sm">
              Vape Shop Bangalore is Karnataka&apos;s trusted online destination for
              100% verified, original imported disposable vapes, refillable pod kits,
              coils, and premium nicotine salts. Serving Bengaluru neighborhoods with
              rapid same-day 30 to 60 minutes express delivery, unbranded discreet
              tamper-evident packaging, and manufacturer scannable anti-counterfeit QR
              verification.
            </p>

            {/* 4 Trust Badges */}
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <div className="flex items-center gap-2 rounded-xl border border-neutral-800 bg-neutral-900/80 px-3 py-2 text-xs font-semibold text-white">
                <ShieldCheck className="h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
                <span>100% Authentic</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-neutral-800 bg-neutral-900/80 px-3 py-2 text-xs font-semibold text-white">
                <Truck className="h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
                <span>30-60m BLR Express</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-neutral-800 bg-neutral-900/80 px-3 py-2 text-xs font-semibold text-white">
                <QrCode className="h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
                <span>QR Code Verified</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-neutral-800 bg-neutral-900/80 px-3 py-2 text-xs font-semibold text-white">
                <Zap className="h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
                <span>Same-Day Dispatch</span>
              </div>
            </div>
          </div>

          {/* Top Brands Bangalore */}
          <div className="lg:col-span-3">
            <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-red-500">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500" aria-hidden="true" />
              <span>Top Brands Bangalore</span>
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-neutral-400">
              {FOOTER_BRANDS.map((item) => (
                <li key={item}>
                  <a href="#products" className="transition hover:text-white">
                    &rsaquo; {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-2">
            <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-red-500">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500" aria-hidden="true" />
              <span>Categories</span>
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-neutral-400">
              {CATEGORY_PAGES.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/${cat.slug}`} className="transition hover:text-white">
                    &rsaquo; {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Bangalore Express Hubs */}
          <div className="lg:col-span-3">
            <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-red-500">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500" aria-hidden="true" />
              <span>Bangalore Express Hubs</span>
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-neutral-400">
              {FOOTER_HUBS.map((hub) => (
                <li key={hub}>
                  <a
                    href="#locations"
                    className="inline-flex items-center gap-1.5 transition hover:text-white"
                  >
                    <MapPin className="h-3 w-3 shrink-0 text-red-500" aria-hidden="true" />
                    <span>{hub}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Trending Searches Strip */}
        <div className="mt-10 border-t border-neutral-800 pt-7">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-neutral-400">
            Trending Bangalore Vape Searches{" "}
            <span className="text-red-500">• 100% Authentic Stock</span>
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {TRENDING_SEARCHES.map((tag) => (
              <a
                key={tag}
                href="#products"
                className="rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-1.5 text-[11px] font-medium text-neutral-400 transition hover:border-red-600/60 hover:text-white"
              >
                {tag}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Policy Links */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-neutral-900 pt-6 text-xs text-neutral-500 sm:flex-row">
          <p>© 2026 Vape Shop Bangalore. 18+ Adults Only.</p>
          <nav aria-label="Legal & Policy Links" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <Link href="/privacy-policy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="transition hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link href="/shipping-policy" className="transition hover:text-white">
              Shipping Policy
            </Link>
            <Link href="/refund-policy" className="transition hover:text-white">
              Refund Policy
            </Link>
            <Link href="/contact" className="transition hover:text-white">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
