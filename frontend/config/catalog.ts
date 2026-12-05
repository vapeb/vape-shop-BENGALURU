export type ProductCategory =
  | "All"
  | "Disposable Vapes"
  | "Heated Tobacco"
  | "Starter Kits"
  | "Premium E-Liquids";

export interface CatalogProduct {
  id: string;
  slug: string;
  image: string;
  name: string;
  price: string;
  priceValue: number;
  brand: string;
  category: Exclude<ProductCategory, "All">;
  badge: string;
  specs: string;
  description: string;
  highlights: string[];
}

export interface NeighborhoodHub {
  name: string;
  eta: string;
  zone: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: "1",
    slug: "iget-move-b50000-blueberry-raspberry-ice",
    image: "/product/1.png",
    name: "IGET Move B50000 Blueberry Raspberry Ice",
    price: "₹2,700",
    priceValue: 2700,
    brand: "IGET",
    category: "Disposable Vapes",
    badge: "50K Puffs",
    specs: "High-Capacity Disposable • Blueberry Raspberry Ice",
    description:
      "IGET Move B50000 Blueberry Raspberry Ice delivers a balanced blend of sweet blueberry and tangy raspberry with a crisp icy finish, backed by scannable QR authenticity verification and same-day Bangalore delivery.",
    highlights: [
      "Factory-sealed with official IGET verification seal",
      "Blueberry Raspberry Ice dual-berry cooling profile",
      "30-60 minute express dispatch across Bangalore",
      "Discreet, tamper-evident outer packaging",
    ],
  },
  {
    id: "2",
    slug: "elfbar-ice-king-40k-blue-razz-miami-mint",
    image: "/product/2.png",
    name: "ELFBAR Ice King 40K Puffs (Blue Razz / Miami Mint)",
    price: "₹2,500",
    priceValue: 2500,
    brand: "ELFBAR",
    category: "Disposable Vapes",
    badge: "40K Puffs",
    specs: "Adjustable Ice Control • Blue Razz / Miami Mint",
    description:
      "ELFBAR Ice King 40K Puffs features customizable cooling intensity with popular Blue Razz and Miami Mint profiles, delivered fresh and QR-verified across Bengaluru.",
    highlights: [
      "Official ELFBAR hologram & scratch QR verification",
      "Adjustable cooling & smooth vapor output",
      "USB-C rechargeable high-capacity battery",
      "Same-day Bangalore doorstep delivery",
    ],
  },
  {
    id: "3",
    slug: "iget-move-b50000-cherry-berry-ice",
    image: "/product/3.png",
    name: "IGET Move B50000 Cherry Berry Ice",
    price: "₹2,700",
    priceValue: 2700,
    brand: "IGET",
    category: "Disposable Vapes",
    badge: "50K Puffs",
    specs: "High-Capacity Disposable • Cherry Berry Ice",
    description:
      "IGET Move B50000 Cherry Berry Ice pairs rich dark cherry with mixed summer berries and a refreshing menthol finish for long-lasting daily use.",
    highlights: [
      "100% genuine factory-sealed IGET hardware",
      "Rich Cherry Berry Ice flavor profile",
      "Consistent mesh coil vapor performance",
      "Express 30-60 min Bengaluru delivery",
    ],
  },
  {
    id: "4",
    slug: "iget-b5000-blueberry-ice-40k-digital-display",
    image: "/product/4.png",
    name: "IGET B5000 Blueberry Ice (40K Digital Display)",
    price: "₹2,500",
    priceValue: 2500,
    brand: "IGET",
    category: "Disposable Vapes",
    badge: "Digital Display",
    specs: "Digital E-Liquid & Battery Screen • Blueberry Ice",
    description:
      "IGET B5000 Blueberry Ice (40K Digital Display) includes a smart digital readout for battery and e-liquid levels alongside classic chilled blueberry flavor.",
    highlights: [
      "Clear digital battery and juice level display",
      "Authentic IGET scratch-off verification sticker",
      "Chilled Blueberry Ice flavor",
      "Fast same-day dispatch in Bangalore",
    ],
  },
  {
    id: "5",
    slug: "iget-move-b50000-2-in-1-strawberry-kiwi-watermelon",
    image: "/product/5.png",
    name: "IGET Move B50000 2-in-1 (Strawberry Kiwi & Watermelon)",
    price: "₹2,700",
    priceValue: 2700,
    brand: "IGET",
    category: "Disposable Vapes",
    badge: "2-in-1 Flavor",
    specs: "Dual Flavor Switch • Strawberry Kiwi & Watermelon",
    description:
      "IGET Move B50000 2-in-1 lets you switch effortlessly between Strawberry Kiwi and juicy Watermelon in a single rechargeable high-puff device.",
    highlights: [
      "Two distinct flavors in one device",
      "Scannable manufacturer authenticity code",
      "Rechargeable Type-C battery",
      "Discreet Bangalore express delivery",
    ],
  },
  {
    id: "6",
    slug: "elfbar-raya-d1-blue-razz-ice",
    image: "/product/6.png",
    name: "ELFBAR Raya D1 Blue Razz Ice",
    price: "₹2,000",
    priceValue: 2000,
    brand: "ELFBAR",
    category: "Disposable Vapes",
    badge: "Raya D1",
    specs: "Compact Ergonomic Body • Blue Razz Ice",
    description:
      "ELFBAR Raya D1 Blue Razz Ice offers a pocket-friendly ergonomic design with crisp blue raspberry sweetness and an icy exhale.",
    highlights: [
      "Genuine ELFBAR Raya series device",
      "Crisp Blue Razz Ice flavor",
      "Compact, leak-resistant chassis",
      "Same-day delivery across Bengaluru",
    ],
  },
  {
    id: "7",
    slug: "iget-move-b50000-2-in-1-original-blue-monster",
    image: "/product/7.png",
    name: "IGET Move B50000 2-in-1 (Original & Blue Monster)",
    price: "₹2,700",
    priceValue: 2700,
    brand: "IGET",
    category: "Disposable Vapes",
    badge: "2-in-1 Flavor",
    specs: "Dual Flavor Switch • Original & Blue Monster",
    description:
      "IGET Move B50000 2-in-1 (Original & Blue Monster) combines bold energy-inspired Blue Monster with classic Original flavor in one switchable unit.",
    highlights: [
      "Switch between Original and Blue Monster anytime",
      "100% authentic IGET QR-verified stock",
      "High-capacity rechargeable battery",
      "30-60 min Bangalore courier dispatch",
    ],
  },
  {
    id: "8",
    slug: "iget-b5000-strawberry-raspberry",
    image: "/product/8.png",
    name: "IGET B5000 Strawberry Raspberry",
    price: "₹2,500",
    priceValue: 2500,
    brand: "IGET",
    category: "Disposable Vapes",
    badge: "Bestseller",
    specs: "Smooth Mesh Coil • Strawberry Raspberry",
    description:
      "IGET B5000 Strawberry Raspberry blends ripe garden strawberries with tart red raspberries for a smooth, all-day fruity vape.",
    highlights: [
      "Verified original IGET packaging",
      "Balanced sweet-and-tart berry blend",
      "Smooth draw-activated firing",
      "Delivered discreetly in Bangalore",
    ],
  },
  {
    id: "9",
    slug: "iqos-iluma-i-prime-heated-tobacco-kit",
    image: "/product/9.png",
    name: "IQOS ILUMA i Prime Heated Tobacco Kit",
    price: "₹22,500",
    priceValue: 22500,
    brand: "IQOS",
    category: "Heated Tobacco",
    badge: "Flagship Kit",
    specs: "Smartcore Induction • Touch Screen & FlexPuff",
    description:
      "IQOS ILUMA i Prime is the flagship bladeless heated tobacco system featuring a sleek touch screen, Pause Mode, FlexPuff, and Smartcore Induction technology.",
    highlights: [
      "Bladeless Smartcore Induction heating system",
      "Interactive touch screen with Pause Mode",
      "Factory-sealed authentic IQOS ILUMA i Prime kit",
      "Priority same-day Bangalore delivery",
    ],
  },
  {
    id: "10",
    slug: "iqos-iluma-i-one-slate-blue-kit",
    image: "/product/10.png",
    name: "IQOS ILUMA i One Slate Blue Kit",
    price: "₹12,500",
    priceValue: 12500,
    brand: "IQOS",
    category: "Heated Tobacco",
    badge: "All-in-One",
    specs: "Slate Blue Finish • 20 Consecutive Uses",
    description:
      "IQOS ILUMA i One Slate Blue Kit delivers up to 20 consecutive uses on a single charge in a durable, compact all-in-one anodized aluminum body.",
    highlights: [
      "All-in-one pocket-sized heated tobacco device",
      "Up to 20 consecutive sessions per charge",
      "Auto-start & bladeless induction heating",
      "100% genuine sealed box in Bangalore",
    ],
  },
  {
    id: "11",
    slug: "elfbar-raya-d3-pro-30k-black-gold-edition",
    image: "/product/11.png",
    name: "ELFBAR Raya D3 Pro 30K Black Gold Edition",
    price: "₹2,500",
    priceValue: 2500,
    brand: "ELFBAR",
    category: "Disposable Vapes",
    badge: "30K Pro",
    specs: "Black Gold Finish • 3 Power Modes & Display",
    description:
      "ELFBAR Raya D3 Pro 30K Black Gold Edition pairs a premium matte-black and gold aesthetic with adjustable wattage modes and a crisp side display.",
    highlights: [
      "Three selectable output modes (Lite, Smooth, Turbo)",
      "Large digital battery & juice indicator",
      "Authentic ELFBAR QR verification sticker",
      "Express 30-60 min Bangalore dispatch",
    ],
  },
  {
    id: "12",
    slug: "elfbar-raya-d3-25k-puffs-flavor-showcase",
    image: "/product/12.png",
    name: "ELFBAR Raya D3 25K Puffs Flavor Showcase",
    price: "₹2,000",
    priceValue: 2000,
    brand: "ELFBAR",
    category: "Disposable Vapes",
    badge: "25K Puffs",
    specs: "Dual Mesh Coil • Digital Side Screen",
    description:
      "ELFBAR Raya D3 25K Puffs offers rich, consistent flavor delivery with dual mesh coils, adjustable airflow, and a clear side-mounted status screen.",
    highlights: [
      "25,000 puff capacity with USB-C fast recharge",
      "Dual mesh coil for steady flavor output",
      "100% genuine ELFBAR sealed stock",
      "Same-day delivery across Bengaluru",
    ],
  },
  {
    id: "13",
    slug: "elfbar-ice-king-40k-fruit-edition",
    image: "/product/13.png",
    name: "ELFBAR Ice King 40K Fruit Edition",
    price: "₹2,500",
    priceValue: 2500,
    brand: "ELFBAR",
    category: "Disposable Vapes",
    badge: "Fruit Edition",
    specs: "40K Puffs • 5-Level Coolness Control",
    description:
      "ELFBAR Ice King 40K Fruit Edition brings vibrant tropical and orchard fruit blends with customizable ice levels for a tailored cooling hit.",
    highlights: [
      "5-level adjustable coolness slider",
      "High-capacity 40,000 puff endurance",
      "Official ELFBAR QR verification code",
      "30-60 min Bangalore doorstep delivery",
    ],
  },
  {
    id: "14",
    slug: "elfbar-raya-sobo-40k-puffs-gold-edition",
    image: "/product/14.png",
    name: "ELFBAR Raya Sobo 40K Puffs Gold Edition",
    price: "₹2,500",
    priceValue: 2500,
    brand: "ELFBAR",
    category: "Disposable Vapes",
    badge: "Gold Edition",
    specs: "40K Puffs • Gold Luxury Finish",
    description:
      "ELFBAR Raya Sobo 40K Puffs Gold Edition stands out with its metallic gold finish, smooth airflow tuning, and long-lasting rechargeable battery.",
    highlights: [
      "Signature Gold Edition ELFBAR chassis",
      "Up to 40,000 puffs with USB-C charging",
      "QR-verified authentic manufacturer seal",
      "Discreet same-day Bangalore delivery",
    ],
  },
  {
    id: "15",
    slug: "elfbar-ice-king-40k-summer-edition",
    image: "/product/15.png",
    name: "ELFBAR Ice King 40K Summer Edition",
    price: "₹2,500",
    priceValue: 2500,
    brand: "ELFBAR",
    category: "Disposable Vapes",
    badge: "Summer Edition",
    specs: "40K Puffs • Chilled Summer Fruit Profiles",
    description:
      "ELFBAR Ice King 40K Summer Edition delivers crisp, refreshing summer fruit flavors paired with adjustable cooling and reliable mesh coil performance.",
    highlights: [
      "Adjustable ice control for hot Bangalore days",
      "Rechargeable high-capacity disposable",
      "100% genuine ELFBAR sealed unit",
      "Fast dispatch across Bengaluru hubs",
    ],
  },
  {
    id: "16",
    slug: "iqos-iluma-i-one-neon-multi-color-edition",
    image: "/product/16.png",
    name: "IQOS ILUMA i One Neon Multi-Color Edition",
    price: "₹12,500",
    priceValue: 12500,
    brand: "IQOS",
    category: "Heated Tobacco",
    badge: "Limited Edition",
    specs: "Neon Multi-Color • All-in-One Induction Kit",
    description:
      "IQOS ILUMA i One Neon Multi-Color Edition features a vibrant limited-edition finish with Smartcore Induction heating and up to 20 consecutive uses.",
    highlights: [
      "Limited-edition Neon Multi-Color finish",
      "No blade, no cleaning required",
      "Factory-sealed authentic IQOS kit",
      "Priority same-day Bangalore delivery",
    ],
  },
  {
    id: "17",
    slug: "iqos-iluma-i-one-moss-green-edition",
    image: "/product/17.png",
    name: "IQOS ILUMA i One Moss Green Edition",
    price: "₹12,500",
    priceValue: 12500,
    brand: "IQOS",
    category: "Heated Tobacco",
    badge: "Moss Green",
    specs: "Moss Green Finish • 20 Consecutive Uses",
    description:
      "IQOS ILUMA i One Moss Green Edition combines an understated matte moss-green finish with dependable Smartcore Induction performance.",
    highlights: [
      "Sleek Moss Green all-in-one body",
      "Up to 20 consecutive sessions per charge",
      "100% genuine factory-sealed device",
      "Express courier dispatch in Bangalore",
    ],
  },
  {
    id: "18",
    slug: "pro-tube-60w-refillable-vape-pen-kit",
    image: "/product/18.png",
    name: "Pro Tube 60W Refillable Vape Pen Kit",
    price: "₹4,999",
    priceValue: 4999,
    brand: "PRO TUBE",
    category: "Starter Kits",
    badge: "60W Kit",
    specs: "60W Adjustable Output • Refillable Tank",
    description:
      "Pro Tube 60W Refillable Vape Pen Kit is a versatile cylindrical mod kit offering up to 60W output, replaceable mesh coils, and a leak-resistant refillable tank.",
    highlights: [
      "Up to 60W regulated power output",
      "Refillable tank compatible with freebase & salt liquids",
      "USB-C fast charging & durable metal body",
      "Same-day delivery across Bangalore",
    ],
  },
  {
    id: "19",
    slug: "vgod-cubano-black-tobacco-60w-kit-nic-salt-30ml",
    image: "/product/19.png",
    name: "VGOD Cubano Black Tobacco 60W Kit + Nic Salt 30ml",
    price: "₹3,000",
    priceValue: 3000,
    brand: "VGOD",
    category: "Premium E-Liquids",
    badge: "Combo Kit",
    specs: "60W Pod/Pen Setup + VGOD Cubano Black 30ml",
    description:
      "VGOD Cubano Black Tobacco 60W Kit + Nic Salt 30ml pairs a 60W refillable setup with VGOD's iconic aged Cuban cigar & rich vanilla custard nicotine salt.",
    highlights: [
      "Includes 30ml VGOD Cubano Black Nic Salt",
      "Rich aged tobacco with smooth vanilla custard",
      "Complete 60W starter combo ready to vape",
      "100% authentic sealed stock in Bangalore",
    ],
  },
  {
    id: "20",
    slug: "vgod-cubano-black-tobacco-50w-ice-kit-nic-salt-30ml",
    image: "/product/20.png",
    name: "VGOD Cubano Black Tobacco 50W Ice Kit + Nic Salt 30ml",
    price: "₹3,000",
    priceValue: 3000,
    brand: "VGOD",
    category: "Premium E-Liquids",
    badge: "Ice Combo",
    specs: "50W Kit + VGOD Cubano Black Ice 30ml",
    description:
      "VGOD Cubano Black Tobacco 50W Ice Kit + Nic Salt 30ml combines a 50W refillable device with chilled Cubano Black tobacco e-liquid for a crisp finish.",
    highlights: [
      "Includes 30ml VGOD Cubano Black Ice Nic Salt",
      "Bold tobacco notes with a cool menthol exhale",
      "Ready-to-use 50W refillable combo",
      "30-60 min discreet Bangalore delivery",
    ],
  },
];

export const CATEGORIES: { label: ProductCategory; count: number }[] = [
  { label: "All", count: CATALOG_PRODUCTS.length },
  {
    label: "Disposable Vapes",
    count: CATALOG_PRODUCTS.filter((p) => p.category === "Disposable Vapes").length,
  },
  {
    label: "Heated Tobacco",
    count: CATALOG_PRODUCTS.filter((p) => p.category === "Heated Tobacco").length,
  },
  {
    label: "Starter Kits",
    count: CATALOG_PRODUCTS.filter((p) => p.category === "Starter Kits").length,
  },
  {
    label: "Premium E-Liquids",
    count: CATALOG_PRODUCTS.filter((p) => p.category === "Premium E-Liquids").length,
  },
];

export const BANGALORE_NEIGHBORHOODS: NeighborhoodHub[] = [
  { name: "Indiranagar", eta: "25-35 mins", zone: "East / Central" },
  { name: "Koramangala", eta: "25-35 mins", zone: "South-East" },
  { name: "MG Road & Brigade Rd", eta: "25-40 mins", zone: "Central" },
  { name: "HSR Layout", eta: "30-45 mins", zone: "South-East" },
  { name: "Whitefield", eta: "35-60 mins", zone: "East" },
  { name: "Bellandur", eta: "30-50 mins", zone: "Outer Ring Road" },
  { name: "Marathahalli", eta: "35-55 mins", zone: "East" },
  { name: "Jayanagar", eta: "30-45 mins", zone: "South" },
  { name: "JP Nagar", eta: "35-50 mins", zone: "South" },
  { name: "BTM Layout", eta: "30-45 mins", zone: "South" },
  { name: "Electronic City", eta: "40-60 mins", zone: "South" },
  { name: "Hebbal", eta: "35-55 mins", zone: "North" },
  { name: "Yelahanka", eta: "45-60 mins", zone: "North" },
  { name: "Malleshwaram", eta: "30-50 mins", zone: "North-West" },
  { name: "Banashankari", eta: "35-55 mins", zone: "South-West" },
];

export const SERVICE_PILLARS = [
  {
    productTag: "QR Verification",
    title: "Manufacturer Scratch & Scan Seal",
    detail:
      "Every device ships factory-sealed with an intact hologram sticker so you can verify authenticity directly on the brand's official website.",
    areaTag: "All Bangalore Orders",
  },
  {
    productTag: "Discreet Packaging",
    title: "Plain Tamper-Proof Outer Wrap",
    detail:
      "Orders are packed in unbranded, secure, tamper-evident outer sleeves to protect your privacy at apartment gates and tech parks.",
    areaTag: "Home & Office Delivery",
  },
  {
    productTag: "Indiranagar & Koramangala",
    title: "Rapid Central & South-East Dispatch",
    detail:
      "Dedicated local courier routing helps fulfill orders across Indiranagar, Koramangala, HSR Layout, and MG Road within 30-60 minutes.",
    areaTag: "Express Hub",
  },
  {
    productTag: "Whitefield & Bellandur",
    title: "IT Corridor Same-Day Coverage",
    detail:
      "Same-day doorstep delivery across Whitefield, Marathahalli, Bellandur, and Outer Ring Road tech campuses with live rider updates.",
    areaTag: "East Bangalore",
  },
  {
    productTag: "WhatsApp Support",
    title: "Real-Time Stock & Coil Guidance",
    detail:
      "Need help matching pod resistance or checking flavor availability? Message our Bangalore desk directly for instant confirmation.",
    areaTag: "Same-Day Desk",
  },
  {
    productTag: "Curated Hardware",
    title: "Fresh Batches Only",
    detail:
      "We stock fast-moving disposable vapes, heated tobacco kits, starter kits, and imported e-liquids stored in climate-controlled conditions.",
    areaTag: "100% Genuine Stock",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Which is the most reliable way to order authentic vapes in Bangalore?",
    answer:
      "Vape Shop Bangalore offers 100% authentic devices with scannable manufacturer QR codes, 30-60 minute rapid doorstep delivery, and coverage across Indiranagar, Koramangala, Whitefield, HSR Layout, MG Road, and nearby Bengaluru pin codes.",
  },
  {
    question: "How fast is same-day delivery in Bangalore?",
    answer:
      "Most central, south-east, and east Bangalore orders (including Indiranagar, Koramangala, HSR Layout, and Bellandur) are dispatched immediately and delivered within 30 to 60 minutes, depending on traffic and pin code.",
  },
  {
    question: "How can I verify that my vape device is 100% original?",
    answer:
      "Every box arrives factory-sealed with a manufacturer security hologram and scratch-off QR code. You can scan the code directly on the official brand verification portal before use.",
  },
  {
    question: "Is the delivery packaging discreet?",
    answer:
      "Yes. All orders are packed in plain, unbranded, tamper-evident outer packaging with no external product labels, suitable for residential apartments and office towers.",
  },
  {
    question: "What brands and categories do you carry?",
    answer:
      "Our curated Bangalore catalog includes IGET Move & B5000, ELFBAR Ice King & Raya series, IQOS ILUMA i Prime & One kits, Pro Tube 60W, and VGOD Cubano Black Tobacco kits with 30ml nic salts.",
  },
];

export const FOOTER_BRANDS = [
  "IGET Move B50000 & B5000 Series",
  "ELFBAR Ice King 40K & Raya D3 Pro",
  "IQOS ILUMA i Prime & One Kits",
  "VGOD Cubano Black Tobacco Combos",
  "Pro Tube 60W Refillable Vape Pen",
];

export const FOOTER_CATEGORIES = [
  "High-Puff Disposable Vapes (25K to 50K)",
  "IQOS Heated Tobacco Kits",
  "Refillable 60W Starter Kits",
  "VGOD Nicotine Salt Combos (30ml)",
  "2-in-1 Dual Flavor Devices",
];

export const FOOTER_HUBS = [
  "Vape Delivery Indiranagar (25-35 Mins)",
  "Vape Shop Koramangala & HSR Layout",
  "Vape Delivery Whitefield & ITPL",
  "Vape Store MG Road & Brigade Road",
  "Vape Shop Jayanagar & JP Nagar",
  "Same-Day Delivery Bellandur & ORR",
  "Vape Delivery Marathahalli & Brookefield",
  "Vape Delivery Hebbal & Electronic City",
];

export const TRENDING_SEARCHES = [
  "Buy Vapes Online Bangalore",
  "IGET Move B50000 Bangalore",
  "ELFBAR Ice King 40K Bengaluru",
  "IQOS ILUMA i Prime Bangalore",
  "Same Day Vape Delivery Bangalore",
  "VGOD Cubano Black Bangalore",
  "Pro Tube 60W Vape Kit Bengaluru",
  "Discreet Vape Delivery Karnataka",
  "Vape Store Indiranagar Express",
  "Vape Delivery Koramangala",
  "100% Genuine Scannable Vapes",
];

