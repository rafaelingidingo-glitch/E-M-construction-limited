// ---------------------------------------------------------------
// E&M Construction Company Limited — central site data
// All photography is real, sourced from Pexels / verified web
// sources. Images are representative and are never presented as
// completed E&M projects unless stated otherwise.
// ---------------------------------------------------------------

export type PageId = "home" | "about" | "services" | "products" | "projects" | "contact";

export const COMPANY = {
  name: "E&M Construction Company Limited",
  shortName: "E&M Construction",
  tagline: "Building Quality. Delivering Excellence.",
  phone: "+255 747 276 316",
  phoneRaw: "255747276316",
  whatsapp: "255747276316",
  instagram: "https://www.instagram.com/eandm_construction_compan_ltd/",
  location: "Tanzania",
};

const px = (id: number, w = 1400) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const IMAGES = {
  // Hero — modern glass building against blue sky (Pexels #323705)
  heroBuilding: px(323705, 1800),
  heroBuildingSmall: px(323705, 900),
  // Company introduction — E&M engineers reviewing construction plans (official brand photo)
  introWorkers: "/intro-engineers.png",
  // About page
  blueprint: px(1109541, 1200),
  teamPlans: px(1216589, 1200),
  plastering: px(6474471, 1200),
  welder: px(585418, 1200),
  industrialWorker: px(2760241, 1200),
  // Services
  buildingConstruction: px(534220, 1200),
  civilWorks: px(8858739, 1200),
  materialsSupply: px(4481259, 1200),
  villaWhite: px(323780, 1400),
  modernHouse: px(5997993, 1400),
  commercialBuilding: px(1838640, 1400),
  // Materials (re-hosted, verified sources)
  cement:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/76bae882df9b.png",
  steel:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/61d0f04dbe8b.png",
  roofing:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/713a609e8c3f.jpg",
  bricks:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/bda003836019.jpg",
  sand: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/17307cb62b35.webp",
  timber:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/cda029c81669.jpeg",
};

// ---------------- Services ----------------

export interface Service {
  slug: string;
  title: string;
  short: string;
  description: string;
  benefits: string[];
  image: string;
}

export const SERVICES: Service[] = [
  {
    slug: "building-construction",
    title: "Building Construction",
    short:
      "Residential and commercial building construction delivered with quality workmanship from foundation to finish.",
    description:
      "We undertake residential and commercial building construction projects, managing the build from ground works and foundation through structure, roofing and finishing. Our team works carefully to approved drawings and specifications, keeping sites organised, safe and on programme.",
    benefits: [
      "Residential and commercial builds",
      "Careful supervision of quality workmanship",
      "Clear communication throughout the project",
      "Structured, safe and organised sites",
    ],
    image: IMAGES.buildingConstruction,
  },
  {
    slug: "civil-engineering-works",
    title: "Civil Engineering and Construction Works",
    short:
      "Civil and structural construction works executed with technical discipline and dependable site management.",
    description:
      "Our civil engineering and construction works cover site development, concrete and structural works, drainage and related infrastructure. We focus on correct execution of technical requirements, durable construction methods and dependable coordination of labour and equipment.",
    benefits: [
      "Site development and ground works",
      "Concrete and structural construction works",
      "Drainage and infrastructure works",
      "Technical discipline and dependable delivery",
    ],
    image: IMAGES.civilWorks,
  },
  {
    slug: "building-materials-supply",
    title: "Building Materials Supply",
    short:
      "A dependable supply of cement, steel, roofing, bricks, sand, timber and other essential building materials.",
    description:
      "We supply quality building materials for projects of every size — from a single home build to ongoing site supply. Our range covers cement, steel and reinforcement bars, roofing materials, bricks and blocks, sand and aggregates, timber and other building essentials, delivered reliably to your site.",
    benefits: [
      "Wide range of essential building materials",
      "Dependable, timely delivery to your site",
      "Support for single orders and ongoing supply",
      "Guidance on the right materials for your build",
    ],
    image: IMAGES.materialsSupply,
  },
];

// ---------------- Products ----------------

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
}

export const PRODUCT_CATEGORIES = [
  "All",
  "Cement",
  "Steel & Reinforcement",
  "Roofing",
  "Bricks & Blocks",
  "Sand & Aggregates",
  "Timber",
] as const;

export const PRODUCTS: Product[] = [
  {
    id: "cement",
    name: "Cement",
    category: "Cement",
    description:
      "Quality cement for foundations, structural works, plastering and general construction use.",
    image: IMAGES.cement,
  },
  {
    id: "steel-reinforcement",
    name: "Steel & Reinforcement Bars",
    category: "Steel & Reinforcement",
    description:
      "Reinforcement bars and steel products for concrete structures, slabs, columns and beams.",
    image: IMAGES.steel,
  },
  {
    id: "roofing-materials",
    name: "Roofing Materials",
    category: "Roofing",
    description:
      "Durable roofing sheets and related materials for residential and commercial roofs.",
    image: IMAGES.roofing,
  },
  {
    id: "bricks-blocks",
    name: "Bricks & Blocks",
    category: "Bricks & Blocks",
    description:
      "Clay bricks and concrete blocks for strong, well-finished walls and structures.",
    image: IMAGES.bricks,
  },
  {
    id: "sand-aggregates",
    name: "Sand & Aggregates",
    category: "Sand & Aggregates",
    description:
      "Construction sand and aggregates for concrete, mortar, plastering and ground works.",
    image: IMAGES.sand,
  },
  {
    id: "timber",
    name: "Timber & Building Materials",
    category: "Timber",
    description:
      "Timber for roofing structures, formwork and scaffolding, plus other building essentials.",
    image: IMAGES.timber,
  },
];

// ---------------- Projects (representative imagery) ----------------

export interface Project {
  id: string;
  name: string;
  location: string;
  category: string;
  image: string;
  note: string;
}

export const PROJECT_CATEGORIES = ["All", "Residential", "Commercial", "Civil Works"] as const;

export const PROJECTS: Project[] = [
  {
    id: "glass-facade",
    name: "Modern Commercial Building",
    location: "Representative imagery",
    category: "Commercial",
    image: IMAGES.heroBuilding,
    note: "Placeholder — to be replaced with an authentic E&M project photograph.",
  },
  {
    id: "white-villa",
    name: "Contemporary Residence",
    location: "Representative imagery",
    category: "Residential",
    image: IMAGES.villaWhite,
    note: "Placeholder — to be replaced with an authentic E&M project photograph.",
  },
  {
    id: "highway-works",
    name: "Road & Infrastructure Works",
    location: "Representative imagery",
    category: "Civil Works",
    image: IMAGES.civilWorks,
    note: "Placeholder — to be replaced with an authentic E&M project photograph.",
  },
  {
    id: "modern-house",
    name: "Family Home Construction",
    location: "Representative imagery",
    category: "Residential",
    image: IMAGES.modernHouse,
    note: "Placeholder — to be replaced with an authentic E&M project photograph.",
  },
  {
    id: "commercial-block",
    name: "Commercial Complex",
    location: "Representative imagery",
    category: "Commercial",
    image: IMAGES.commercialBuilding,
    note: "Placeholder — to be replaced with an authentic E&M project photograph.",
  },
  {
    id: "structural-frame",
    name: "Structural Construction Works",
    location: "Representative imagery",
    category: "Civil Works",
    image: IMAGES.buildingConstruction,
    note: "Placeholder — to be replaced with an authentic E&M project photograph.",
  },
];

// ---------------- Navigation ----------------

export const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: "about", label: "About Us" },
  { id: "services", label: "Services" },
  { id: "products", label: "Products" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

// ---------------- WhatsApp helpers ----------------

export function whatsappLink(message: string): string {
  return `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const WA_GENERAL = whatsappLink(
  "Hello E&M Construction, I would like to enquire about your building materials."
);

export const WA_QUOTE = whatsappLink(
  "Hello E&M Construction, I would like to request a quote. Please share more details about your services and materials."
);

export function waProduct(productName: string): string {
  return whatsappLink(
    `Hello E&M Construction, I would like to enquire about ${productName}. Please share the price and availability details.`
  );
}

export function waService(serviceTitle: string): string {
  return whatsappLink(
    `Hello E&M Construction, I am interested in your ${serviceTitle} service. Please share more information.`
  );
}
