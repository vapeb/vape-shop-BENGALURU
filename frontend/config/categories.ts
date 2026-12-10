import type { ProductCategory } from "@/config/catalog";

export interface CategoryPageConfig {
  slug: "disposable-vapes" | "pod-kits" | "e-liquids" | "iqos-iluma";
  category: Exclude<ProductCategory, "All">;
  label: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  faqs: { question: string; answer: string }[];
}

export const CATEGORY_PAGES: CategoryPageConfig[] = [
  {
    slug: "disposable-vapes",
    category: "Disposable Vapes",
    label: "Disposable Vapes",
    metaTitle: "Disposable Vapes Bangalore | Elf Bar, IGET & Lost Mary",
    metaDescription:
      "Shop original Elf Bar, IGET, Lost Mary & Nasty Bolt disposable vapes in Bangalore. 5000 to 50K puffs with QR check and 30-60 min doorstep delivery.",
    h1: "Disposable Vapes in Bangalore — 30-Min Express Delivery",
    intro:
      "Browse 100% authentic, factory-sealed disposable vapes in Bangalore from Elf Bar, IGET, Lost Mary, Nasty Bolt, and Bang Box. Every device includes scannable manufacturer QR verification and discreet 30–60 minute doorstep delivery across Bengaluru.",
    faqs: [
      {
        question: "Which disposable vape brands are available for same-day Bangalore delivery?",
        answer:
          "We stock Elfbar BC5000 & AF5000, IGET 10000 & Move B50000, Lost Mary MT35000 & BM6000, Nasty Bolt 50K, and Bang Box 30K for 30–60 minute dispatch across Bangalore.",
      },
      {
        question: "Are all disposable vapes QR-verified and sealed?",
        answer:
          "Yes. Every disposable vape is delivered in factory-sealed packaging with an official manufacturer security QR code you can verify before or after delivery.",
      },
    ],
  },
  {
    slug: "pod-kits",
    category: "Starter Kits",
    label: "Pod Kits & Devices",
    metaTitle: "Pod Kits & Vape Devices Bangalore | Caliburn, XROS, VOOPOO",
    metaDescription:
      "Buy authentic Uwell Caliburn G3/G4, Vaporesso XROS, VOOPOO Argus & Geekvape pod kits in Bangalore. Sealed boxes with same-day delivery.",
    h1: "Refillable Pod Systems & Starter Kits in Bangalore",
    intro:
      "Explore genuine refillable pod systems, pod mods, and replacement cartridges from Uwell Caliburn, Vaporesso XROS & GTX ONE, VOOPOO Argus & Drag, Geekvape Aegis, and SMOK — delivered same-day in Bangalore.",
    faqs: [
      {
        question: "Which refillable pod kit is best for beginners in Bangalore?",
        answer:
          "Uwell Caliburn G3/G4 Mini and Vaporesso XROS 3 Mini are the most popular beginner-friendly pod kits due to leak-resistant pods, auto-draw activation, and crisp flavour.",
      },
      {
        question: "Do you also deliver replacement pods and coils?",
        answer:
          "Yes, replacement cartridges like VOOPOO Argus Top Fill V2 pods and compatible coils are available for 30–60 minute Bengaluru delivery.",
      },
    ],
  },
  {
    slug: "e-liquids",
    category: "Premium E-Liquids",
    label: "Nic Salts & E-Liquids",
    metaTitle: "Nic Salts & E-Liquids Bangalore | Pod Salt & VGOD 30ml",
    metaDescription:
      "Order imported Pod Salt & VGOD nic salt e-liquids (30ml) in Bangalore. 100% sealed bottles with 30-60 min discreet delivery across Bengaluru.",
    h1: "Imported Nicotine Salts & E-Liquids in Bangalore",
    intro:
      "Shop UK and USA imported 30ml nicotine salt e-liquids including Pod Salt Hit The Spot Classic Tobacco and VGOD Cubano Black — sealed, batch-verified, and dispatched within 30–60 minutes across Bangalore.",
    faqs: [
      {
        question: "Which pod devices work best with 30ml nic salt e-liquids?",
        answer:
          "30ml 50VG/50PG nic salts pair best with low-wattage refillable pod systems (0.6Ω to 1.2Ω) such as Uwell Caliburn, Vaporesso XROS, and VOOPOO Argus.",
      },
      {
        question: "Are e-liquid bottles factory sealed?",
        answer:
          "Yes, every bottle arrives with an intact child-resistant tamper-evident seal inside discreet unbranded outer packaging.",
      },
    ],
  },
  {
    slug: "iqos-iluma",
    category: "Heated Tobacco",
    label: "IQOS ILUMA Kits",
    metaTitle: "IQOS ILUMA i Prime & One Bangalore | 30-Min Delivery",
    metaDescription:
      "Buy authentic IQOS ILUMA i Prime and IQOS ILUMA One heated tobacco devices in Bangalore with sealed boxes and same-day 30-60 min express delivery.",
    h1: "IQOS ILUMA Heated Tobacco Devices in Bangalore",
    intro:
      "Order genuine IQOS ILUMA i Prime and IQOS ILUMA One bladeless induction devices in Bangalore. Factory-sealed kits with rapid 30–60 minute courier dispatch across Koramangala, Indiranagar, Whitefield, HSR Layout, and MG Road.",
    faqs: [
      {
        question: "How fast is IQOS ILUMA delivery in Bangalore?",
        answer:
          "Orders across central, south-east, and east Bangalore are dispatched immediately and delivered within 30 to 60 minutes in discreet packaging.",
      },
      {
        question: "Are IQOS ILUMA kits brand new and sealed?",
        answer:
          "Yes, all IQOS ILUMA devices are 100% genuine, brand-new, and factory-sealed.",
      },
    ],
  },
];

export function getCategoryPageConfig(
  slug: CategoryPageConfig["slug"]
): CategoryPageConfig {
  const found = CATEGORY_PAGES.find((item) => item.slug === slug);
  if (!found) {
    throw new Error(`Unknown category page slug: ${slug}`);
  }
  return found;
}
