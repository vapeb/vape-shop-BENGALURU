import type { Metadata } from "next";
import { PolicyPageShell } from "@/components/sections/PolicyPageShell";
import { isProductionDomainConfigured, siteConfig } from "@/config/seo";

export const metadata: Metadata = {
  title: "Refund & Return Policy | Vape Shop Bangalore",
  description:
    "Refund, replacement, and return policy for Vape Shop Bangalore. Learn how DOA or transit-damaged sealed products are replaced quickly in Bengaluru.",
  ...(isProductionDomainConfigured
    ? { alternates: { canonical: "/refund-policy" } }
    : {}),
  openGraph: {
    title: "Refund & Return Policy | Vape Shop Bangalore",
    description:
      "Transparent replacement and refund guidelines for sealed, authentic products at Vape Shop Bangalore.",
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.brandName,
  },
};

export default function RefundPolicyPage() {
  return (
    <PolicyPageShell
      title="Refund & Return Policy"
      subtitle="We stand behind the 100% authenticity of every sealed product delivered by Vape Shop Bangalore. Please review our replacement and refund terms below."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "1. Dead-on-Arrival (DOA) & Manufacturing Defects",
          body: "If a sealed device arrives non-functional or damaged in transit, please share a short unboxing video on WhatsApp within 24 hours of delivery. Once verified, we provide a prompt same-day replacement or full refund.",
        },
        {
          heading: "2. Unopened Returns",
          body: "Due to hygiene and safety standards for consumables and personal vaping devices, opened or used disposable vapes, pods, coils, and e-liquids cannot be returned once the seal is broken unless defective on arrival.",
        },
        {
          heading: "3. Wrong Item Delivered",
          body: "In the rare event you receive an incorrect flavour or model, keep the outer seal intact and contact our WhatsApp desk immediately — we will arrange a free swap at no extra delivery charge.",
        },
        {
          heading: "4. Refund Processing Time",
          body: "Approved UPI or bank refunds are processed within 24 to 48 hours back to the original payment method.",
        },
      ]}
    />
  );
}
