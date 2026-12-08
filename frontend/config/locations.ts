export interface BangaloreHubLocation {
  slug: string;
  name: string;
  eta: string;
  hubName: string;
  description: string;
  pincodes: string[];
  keyAreas: string;
}

export const BANGALORE_HUB_LOCATIONS: BangaloreHubLocation[] = [
  {
    slug: "koramangala",
    name: "Koramangala",
    eta: "30 - 45 Minutes",
    hubName: "Koramangala 5th Block Express Hub",
    description:
      "Looking for a verified authentic vape shop in Koramangala? Vape Shop Bangalore provides fast 30 to 45 minute doorstep dispatch across all blocks.",
    pincodes: ["560034", "560095", "560047"],
    keyAreas: "5th Block Cafe Street, Sony World Junction, Jyoti Nivas College Rd, 80ft Road",
  },
  {
    slug: "indiranagar",
    name: "Indiranagar",
    eta: "30 - 45 Minutes",
    hubName: "Indiranagar 100ft Road Dispatch Line",
    description:
      "Indiranagar's express vape destination. Whether you need an IGET Move B50000, ELFBAR Ice King 40K, or IQOS ILUMA kit, our rider dispatches immediately.",
    pincodes: ["560038", "560008"],
    keyAreas: "100ft Road, 12th Main, CMH Road, Defence Colony, HAL 2nd Stage",
  },
  {
    slug: "hsr-layout",
    name: "HSR Layout",
    eta: "30 - 50 Minutes",
    hubName: "HSR Sector 2 Hub",
    description:
      "For professionals and residents in HSR Layout, Vape Shop Bangalore guarantees prompt same-day doorstep delivery with discreet tamper-proof packaging.",
    pincodes: ["560102"],
    keyAreas: "27th Main Road, 19th Main Startup Corridor, HSR Club, Agara Lake",
  },
  {
    slug: "whitefield",
    name: "Whitefield",
    eta: "35 - 60 Minutes",
    hubName: "Whitefield ITPL Express Hub",
    description:
      "Dedicated East Bangalore coverage for Whitefield apartments and tech parks with QR-verified disposable vapes, starter kits, and nic salts.",
    pincodes: ["560066", "560048"],
    keyAreas: "ITPL Main Road, Hope Farm, Brookefield, Varthur Road, Kadugodi",
  },
  {
    slug: "mg-road-brigade-road",
    name: "MG Road & Brigade Rd",
    eta: "25 - 40 Minutes",
    hubName: "Central Bengaluru Dispatch Hub",
    description:
      "Central Bangalore express routing covering MG Road, Brigade Road, Church Street, and Lavelle Road with rapid same-day courier fulfillment.",
    pincodes: ["560001", "560025"],
    keyAreas: "MG Road, Brigade Road, Church Street, Residency Road, Richmond Circle",
  },
  {
    slug: "bellandur",
    name: "Bellandur",
    eta: "30 - 50 Minutes",
    hubName: "Outer Ring Road Bellandur Hub",
    description:
      "Fast delivery along Outer Ring Road tech campuses, Ecospace, and Bellandur residential gated communities with plain unbranded packaging.",
    pincodes: ["560103"],
    keyAreas: "Ecospace, EcoWorld, Sarjapur-ORR Junction, Green Glen Layout",
  },
  {
    slug: "marathahalli",
    name: "Marathahalli",
    eta: "35 - 55 Minutes",
    hubName: "Marathahalli Bridge Express Line",
    description:
      "Same-day courier coverage across Marathahalli, Kundalahalli, and AECS Layout for authentic high-puff disposables and refillable kits.",
    pincodes: ["560037"],
    keyAreas: "Marathahalli Bridge, AECS Layout, Kundalahalli Gate, Spice Garden",
  },
  {
    slug: "jayanagar",
    name: "Jayanagar",
    eta: "30 - 45 Minutes",
    hubName: "Jayanagar 4th Block Dispatch",
    description:
      "Reliable South Bangalore delivery across Jayanagar blocks with scannable manufacturer QR verification on every sealed box.",
    pincodes: ["560011", "560041"],
    keyAreas: "4th Block Shopping Complex, 9th Block, South End Circle, Ashoka Pillar",
  },
  {
    slug: "jp-nagar",
    name: "JP Nagar",
    eta: "35 - 50 Minutes",
    hubName: "JP Nagar Phase 1-7 Hub",
    description:
      "Express doorstep delivery across JP Nagar phases with instant WhatsApp stock confirmation and same-day rider tracking.",
    pincodes: ["560078"],
    keyAreas: "24th Main, 15th Cross, Vega City Mall, Bannerghatta Road",
  },
  {
    slug: "electronic-city",
    name: "Electronic City",
    eta: "40 - 60 Minutes",
    hubName: "Electronic City Phase 1 & 2 Hub",
    description:
      "Dedicated South corridor dispatch serving Electronic City Phase 1, Phase 2, and Neeladri Nagar with genuine sealed devices.",
    pincodes: ["560100"],
    keyAreas: "Neeladri Nagar, Infosys Campus Gate, Velankani Tech Park, Doddathoguru",
  },
  {
    slug: "hebbal",
    name: "Hebbal",
    eta: "35 - 55 Minutes",
    hubName: "North Bangalore Hebbal Hub",
    description:
      "North Bengaluru express delivery covering Hebbal, Manyata Tech Park, Sahakarnagar, and RT Nagar within 35 to 55 minutes.",
    pincodes: ["560024", "560092"],
    keyAreas: "Manyata Tech Park, Hebbal Flyover, Sahakarnagar, Nagavara",
  },
  {
    slug: "malleshwaram",
    name: "Malleshwaram",
    eta: "30 - 50 Minutes",
    hubName: "North-West Malleshwaram Hub",
    description:
      "Prompt same-day delivery across Malleshwaram, Rajajinagar, and Sadashivanagar with discreet packaging and QR-verified stock.",
    pincodes: ["560003", "560055"],
    keyAreas: "Sampige Road, Margosa Road, Orion Mall, Sankey Tank",
  },
  {
    slug: "btm-layout",
    name: "BTM Layout",
    eta: "30 - 45 Minutes",
    hubName: "BTM 2nd Stage Express Hub",
    description:
      "Fast 30 to 45 minute doorstep vape delivery across BTM Layout 1st & 2nd Stage, Madiwala, and Silk Board with sealed QR-verified devices.",
    pincodes: ["560076", "560068", "560029"],
    keyAreas: "Udupi Garden, BTM 2nd Stage, 100ft Ring Road, Madiwala, Silk Board",
  },
];
