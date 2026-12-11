import { PRODUCTS, SERVICES, WEBSITES } from "./catalog";
import { MENU_ICONS, PRODUCT_ICONS, SERVICE_ICONS } from "./icons";
import { coverImage, POSTS } from "./posts";

export type NavItem = {
  label: string;
  href: string;
  /** Optional one-liner shown in mega menus. */
  note?: string;
  /** Mega-menu row icon: an SVG path from lib/icons.ts. */
  icon?: string;
  children?: NavItem[];
  /** Desktop mega menu. The mobile drawer lists `children` instead. */
  menu?: NavMenu;
};

export type NavFeature = { title: string; href: string; image: string; alt: string };

/** A column in the Services menu: a coloured serif tab over its rows. */
export type NavGroup = { heading: string; href: string; tone: "sky" | "navy" | "royal"; items: NavItem[] };

export type NavMenu =
  /** Services: columns of rows. */
  | { groups: NavGroup[] }
  /** AI Products: one tab over a grid of rows. */
  | { tab: NavItem; items: NavItem[] }
  /** Our Work and Blog: three picture cards. */
  | { heading: string; all: NavItem; features: NavFeature[] };

export const services: NavItem[] = SERVICES.map((s) => ({ label: s.short, href: s.href }));
export const products: NavItem[] = PRODUCTS.map((p) => ({ label: p.name, href: p.href, note: p.category }));

const row = (label: string, href: string, note: string, icon: string): NavItem => ({ label, href, note, icon });

const AI = "/services/ai-automation";
const SEO = "/services/seo";
const ADS = "/services/paid-ads-social-media";
const WEB = "/services/web-development";

const SERVICE_GROUPS: NavGroup[] = [
  {
    heading: "AI services",
    href: AI,
    tone: "navy",
    items: [
      row("AI agents & chatbots", AI, "Answer customers day and night", SERVICE_ICONS["ai-automation"]),
      row("Business automation", AI, "Less manual work for your team", MENU_ICONS.workflow),
      row("Data & integrations", AI, "Dashboards that connect your tools", MENU_ICONS.data),
    ],
  },
  {
    heading: "Marketing services",
    href: "/services",
    tone: "sky",
    items: [
      row("SEO", SEO, "Get found on Google and Maps", SERVICE_ICONS.seo),
      row("AI search (AEO & GEO)", SEO, "Show up in ChatGPT and AI answers", MENU_ICONS.aiSearch),
      row("Google Ads & PPC", ADS, "Reach people ready to buy", MENU_ICONS.googleAds),
      row("Meta, LinkedIn & TikTok ads", ADS, "Turn ad spend into leads", SERVICE_ICONS["paid-ads-social-media"]),
      row("Social media & reels", ADS, "Content that keeps your audience", MENU_ICONS.reels),
    ],
  },
  {
    heading: "Web & cloud services",
    href: "/services",
    tone: "royal",
    items: [
      row("Web design & development", WEB, "Websites that win enquiries", SERVICE_ICONS["web-development"]),
      row("E-commerce stores", WEB, "Shopify and WooCommerce shops", MENU_ICONS.store),
      row("Cloud solutions", "/services/cloud-solutions", "Migration, security and cost control", SERVICE_ICONS.cloud),
      row("ERP implementation", "/services/erp-implementation", "Sales, stock and finance in one system", SERVICE_ICONS.erp),
    ],
  },
];

// Featured projects in the Our Work menu; each slug is also its anchor on /portfolio.
const workFeature = (slug: string): NavFeature => {
  const site = WEBSITES.find((w) => w.work === slug);
  if (!site) throw new Error(`No website for project: ${slug}`);
  return { title: site.name, href: `/portfolio#${slug}`, image: site.shot.replace(".webp", "-menu.webp"), alt: `${site.name} website` };
};

// Header bar order (logo sits on the left, Home and Contact are dropped from the
// centred bar because the logo and buttons cover them). On mobile everything in
// `mainNav` appears in the drawer.
export const navLeft: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: services,
    menu: { groups: SERVICE_GROUPS },
  },
  {
    label: "AI Products",
    href: "/products",
    children: products,
    menu: {
      tab: { label: "AI products", href: "/products" },
      items: PRODUCTS.map((p) => row(p.name, p.href, p.tagline, PRODUCT_ICONS[p.name])),
    },
  },
  {
    label: "Our Work",
    href: "/portfolio",
    menu: {
      heading: "Recent work",
      all: { label: "View all work", href: "/portfolio" },
      features: ["weave-world", "la-pizza-pasta", "mattress-matters"].map(workFeature),
    },
  },
];

export const navRight: NavItem[] = [
  { label: "About", href: "/about" },
  {
    label: "Blog",
    href: "/blog",
    menu: {
      heading: "Recent articles",
      all: { label: "View all articles", href: "/blog" },
      features: POSTS.slice(0, 3).map((p) => ({ title: `${p.title} ${p.accent}`, href: p.href, image: coverImage(p), alt: p.alt })),
    },
  },
  { label: "FAQ", href: "/faq" },
];

export const mainNav: NavItem[] = [{ label: "Home", href: "/" }, ...navLeft, ...navRight, { label: "Contact", href: "/contact" }];

export const footerCompany: NavItem[] = [
  { label: "About Aivate", href: "/about" },
  { label: "Our Work", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  // Plain-text company summary for AI assistants (GEO), like superside.com's "LLM Info" link.
  { label: "LLM info", href: "/llms.txt" },
];

// Legal pages: footer bottom bar, the "Other policies" list on each legal page, and the sitemap.
export const footerLegal: NavItem[] = [
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Terms of use", href: "/terms" },
  { label: "Cookie policy", href: "/cookie-policy" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Responsible AI", href: "/responsible-ai" },
];
