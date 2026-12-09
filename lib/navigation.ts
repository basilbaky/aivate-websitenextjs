import { PRODUCTS, SERVICES } from "./catalog";

export type NavItem = {
  label: string;
  href: string;
  /** Optional one-liner shown in mega-menu dropdowns. */
  note?: string;
  children?: NavItem[];
};

export const services: NavItem[] = SERVICES.map((s) => ({ label: s.short, href: s.href }));
export const products: NavItem[] = PRODUCTS.map((p) => ({ label: p.name, href: p.href, note: p.category }));

// Header bar order (logo sits on the left, Home and Contact are dropped from the
// centred bar because the logo and buttons cover them). On mobile everything in
// `mainNav` appears in the drawer.
export const navLeft: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: SERVICES.map((s) => ({ label: s.short, href: s.href, note: s.deliverables.slice(0, 2).join(" · ") })),
  },
  { label: "AI Products", href: "/products", children: products },
  { label: "Our Work", href: "/project" },
];

export const navRight: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Insights", href: "/blog-grid" },
  { label: "FAQ", href: "/faq" },
];

export const mainNav: NavItem[] = [{ label: "Home", href: "/" }, ...navLeft, ...navRight, { label: "Contact", href: "/contact" }];

export const footerCompany: NavItem[] = [
  { label: "About Aivate", href: "/about" },
  { label: "Our Work", href: "/project" },
  { label: "Insights", href: "/blog-grid" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];
