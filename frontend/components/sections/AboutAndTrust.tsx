import { CheckCircle2, Clock, PackageCheck, ShieldCheck, Zap } from "lucide-react";

export function AboutAndTrust() {
  return (
    <>
      {/* About Us Section */}
      <section id="about" className="border-t border-red-100 bg-white py-9 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-7 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <p className="text-[11px] font-bold uppercase tracking-wider text-red-600">
                About Us
              </p>
              <h2 className="mt-1.5 text-xl font-extrabold tracking-tight text-neutral-900 sm:text-2xl">
                Vape Shop Bangalore – Premium Vapes,{" "}
                <span className="text-red-600">Pods &amp; E-Liquids</span>
              </h2>

              <div className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                <p>
                  Welcome to <strong className="text-neutral-900">Vape Shop Bangalore</strong>,
                  a premier destination for customers looking for a curated range of vape
                  products, disposable vapes, pod systems, and e-liquids in Bengaluru. We
                  focus on providing genuine products, clear product information, verified
                  scannable authentication, and responsive customer support.
                </p>
                <p>
                  Our collection includes products from popular international brands such
                  as <strong className="text-neutral-900">IGET, ELFBAR, IQOS ILUMA, Pro Tube, and VGOD</strong>.
                  Whether you&apos;re searching for disposable vapes in Bangalore, heated
                  tobacco kits, refillable starter kits, or nicotine salts, our range is
                  designed for quick discovery.
                </p>
                <p>
                  We serve customers across Bangalore—including{" "}
                  <strong className="text-neutral-900">
                    Indiranagar, Koramangala, Whitefield, HSR Layout, MG Road, Jayanagar,
                    Bellandur, Marathahalli, and Electronic City
                  </strong>
                  —with fast same-day local delivery (within 30-60 mins) and discreet
                  tamper-proof packaging.
                </p>
              </div>
            </div>

            {/* Right 3 Stacked Feature Cards */}
            <div className="space-y-2.5 lg:col-span-5">
              <div className="flex items-start gap-3 rounded-xl border border-neutral-200 bg-white p-3.5 shadow-xs">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-neutral-900">
                    100% Authentic
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-neutral-600">
                    Original products sourced from authorized channels with verifiable
                    scratch QR codes.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-neutral-200 bg-white p-3.5 shadow-xs">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600">
                  <Zap className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-neutral-900">
                    Same-Day Support
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-neutral-600">
                    Quick replies on WhatsApp &amp; 30-60 mins express courier dispatch
                    across Bangalore pin codes.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-red-400 bg-red-50/30 p-3.5 shadow-xs">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-600 text-white">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-neutral-900">
                    Curated Range
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-neutral-600">
                    Best-selling devices &amp; rich imported flavors, always in stock and
                    ready to ship in Bangalore.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="border-t border-red-100 bg-neutral-50/70 py-9 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-wider text-red-600">
              Unmatched Quality
            </p>
            <h2 className="mt-1 text-xl font-extrabold tracking-tight text-neutral-900 sm:text-2xl">
              Why We Are Bangalore&apos;s Trusted Choice
            </h2>
            <p className="mx-auto mt-1.5 max-w-2xl text-xs text-neutral-600 sm:text-sm">
              Every single piece is backed by our zero-counterfeit guarantee and genuine
              QR verification.
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-neutral-200 bg-white p-4 shadow-xs transition hover:border-red-300">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-100 bg-red-50 text-red-600">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-base font-extrabold text-neutral-900">
                100% Genuine Guaranteed
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                Scan the security hologram scratch sticker on every product package
                directly on brand official websites.
              </p>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-white p-4 shadow-xs transition hover:border-red-300">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-100 bg-red-50 text-red-600">
                <Clock className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-base font-extrabold text-neutral-900">
                30-60 Mins Express Delivery
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                Need same-day dispatch? Our local courier network delivers straight to
                your doorstep across Bangalore in 30 to 60 minutes.
              </p>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-white p-4 shadow-xs transition hover:border-red-300">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-100 bg-red-50 text-red-600">
                <PackageCheck className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-base font-extrabold text-neutral-900">
                100% Discreet Packaging
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                Orders are packed in completely plain, secure, unbranded packaging with
                tamper seals to protect your privacy.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
