import type { FAQPage, Graph, LocalBusiness, Organization, WebPage, WebSite } from "schema-dts";
import { FAQ_ITEMS } from "@/config/catalog";
import { isProductionDomainConfigured, siteConfig } from "@/config/seo";

function buildStructuredData(): Graph {
  const baseUrl = isProductionDomainConfigured ? siteConfig.siteUrl : undefined;
  const orgId = baseUrl ? `${baseUrl}/#organization` : "#organization";
  const websiteId = baseUrl ? `${baseUrl}/#website` : "#website";
  const webpageId = baseUrl ? `${baseUrl}/#webpage` : "#webpage";
  const localBusinessId = baseUrl ? `${baseUrl}/#localbusiness` : "#localbusiness";
  const faqId = baseUrl ? `${baseUrl}/#faq` : "#faq";

  const organization: Organization = {
    "@type": "Organization",
    "@id": orgId,
    name: siteConfig.brandName,
    ...(baseUrl
      ? {
          url: baseUrl,
          logo: `${baseUrl}/images/brand-icon.jpg`,
        }
      : {}),
    areaServed: {
      "@type": "City",
      name: siteConfig.cityAlt,
    },
  };

  const website: WebSite = {
    "@type": "WebSite",
    "@id": websiteId,
    name: siteConfig.brandName,
    inLanguage: siteConfig.language,
    publisher: { "@id": orgId },
    ...(baseUrl ? { url: baseUrl } : {}),
  };

  const localBusiness: LocalBusiness = {
    "@type": "Store",
    "@id": localBusinessId,
    name: siteConfig.brandName,
    description: siteConfig.seo.description,
    telephone: "+91-8053196885",
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.cityAlt,
      addressRegion: siteConfig.region,
      addressCountry: siteConfig.country,
    },
    areaServed: {
      "@type": "City",
      name: siteConfig.cityAlt,
    },
    ...(baseUrl ? { url: baseUrl } : {}),
  };

  const webPage: WebPage = {
    "@type": "WebPage",
    "@id": webpageId,
    name: siteConfig.seo.title,
    description: siteConfig.seo.description,
    inLanguage: siteConfig.language,
    isPartOf: { "@id": websiteId },
    about: { "@id": localBusinessId },
    ...(baseUrl ? { url: baseUrl } : {}),
  };

  const faqPage: FAQPage = {
    "@type": "FAQPage",
    "@id": faqId,
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [organization, website, localBusiness, webPage, faqPage],
  };
}

export function JsonLd() {
  const graph = buildStructuredData();
  const json = JSON.stringify(graph).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
