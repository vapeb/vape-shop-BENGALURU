import type { Metadata } from "next";
import { FloatingWhatsApp } from "@/components/sections/FloatingWhatsApp";
import { SitePhoneProvider } from "@/components/providers/SitePhoneProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { isProductionDomainConfigured, siteConfig } from "@/config/seo";
import "./globals.css";

export const metadata: Metadata = {
  ...(isProductionDomainConfigured
    ? { metadataBase: new URL(siteConfig.siteUrl) }
    : {}),
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  ...(isProductionDomainConfigured
    ? {
        alternates: {
          canonical: "/",
        },
      }
    : {}),
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.brandName,
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    ...(isProductionDomainConfigured ? { url: siteConfig.siteUrl } : {}),
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.seo.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(siteConfig.googleVerification
    ? {
        verification: {
          google: siteConfig.googleVerification,
        },
      }
    : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={siteConfig.language} className="scroll-smooth">
      <body className="min-h-screen bg-white font-sans text-neutral-900 antialiased selection:bg-red-600 selection:text-white">
        <JsonLd />
        <SitePhoneProvider>
          {children}
          <FloatingWhatsApp />
        </SitePhoneProvider>
      </body>
    </html>
  );
}
