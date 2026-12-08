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
  originalPrice?: string;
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
    id: "new-1",
    slug: "elfbar-bc5000-disposable-vape-grape-energy",
    image: "/product2/1.jpg",
    name: "Elfbar BC5000 Disposable Vape (Grape Energy)",
    price: "₹1,399",
    originalPrice: "₹1,800",
    priceValue: 1399,
    brand: "ELFBAR",
    category: "Disposable Vapes",
    badge: "5000 Puffs",
    specs: "USB-C Rechargeable • Grape Energy Flavour",
    description:
      "Elfbar BC5000 Disposable Vape (Grape Energy) delivers rich sweet grape with an energizing finish in a compact USB-C rechargeable body, backed by QR authenticity verification and 30-60 min Bangalore delivery.",
    highlights: [
      "100% genuine Elfbar with scannable verification QR",
      "5000 puffs capacity with Type-C fast recharge",
      "30-60 minute express delivery across Bangalore",
      "Discreet, sealed tamper-proof packaging",
    ],
  },
  {
    id: "new-2",
    slug: "nasty-bolt-50k-hyper-puff-disposable-vape",
    image: "/product2/25.jpg",
    name: "Nasty Bolt 50K Hyper Puff Disposable Vape",
    price: "₹2,599",
    originalPrice: "₹3,400",
    priceValue: 2599,
    brand: "NASTY",
    category: "Disposable Vapes",
    badge: "50K Puffs",
    specs: "Hyper Puff • Dual Mesh & Smart Display",
    description:
      "Nasty Bolt 50K Hyper Puff Disposable Vape offers ultra-long 50,000-puff performance with bold Nasty flavour delivery and smart battery/e-liquid readout, delivered same-day in Bangalore.",
    highlights: [
      "Official Nasty Worldwide sealed stock",
      "Up to 50,000 puffs with smart LED display",
      "Same-day 30-60 min Bangalore courier dispatch",
      "Discreet unbranded outer packaging",
    ],
  },
  {
    id: "new-3",
    slug: "lost-mary-mt35000-turbo-pineapple-lime",
    image: "/product2/3.jpg",
    name: "Lost Mary MT35000 Turbo Disposable Vape (Pineapple Lime)",
    price: "₹2,399",
    originalPrice: "₹3,000",
    priceValue: 2399,
    brand: "LOST MARY",
    category: "Disposable Vapes",
    badge: "35K Puffs",
    specs: "Turbo Mode • Pineapple Lime",
    description:
      "Lost Mary MT35000 Turbo (Pineapple Lime) pairs tangy tropical pineapple with zesty lime and Turbo power mode for intense clouds, available for express Bangalore delivery.",
    highlights: [
      "Authentic Lost Mary sealed unit with QR check",
      "Smooth & Turbo modes up to 35,000 puffs",
      "30-60 minute doorstep delivery in Bengaluru",
      "USB-C rechargeable long-life battery",
    ],
  },
  {
    id: "new-4",
    slug: "iget-10000-puffs-disposable-pod-device",
    image: "/product2/4.jpg",
    name: "iGET 10000 Puffs Disposable Pod Device",
    price: "₹1,699",
    originalPrice: "₹2,200",
    priceValue: 1699,
    brand: "IGET",
    category: "Disposable Vapes",
    badge: "10K Puffs",
    specs: "10,000 Puffs • Compact Mesh Coil Pod",
    description:
      "iGET 10000 Puffs Disposable Pod Device delivers consistent mesh-coil flavour from first puff to last in an ergonomic pocketable frame, with same-day Bangalore dispatch.",
    highlights: [
      "Genuine iGET security code verification",
      "10,000 puffs reliable daily-carry capacity",
      "Fast 30-60 min Bangalore express delivery",
      "Sealed factory-fresh packaging",
    ],
  },
  {
    id: "new-5",
    slug: "geekvape-b60-aegis-boost-2-60w-pod-mod-kit",
    image: "/product2/5.jpg",
    name: "Geekvape B60 (Aegis Boost 2) 60W Pod Mod Kit",
    price: "₹4,499",
    originalPrice: "₹5,500",
    priceValue: 4499,
    brand: "GEEKVAPE",
    category: "Starter Kits",
    badge: "60W Pod Mod",
    specs: "IP68 Tri-Proof • 2000mAh Built-in Battery",
    description:
      "Geekvape B60 (Aegis Boost 2) 60W Pod Mod Kit features IP68 water/dust/shock protection, AS-Chip 3.0 smart wattage, and top-airflow leakproof pods for all-day reliability in Bangalore.",
    highlights: [
      "100% authentic Geekvape sealed box",
      "IP68 rugged tri-proof build with 60W output",
      "2000mAh battery + USB-C fast charging",
      "Priority same-day Bangalore delivery",
    ],
  },
  {
    id: "new-6",
    slug: "lost-mary-bm6000-power-display-screen",
    image: "/product2/6.jpg",
    name: "Lost Mary BM6000 Disposable Vape (Power Display Screen)",
    price: "₹1,399",
    originalPrice: "₹1,950",
    priceValue: 1399,
    brand: "LOST MARY",
    category: "Disposable Vapes",
    badge: "6000 Puffs",
    specs: "Power Display Screen • Rechargeable 6000 Puffs",
    description:
      "Lost Mary BM6000 combines a compact box grip with a clear power display screen and rechargeable battery for smooth 6000-puff satisfaction across Bangalore.",
    highlights: [
      "QR-verified genuine Lost Mary device",
      "Built-in power indicator & USB-C charging",
      "30-60 minute express delivery in Bangalore",
      "Discreet tamper-evident packaging",
    ],
  },
  {
    id: "new-7",
    slug: "elfbar-af5000-rechargeable-disposable-vape",
    image: "/product2/7.jpg",
    name: "Elfbar AF5000 Rechargeable Disposable Vape",
    price: "₹1,299",
    originalPrice: "₹1,800",
    priceValue: 1299,
    brand: "ELFBAR",
    category: "Disposable Vapes",
    badge: "5000 Puffs",
    specs: "QUAQ Mesh Coil • Rechargeable 5000 Puffs",
    description:
      "Elfbar AF5000 Rechargeable Disposable Vape features QUAQ mesh coil precision and an integrated refill chamber for crisp, clean flavour up to 5000 puffs.",
    highlights: [
      "Authentic Elfbar hologram & QR verification",
      "QUAQ mesh technology for crisp flavour",
      "Same-day Bangalore doorstep delivery",
      "Compact USB-C rechargeable design",
    ],
  },
  {
    id: "new-8",
    slug: "voopoo-drag-vmate-pod-limited-dual-gift-set",
    image: "/product2/8.jpg",
    name: "VOOPOO Drag & VMATE Pod Limited Edition Dual Device Gift Set",
    price: "₹4,400",
    originalPrice: "₹5,500",
    priceValue: 4400,
    brand: "VOOPOO",
    category: "Starter Kits",
    badge: "Dual Gift Set",
    specs: "2 Devices in 1 Box • Drag + VMATE Pod",
    description:
      "VOOPOO Drag & VMATE Pod Limited Edition Dual Device Gift Set bundles a high-power Drag pod mod and a slim VMATE pod system in one collector box, ready for same-day Bangalore dispatch.",
    highlights: [
      "Official VOOPOO limited edition sealed gift box",
      "Includes both Drag & VMATE pod devices",
      "Compatible with PnP & VMATE cartridges",
      "30-60 min express courier in Bengaluru",
    ],
  },
  {
    id: "new-9",
    slug: "voopoo-argus-top-fill-pod-cartridge-v2-pack-of-3",
    image: "/product2/9.jpg",
    name: "VOOPOO Argus Top Fill Pod Cartridge V2 (3ml, 0.7Ω - Pack of 3)",
    price: "₹1,500",
    originalPrice: "₹1,999",
    priceValue: 1500,
    brand: "VOOPOO",
    category: "Starter Kits",
    badge: "Pack of 3",
    specs: "3ml Top-Fill • 0.7Ω Mesh Coils (3 Pods)",
    description:
      "VOOPOO Argus Top Fill Pod Cartridge V2 (3ml, 0.7Ω - Pack of 3) delivers leak-resistant top filling and rich MTL/RDL flavour for Argus G2, P2, and Argus Pod series.",
    highlights: [
      "100% genuine VOOPOO V2 cartridge pack (3 pcs)",
      "3ml capacity with mess-free top-fill port",
      "0.7Ω mesh coil ideal for nic salts & freebase",
      "Fast same-day Bangalore delivery",
    ],
  },
  {
    id: "new-10",
    slug: "voopoo-argus-g2-mini-pod-kit-double-pack",
    image: "/product2/10.jpg",
    name: "VOOPOO Argus G2 Mini Pod Kit (Special Value Double Pack)",
    price: "₹2,499",
    originalPrice: "₹3,400",
    priceValue: 2499,
    brand: "VOOPOO",
    category: "Starter Kits",
    badge: "Double Pack",
    specs: "1200mAh Battery • 30W Auto-Draw Double Pack",
    description:
      "VOOPOO Argus G2 Mini Pod Kit (Special Value Double Pack) gives you lightweight aluminum build, 1200mAh battery, and smooth auto-draw performance with extra value.",
    highlights: [
      "Authentic VOOPOO sealed retail package",
      "1200mAh battery with up to 30W output",
      "Stepless airflow & top-fill Argus pod support",
      "30-60 minute Bangalore doorstep delivery",
    ],
  },
  {
    id: "new-11",
    slug: "uwell-caliburn-g4-mini-pod-system-kit",
    image: "/product2/14.jpg",
    name: "Uwell Caliburn G4 Mini Pod System Kit",
    price: "₹2,600",
    originalPrice: "₹3,300",
    priceValue: 2600,
    brand: "UWELL",
    category: "Starter Kits",
    badge: "Pod System",
    specs: "Pro-FOCS Flavour Tech • Compact Auto-Draw",
    description:
      "Uwell Caliburn G4 Mini Pod System Kit brings next-gen Pro-FOCS flavour clarity and effortless draw activation in a sleek featherweight chassis.",
    highlights: [
      "100% original Uwell security-verified kit",
      "Pro-FOCS coil tech for clean nic salt taste",
      "USB-C fast charging & magnetic pod lock",
      "Same-day express dispatch in Bangalore",
    ],
  },
  {
    id: "new-12",
    slug: "uwell-caliburn-g5-koko-1600mah-full-screen",
    image: "/product2/12.jpg",
    name: "Uwell Caliburn G5 KOKO Pod System (1600mAh, LED Full Screen)",
    price: "₹3,099",
    originalPrice: "₹3,900",
    priceValue: 3099,
    brand: "UWELL",
    category: "Starter Kits",
    badge: "1600mAh LED",
    specs: "1600mAh Battery • Full LED Screen KOKO",
    description:
      "Uwell Caliburn G5 KOKO Pod System upgrades the iconic square KOKO form factor with a massive 1600mAh battery and vibrant full LED screen.",
    highlights: [
      "Official Uwell sealed box with QR check",
      "1600mAh high-capacity battery for multi-day use",
      "LED full screen with crisp wattage & battery stats",
      "30-60 min Bangalore courier delivery",
    ],
  },
  {
    id: "new-13",
    slug: "uwell-caliburn-g3-pro-35w-dynamic-ui-screen",
    image: "/product2/13.jpg",
    name: "Uwell Caliburn G3 Pro 35W Pod System (Full Screen Dynamic UI)",
    price: "₹3,199",
    originalPrice: "₹4,000",
    priceValue: 3199,
    brand: "UWELL",
    category: "Starter Kits",
    badge: "35W Dynamic UI",
    specs: "35W Max Output • Full-Screen Dynamic UI",
    description:
      "Uwell Caliburn G3 Pro 35W Pod System features a full-screen dynamic UI, adjustable 35W power, and fine-tuned airflow control for both MTL and RDL vaping.",
    highlights: [
      "100% authentic Uwell Caliburn G3 Pro",
      "Full-screen dynamic UI with 35W max output",
      "Compatible with all Caliburn G3 pods",
      "Express 30-60 min Bangalore delivery",
    ],
  },
  {
    id: "new-14",
    slug: "uwell-caliburn-g3-pod-kit-25w-oled-screen",
    image: "/product2/14.jpg",
    name: "Uwell Caliburn G3 Pod Kit (25W OLED Screen, 900mAh)",
    price: "₹2,699",
    originalPrice: "₹3,400",
    priceValue: 2699,
    brand: "UWELL",
    category: "Starter Kits",
    badge: "25W OLED",
    specs: "900mAh • 25W OLED Display • Dual Airflow",
    description:
      "Uwell Caliburn G3 Pod Kit (25W OLED Screen, 900mAh) delivers leak-resistant integrated coil pods, crisp OLED wattage control, and fast Type-C charging.",
    highlights: [
      "Genuine Uwell Caliburn G3 sealed kit",
      "25W adjustable wattage with OLED display",
      "900mAh battery + 2A Type-C fast charge",
      "Same-day delivery across Bengaluru",
    ],
  },
  {
    id: "new-15",
    slug: "bang-box-30000-puffs-boost-mode-edition",
    image: "/product2/15.jpg",
    name: "Bang Box 30000 Puffs Disposable Vape (LED Smart Display & Boost Mode)",
    price: "₹2,499",
    originalPrice: "₹3,200",
    priceValue: 2499,
    brand: "BANG BOX",
    category: "Disposable Vapes",
    badge: "30K Puffs",
    specs: "LED Smart Display • Boost Mode • 30,000 Puffs",
    description:
      "Bang Box 30000 Puffs Disposable Vape features an LED smart battery/juice screen and switchable Boost Mode for thicker vapour and bolder flavour.",
    highlights: [
      "30,000 puffs high-capacity disposable",
      "LED smart screen + Boost Mode switch",
      "30-60 min discreet Bangalore delivery",
      "USB-C rechargeable battery",
    ],
  },
  {
    id: "new-16",
    slug: "uwell-caliburn-classic-pod-kit-original-edition",
    image: "/product2/16.jpg",
    name: "Uwell Caliburn Classic Pod System Kit (Original Edition)",
    price: "₹2,699",
    originalPrice: "₹3,400",
    priceValue: 2699,
    brand: "UWELL",
    category: "Starter Kits",
    badge: "Classic Pod",
    specs: "Original Edition • Slim Aluminum Body",
    description:
      "Uwell Caliburn Classic Pod System Kit (Original Edition) is the timeless slim pen-style pod trusted for pure nic salt flavour and effortless daily use.",
    highlights: [
      "100% authentic Uwell original edition",
      "Dual firing: button or auto-draw",
      "Lightweight aluminum alloy chassis",
      "Fast same-day dispatch in Bangalore",
    ],
  },
  {
    id: "new-17",
    slug: "vaporesso-gtx-one-pro-40w-starter-kit",
    image: "/product2/17.jpg",
    name: "Vaporesso GTX ONE Pro 40W Starter Kit with GTX Tank",
    price: "₹3,299",
    originalPrice: "₹4,200",
    priceValue: 3299,
    brand: "VAPORESSO",
    category: "Starter Kits",
    badge: "40W Starter Kit",
    specs: "40W Output • GTX Tank & Mesh Coils",
    description:
      "Vaporesso GTX ONE Pro 40W Starter Kit pairs a sleek 40W regulated mod with the GTX Tank for smooth MTL/RDL draws and rich GTX mesh coil flavour.",
    highlights: [
      "Authentic Vaporesso sealed starter kit",
      "40W adjustable output with OLED screen",
      "Includes GTX Tank & genuine GTX coils",
      "30-60 min express Bangalore delivery",
    ],
  },
  {
    id: "new-18",
    slug: "bang-box-30k-puffs-double-flavour-dual-switch",
    image: "/product2/18.jpg",
    name: "Bang Box 30K Puffs Double Flavour Disposable Vape (Dual Switch)",
    price: "₹2,499",
    originalPrice: "₹3,200",
    priceValue: 2499,
    brand: "BANG BOX",
    category: "Disposable Vapes",
    badge: "30K Dual Switch",
    specs: "2 Flavours in 1 Device • 30,000 Puffs",
    description:
      "Bang Box 30K Puffs Double Flavour Disposable Vape lets you switch between two distinct flavours on the fly with its built-in dual-flavour toggle.",
    highlights: [
      "Dual-flavour switch: 2 tastes in 1 vape",
      "30,000 puffs capacity with USB-C recharge",
      "Same-day Bangalore doorstep dispatch",
      "Sealed tamper-proof packaging",
    ],
  },
  {
    id: "new-19",
    slug: "vaporesso-armour-g-80w-pod-mod-kit",
    image: "/product2/19.jpg",
    name: "Vaporesso Armour G 80W Pod Mod Kit (Built-in Battery)",
    price: "₹4,499",
    originalPrice: "₹5,500",
    priceValue: 4499,
    brand: "VAPORESSO",
    category: "Starter Kits",
    badge: "80W Pod Mod",
    specs: "80W Max • 3000mAh Built-in Battery • GTX Coils",
    description:
      "Vaporesso Armour G 80W Pod Mod Kit packs a 3000mAh mega battery, AXON chip 80W power, and top-airflow GTX pod performance in a rugged compact body.",
    highlights: [
      "Official Vaporesso sealed box with QR",
      "3000mAh built-in battery + 80W AXON chip",
      "Top-airflow leak-resistant Armour G pod",
      "Priority same-day Bangalore delivery",
    ],
  },
  {
    id: "new-20",
    slug: "smok-priv-n19-30w-starter-kit-1200mah",
    image: "/product2/20.jpg",
    name: "SMOK Priv N19 30W Starter Kit (1200mAh, Nord Dual Coil)",
    price: "₹3,399",
    originalPrice: "₹4,200",
    priceValue: 3399,
    brand: "SMOK",
    category: "Starter Kits",
    badge: "30W Starter Kit",
    specs: "1200mAh • 4 Power Levels • Nord Coils",
    description:
      "SMOK Priv N19 30W Starter Kit pairs a 1200mAh smart battery mod with the Vape Pen Nord 19 tank for dependable MTL & restricted DL vaping.",
    highlights: [
      "100% genuine SMOK sealed kit",
      "1200mAh battery with 4 wattage levels (5W-30W)",
      "Uses popular SMOK Nord mesh coils",
      "30-60 min express delivery in Bangalore",
    ],
  },
  {
    id: "new-21",
    slug: "vaporesso-xros-3-mini-pod-kit-1000mah",
    image: "/product2/21.jpg",
    name: "Vaporesso XROS 3 Mini Pod System Kit (1000mAh)",
    price: "₹3,199",
    originalPrice: "₹3,999",
    priceValue: 3199,
    brand: "VAPORESSO",
    category: "Starter Kits",
    badge: "1000mAh Pod",
    specs: "1000mAh • COREX Heating • SSS Leak-Resistant",
    description:
      "Vaporesso XROS 3 Mini Pod System Kit (1000mAh) delivers COREX heating flavour accuracy and SSS leak-resistant pods in a pocket-friendly metallic finish.",
    highlights: [
      "Authentic Vaporesso with verification QR",
      "1000mAh battery for up to 48-hour use",
      "Compatible with all XROS pods",
      "Same-day Bangalore courier dispatch",
    ],
  },
  {
    id: "new-22",
    slug: "pod-salt-classic-tobacco-nic-salt-30ml-uk",
    image: "/product2/22.jpg",
    name: "Pod Salt Hit The Spot Classic Tobacco Nic Salt E-Liquid (30ml)",
    price: "₹1,499",
    originalPrice: "₹1,900",
    priceValue: 1499,
    brand: "POD SALT",
    category: "Premium E-Liquids",
    badge: "30ml Nic Salt",
    specs: "UK Imported • Smooth Classic Tobacco 30ml",
    description:
      "Pod Salt Hit The Spot Classic Tobacco Nic Salt E-Liquid (30ml) is a UK-crafted smooth tobacco blend formulated for clean throat hit in pod systems.",
    highlights: [
      "100% authentic UK-made Pod Salt 30ml bottle",
      "Balanced 50VG/50PG ratio for all pod kits",
      "Smooth classic tobacco profile",
      "Discreet 30-60 min Bangalore delivery",
    ],
  },
  {
    id: "new-23",
    slug: "vaporesso-gtx-one-40w-kit-full-colour-edition",
    image: "/product2/23.jpg",
    name: "Vaporesso GTX ONE 40W Starter Kit (Full Colour Edition)",
    price: "₹3,299",
    originalPrice: "₹4,200",
    priceValue: 3299,
    brand: "VAPORESSO",
    category: "Starter Kits",
    badge: "40W Kit",
    specs: "2000mAh • 40W VW • GTX Tank 18",
    description:
      "Vaporesso GTX ONE 40W Starter Kit (Full Colour Edition) offers an anti-skid ergonomic grip, 2000mAh battery, and GTX Tank 18 for crisp MTL/RDL clouds.",
    highlights: [
      "Genuine Vaporesso sealed starter kit",
      "2000mAh battery with Type-C 2A fast charge",
      "Adjustable airflow & GTX mesh coil support",
      "Same-day Bangalore doorstep delivery",
    ],
  },
  {
    id: "new-24",
    slug: "uwell-caliburn-g3-pro-colors-edition",
    image: "/product2/24.jpg",
    name: "Uwell Caliburn G3 Pro Colors Edition (Emerald, Gold, Rose Pink)",
    price: "₹3,199",
    originalPrice: "₹4,000",
    priceValue: 3199,
    brand: "UWELL",
    category: "Starter Kits",
    badge: "Colors Edition",
    specs: "35W Full-Screen • Emerald / Gold / Rose Pink",
    description:
      "Uwell Caliburn G3 Pro Colors Edition brings premium metallic finishes (Emerald, Gold, Rose Pink) with a full-screen dynamic UI and 35W output.",
    highlights: [
      "100% original Uwell limited colour finishes",
      "Full-screen UI with 35W adjustable power",
      "Leak-resistant G3 cartridge compatibility",
      "30-60 min express delivery in Bengaluru",
    ],
  },
  {
    id: "new-25",
    slug: "nasty-bolt-50k-twin-edition-blueberry-melon",
    image: "/product2/25.jpg",
    name: "Nasty Bolt 50K Hyper Puff Twin Flavors Edition (Watermelon & Blueberry Ice)",
    price: "₹2,599",
    originalPrice: "₹3,400",
    priceValue: 2599,
    brand: "NASTY",
    category: "Disposable Vapes",
    badge: "50K Twin Flavor",
    specs: "Watermelon & Blueberry Ice • 50,000 Puffs",
    description:
      "Nasty Bolt 50K Hyper Puff Twin Flavors Edition pairs juicy Watermelon Ice and Blueberry Ice in one 50,000-puff powerhouse for non-stop variety.",
    highlights: [
      "Official Nasty Worldwide twin-flavour edition",
      "50,000 puffs with smart LED indicator",
      "Switch between Watermelon & Blueberry Ice",
      "Same-day discreet Bangalore delivery",
    ],
  },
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

