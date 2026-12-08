"use client";

import { useState } from "react";
import { MapPin, MessageCircle } from "lucide-react";
import { BANGALORE_NEIGHBORHOODS } from "@/config/catalog";
import { useSitePhone } from "@/components/providers/SitePhoneProvider";

export function DeliveryZones() {
  const [selectedArea, setSelectedArea] = useState<string>("Indiranagar");
  const [showAll, setShowAll] = useState<boolean>(false);

  const visibleAreas = showAll
    ? BANGALORE_NEIGHBORHOODS
    : BANGALORE_NEIGHBORHOODS.slice(0, 8);

  const activeHub =
    BANGALORE_NEIGHBORHOODS.find((a) => a.name === selectedArea) ??
    BANGALORE_NEIGHBORHOODS[0];

  const { buildWhatsAppUrl } = useSitePhone();
  const orderUrl = buildWhatsAppUrl(
    `Hi Vape Shop Bangalore, I want to check same-day delivery availability in ${activeHub.name}.`
  );

  return (
    <section id="locations" className="border-y border-red-100 bg-white py-5 sm:py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-red-600">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              <span>Express 30-60 Minutes Coverage</span>
            </p>
            <h2 className="mt-0.5 text-lg font-extrabold text-neutral-900 sm:text-xl">
              Same-Day Delivery Across Bangalore Neighborhoods
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-800 transition hover:border-red-300 hover:text-red-600"
            >
              {showAll ? "Show Less" : "All Areas >"}
            </button>
            <a
              href={orderUrl}
              target={orderUrl.startsWith("http") ? "_blank" : undefined}
              rel={orderUrl.startsWith("http") ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-red-700"
            >
              <span>Check {activeHub.name}</span>
            </a>
          </div>
        </div>

        {/* Neighborhood Pills */}
        <div className="mt-3.5 flex flex-wrap gap-1.5 sm:gap-2">
          {visibleAreas.map((area) => {
            const isActive = area.name === selectedArea;
            return (
              <button
                key={area.name}
                type="button"
                onClick={() => setSelectedArea(area.name)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? "border-red-600 bg-red-50 text-red-700 shadow-xs"
                    : "border-neutral-200 bg-white text-neutral-700 hover:border-red-300 hover:bg-red-50/40"
                }`}
              >
                <MapPin
                  className={`h-3 w-3 shrink-0 ${isActive ? "text-red-600" : "text-red-500"}`}
                  aria-hidden="true"
                />
                <span>{area.name}</span>
                <span className="hidden text-[11px] font-medium text-neutral-500 sm:inline">
                  ({area.eta})
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Hub Status Bar */}
        <div className="mt-3 flex flex-col items-start justify-between gap-2 rounded-xl border border-red-100 bg-red-50/60 px-3.5 py-2.5 sm:flex-row sm:items-center">
          <p className="text-xs text-neutral-700 sm:text-sm">
            Selected Hub: <strong className="text-neutral-900">{activeHub.name}</strong>{" "}
            <span className="text-neutral-500">({activeHub.zone} Bangalore)</span> — Estimated
            dispatch window: <strong className="text-red-600">{activeHub.eta}</strong>
          </p>
          <a
            href={orderUrl}
            target={orderUrl.startsWith("http") ? "_blank" : undefined}
            rel={orderUrl.startsWith("http") ? "noopener noreferrer" : undefined}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 hover:text-red-700 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Confirm Pin Code on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
