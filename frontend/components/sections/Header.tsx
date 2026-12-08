"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Menu, MessageCircle, X, Zap } from "lucide-react";
import { useSitePhone } from "@/components/providers/SitePhoneProvider";
import { siteConfig } from "@/config/seo";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/#products" },
  { label: "Brands", href: "/#about" },
  { label: "Locations", href: "/locations" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { buildWhatsAppUrl } = useSitePhone();
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <header id="top" className="sticky top-0 z-50 w-full bg-white shadow-sm">
      {/* Top Announcement Bar */}
      <div className="bg-red-600 px-4 py-1 text-center text-[11px] font-medium text-white sm:text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-1.5">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
          <Zap className="h-3 w-3 shrink-0 text-red-100" aria-hidden="true" />
          <span>
            Same Day Express Delivery in Bangalore{" "}
            <span className="text-red-100">(Within 30-60 Mins)</span> •{" "}
            <strong className="font-semibold">100% Original Authentic</strong>
          </span>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="border-b border-red-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 sm:px-6 sm:py-2 lg:px-8">
          {/* Brand Logo */}
          <Link href="/" className="flex shrink-0 items-center focus:outline-none">
            <Image
              src={siteConfig.logoImage}
              alt={siteConfig.brandName}
              width={1024}
              height={682}
              priority
              className="h-10 w-24 rounded-lg object-cover sm:h-11 sm:w-28"
            />
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-neutral-700 transition hover:text-red-600"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden items-center gap-2.5 md:flex">
            <Link
              href="/locations"
              className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50/70 px-3 py-1.5 text-xs font-medium text-neutral-700 transition hover:border-red-300 hover:bg-red-50"
            >
              <MapPin className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
              <span>
                Delivering to <strong className="font-semibold text-neutral-900">Bangalore</strong>
              </span>
            </Link>

            <a
              href={whatsappUrl}
              target={whatsappUrl.startsWith("http") ? "_blank" : undefined}
              rel={whatsappUrl.startsWith("http") ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-red-700 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-red-200 p-2 text-neutral-700 transition hover:bg-red-50 hover:text-red-600 lg:hidden"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-red-100 bg-white px-4 py-4 lg:hidden">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-neutral-800 hover:bg-red-50 hover:text-red-600"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={whatsappUrl}
                target={whatsappUrl.startsWith("http") ? "_blank" : undefined}
                rel={whatsappUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-bold text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
