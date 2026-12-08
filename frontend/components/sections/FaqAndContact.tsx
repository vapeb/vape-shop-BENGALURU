"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, ChevronDown, HelpCircle, MessageCircle } from "lucide-react";
import { BANGALORE_NEIGHBORHOODS, FAQ_ITEMS } from "@/config/catalog";
import { useSitePhone } from "@/components/providers/SitePhoneProvider";

export function FaqAndContact() {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const [area, setArea] = useState<string>(BANGALORE_NEIGHBORHOODS[0].name);
  const [productNote, setProductNote] = useState<string>("");
  const [submittedNote, setSubmittedNote] = useState<string>("");
  const { buildWhatsAppUrl } = useSitePhone();

  function handleInquirySubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const message = `Hi Vape Shop Bangalore, I'm in ${area} and would like to inquire about: ${
      productNote.trim() || "available vapes & same-day delivery"
    }.`;
    const url = buildWhatsAppUrl(message);
    if (url.startsWith("http")) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      setSubmittedNote(
        `Inquiry prepared for ${area}. Add NEXT_PUBLIC_WHATSAPP_NUMBER in .env to enable direct WhatsApp launch.`
      );
    }
  }

  return (
    <>
      {/* FAQ Section */}
      <section id="faq" className="border-t border-red-100 bg-neutral-50/70 py-9 sm:py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-3 py-0.5 text-[11px] font-bold text-red-600">
              <HelpCircle className="h-3 w-3" aria-hidden="true" />
              <span>Got Questions?</span>
            </span>
            <h2 className="mt-2 text-xl font-extrabold tracking-tight text-neutral-900 sm:text-2xl">
              Frequently Asked Questions (FAQ)
            </h2>
            <p className="mt-1 text-xs text-neutral-600 sm:text-sm">
              Details regarding ordering, authentic products, and same-day delivery in
              Bengaluru.
            </p>
          </div>

          <div className="mt-5 space-y-2">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`rounded-xl border bg-white transition ${
                    isOpen ? "border-red-300 shadow-xs" : "border-neutral-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
                  >
                    <span className="flex items-center gap-2.5 text-xs font-bold text-neutral-900 sm:text-sm">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-red-600"
                        aria-hidden="true"
                      />
                      <span>{item.question}</span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-neutral-500 transition-transform ${
                        isOpen ? "rotate-180 text-red-600" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <div className={isOpen ? "px-4 pb-3 pl-10" : "sr-only"}>
                    <p className="text-xs leading-relaxed text-neutral-600 sm:text-sm">
                      {item.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact / Express Order Desk */}
      <section id="contact" className="border-t border-red-100 bg-white py-9 sm:py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-red-200 bg-gradient-to-br from-white via-red-50/40 to-rose-50/60 p-5 shadow-sm sm:p-7">
            <div className="grid gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-6">
                <p className="text-[11px] font-bold uppercase tracking-wider text-red-600">
                  Bangalore Express Desk
                </p>
                <h2 className="mt-1 text-xl font-extrabold text-neutral-900 sm:text-2xl">
                  Ready for Same-Day Delivery?
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                  Select your Bengaluru neighborhood and let us know what device or
                  flavor you are looking for. Our team confirms stock and dispatch time
                  on WhatsApp.
                </p>
                <p className="mt-2 text-[11px] text-neutral-500">
                  18+ Adults Only. Please verify your local regulations before ordering.
                </p>
              </div>

              <form onSubmit={handleInquirySubmit} className="space-y-3.5 md:col-span-6">
                <div>
                  <label
                    htmlFor="blr-area"
                    className="block text-xs font-bold text-neutral-800"
                  >
                    Bangalore Delivery Area
                  </label>
                  <select
                    id="blr-area"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                  >
                    {BANGALORE_NEIGHBORHOODS.map((hub) => (
                      <option key={hub.name} value={hub.name}>
                        {hub.name} ({hub.eta})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="blr-product"
                    className="block text-xs font-bold text-neutral-800"
                  >
                    Device / Flavor / Coil Inquiry
                  </label>
                  <input
                    id="blr-product"
                    type="text"
                    value={productNote}
                    onChange={(e) => setProductNote(e.target.value)}
                    placeholder="e.g., Elfbar BC5000 Grape Energy or Caliburn G3"
                    className="mt-1 w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-red-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Check Stock on WhatsApp</span>
                </button>

                {submittedNote && (
                  <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
                    {submittedNote}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
