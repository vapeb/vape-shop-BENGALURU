import type { Metadata } from "next";
import { PolicyPageShell } from "@/components/sections/PolicyPageShell";
import { isProductionDomainConfigured, siteConfig } from "@/config/seo";

export const metadata: Metadata = {
  title: "Terms & Conditions | Vape Shop Bangalore",
  description:
    "Terms and Conditions for ordering from Vape Shop Bangalore (www.vapeshoppbangalore.com). Age verification, product authenticity, and local delivery terms.",
  ...(isProductionDomainConfigured
    ? { alternates: { canonical: "/terms-and-conditions" } }
    : {}),
  openGraph: {
    title: "Terms & Conditions | Vape Shop Bangalore",
    description:
      "Terms of service, 18+ age requirement, and ordering guidelines for Vape Shop Bangalore.",
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.brandName,
  },
};

export default function TermsAndConditionsPage() {
  return (
    <PolicyPageShell
      title="Terms & Conditions"
      subtitle="By accessing https://www.vapeshoppbangalore.com or placing an order with Vape Shop Bangalore, you agree to the following terms and conditions."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "1. Age Restriction (18+ Adults Only)",
          body: "All products listed on Vape Shop Bangalore are strictly intended for adults aged 18 years and above. By placing an order, you confirm that you meet the legal age requirement. Our rider may request a valid government ID at delivery.",
        },
        {
          heading: "2. Product Authenticity & Pricing",
          body: "Every device, pod kit, and e-liquid is sourced in factory-sealed packaging with manufacturer QR/security verification. Prices shown in INR (₹) are subject to stock availability and may be updated without prior notice.",
        },
        {
          heading: "3. Order Confirmation & Cancellation",
          body: "Orders confirmed via WhatsApp or phone are dispatched from our nearest Bangalore hub. Cancellations are accepted before the rider is dispatched; once out for delivery, standard courier terms apply.",
        },
        {
          heading: "4. Responsible Use",
          body: "Nicotine products are not intended for non-smokers, pregnant or nursing individuals, or persons with cardiovascular conditions. Please store all devices and e-liquids out of reach of children and pets.",
        },
      ]}
    />
  );
}
