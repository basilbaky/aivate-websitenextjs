// What Aivate sells, in one place: services, AI products and client work.
// The home page, /services, /products, /portfolio, the header menus, the footer,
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
    href: "/services/ai-automation",
    name: "AI Solutions & Automation",
    short: "AI & Automation",
    summary:
      "Custom AI agents, chatbots and workflow automation that cut manual work and answer customers 24/7, plus the data and integrations that make AI useful across your business.",
    deliverables: ["AI agents & chatbots", "Business process automation", "AI adoption roadmaps", "Data, dashboards & integrations"],
  },
  {
    slug: "web-development",
    href: "/services/web-development",
    name: "Website Design & Development",
    short: "Web Development",
    summary:
      "Fast, SEO-ready business websites and e-commerce stores on WordPress, Shopify, Webflow, Framer or custom Next.js, built to turn visitors into enquiries.",
    deliverables: ["UX & UI design", "Custom & CMS websites", "E-commerce stores", "Speed & Core Web Vitals"],
  },
  {
    slug: "seo",
    href: "/services/seo",
    name: "SEO, AEO & GEO",
    short: "SEO",
    summary:
      "Search engine optimisation that gets you found on Google, in local map results and inside AI answers from ChatGPT, Gemini and Perplexity.",
    deliverables: ["Technical SEO audits", "Local SEO & Google Business Profile", "Content & keyword strategy", "AI search visibility"],
  },
  {
    slug: "paid-ads-social-media",
    href: "/services/paid-ads-social-media",
    name: "Paid Ads & Social Media Marketing",
    short: "Paid Ads & Social",
    summary:
      "Performance marketing that turns ad spend into leads and sales: Google Ads (PPC), Meta ads on Facebook and Instagram, LinkedIn and TikTok ads, plus the social content that keeps your audience engaged.",
    deliverables: ["Google Ads & PPC management", "Meta (Facebook & Instagram) ads", "LinkedIn & TikTok ads", "Conversion tracking & ROAS reporting", "Social content & reels"],
  },
  {
    slug: "cloud",
    href: "/services/cloud-solutions",
    name: "Cloud Solutions",
    short: "Cloud",
    summary:
      "Cloud strategy, migration and managed operations on AWS, Microsoft Azure and Google Cloud, with security, cost control and governance built in.",
    deliverables: ["Cloud migration", "Managed cloud & DevOps", "Cost optimisation", "Security & compliance"],
  },
  {
    slug: "erp",
    href: "/services/erp-implementation",
    name: "ERP Implementation",
    short: "ERP",
    summary:
      "ERP selection, implementation and support with Odoo and NetSuite, so finance, inventory, sales and operations work from one system.",
    deliverables: ["ERP selection", "Odoo & NetSuite rollout", "Data migration", "Training & support"],
  },
];

/** The AI products are CloudNate's; Aivate offers them as a partner. Never call them "ours" or "built in-house". */
export const PRODUCT_PARTNER = { name: "CloudNate", url: "https://cloudnate.com/" };

export type Product = { name: string; href: string; category: string; tagline: string; summary: string };

export const PRODUCTS: Product[] = [
  {
    name: "CURA",
    tagline: "Instant answers from your own documents",
    href: "/products/cura",
    category: "AI knowledge assistant",
    summary: "Turns scattered documents and tools into one AI assistant that gives accurate, cited answers in seconds.",
  },
  {
    name: "VOCO",
    tagline: "Speech into clean, translated text",
    href: "/products/voco",
    category: "Speech intelligence",
    summary: "Transcribes, structures and translates speech in real time or from any audio file.",
  },
  {
    name: "VOLT",
    tagline: "One reliable number for every load",
    href: "/products/volt",
    category: "AI load measurement",
    summary: "Measures every load in real time with AI-powered precision, so operations share one reliable number.",
  },
  {
    name: "NOHO",
    tagline: "Screen recordings become user guides",
    href: "/products/noho",
    category: "Documentation automation",
    summary: "Turns a screen recording into polished user guides, onboarding manuals and knowledge-base articles.",
  },
  {
    name: "SNIP",
    tagline: "Finds the savings in your cloud bill",
    href: "/products/snip",
    category: "Cloud cost optimisation",
    summary: "Scans AWS, Azure or Google Cloud and shows what to cut, resize or remove, and how much you will save.",
  },
  {
    name: "CHMP",
    tagline: "Pentest notes to final report, in one place",
    href: "/products/chmp",
    category: "Security testing workspace",
    summary: "Keeps penetration-testing notes, evidence and the final report together in one tool.",
  },
  {
    name: "RIVA",
    tagline: "Smart alerts from your existing cameras",
    href: "/products/riva",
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
  work("la-pizza-pasta", "La Pizza & Pasta", "Food & beverage", "Brand identity, website, packaging, storefront", "#A3231B"),
  work("wealth-pulse", "Wealth Pulse", "Financial services", "Brand identity, website, print, signage", "#1C2A4A"),
  work("clean-monkey", "Clean Monkey Auto Spa", "Automotive services", "Brand identity, fleet graphics, website", "#2E5A2A"),
  work("nimitique", "Nimitique", "Fashion & jewellery", "Brand identity, packaging, website, storefront", "#16130F"),
  work("weave-world", "Weave World", "Medical apparel", "Brand identity, packaging, e-commerce", "#1C5F8C"),
  work("sj-edusolutions", "SJ EduSolutions", "Education", "Corporate identity, print, signage", "#1D3557"),
  work("prangottil", "Prangottil Renovations", "Home renovation", "Logo, flyers, stationery", "#B23D0A"),
  work("green-valley", "Green Valley Exteriors", "Home exteriors", "Website development, brand collateral", "#36603A"),
  work("mattress-matters", "Mattress Matters", "Home & retail", "Brand identity, website, packaging, vehicle livery", "#3A3631"),
  work("miracle-cnc", "Miracle CNC Shop", "Manufacturing", "Brand identity, website, signage", "#6E4A0E"),
  work("mattress-hut", "Mattress Hut", "Mattress wholesale", "Branding, packaging, vehicle livery", "#A11B1B"),
  // From its reel (no brand collage): images built by the STILLS step in scripts/optimize-videos.mjs.
  work("atlantic-shades", "Atlantic Shades", "Window blinds & shades", "Social media, video reels", "#3A3128"),
  work("capital-enterprises", "Capital Enterprises", "Construction", "Social media, video reels", "#1F2A3A"),
];

export type Website = {
  name: string;
  url: string;
  /** What the business is, plus where, only when its own site says so. Used in the link card, schema and llms.txt. */
  industry: string;
  location?: string;
  /** One factual sentence about the business and its site, taken from what the live site says. */
  summary: string;
  /** First-screen screenshot (800x500), built by scripts/optimize-screenshots.mjs. */
  shot: string;
  /** `WORK` slug when we also did this client's brand work. */
  work?: string;
};

/** Live client websites by Aivate, listed on /portfolio#websites. Check a link works before adding it. */
export const WEBSITES: Website[] = [
  {
    name: "Red Rabbit Learning Services",
    shot: "/images/sites/red-rabbit.webp",
    url: "https://redrabbitlearning.com/",
    industry: "Leadership development",
    location: "London, Ontario",
    summary: "A website for leadership programs, talent assessment and executive coaching.",
  },
  {
    name: "BK Auto Spa",
    shot: "/images/sites/bk-auto-spa.webp",
    url: "https://bkautospa.ca/",
    industry: "Car detailing",
    location: "London, Ontario",
    summary: "A car detailing website with service pages, pricing and booking for London and Stratford drivers.",
  },
  {
    name: "Clean Monkey Auto Spa",
    shot: "/images/sites/clean-monkey.webp",
    work: "clean-monkey",
    url: "https://www.cleanmonkeyautospa.ca/",
    industry: "Car detailing",
    location: "Oshawa, Ontario",
    summary: "A car detailing website with service pages, a work gallery and online appointment booking.",
  },
  {
    name: "Bethel Cleaning",
    shot: "/images/sites/bethel-cleaning.webp",
    url: "https://bethelcleaning.ca/",
    industry: "Cleaning services",
    location: "Kingston, Ontario",
    summary: "A website for residential and commercial cleaning services with online quote requests.",
  },
  {
    name: "Signature Floors & Renovations",
    shot: "/images/sites/signature-floors.webp",
    url: "https://signaturefloorsrenovations.com/",
    industry: "Flooring & renovation",
    location: "Ontario",
    summary: "A website for flooring installation, home renovation and exterior upgrade services.",
  },
  {
    name: "Weave World",
    shot: "/images/sites/weave-world.webp",
    work: "weave-world",
    url: "https://weaveworld.ca/",
    industry: "Medical scrubs e-commerce",
    location: "Canada",
    summary: "An online store selling medical scrubs to nurses and healthcare workers across Canada.",
  },
  {
    name: "La Pizza & Pasta",
    shot: "/images/sites/la-pizza-pasta.webp",
    work: "la-pizza-pasta",
    url: "https://lapizzaandpasta.ca/",
    industry: "Restaurant",
    location: "Oshawa, Ontario",
    summary: "A restaurant website with the menu, catering and online ordering.",
  },
  {
    name: "Mattress Matters",
    shot: "/images/sites/mattress-matters.webp",
    work: "mattress-matters",
    url: "https://mattressmattersoshawa.com/",
    industry: "Mattress & furniture store",
    location: "Oshawa, Ontario",
    summary: "An online catalogue of mattresses, beds, sofas and dining furniture.",
  },
  {
    name: "Dreams Driving School",
    shot: "/images/sites/dreams-driving.webp",
    url: "https://dreamsdrivingschool.ca/",
    industry: "Driving school",
    location: "Ontario",
    summary: "A driving school website with courses, road test preparation and enrolment.",
  },
  {
    name: "Neeraavi",
    shot: "/images/sites/neeraavi.webp",
    url: "https://neeraavi.com/",
    industry: "Craft spirits e-commerce",
    location: "Canada",
    summary: "An age-gated brand website and online shop for a Kerala-inspired Canadian spirit.",
  },
  {
    name: "ADMA Property Management",
    shot: "/images/sites/adma.webp",
    url: "https://admapm.com/",
    industry: "Property management",
    summary: "A website for long-term and short-term rental management services for property owners.",
  },
  {
    name: "Etherlight Visuals",
    shot: "/images/sites/etherlight.webp",
    url: "https://etherlightvisuals.com/",
    industry: "Real estate photography",
    summary: "A portfolio website for property photography, video tours, drone media and 3D scans.",
  },
  {
    name: "Kloth Fashion Store",
    shot: "/images/sites/kloth.webp",
    work: "kloth",
    // http on purpose: the site's HTTPS certificate does not cover this domain (checked 2026-12-11).
    url: "http://klothfashionstore.com/",
    industry: "Fashion retail",
    summary: "An online home for a fashion store built around personal style.",
  },
];

/** The large projects at the top of /portfolio: clients where we did both the brand work and the website.
 *  `tall` is the height of public/images/sites/<slug>-tall.webp. */
export const FEATURED: { slug: string; tall: number }[] = [
  { slug: "weave-world", tall: 1603 },
  { slug: "la-pizza-pasta", tall: 1800 },
  { slug: "clean-monkey", tall: 1790 },
  { slug: "mattress-matters", tall: 1745 },
];

export type Reel = {
  /** Matches the files built by scripts/optimize-videos.mjs: public/videos/reels/<slug>.{webm,mp4,webp}. */
  slug: string;
  client: string;
  industry: string;
  /** What the clip is, for the alt text and VideoObject schema. */
  title: string;
  /** Original upload / recording date (ISO), from the file metadata. */
  uploaded: string;
  /** Length of the full clip (the popup version), in seconds. */
  seconds: number;
};

/** Client reels made by Aivate (Aivate's own work), for the home "Made to stop the scroll" strip. */
export const REELS: Reel[] = [
  { slug: "atlantic-shades", client: "Atlantic Shades", industry: "Window blinds", title: "Smart blinds product reel", uploaded: "2026-07-15", seconds: 26 },
  { slug: "peppermoon", client: "Peppermoon", industry: "Restaurant & bar", title: "Restaurant and bar reel", uploaded: "2026-04-25", seconds: 18 },
  { slug: "nimitique", client: "Nimitique", industry: "Fashion & jewellery", title: "Jewellery campaign reel", uploaded: "2025-07-18", seconds: 19 },
  { slug: "capital-enterprises", client: "Capital Enterprises", industry: "Construction", title: "Winter build site reel", uploaded: "2026-02-17", seconds: 30 },
  { slug: "sj-edusolutions", client: "SJ EduSolutions", industry: "Education", title: "Course promotion reel", uploaded: "2026-02-13", seconds: 17 },
  { slug: "bridal-makeup", client: "Makeup studio", industry: "Beauty", title: "Makeup artist reel", uploaded: "2026-09-24", seconds: 25 },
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
