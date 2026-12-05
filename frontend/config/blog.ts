export type BlogCategory =
  | "All"
  | "Buying Guides"
  | "Device Reviews"
  | "Bangalore Delivery"
  | "E-Liquids";

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: Exclude<BlogCategory, "All">;
  date: string;
  readTime: string;
  sections: { heading: string; body: string }[];
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  "All",
  "Buying Guides",
  "Device Reviews",
  "Bangalore Delivery",
  "E-Liquids",
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    slug: "best-disposable-vape-in-bangalore-2026-guide",
    title: "Best Disposable Vape in Bangalore (2026 Buyer's Guide)",
    excerpt:
      "Compare top-selling disposable vapes in Bangalore including IGET Move B50000, ELFBAR Ice King 40K, and ELFBAR Raya D3 Pro by puff count, battery, and flavor.",
    category: "Buying Guides",
    date: "10 March 2026",
    readTime: "6 min read",
    sections: [
      {
        heading: "What Makes a Great Disposable Vape in Bengaluru",
        body: "With humid monsoons and warm afternoons in Bangalore, buyers prefer rechargeable high-puff disposables with leak-resistant mesh coils and USB-C charging. Always check for an intact manufacturer scratch-off QR seal before opening.",
      },
      {
        heading: "Top Picks: IGET Move B50000 vs ELFBAR Ice King 40K",
        body: "IGET Move B50000 stands out for its 2-in-1 dual flavor switching and 50K puff endurance, while ELFBAR Ice King 40K lets you adjust cooling intensity across Blue Razz and Miami Mint profiles.",
      },
    ],
  },
  {
    id: 2,
    slug: "where-to-buy-authentic-vape-in-bangalore-same-day",
    title: "Where to Buy Authentic Vapes in Bangalore — Fast Same-Day Express",
    excerpt:
      "How to order 100% genuine QR-verified vapes across Indiranagar, Koramangala, Whitefield, and HSR Layout with 30-60 minute discreet delivery.",
    category: "Bangalore Delivery",
    date: "15 March 2026",
    readTime: "5 min read",
    sections: [
      {
        heading: "Avoiding Counterfeits in Local Markets",
        body: "Unverified street stalls often carry clones without working QR codes. Ordering from a dedicated Bangalore hub ensures factory-sealed boxes you can authenticate on official brand portals.",
      },
      {
        heading: "30-60 Minute Local Hub Dispatch",
        body: "Our local courier network covers Koramangala, Indiranagar, HSR Layout, Whitefield, and MG Road with plain tamper-evident packaging.",
      },
    ],
  },
  {
    id: 3,
    slug: "iget-move-b50000-review-flavors-and-performance",
    title: "IGET Move B50000 Review: Flavors, Dual Mode & Battery Life",
    excerpt:
      "A closer look at the IGET Move B50000 series including Blueberry Raspberry Ice, Cherry Berry Ice, and 2-in-1 dual flavor editions.",
    category: "Device Reviews",
    date: "18 March 2026",
    readTime: "5 min read",
    sections: [
      {
        heading: "50,000 Puff Endurance & USB-C Recharge",
        body: "The IGET Move B50000 is engineered for extended longevity with a smart battery indicator and consistent mesh coil vapor output from the first puff to the last.",
      },
      {
        heading: "Best-Selling Flavors in Bangalore",
        body: "Blueberry Raspberry Ice and 2-in-1 Strawberry Kiwi & Watermelon remain top choices for smooth cooling without harsh throat hit.",
      },
    ],
  },
  {
    id: 4,
    slug: "elfbar-ice-king-40k-puffs-cooling-control-explained",
    title: "ELFBAR Ice King 40K Puffs: How Adjustable Cooling Works",
    excerpt:
      "Explore the ELFBAR Ice King 40K Fruit Edition, Summer Edition, and Blue Razz / Miami Mint variants with customizable ice levels.",
    category: "Device Reviews",
    date: "22 March 2026",
    readTime: "4 min read",
    sections: [
      {
        heading: "Customizing Your Menthol Level",
        body: "Unlike fixed-menthol disposables, ELFBAR Ice King 40K lets you dial cooling up or down depending on whether you want a mild breeze or an intense icy exhale.",
      },
      {
        heading: "Authenticating Your ELFBAR Box",
        body: "Every genuine ELFBAR features a security hologram and scannable QR code on the outer box that verifies directly on elfbar.com.",
      },
    ],
  },
  {
    id: 5,
    slug: "iqos-iluma-i-prime-vs-iqos-iluma-i-one-bangalore",
    title: "IQOS ILUMA i Prime vs IQOS ILUMA i One: Which Kit Should You Buy?",
    excerpt:
      "Comparing flagship touch-screen IQOS ILUMA i Prime (₹22,500) with the compact all-in-one IQOS ILUMA i One (₹12,500) in Bangalore.",
    category: "Buying Guides",
    date: "25 March 2026",
    readTime: "6 min read",
    sections: [
      {
        heading: "Bladeless Smartcore Induction Heating",
        body: "Both devices use bladeless Smartcore Induction technology—meaning zero broken blades, no ash, and no cleaning required after sessions.",
      },
      {
        heading: "Choosing Between Prime and One",
        body: "Choose ILUMA i Prime for Pause Mode, FlexPuff, and an interactive touch screen; choose ILUMA i One (Slate Blue, Moss Green, or Neon Multi-Color) for 20 consecutive pocket-ready uses.",
      },
    ],
  },
  {
    id: 6,
    slug: "vape-delivery-in-koramangala-and-hsr-layout-guide",
    title: "Same-Day Vape Delivery in Koramangala & HSR Layout: What to Expect",
    excerpt:
      "Everything you need to know about 30-45 minute express dispatch, discreet apartment gate drop-offs, and WhatsApp ordering in South-East Bangalore.",
    category: "Bangalore Delivery",
    date: "29 March 2026",
    readTime: "4 min read",
    sections: [
      {
        heading: "Fast Routing Around 80ft Road & 27th Main",
        body: "Our Koramangala and HSR Layout hubs keep high-demand IGET, ELFBAR, and VGOD stock ready for immediate rider pickup.",
      },
      {
        heading: "Privacy-First Packaging",
        body: "Every parcel arrives in a plain, unbranded tamper-evident sleeve with zero external product branding.",
      },
    ],
  },
  {
    id: 7,
    slug: "how-to-verify-original-vape-qr-code-before-use",
    title: "How to Verify Original Vape QR Codes & Hologram Seals",
    excerpt:
      "A step-by-step checklist to authenticate ELFBAR, IGET, IQOS, and VGOD products so you never end up with a counterfeit device.",
    category: "Buying Guides",
    date: "02 April 2026",
    readTime: "5 min read",
    sections: [
      {
        heading: "Step 1: Inspect the Factory Shrink Wrap & Seal",
        body: "Authentic devices arrive tightly sealed with crisp printing, accurate font spacing, and an unscratched security hologram.",
      },
      {
        heading: "Step 2: Scan on the Official Brand Domain",
        body: "Scratch the silver coating and scan the QR code with your phone camera. Verify the URL belongs to the official manufacturer before confirming first-time verification.",
      },
    ],
  },
  {
    id: 8,
    slug: "vgod-cubano-black-tobacco-60w-kit-review",
    title: "VGOD Cubano Black Tobacco 60W Kit + Nic Salt 30ml Review",
    excerpt:
      "Why tobacco and dessert lovers in Bangalore choose the VGOD Cubano Black 60W & 50W Ice combo kits with 30ml nicotine salts.",
    category: "E-Liquids",
    date: "06 April 2026",
    readTime: "5 min read",
    sections: [
      {
        heading: "Rich Cuban Cigar & Vanilla Custard Notes",
        body: "VGOD Cubano Black blends aged tobacco leaves with creamy vanilla custard for a smooth, full-bodied draw that satisfies former smokers.",
      },
      {
        heading: "60W Standard vs 50W Ice Edition",
        body: "Pick the 60W kit for warm, classic custard tobacco, or the 50W Ice combo if you prefer a crisp menthol finish.",
      },
    ],
  },
  {
    id: 9,
    slug: "elfbar-raya-d3-pro-30k-black-gold-edition-review",
    title: "ELFBAR Raya D3 Pro 30K Black Gold Edition: Power Modes Tested",
    excerpt:
      "Testing Lite, Smooth, and Turbo output modes on the ELFBAR Raya D3 Pro 30K Black Gold Edition.",
    category: "Device Reviews",
    date: "10 April 2026",
    readTime: "4 min read",
    sections: [
      {
        heading: "Three Wattage Modes in One Sleek Body",
        body: "Switch to Lite mode to maximize puff count up to 30K, or bump up to Turbo mode for denser clouds and warmer flavor.",
      },
      {
        heading: "Side Digital Display",
        body: "The high-contrast side screen clearly shows both remaining battery percentage and e-liquid level at a glance.",
      },
    ],
  },
  {
    id: 10,
    slug: "vape-delivery-whitefield-marathahalli-bellandur-orr",
    title: "Vape Delivery in Whitefield, Marathahalli & Bellandur (ORR Guide)",
    excerpt:
      "How tech park professionals along Outer Ring Road and ITPL get same-day 35-60 minute vape delivery without leaving the office.",
    category: "Bangalore Delivery",
    date: "14 April 2026",
    readTime: "4 min read",
    sections: [
      {
        heading: "Coverage Across ITPL, Ecospace & Brookefield",
        body: "We dispatch daily across Whitefield (560066), Bellandur (560103), and Marathahalli (560037) with live WhatsApp coordination.",
      },
      {
        heading: "Quick WhatsApp Confirmation",
        body: "Share your pin code or landmark on WhatsApp (+91 80531 96885) to get an instant ETA and stock check.",
      },
    ],
  },
  {
    id: 11,
    slug: "pro-tube-60w-refillable-vape-pen-kit-guide",
    title: "Pro Tube 60W Refillable Vape Pen Kit: Setup & Coil Care",
    excerpt:
      "A beginner-friendly guide to filling, priming coils, and adjusting wattage on the Pro Tube 60W Refillable Vape Pen Kit (₹4,999).",
    category: "Device Reviews",
    date: "18 April 2026",
    readTime: "5 min read",
    sections: [
      {
        heading: "Priming Your Coil Properly",
        body: "After filling the tank, wait 5 to 10 minutes before firing so the cotton wick saturates completely and prevents dry hits.",
      },
      {
        heading: "Freebase vs Nicotine Salt Compatibility",
        body: "Use lower wattage with higher-resistance coils for 30ml nic salts, and higher wattage up to 60W for thick freebase e-liquids.",
      },
    ],
  },
  {
    id: 12,
    slug: "nicotine-salts-vs-freebase-e-liquids-explained",
    title: "Nicotine Salts vs Freebase E-Liquids: Which Is Right for You?",
    excerpt:
      "Understand throat hit, absorption speed, and device wattage matching for 30ml nicotine salts and freebase juices.",
    category: "E-Liquids",
    date: "22 April 2026",
    readTime: "5 min read",
    sections: [
      {
        heading: "Why Nicotine Salts Feel Smoother",
        body: "Nicotine salts use benzoic acid to lower alkalinity, allowing higher strengths with a noticeably smoother inhale in low-wattage pod kits.",
      },
      {
        heading: "When to Choose Freebase",
        body: "Freebase e-liquids excel in 40W-60W sub-ohm starter kits where larger vapor production and lower nicotine levels are preferred.",
      },
    ],
  },
  {
    id: 13,
    slug: "iget-b5000-blueberry-ice-digital-display-40k-review",
    title: "IGET B5000 Blueberry Ice (40K Digital Display) — What's New?",
    excerpt:
      "Why the 40K Digital Display edition of IGET B5000 Blueberry Ice is a favorite across Indiranagar and MG Road.",
    category: "Device Reviews",
    date: "26 April 2026",
    readTime: "4 min read",
    sections: [
      {
        heading: "No More Guessing Battery or Liquid Levels",
        body: "The integrated digital screen removes guesswork so you know exactly when to plug in your USB-C cable.",
      },
      {
        heading: "Classic Blueberry Ice Profile",
        body: "Clean sweet blueberry on the inhale followed by a balanced icy finish.",
      },
    ],
  },
  {
    id: 14,
    slug: "elfbar-raya-sobo-40k-gold-edition-features",
    title: "ELFBAR Raya Sobo 40K Puffs Gold Edition: Design & Airflow",
    excerpt:
      "Inspecting the metallic Gold Edition finish, puff endurance, and flavor consistency of the ELFBAR Raya Sobo 40K.",
    category: "Device Reviews",
    date: "30 April 2026",
    readTime: "4 min read",
    sections: [
      {
        heading: "Luxury Gold Chassis",
        body: "Built with a refined gold finish and comfortable mouthpiece geometry for effortless daily carry.",
      },
      {
        heading: "Consistent Flavor Through 40,000 Puffs",
        body: "Dual mesh heating keeps fruit notes bright without muting mid-way through the device's lifespan.",
      },
    ],
  },
  {
    id: 15,
    slug: "indiranagar-mg-road-express-vape-delivery-guide",
    title: "Indiranagar & MG Road Express Vape Delivery (25-40 Min Guide)",
    excerpt:
      "Fastest central Bangalore dispatch routes covering 100ft Road, CMH Road, Church Street, and Brigade Road.",
    category: "Bangalore Delivery",
    date: "04 May 2026",
    readTime: "4 min read",
    sections: [
      {
        heading: "Central Hub Speed",
        body: "Orders placed in Indiranagar (560038) and MG Road (560001) benefit from our shortest courier distances.",
      },
      {
        heading: "Live Stock Check on WhatsApp",
        body: "Message us before checkout to confirm your exact flavor or IQOS kit variant is ready for immediate rider handoff.",
      },
    ],
  },
  {
    id: 16,
    slug: "2-in-1-dual-flavor-disposable-vapes-guide",
    title: "2-in-1 Dual Flavor Disposable Vapes: Are They Worth It?",
    excerpt:
      "How IGET Move B50000 2-in-1 models let you switch between Strawberry Kiwi & Watermelon or Original & Blue Monster.",
    category: "Buying Guides",
    date: "08 May 2026",
    readTime: "4 min read",
    sections: [
      {
        heading: "Preventing Vaper's Tongue",
        body: "Switching between two distinct flavor chambers keeps your palate fresh without carrying two separate devices.",
      },
      {
        heading: "Top 2-in-1 Combos",
        body: "Strawberry Kiwi & Watermelon offers dual fruit refreshment, while Original & Blue Monster pairs classic richness with an energy-style chill.",
      },
    ],
  },
  {
    id: 17,
    slug: "how-to-store-vapes-and-eliquids-in-bangalore-weather",
    title: "How to Store Vapes & E-Liquids Properly in Bangalore Weather",
    excerpt:
      "Simple storage tips to protect battery health, prevent coil flooding, and preserve nicotine salt flavor quality.",
    category: "E-Liquids",
    date: "12 May 2026",
    readTime: "4 min read",
    sections: [
      {
        heading: "Keep Away from Direct Sunlight & Car Dashboards",
        body: "High heat thins e-liquid and can stress lithium-ion batteries. Store devices upright at room temperature.",
      },
      {
        heading: "Use Standard 5V USB-C Charging",
        body: "Avoid high-wattage laptop fast chargers on disposable vapes; a standard 5V/1A or 5V/2A adapter preserves coil and battery longevity.",
      },
    ],
  },
  {
    id: 18,
    slug: "elfbar-raya-d1-vs-raya-d3-comparison-bangalore",
    title: "ELFBAR Raya D1 vs Raya D3: Compact vs High-Puff Comparison",
    excerpt:
      "Comparing the compact ELFBAR Raya D1 Blue Razz Ice (₹2,000) with the 25K-30K Raya D3 series.",
    category: "Buying Guides",
    date: "16 May 2026",
    readTime: "5 min read",
    sections: [
      {
        heading: "Portability vs Maximum Puff Count",
        body: "Raya D1 is ultra-lightweight for pockets, while Raya D3 and D3 Pro add larger e-liquid capacity, digital screens, and adjustable power modes.",
      },
      {
        heading: "Price & Value Breakdown",
        body: "At ₹2,000 for Raya D1 and Raya D3 25K, and ₹2,500 for Raya D3 Pro 30K, all three offer strong value for authentic ELFBAR hardware.",
      },
    ],
  },
  {
    id: 19,
    slug: "south-bangalore-vape-delivery-jayanagar-jp-nagar-ecity",
    title: "South Bangalore Vape Delivery: Jayanagar, JP Nagar & Electronic City",
    excerpt:
      "Pin code coverage, estimated courier windows, and discreet packaging details for South Bengaluru neighborhoods.",
    category: "Bangalore Delivery",
    date: "20 May 2026",
    readTime: "4 min read",
    sections: [
      {
        heading: "Covering 560011, 560078 & 560100",
        body: "Our South Bangalore dispatch lane serves Jayanagar, JP Nagar, BTM Layout, Bannerghatta Road, and Electronic City Phase 1 & 2.",
      },
      {
        heading: "Same-Day Dispatch Guarantee",
        body: "Orders confirmed during operating hours (10 AM – 11 PM) are dispatched the same day with live rider updates.",
      },
    ],
  },
  {
    id: 20,
    slug: "first-time-vape-buyer-checklist-bangalore-adults",
    title: "First-Time Vape Buyer Checklist in Bangalore (18+ Adults)",
    excerpt:
      "How to pick your first device—disposable, heated tobacco, or refillable 60W kit—based on flavor preference and budget.",
    category: "Buying Guides",
    date: "24 May 2026",
    readTime: "5 min read",
    sections: [
      {
        heading: "Start Simple or Go Refillable?",
        body: "If you want zero maintenance, start with an IGET or ELFBAR disposable. If you prefer customizable liquids, a Pro Tube 60W or VGOD combo kit lowers long-term running cost.",
      },
      {
        heading: "Ask Our Bangalore Desk",
        body: "Need help choosing? Message us on WhatsApp (+91 80531 96885) for quick, honest recommendations.",
      },
    ],
  },
];
