const DEFAULT_SITE_URL = "https://www.vapeshoppbangalore.com";
const rawSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL)
  .trim()
  .replace(/\/+$/, "");

function isValidHttpUrl(value: string): boolean {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export const isProductionDomainConfigured = isValidHttpUrl(rawSiteUrl);

export const siteConfig = {
  brandName: "Vape Shop Bangalore",
  shortName: "VAPE SHOP",
  cityLabel: "BANGALORE",
  city: "Bangalore",
  cityAlt: "Bengaluru",
  region: "Karnataka",
  country: "IN",
  locale: "en_IN",
  language: "en",
  siteUrl: isProductionDomainConfigured ? rawSiteUrl : "",
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "918053196885").replace(/\D/g, ""),
  contactPhoneDisplay: "+91 80531 96885",
  googleVerification: (process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "").trim(),
  logoImage: "/images/logo.jpg",
  bannerDesktopImage: "/Premium Vape Devices Neon Showcase (1).png",
  bannerMobileImage: "/Premium Neon Vape Devices.png",
  bannerAlt: "Vape Shop Bangalore — Same-Day Express Delivery Banner",
  ogImage: "/opengraph-image",
  seo: {
    title: "Vape Shop Bangalore | Buy Vapes Online & 30-Min Delivery",
    description:
      "Buy 100% authentic disposable vapes, Elf Bar, IGET, pod kits & nic salts online at Vape Shop Bangalore with 30-min discreet express delivery across Bengaluru.",
    primaryKeyword: "Vape Shop Bangalore",
    secondaryKeywords: [
      "vape delivery Bangalore",
      "disposable vapes Bengaluru",
      "pod systems Bangalore",
      "authentic e-liquids Bangalore",
    ],
  },
} as const;

export function getWhatsAppOrderUrl(customMessage?: string): string {
  const text = encodeURIComponent(
    customMessage ??
      "Hi Vape Shop Bangalore, I would like to inquire about placing an order for same-day delivery."
  );
  if (siteConfig.whatsappNumber) {
    return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
  }
  return "#contact";
}
