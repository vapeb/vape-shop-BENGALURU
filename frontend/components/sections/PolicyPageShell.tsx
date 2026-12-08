import Link from "next/link";
import { ArrowLeft, MessageCircle, ShieldCheck } from "lucide-react";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { LivePhoneText, LiveWhatsAppLink } from "@/components/providers/SitePhoneProvider";

export interface PolicySection {
  heading: string;
  body: string;
}

export function PolicyPageShell({
  title,
  subtitle,
  lastUpdated,
  sections,
}: {
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: PolicySection[];
}) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      <Header />

      <main className="flex-1 bg-neutral-50/50 py-8 sm:py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-neutral-500 sm:text-sm"
          >
            <Link href="/" className="inline-flex items-center gap-1 transition hover:text-red-600">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <span>&rsaquo;</span>
            <span className="font-bold text-red-600">{title}</span>
          </nav>

          <article className="mt-6 rounded-3xl border border-neutral-200 bg-white p-6 shadow-xs sm:p-10">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold text-red-700">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Last Updated: {lastUpdated}</span>
            </div>

            <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
              {title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
              {subtitle}
            </p>

            <div className="mt-8 space-y-6 border-t border-neutral-100 pt-6">
              {sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-base font-extrabold text-neutral-900 sm:text-lg">
                    {section.heading}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-red-200 bg-red-50/60 p-5">
              <div>
                <p className="text-sm font-extrabold text-neutral-900">
                  Questions about our policies?
                </p>
                <p className="mt-0.5 text-xs text-neutral-600">
                  Reach our Bangalore support desk on WhatsApp (<LivePhoneText />).
                </p>
              </div>
              <LiveWhatsAppLink
                message={`Hi Vape Shop Bangalore, I have a question regarding your ${title}.`}
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-red-700 sm:text-sm"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Contact Support</span>
              </LiveWhatsAppLink>
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
