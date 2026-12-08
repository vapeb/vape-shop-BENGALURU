import type { Metadata } from "next";
import { PolicyPageShell } from "@/components/sections/PolicyPageShell";
import { isProductionDomainConfigured, siteConfig } from "@/config/seo";

export const metadata: Metadata = {
  title: "Privacy Policy | Vape Shop Bangalore",
  description:
    "Read the Privacy Policy of Vape Shop Bangalore (www.vapeshoppbangalore.com). Learn how we protect your order details, delivery address, and privacy in Bengaluru.",
  ...(isProductionDomainConfigured
    ? { alternates: { canonical: "/privacy-policy" } }
    : {}),
  openGraph: {
    title: "Privacy Policy | Vape Shop Bangalore",
    description:
      "How Vape Shop Bangalore protects customer privacy, delivery details, and discreet packaging.",
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.brandName,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyPageShell
      title="Privacy Policy"
      subtitle="At Vape Shop Bangalore (https://www.vapeshoppbangalore.com), your privacy and discretion are our highest priority. This policy explains how we collect, use, and safeguard your information."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "1. Information We Collect",
          body: "When you place an inquiry or order via WhatsApp or phone, we only collect the information strictly required to fulfill your Bengaluru delivery: your name, contact number, Bangalore delivery address/pin code, and age confirmation (18+ adults only).",
        },
        {
          heading: "2. How We Use Your Information",
          body: "Your contact and address details are used solely to confirm stock availability, coordinate 30-60 minute local courier dispatch, and provide order support. We never sell, rent, or trade customer data to third-party marketers.",
        },
        {
          heading: "3. Discreet Packaging & Data Security",
          body: "All orders across Bangalore are shipped in plain, unbranded, tamper-evident outer packaging. Delivery riders only receive the drop-off address and contact number needed to complete the delivery.",
        },
        {
          heading: "4. Cookies & Analytics",
          body: "Our website may use essential technical storage and anonymized performance analytics to keep browsing fast and reliable. You can disable cookies in your browser settings at any time.",
        },
        {
          heading: "5. Policy Updates & Contact",
          body: "We may update this Privacy Policy periodically. If you wish to update or delete your order contact history, simply message our Bangalore desk on WhatsApp.",
        },
      ]}
    />
  );
}
