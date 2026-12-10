// What Aivate sells, in one place: services, AI products and client work.
// The home page, /services, /products, /project, the header menus, the footer,
// sitemap.ts and llms.txt are all generated from these lists.

export type Service = {
  slug: string;
  href: string;
  name: string;
  /** Short label for menus. */
  short: string;
  /** One-sentence answer to "what is it?", written to be quoted by AI answers. */
  summary: string;
  deliverables: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "ai-automation",
    href: "/digital",
    name: "AI Solutions & Automation",
    short: "AI & Automation",
    summary:
      "Custom AI agents, chatbots and workflow automation that cut manual work and answer customers 24/7, plus the data and integrations that make AI useful across your business.",
    deliverables: ["AI agents & chatbots", "Business process automation", "AI adoption roadmaps", "Data, dashboards & integrations"],
  },
  {
    slug: "web-development",
    href: "/webdevelopment",
    name: "Website Design & Development",
    short: "Web Development",
    summary:
      "Fast, SEO-ready business websites and e-commerce stores on WordPress, Shopify, Webflow, Framer or custom Next.js, built to turn visitors into enquiries.",
    deliverables: ["UX & UI design", "Custom & CMS websites", "E-commerce stores", "Speed & Core Web Vitals"],
  },
  {
    slug: "seo",
    href: "/seo",
    name: "SEO, AEO & GEO",
    short: "SEO",
    summary:
      "Search engine optimisation that gets you found on Google, in local map results and inside AI answers from ChatGPT, Gemini and Perplexity.",
    deliverables: ["Technical SEO audits", "Local SEO & Google Business Profile", "Content & keyword strategy", "AI search visibility"],
  },
  {
    slug: "paid-ads-social-media",
    href: "/social",
    name: "Paid Ads & Social Media Marketing",
    short: "Paid Ads & Social",
    summary:
      "Performance marketing that turns ad spend into leads and sales: Google Ads (PPC), Meta ads on Facebook and Instagram, LinkedIn and TikTok ads, plus the social content that keeps your audience engaged.",
    deliverables: ["Google Ads & PPC management", "Meta (Facebook & Instagram) ads", "LinkedIn & TikTok ads", "Conversion tracking & ROAS reporting", "Social content & reels"],
  },
  {
    slug: "cloud",
    href: "/cloud",
    name: "Cloud Solutions",
    short: "Cloud",
    summary:
      "Cloud strategy, migration and managed operations on AWS, Microsoft Azure and Google Cloud, with security, cost control and governance built in.",
    deliverables: ["Cloud migration", "Managed cloud & DevOps", "Cost optimisation", "Security & compliance"],
  },
  {
    slug: "erp",
    href: "/erp",
    name: "ERP Implementation",
    short: "ERP",
    summary:
      "ERP selection, implementation and support with Odoo and NetSuite, so finance, inventory, sales and operations work from one system.",
    deliverables: ["ERP selection", "Odoo & NetSuite rollout", "Data migration", "Training & support"],
  },
];

export type Product = { name: string; href: string; category: string; summary: string };

export const PRODUCTS: Product[] = [
  {
    name: "CURA",
    href: "/cura",
    category: "AI knowledge assistant",
    summary: "Turns scattered documents and tools into one AI assistant that gives accurate, cited answers in seconds.",
  },
  {
    name: "VOCO",
    href: "/voco",
    category: "Speech intelligence",
    summary: "Transcribes, structures and translates speech in real time or from any audio file.",
  },
  {
    name: "VOLT",
    href: "/volt",
    category: "AI load measurement",
    summary: "Measures every load in real time with AI-powered precision, so operations share one reliable number.",
  },
  {
    name: "NOHO",
    href: "/noho",
    category: "Documentation automation",
    summary: "Turns a screen recording into polished user guides, onboarding manuals and knowledge-base articles.",
  },
  {
    name: "SNIP",
    href: "/snip",
    category: "Cloud cost optimisation",
    summary: "Scans AWS, Azure or Google Cloud and shows what to cut, resize or remove, and how much you will save.",
  },
  {
    name: "CHMP",
    href: "/chmp",
    category: "Security testing workspace",
    summary: "Keeps penetration-testing notes, evidence and the final report together in one tool.",
  },
  {
    name: "RIVA",
    href: "/riva",
    category: "AI video monitoring",
    summary: "Watches the cameras you already have and alerts the right people when a moment needs them.",
  },
];

export type Work = {
  slug: string;
  client: string;
  industry: string;
  /** What we delivered (from the live portfolio titles, the case studies and the brand collages). */
  scope: string;
  /** Dark tone from the client's own brand, used as the success-story card background (white text on it). */
  tone: string;
  /** Brand-on-material shot (Our Work card), cropped from the collage by scripts/optimize-images.mjs. */
  image: string;
  /** Three 4:5 product scenes (home success-story card: the first at rest, all three as a hover reel). */
  story: [string, string, string];
  /** Navy silhouette of the client logo (transparent PNG) for the logo strip. */
  logo: string;
};

const work = (slug: string, client: string, industry: string, scope: string, tone: string): Work => ({
  slug,
  client,
  industry,
  scope,
  tone,
  image: `/images/work/${slug}.webp`,
  story: [1, 2, 3].map((n) => `/images/story/${slug}-${n}.webp`) as [string, string, string],
  logo: `/images/logos/${slug}.png`,
});

/**
 * Every client on aivatetech.com/portfolio. None of the case studies publishes a measurable
 * result yet, so the site shows what was delivered and no numbers. Add a `result` here
 * only when the client supplies a real figure.
 */
export const WORK: Work[] = [
  work("peppermoon", "Peppermoon Restaurant", "Hospitality", "Brand identity, website, social media, Meta & Google Ads", "#2B2620"),
  work("kloth", "Kloth Fashion", "Fashion retail", "Brand identity, packaging, e-commerce", "#1F3A2E"),
  work("pnj-automobiles", "PNJ Automobiles", "Automotive", "Brand identity, website, uniforms, signage", "#1B2F5E"),
  work("la-pizza-pasta", "La Pizza & Pasta", "Food & beverage", "Brand identity, packaging, storefront", "#A3231B"),
  work("wealth-pulse", "Wealth Pulse", "Financial services", "Brand identity, website, print, signage", "#1C2A4A"),
  work("clean-monkey", "Clean Monkey Auto Spa", "Automotive services", "Brand identity, fleet graphics, website", "#2E5A2A"),
  work("nimitique", "Nimitique", "Fashion & jewellery", "Brand identity, packaging, website, storefront", "#16130F"),
  work("weave-world", "Weave World", "Medical apparel", "Brand identity, packaging, e-commerce", "#1C5F8C"),
  work("sj-edusolutions", "SJ EduSolutions", "Education", "Corporate identity, print, signage", "#1D3557"),
  work("prangottil", "Prangottil Renovations", "Home renovation", "Logo, flyers, stationery", "#B23D0A"),
  work("green-valley", "Green Valley Exteriors", "Home exteriors", "Website development, brand collateral", "#36603A"),
  work("mattress-matters", "Mattress Matters", "Home & retail", "Brand identity, packaging, vehicle livery", "#3A3631"),
  work("miracle-cnc", "Miracle CNC Shop", "Manufacturing", "Brand identity, website, signage", "#6E4A0E"),
  work("mattress-hut", "Mattress Hut", "Mattress wholesale", "Branding, packaging, vehicle livery", "#A11B1B"),
];

/** Platforms the team builds on, shown in the scrolling strip. */
export const PLATFORMS = [
  "AWS",
  "Microsoft Azure",
  "Google Cloud",
  "Odoo",
  "NetSuite",
  "HubSpot",
  "Shopify",
  "WordPress",
  "Webflow",
  "Next.js",
  "OpenAI",
  "Meta Ads",
  "Google Ads",
];
