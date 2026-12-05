import { CheckCircle2, ShieldCheck } from "lucide-react";
import { SERVICE_PILLARS } from "@/config/catalog";

export function ServicePillars() {
  return (
    <section className="border-t border-red-100 bg-white py-9 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-wider text-red-600">
            Bangalore Service Standards
          </p>
          <h2 className="mt-1 text-xl font-extrabold tracking-tight text-neutral-900 sm:text-2xl">
            Built for Speed &amp; Authenticity Across Bengaluru
          </h2>
          <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50/70 px-3.5 py-1 text-[11px] font-semibold text-neutral-700">
            <ShieldCheck className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
            <span>100% QR-Verified Stock • Discreet Tamper-Proof Dispatch</span>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SERVICE_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-4 shadow-xs transition hover:border-red-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-red-600" aria-hidden="true">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </div>
                  <span className="rounded-md border border-red-100 bg-red-50 px-2 py-0.5 text-[10px] font-bold text-red-700">
                    {pillar.productTag}
                  </span>
                </div>

                <h3 className="mt-3 text-sm font-extrabold text-neutral-900">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                  {pillar.detail}
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-neutral-100 pt-2.5 text-[11px]">
                <span className="font-semibold text-neutral-900">
                  Bangalore Standard
                </span>
                <span className="font-medium text-red-600">{pillar.areaTag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
