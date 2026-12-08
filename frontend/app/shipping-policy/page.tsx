import type { Metadata } from "next";
import { PolicyPageShell } from "@/components/sections/PolicyPageShell";
import { isProductionDomainConfigured, siteConfig } from "@/config/seo";

export const metadata: Metadata = {
  title: "Shipping & Delivery Policy | Vape Shop Bangalore",
  description:
    "30-60 minute express same-day vape delivery policy across Bangalore neighborhoods including Koramangala, Indiranagar, HSR Layout, Whitefield & BTM Layout.",
  ...(isProductionDomainConfigured
    ? { alternates: { canonical: "/shipping-policy" } }
    : {}),
  openGraph: {
    title: "Shipping & Delivery Policy | Vape Shop Bangalore",
    description:
      "Same-day 30-60 minute Bengaluru express dispatch coverage, timings, and discreet packaging.",
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.brandName,
  },
};

export default function ShippingPolicyPage() {
  return (
    <PolicyPageShell
      title="Shipping & Delivery Policy"
      subtitle="Vape Shop Bangalore provides rapid same-day express delivery across Bengaluru from our local neighborhood dispatch hubs."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "1. Express Delivery Time (30–60 Minutes)",
          body: "Most orders within central, south-east, and east Bangalore (Koramangala, Indiranagar, HSR Layout, BTM Layout, MG Road, Bellandur, Jayanagar, Whitefield, and nearby pin codes) are delivered within 30 to 60 minutes of confirmation, depending on traffic and weather.",
        },
        {
          heading: "2. Delivery Hours",
          body: "Our Bangalore dispatch desk operates daily from 10:00 AM to 11:00 PM (Monday–Sunday). Orders placed outside active hours are prioritized for the first morning dispatch slot.",
        },
        {
          heading: "3. Discreet Unbranded Packaging",
          body: "Every shipment is packed in plain, unbranded, tamper-evident packaging with zero external product labels or branding for complete privacy at apartments, offices, and tech parks.",
        },
        {
          heading: "4. Delivery Verification",
          body: "Please keep your phone reachable so our courier partner can coordinate handover smoothly. Customers may verify the outer manufacturer seal upon delivery.",
        },
      ]}
    />
  );
}
