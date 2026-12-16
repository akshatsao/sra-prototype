/**
 * Central configuration for the SRA Gifts & Awards website.
 *
 * VANTAS: all brand copy, contact details, navigation, categories and the
 * product catalogue live here. Update this file to refresh the site without
 * touching any component code.
 *
 * Catalogue prices and specifications are supplied data and are indicative
 * until verified by the client. Entries marked with `needsVerification`
 * contain details the client must confirm before they are treated as fact.
 */

import catPlastic from "@/assets/optimized/cat-plastic.jpg";
import catWooden from "@/assets/optimized/cat-wooden.jpg";
import catDisplay from "@/assets/optimized/cat-display.jpg";
import catCorporate from "@/assets/optimized/cat-corporate.jpg";
import catSports from "@/assets/optimized/cat-sports.jpg";
import catCrystal from "@/assets/optimized/cat-crystal.jpg";
import catPlaques from "@/assets/optimized/cat-plaques.jpg";
import catSignage from "@/assets/optimized/cat-signage.jpg";

/* ------------------------------ Types ------------------------------ */

export interface CompanyDetails {
  name: string;
  tagline: string;
  contactPerson: string;
  contactPersonRole: string;
  displayPhone: string;
  callNumber: string;
  /** WhatsApp click-to-chat candidate in international digits; owner must confirm registration. */
  whatsappNumber: string;
  phoneHref: string;
  addressLines: string[];
  gst: string;
  existingWebsite: string;
  existingWebsiteLabel: string;
}

export interface NavLink {
  label: string;
  to: string;
}

export interface Category {
  slug: string;
  name: string;
  tagline: string;
  image: string;
}

export interface Product {
  slug: string;
  name: string;
  code: string;
  category: string;
  /** Indicative price as supplied by the client. */
  price: number;
  unit: string;
  size?: string;
  /** Unverified details the client must confirm — rendered as a flag, not a fact. */
  needsVerification?: string[];
  specs: { label: string; value: string }[];
  description: string;
  image: string;
  featured?: boolean;
}

export interface SiteContent {
  about: { title: string; text: string };
  hero: {
    eyebrow: string;
    headlineLines: [string, string];
    subtext: string;
    primaryCta: { label: string; to: string };
    secondaryCta: { label: string; to: string };
    audienceNote: string;
  };
  collections: { title: string; subtext: string };
  corporate: {
    title: string;
    subtext: string;
    useCases: { title: string; text: string }[];
    enquiryNote: string;
    cta: { label: string; to: string };
  };
  personalisation: {
    title: string;
    subtext: string;
    body: string;
    cta: { label: string; to: string };
  };
  whyUs: { title: string; points: { title: string; text: string }[] };
  trust: { title: string; subtext: string; processSteps: { title: string; text: string }[] };
  finalCta: { title: string; text: string; cta: { label: string; to: string } };
  quoteForm: {
    labels: {
      name: string;
      contactNumber: string;
      companyName: string;
      quantity: string;
      category: string;
      product: string;
      deliveryLocation: string;
      requiredByDate: string;
      requirements: string;
      additionalInfo: string;
      optional: string;
    };
    placeholders: {
      name: string;
      contactNumber: string;
      companyName: string;
      quantity: string;
      category: string;
      product: string;
      deliveryLocation: string;
      requirements: string;
      additionalInfo: string;
    };
    submitLabel: string;
    preparedEyebrow: string;
    sentInstructions: string;
    fallbackInstructions: string;
    callPrompt: string;
    privacyAcknowledgement: string;
  };
}

/* --------------------------- Company --------------------------- */

const displayPhone = "8929989292";
const callNumber = "8929989292";
const whatsappNumber = "+918929989292";

export const company: CompanyDetails = {
  name: "SRA Gifts & Awards",
  tagline: "Trophies · Mementos · Corporate Gifts · Signage",
  contactPerson: "Sibi Rajan",
  contactPersonRole: "CEO",
  displayPhone,
  callNumber,
  whatsappNumber,
  phoneHref: `tel:${callNumber}`,
  addressLines: [
    "D-234, Sector 10,",
    "Noida – 201301,",
    "Gautam Buddha Nagar,",
    "Uttar Pradesh, India.",
  ],
  gst: "09ANFPR0791R1Z3",
  existingWebsite: "https://www.srabharat.com/",
  existingWebsiteLabel: "srabharat.com",
};

/* --------------------------- Navigation --------------------------- */

export const navigation: NavLink[] = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products" },
  { label: "Corporate Solutions", to: "/corporate-solutions" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export const productCategoryNavigation: NavLink[] = [
  { label: "Trophies & Awards", to: "#trophies" },
  { label: "Corporate Gifts", to: "#corporate-gifts" },
  { label: "Display Systems", to: "#display-systems" },
];

/* --------------------------- Categories --------------------------- */

export const categories: Category[] = [
  {
    slug: "plastic-trophies",
    name: "Plastic Trophies",
    tagline: "Classic cups and figurines for every stage.",
    image: catPlastic,
  },
  {
    slug: "wooden-mementos",
    name: "Wooden Mementos",
    tagline: "Warm wood, finished with fine metalwork.",
    image: catWooden,
  },
  {
    slug: "display-items",
    name: "Display Items",
    tagline: "Standees, boards and retail display essentials.",
    image: catDisplay,
  },
  {
    slug: "corporate-gifts",
    name: "Corporate Gifts",
    tagline: "Considered gift sets for teams and clients.",
    image: catCorporate,
  },
  {
    slug: "sports-trophies",
    name: "Sports Trophies",
    tagline: "Victory pieces for tournaments and leagues.",
    image: catSports,
  },
  {
    slug: "crystal-trophies",
    name: "Crystal Trophies",
    tagline: "Faceted glass, cut to catch the light.",
    image: catCrystal,
  },
  {
    slug: "mementos-plaques",
    name: "Mementos & Plaques",
    tagline: "Metal and wood keepsakes of recognition.",
    image: catPlaques,
  },
  {
    slug: "sign-boards-signage",
    name: "Sign Boards & Signage",
    tagline: "Illuminated and dimensional business signage.",
    image: catSignage,
  },
  {
    slug: "other-products",
    name: "Other Products",
    tagline: "Gifts and awards that fit no single shelf.",
    image: catCorporate,
  },
  {
    slug: "trophies-awards",
    name: "Trophies & Awards",
    tagline: "Recognition and awards for every occasion.",
    image: "/images/trophies/star-trophy-pi-939.webp",
  },
  {
    slug: "display-systems",
    name: "Display Systems",
    tagline: "Standees, illuminated lettering and display boards.",
    image: "/images/display-systems/3d-letter-light-board.webp",
  },
];

export const productShowcases = [
  {
    id: "trophies",
    quoteCategory: "Trophies & Awards",
    title: "Trophies & Awards",
    intro:
      "Explore selected trophy designs from the current SRA awards catalogue, including metal and star-topped award styles.",
    products: [
      {
        name: "Metal Trophy · PI-938",
        image: "/images/trophies/metal-trophy-pi-938.webp",
        alt: "Gold and black metal trophy with a globe detail",
      },
      {
        name: "Star Trophy · PI-939",
        image: "/images/trophies/star-trophy-pi-939.webp",
        alt: "Gold star-topped trophy on a black base",
      },
      {
        name: "Star Trophy · PI-945",
        image: "/images/trophies/star-trophy-pi-945.webp",
        alt: "Tall gold star trophy on a black base",
      },
      {
        name: "Crystal-Detail Trophy · PI-961",
        image: "/images/trophies/crystal-star-trophy-pi-961.webp",
        alt: "Silver and clear trophy with a star detail",
      },
    ],
  },
  {
    id: "corporate-gifts",
    quoteCategory: "Corporate Gifts",
    title: "Corporate Gifts",
    intro:
      "A selection of pen and gift sets from the SRA 2026–27 catalogue, suited to business gifting and recognition occasions.",
    products: [
      {
        name: "Metal Pen Set · IDF 3301",
        image: "/images/corporate-gifts/metal-pen-set-idf-3301.webp",
        alt: "Paired pens in a red presentation case",
      },
      {
        name: "Metal Pen Set · IDF 3337",
        image: "/images/corporate-gifts/metal-pen-set-idf-3337.webp",
        alt: "Dark metal pen pair in a red presentation case",
      },
      {
        name: "Pen Gift Set · IDF 3332",
        image: "/images/corporate-gifts/pen-gift-set-idf-3332.webp",
        alt: "Black and gold pen pair in a red presentation case",
      },
      {
        name: "Metal Pen Set · IDF 4301",
        image: "/images/corporate-gifts/metal-pen-set-idf-4301.webp",
        alt: "Silver and gold pen pair in a presentation case",
      },
    ],
  },
  {
    id: "display-systems",
    quoteCategory: "Display Systems",
    title: "Display Systems",
    intro:
      "Browse examples from SRA's display system catalogue, from portable stands to illuminated business signage.",
    products: [
      {
        name: "Acrylic Sandwich Board",
        image: "/images/display-systems/acrylic-sandwich-board.webp",
        alt: "A framed acrylic sandwich display board",
      },
      {
        name: "Roll-up Standees",
        image: "/images/display-systems/roll-up-standees.webp",
        alt: "Three portable roll-up display stands",
      },
      {
        name: "3D Letter Light Board",
        image: "/images/display-systems/3d-letter-light-board.webp",
        alt: "Illuminated dimensional lettering on a sign",
      },
      {
        name: "RGB LED Display Board",
        image: "/images/display-systems/rgb-led-display-board.webp",
        alt: "Colourful RGB LED sign board",
      },
    ],
  },
] as const;

/* --------------------------- Products --------------------------- */

export const products: Product[] = [
  // Plastic Trophies
  {
    slug: "plastic-trophy-pcc-05",
    name: "Plastic Trophy",
    code: "PCC-05",
    category: "plastic-trophies",
    price: 1500,
    unit: "piece",
    size: "10 inches",
    specs: [
      { label: "Height", value: "10 inches" },
      { label: "Material", value: "Plastic" },
      { label: "Unit", value: "Per piece" },
    ],
    description:
      "A statement cup-height plastic trophy, suited to chief guest presentations and overall championship awards.",
    image: catPlastic,
    featured: true,
  },
  {
    slug: "plastic-trophy-cup-no-11",
    name: "Plastic Trophy",
    code: "Cup No-11",
    category: "plastic-trophies",
    price: 600,
    unit: "piece",
    size: "10 inches",
    specs: [
      { label: "Height", value: "10 inches" },
      { label: "Material", value: "Plastic with fibre" },
      { label: "Unit", value: "Per piece" },
    ],
    description:
      "A tall fibre-based plastic trophy cup, a dependable choice for school and community events.",
    image: catPlastic,
  },
  {
    slug: "plastic-trophy-pc-300",
    name: "Plastic Trophy",
    code: "PC-300",
    category: "plastic-trophies",
    price: 300,
    unit: "piece",
    size: "10 inches",
    specs: [
      { label: "Height", value: "10 inches" },
      { label: "Material", value: "Plastic with fibre" },
      { label: "Unit", value: "Per piece" },
    ],
    description:
      "An economical full-height plastic trophy for distribution across multiple event categories.",
    image: catPlastic,
  },
  {
    slug: "plastic-trophy-pc-326",
    name: "Plastic Trophy",
    code: "PC-326",
    category: "plastic-trophies",
    price: 400,
    unit: "piece",
    size: "11 inches",
    specs: [
      { label: "Height", value: "11 inches" },
      { label: "Material", value: "Plastic with fibre" },
      { label: "Unit", value: "Per piece" },
    ],
    description:
      "An extra-inch-up plastic trophy that gives podium photographs a taller silhouette.",
    image: catPlastic,
  },
  {
    slug: "plastic-fitted-pf-1124",
    name: "Plastic Fitted",
    code: "PF-1124",
    category: "plastic-trophies",
    price: 220,
    unit: "piece",
    size: "6 inches",
    specs: [
      { label: "Height", value: "6 inches" },
      { label: "Material", value: "Plastic" },
      { label: "Unit", value: "Per piece" },
    ],
    description:
      "A compact fitted plastic trophy for participation awards and consolation categories.",
    image: catPlastic,
  },
  {
    slug: "plastic-trophy-pf-74",
    name: "Plastic Trophy",
    code: "PF-74",
    category: "plastic-trophies",
    price: 180,
    unit: "piece",
    size: "10 inches",
    specs: [
      { label: "Height", value: "10 inches" },
      { label: "Material", value: "Plastic, figurine style" },
      { label: "Unit", value: "Per piece" },
    ],
    description:
      "A slim figurine-style plastic trophy suited to individual category winners in bulk events.",
    image: catPlastic,
  },

  // Wooden Mementos
  {
    slug: "wooden-momento-lf-205",
    name: "Wooden Momento",
    code: "LF-205",
    category: "wooden-mementos",
    price: 300,
    unit: "piece",
    size: "5–10 inches (as listed)",
    specs: [
      { label: "Listed size", value: "5–10 inches" },
      { label: "Material", value: "Wood" },
      { label: "Unit", value: "Per piece" },
    ],
    description:
      "A wooden keepsake memento for farewell functions, guest speakers and team appreciation.",
    image: catWooden,
    featured: true,
  },
  {
    slug: "wooden-momento-w-823",
    name: "Wooden Momento",
    code: "W-823",
    category: "wooden-mementos",
    price: 1250,
    unit: "piece",
    size: "10–15 inches (as listed)",
    specs: [
      { label: "Listed size", value: "10–15 inches" },
      { label: "Material", value: "Wood" },
      { label: "Unit", value: "Per piece" },
    ],
    description:
      "A larger-format wooden memento for retirement honours and milestone celebrations.",
    image: catWooden,
  },
  {
    slug: "wooden-momento-lf-201",
    name: "Wooden Momento",
    code: "LF-201",
    category: "wooden-mementos",
    price: 300,
    unit: "piece",
    size: "5–10 inches (as listed)",
    specs: [
      { label: "Style", value: "Plaque" },
      { label: "Listed size", value: "5–10 inches" },
      { label: "Material", value: "Wood" },
      { label: "Unit", value: "Per piece" },
    ],
    description:
      "A plaque-style wooden memento that sits neatly on desks and presentation shelves.",
    image: catWooden,
  },
  {
    slug: "wooden-momento-2216",
    name: "Wooden Momento",
    code: "2216",
    category: "wooden-mementos",
    price: 1000,
    unit: "piece",
    size: "5–10 inches (as listed)",
    specs: [
      { label: "Style", value: "Memento box" },
      { label: "Listed size", value: "5–10 inches" },
      { label: "Material", value: "Wood" },
      { label: "Unit", value: "Per piece" },
    ],
    description:
      "A wooden memento box presentation, adding an element of reveal to the gifting moment.",
    image: catWooden,
  },
  {
    slug: "wooden-achiever-momento-sra-324",
    name: "Wooden Achiever Momento",
    code: "SRA-324",
    category: "wooden-mementos",
    price: 550,
    unit: "piece",
    specs: [
      { label: "Style", value: "Wooden shield" },
      { label: "Material", value: "Wood" },
      { label: "Unit", value: "Per piece" },
    ],
    needsVerification: ["Size"],
    description:
      "A shield-style wooden memento for achiever and long-service recognition. Size to be confirmed with the client.",
    image: catWooden,
  },

  // Display Items
  {
    slug: "led-sign-board",
    name: "LED Sign Board",
    code: "LED-SB",
    category: "display-items",
    price: 850,
    unit: "sq ft",
    specs: [
      { label: "Material", value: "Acrylic display, ACP board" },
      { label: "Pricing", value: "Per square foot" },
    ],
    description:
      "An acrylic LED display board on ACP, quoted per square foot to match shopfront and interior dimensions.",
    image: catDisplay,
  },
  {
    slug: "roll-up-standee",
    name: "Roll Up Standee",
    code: "STANDEE-36",
    category: "display-items",
    price: 1500,
    unit: "piece",
    size: "3 × 6 ft",
    specs: [
      { label: "Size", value: "3 × 6 ft" },
      { label: "Stand", value: "Aluminium" },
      { label: "Unit", value: "Per piece" },
    ],
    description:
      "A freestanding aluminium roll-up standee for conferences, exhibitions and event entrances.",
    image: catDisplay,
  },
  {
    slug: "sunpack-sheets",
    name: "Sunpack Sheets",
    code: "SUNPACK-5MM",
    category: "display-items",
    price: 20,
    unit: "sq ft",
    size: "5 mm thickness",
    specs: [
      { label: "Thickness", value: "5 mm" },
      { label: "Pricing", value: "Per square foot" },
    ],
    description:
      "Light, weather-tolerant sunpack sheet material for short-life outdoor graphics and branding.",
    image: catDisplay,
  },
  {
    slug: "backlit-flex-board",
    name: "Backlit Flex Board",
    code: "FLEX-BL",
    category: "display-items",
    price: 400,
    unit: "sq ft",
    specs: [
      { label: "Material", value: "Flex" },
      { label: "Pricing", value: "Per square foot" },
    ],
    description:
      "A backlit flex board that keeps brand messaging visible after dark, quoted per square foot.",
    image: catDisplay,
  },
  {
    slug: "retro-reflective-vinyl",
    name: "Retro Reflective Vinyl",
    code: "VINYL-RR",
    category: "display-items",
    price: 100,
    unit: "sq ft",
    specs: [
      { label: "Grade", value: "Diamond grade (as listed)" },
      { label: "Pricing", value: "Per square foot" },
    ],
    description:
      "Retro-reflective vinyl for signage that must stay legible in low light and headlight glare.",
    image: catDisplay,
  },

  // Corporate Gifts
  {
    slug: "idf2370-corporate-gift",
    name: "Corporate Gift",
    code: "IDF2370",
    category: "corporate-gifts",
    price: 850,
    unit: "box",
    size: "Brown",
    specs: [
      { label: "Colour", value: "Brown" },
      { label: "Materials", value: "Fabric, metal, leatherette" },
      { label: "Unit", value: "Per box" },
    ],
    description:
      "A multi-material corporate gift box combining fabric, metal and leatherette finishes.",
    image: catCorporate,
    featured: true,
  },
  {
    slug: "corporate-wallet-pen-gift",
    name: "Corporate Wallet Pen Gift",
    code: "CWP-400",
    category: "corporate-gifts",
    price: 400,
    unit: "box",
    size: "Grey",
    specs: [
      { label: "Colour", value: "Grey" },
      { label: "Material", value: "Metal" },
      { label: "Unit", value: "Per box" },
    ],
    description:
      "A metal wallet-and-pen gift set in grey, an everyday carry gift for teams and delegates.",
    image: catCorporate,
  },
  {
    slug: "idf2128-corporate-gift",
    name: "Corporate Gift",
    code: "IDF2128",
    category: "corporate-gifts",
    price: 200,
    unit: "box",
    specs: [
      { label: "Style", value: "Gift set" },
      { label: "Unit", value: "Per box" },
    ],
    needsVerification: ["Listed Nescafe branding", "Listed leather material"],
    description:
      "A gift-set listing at an accessible price point. Branding and material details need verification with the client.",
    image: catCorporate,
  },
  {
    slug: "executive-corporate-gift",
    name: "Executive Corporate Gift",
    code: "EXEC-DIARY",
    category: "corporate-gifts",
    price: 400,
    unit: "box",
    specs: [
      { label: "Includes", value: "Diary / notebook" },
      { label: "Unit", value: "Per box" },
    ],
    needsVerification: ["Listed Ray-Ban branding"],
    description:
      "A diary-included executive gift box for onboarding kits and conference tables. The listed branding detail needs verification.",
    image: catCorporate,
  },
  {
    slug: "idf243-pen-set-corporate-gift-box",
    name: "Pen Set Corporate Gift Box",
    code: "IDF243",
    category: "corporate-gifts",
    price: 360,
    unit: "box",
    specs: [
      { label: "Materials", value: "Fabric, metal, leatherette" },
      { label: "Unit", value: "Per box" },
    ],
    description:
      "A pen-set gift box in fabric, metal and leatherette finishes, presented in a keepsake case.",
    image: catCorporate,
  },

  // Sports Trophies
  {
    slug: "cricket-plastic-trophy-pf-82",
    name: "Cricket Plastic Trophy",
    code: "PF-82",
    category: "sports-trophies",
    price: 300,
    unit: "piece",
    size: "8 inches",
    specs: [
      { label: "Height", value: "8 inches" },
      { label: "Colour", value: "Gold" },
      { label: "Unit", value: "Per piece" },
    ],
    description:
      "A gold-finish cricket trophy for tournament winners and man-of-the-match presentations.",
    image: catSports,
  },
  {
    slug: "cricket-plastic-stumps-trophy-cricket-03",
    name: "Cricket Plastic Stumps Trophy",
    code: "Cricket-03",
    category: "sports-trophies",
    price: 300,
    unit: "piece",
    specs: [
      { label: "Material", value: "Plastic" },
      { label: "Colour", value: "Silver / gold (as listed)" },
      { label: "Unit", value: "Per piece" },
    ],
    description:
      "A stumps-themed cricket trophy for league finals, coaching academies and school meets.",
    image: catSports,
  },
  {
    slug: "plastic-cricket-trophy-cricket-05",
    name: "Plastic Cricket Trophy",
    code: "Cricket-05",
    category: "sports-trophies",
    price: 300,
    unit: "piece",
    size: "8 inches",
    specs: [
      { label: "Height", value: "8 inches" },
      { label: "Material", value: "Plastic" },
      { label: "Unit", value: "Per piece" },
    ],
    description:
      "An 8-inch cricket trophy suited to inter-house competitions and corporate cricket days.",
    image: catSports,
  },
  {
    slug: "plastic-fitted-pf-116",
    name: "Plastic Fitted",
    code: "PF-116",
    category: "sports-trophies",
    price: 140,
    unit: "piece",
    specs: [
      { label: "Material", value: "Plastic" },
      { label: "Unit", value: "Per piece" },
    ],
    description:
      "An entry-level fitted plastic trophy for participation and consolation prizes at scale.",
    image: catSports,
  },

  // Crystal Trophies
  {
    slug: "crystal-trophies-9146",
    name: "Crystal Trophies",
    code: "9146",
    category: "crystal-trophies",
    price: 1550,
    unit: "piece",
    size: "8 inches",
    specs: [
      { label: "Height", value: "8 inches" },
      { label: "Material", value: "Crystal" },
      { label: "Unit", value: "Per piece" },
    ],
    description:
      "A faceted crystal trophy for keynote awards, dealer meets and executive recognition.",
    image: catCrystal,
    featured: true,
  },
  {
    slug: "crystal-trophies-9013",
    name: "Crystal Trophies",
    code: "9013",
    category: "crystal-trophies",
    price: 800,
    unit: "piece",
    size: "8 inches",
    specs: [
      { label: "Height", value: "8 inches" },
      { label: "Material", value: "Crystal" },
      { label: "Unit", value: "Per piece" },
    ],
    description: "An 8-inch crystal trophy that brings glass clarity to mid-range award budgets.",
    image: catCrystal,
  },
  {
    slug: "crystal-trophies-9011",
    name: "Crystal Trophies",
    code: "9011",
    category: "crystal-trophies",
    price: 1400,
    unit: "piece",
    size: "10 inches",
    specs: [
      { label: "Height", value: "10 inches" },
      { label: "Material", value: "Crystal" },
      { label: "Unit", value: "Per piece" },
    ],
    description: "A taller crystal silhouette reserved for headline awards at annual ceremonies.",
    image: catCrystal,
  },

  // Mementos & Plaques
  {
    slug: "silver-memento-sra336",
    name: "Silver Memento",
    code: "SRA336",
    category: "mementos-plaques",
    price: 1800,
    unit: "piece",
    size: "8 × 10 inches (as listed)",
    specs: [
      { label: "Material", value: "Metal" },
      { label: "Listed size", value: "8 × 10 inches" },
      { label: "Unit", value: "Per piece" },
    ],
    description:
      "A metal silver-finish memento for valedictory functions and distinguished-guest honours.",
    image: catPlaques,
    featured: true,
  },
  {
    slug: "metal-certificate-plaque-sra-337",
    name: "Metal Certificate Plaque",
    code: "SRA-337",
    category: "mementos-plaques",
    price: 2250,
    unit: "piece",
    specs: [
      { label: "Shape", value: "Round" },
      { label: "Mounting", value: "Wall mounted" },
      { label: "Unit", value: "Per piece" },
    ],
    needsVerification: ["Material"],
    description:
      "A round, wall-mounted certificate plaque for honours boards and reception displays. Material needs verification with the client.",
    image: catPlaques,
  },
  {
    slug: "wooden-metal-plate-momento-sra335",
    name: "Wooden Metal Plate Momento",
    code: "SRA335",
    category: "mementos-plaques",
    price: 2000,
    unit: "piece",
    size: "A5",
    specs: [
      { label: "Base", value: "Solid wood" },
      { label: "Size", value: "A5" },
      { label: "Unit", value: "Per piece" },
    ],
    description:
      "An A5 solid-wood base memento with a metal plate face, for premium individual recognition.",
    image: catPlaques,
  },

  // Sign Boards & Signage
  {
    slug: "lollipop-acrylic-led-sign-board",
    name: "Lollipop Acrylic LED Sign Board",
    code: "LOLLIPOP-24",
    category: "sign-boards-signage",
    price: 4500,
    unit: "piece",
    size: "24 × 24 inches",
    specs: [
      { label: "Size", value: "24 × 24 inches" },
      { label: "Material", value: "Acrylic with LED" },
      { label: "Unit", value: "Per piece" },
    ],
    description:
      "A 24 × 24 inch acrylic LED lollipop sign for reception walls, boutiques and cafés.",
    image: catSignage,
    featured: true,
  },
  {
    slug: "3d-signage-boards",
    name: "3D Signage Boards",
    code: "3D-SIGN",
    category: "sign-boards-signage",
    price: 800,
    unit: "piece",
    specs: [
      { label: "Lettering", value: "Acrylic" },
      { label: "Mounting", value: "Hanging" },
      { label: "Unit", value: "Per piece" },
    ],
    description:
      "Dimensional acrylic lettering with a hanging mount, adding depth to interior brand walls.",
    image: catSignage,
  },
  {
    slug: "acrylic-sandwich-board",
    name: "Acrylic Sandwich Board",
    code: "SANDWICH-AC",
    category: "sign-boards-signage",
    price: 15000,
    unit: "piece",
    specs: [
      { label: "Use", value: "Indoor / outdoor" },
      { label: "Material", value: "Acrylic" },
      { label: "Unit", value: "Per piece" },
    ],
    description:
      "A freestanding acrylic sandwich board built for indoor and outdoor use at entrances and events.",
    image: catSignage,
  },

  // Other Products
  {
    slug: "idf231-pen-keychain-gift",
    name: "Pen Keychain Gift",
    code: "IDF231",
    category: "other-products",
    price: 180,
    unit: "piece",
    specs: [
      { label: "Colour", value: "Black" },
      { label: "Material", value: "Plastic" },
      { label: "Presentation", value: "Gift box" },
    ],
    description:
      "A black pen-keychain pairing in a gift box, a practical token gift for large delegate lists.",
    image: catCorporate,
  },
  {
    slug: "printed-achiever-trophy-sra-3723",
    name: "Printed Achiever Trophy",
    code: "SRA-3723",
    category: "other-products",
    price: 900,
    unit: "piece",
    specs: [
      { label: "Use", value: "Corporate recognition" },
      { label: "Listed height", value: "Around 10 inches (as listed)" },
      { label: "Unit", value: "Per piece" },
    ],
    description: "A printed corporate achiever trophy with an approximate 10-inch listed height.",
    image: catCorporate,
  },
  {
    slug: "acrylic-awards-sra-2380",
    name: "Acrylic Awards",
    code: "SRA-2380",
    category: "other-products",
    price: 350,
    unit: "piece",
    specs: [
      { label: "Material", value: "Acrylic" },
      { label: "Customisation", value: "Sticker printing (as listed)" },
      { label: "Unit", value: "Per piece" },
    ],
    description:
      "A clean acrylic award listed with sticker-printing customisation for quick-turnaround events.",
    image: catCrystal,
  },
];

/* --------------------------- Page content --------------------------- */

export const siteContent: SiteContent = {
  about: {
    title: "Considered Products for Meaningful Moments.",
    text: "SRA Gifts & Awards brings trophies, mementos, corporate gifts and display systems together for recognition, milestones and branded spaces. Browse a focused selection from current catalogues and send us your requirements for a quotation.",
  },
  hero: {
    eyebrow: "Awards · Corporate Gifts · Signage",
    headlineLines: ["Celebrate Achievements.", "Elevate Every Occasion."],
    subtext:
      "Discover thoughtfully selected trophies, personalised mementos, corporate gifts and signage for businesses, institutions, events and special occasions.",
    primaryCta: { label: "Explore Collection", to: "#trophies" },
    secondaryCta: { label: "Request a Quote", to: "#quote" },
    audienceNote: "Serving corporate, institutional and individual buyers.",
  },
  collections: {
    title: "Made for Moments That Matter.",
    subtext:
      "Eight considered collections — from stage trophies to boardroom gifting and illuminated signage.",
  },
  corporate: {
    title: "Every Occasion Has a Signature.",
    subtext:
      "We help you shape the right awards and gifts for the moment — ask us about quantities, branding and product options.",
    useCases: [
      {
        title: "Employee recognition & corporate awards",
        text: "Annual-day trophies, long-service mementos and excellence awards for teams and leadership.",
      },
      {
        title: "Corporate gifting & branded gift sets",
        text: "Gift boxes, pen sets and delegate gifts — enquire about branding options on specific products.",
      },
      {
        title: "School, college & sports-event trophies",
        text: "Annual meets, inter-house tournaments and league days, from cups to participation awards.",
      },
      {
        title: "Business signage & display solutions",
        text: "LED boards, standees and dimensional signage for shopfronts, offices and events.",
      },
    ],
    enquiryNote:
      "Share your quantities, branding requirements and product preferences, and we will respond with product-specific options and pricing.",
    cta: { label: "Discuss Your Requirements", to: "#quote" },
  },
  personalisation: {
    title: "Make It Personal. Make It Memorable.",
    subtext: "Engraving, print and presentation details that carry a name, a date, a message.",
    body: "Buyers can enquire about the customisation available on each product — from name engraving on metal plates to printed and sticker-printed finishes — along with bulk-order requirements. Share your artwork and quantities, and we will confirm what is possible on the specific products you have in mind.",
    cta: { label: "Request a Custom Quote", to: "#quote" },
  },
  whyUs: {
    title: "The SRA Way of Working.",
    points: [
      {
        title: "A varied catalogue",
        text: "Trophies, mementos, gift sets, display items and signage under one roof.",
      },
      {
        title: "Options for every occasion",
        text: "Choices across price points for corporate, institutional and personal needs.",
      },
      {
        title: "Product-specific quotations",
        text: "Ask for exactly the products and quantities you need — and get a matching quote.",
      },
      {
        title: "A direct point of contact",
        text: "Speak with Sibi Rajan for enquiries, product guidance and order follow-up.",
      },
    ],
  },
  trust: {
    title: "How an Order Comes Together.",
    subtext:
      "A straightforward process from first enquiry to delivered awards — and we would be glad to share client feedback as it is approved for publication.",
    processSteps: [
      { title: "Enquire", text: "Share the occasion, products and quantities you have in mind." },
      {
        title: "Shortlist",
        text: "Receive product options and indicative pricing to choose from.",
      },
      {
        title: "Confirm",
        text: "Approve products, customisation details and the final quotation.",
      },
      { title: "Delivered", text: "We prepare your order and keep you posted through completion." },
    ],
  },
  finalCta: {
    title: "Have an Occasion in Mind?",
    text: "Tell us what you need, and let's find the right products for your next event, recognition programme or gifting requirement.",
    cta: { label: "Request a Quote", to: "#quote" },
  },
  quoteForm: {
    labels: {
      name: "Full name",
      contactNumber: "Contact number",
      companyName: "Company / organisation",
      quantity: "Approximate quantity",
      category: "Product category",
      product: "Product",
      deliveryLocation: "Delivery location",
      requiredByDate: "Required by",
      requirements: "Customisation / requirements",
      additionalInfo: "Additional information",
      optional: "(optional)",
    },
    placeholders: {
      name: "Your full name",
      contactNumber: "e.g. 98XXXXXXXX",
      companyName: "Your organisation",
      quantity: "e.g. 50",
      category: "Choose a category",
      product: "Choose a featured product",
      deliveryLocation: "City / delivery address",
      requirements: "Engraving, branding, colours or other requirements",
      additionalInfo: "Anything else we should know",
    },
    submitLabel: "Send Enquiry on WhatsApp",
    preparedEyebrow: "Enquiry prepared",
    sentInstructions:
      "Review the prefilled enquiry in WhatsApp, then press Send to contact SRA Gifts & Awards.",
    fallbackInstructions:
      "If the new tab was blocked, use the link above. Your enquiry is not stored or sent by this website.",
    callPrompt: "Prefer to speak directly? Call",
    privacyAcknowledgement:
      "I have read the Privacy Policy and understand that my enquiry details will be used to respond and prepare a quotation. If I continue, the details will be included in a WhatsApp message for me to review and send.",
  },
};

export const legalPages = {
  privacy: {
    title: "Privacy Policy",
    intro:
      "This notice explains how SRA Gifts & Awards handles information you choose to provide while browsing this website or making a quotation enquiry.",
    sections: [
      {
        title: "Information you provide",
        paragraphs: [
          "The Request a Quote form asks for your full name, contact number, company or organisation, approximate quantity, product category, product, delivery location, required-by date, customisation requirements and additional information. Some fields are optional. Please avoid including information that is not needed to answer your enquiry.",
        ],
      },
      {
        title: "How we use it",
        paragraphs: [
          "SRA Gifts & Awards uses enquiry details to understand your requirements, respond to your request and prepare or discuss a quotation. The website does not use these details for unrelated marketing.",
          "When you choose the WhatsApp enquiry button, the form creates a prefilled message and opens WhatsApp. You can review it and decide whether to send it. If you send it, the message and your WhatsApp account details are handled by WhatsApp under its own terms and privacy practices.",
        ],
      },
      {
        title: "Website storage and service providers",
        paragraphs: [
          "The website is a client-side site and has no configured application backend, database, or form submission endpoint. The form values are used in your browser to prepare the WhatsApp link; the website code does not submit them to an SRA database. This does not describe what WhatsApp or infrastructure providers may process.",
          "The site is deployed on Vercel. Hosting infrastructure may process technical request information such as IP address, browser details and requested pages in server or security logs. The business has not confirmed provider-specific log retention periods. Google Fonts is requested to render the site's typefaces; the font provider may receive technical request information when the font files load. No analytics or advertising tags are installed by this website.",
        ],
      },
      {
        title: "Cookies and similar technologies",
        paragraphs: [
          "The website does not intentionally set cookies for analytics, advertising or preference tracking, and it has no cookie consent tool because no optional cookies are configured. Essential infrastructure or third-party services may use technical mechanisms under their own operation. See the Cookie Policy for the current site-level details.",
        ],
      },
      {
        title: "Retention and deletion",
        paragraphs: [
          "The website does not retain quote form entries in a website database. If you send the message in WhatsApp, it may remain in your and the business's WhatsApp conversations and backups; retention and deletion there are controlled by the relevant account holders and WhatsApp. Hosting and font providers may retain technical logs under their own policies. SRA Gifts & Awards has not provided a separate retention schedule for enquiries received in WhatsApp; contact the business to request review or deletion of information it controls.",
        ],
      },
      {
        title: "Your questions and privacy requests",
        paragraphs: [
          "For a privacy question or request about an enquiry, contact SRA Gifts & Awards by phone at 8929989292 or write to the business address shown in the footer. Please identify the enquiry and the information concerned. Requests about data held by WhatsApp or another provider should also be directed to that provider.",
        ],
      },
    ],
  },
  cookies: {
    title: "Cookie Policy",
    intro:
      "This page describes cookies and similar technologies used by this website, based on the current implementation.",
    sections: [
      {
        title: "What cookies are",
        paragraphs: [
          "Cookies are small pieces of information stored by a website in a browser. Similar technologies can store or access information in other ways.",
        ],
      },
      {
        title: "Cookies used on this website",
        paragraphs: [
          "The public site does not intentionally set cookies for analytics, advertising, marketing or visitor preferences. No analytics or advertising scripts are installed, and no optional cookie consent banner is needed.",
          "The source includes a reusable sidebar component that can write a sidebar preference cookie, but that component is not used by the public site. It does not set a cookie during normal visits. Hosting, security or external providers may apply their own technical mechanisms outside the site's application code.",
        ],
      },
      {
        title: "Third-party resources",
        paragraphs: [
          "Google Fonts is loaded from Google's font service. The quote flow opens WhatsApp only when you choose to prepare an enquiry. These services may process technical information or apply their own technologies according to their policies. This website does not embed analytics, advertising, or social media tracking content.",
        ],
      },
      {
        title: "Managing preferences",
        paragraphs: [
          "Because this site has no optional cookies configured, it does not store an optional-cookie preference and there is no cookie preference control to reopen. You can use your browser settings to restrict or clear cookies; doing so may affect technical features provided by hosting or external services.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    intro:
      "These terms describe use of the SRA Gifts & Awards website and its catalogue information. An enquiry is a request for information, not an order confirmation.",
    sections: [
      {
        title: "Website use",
        paragraphs: [
          "You may use this website to review the information presented and contact SRA Gifts & Awards about its products. Please provide accurate enquiry details and do not misuse the site or its content.",
        ],
      },
      {
        title: "Product descriptions and catalogue",
        paragraphs: [
          "Product photographs, descriptions, sizes, materials and other catalogue details are provided as general information. Colours and appearance can vary between screens and actual products. Details that have not been verified are identified as pending verification where applicable. Please confirm the relevant product details with the business before placing an order.",
        ],
      },
      {
        title: "Indicative prices and quotations",
        paragraphs: [
          "Any prices shown are indicative and subject to confirmation. A final quotation depends on the selected product, quantity, customisation and other requirements confirmed directly with SRA Gifts & Awards. A quotation is not final until its details are confirmed by the business.",
        ],
      },
      {
        title: "Availability and customisation",
        paragraphs: [
          "Product availability, specifications, colours and customisation options must be confirmed for each enquiry. Share artwork and requirements for review; the business will confirm what can be provided for the selected product. No availability or customisation option is guaranteed by its appearance in the catalogue.",
        ],
      },
      {
        title: "Enquiries and orders",
        paragraphs: [
          "Submitting the quote form prepares an enquiry in WhatsApp. You choose whether to send it. The enquiry itself does not place an order or create a confirmed quotation. Confirm the product, final price and all order details directly with SRA Gifts & Awards before proceeding.",
        ],
      },
      {
        title: "Intellectual property",
        paragraphs: [
          "Website text, layout, branding and images are owned by or used with permission by their respective rights holders. Do not reproduce or use them commercially without permission from the relevant rights holder.",
        ],
      },
      {
        title: "Limitation",
        paragraphs: [
          "The website is provided for general product and contact information. To the extent permitted by applicable law, SRA Gifts & Awards is not responsible for decisions made solely on unconfirmed catalogue information or for interruptions or errors in third-party services. Nothing in these terms limits rights that cannot legally be limited.",
        ],
      },
    ],
  },
} as const;

/* --------------------------- Footer --------------------------- */

export const footerCategories = categories.slice(0, 8);

/* --------------------------- Helpers --------------------------- */

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function productsByCategory(slug: string): Product[] {
  return products.filter((p) => p.category === slug);
}

export function featuredProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function relatedProducts(product: Product, count = 3): Product[] {
  return products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, count);
}

export function formatPrice(price: number): string {
  return `₹${price.toLocaleString("en-IN")}`;
}

export const siteConfig = {
  company,
  navigation,
  productCategoryNavigation,
  categories,
  productShowcases,
  products,
  siteContent,
};
