export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

export const services: NavItem[] = [
  { label: "Web Development", href: "/webdevelopment" },
  { label: "Social Media Marketing", href: "/social" },
  { label: "SEO", href: "/seo" },
  { label: "Cloud", href: "/cloud" },
  { label: "Digital Transformation", href: "/digital" },
  { label: "ERP", href: "/erp" },
];

export const products: NavItem[] = [
  { label: "CURA", href: "/cura" },
  { label: "VOCO", href: "/voco" },
  { label: "VOLT", href: "/volt" },
  { label: "CHMP", href: "/chmp" },
  { label: "NOHO", href: "/noho" },
  { label: "SNIP", href: "/snip" },
  { label: "RIVA", href: "/riva" },
];

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "#", children: services },
  { label: "Products", href: "#", children: products },
  { label: "Projects", href: "/project" },
  { label: "Blog", href: "/blog-grid" },
  { label: "Contact", href: "/contact" },
];

export const footerInfoLinks: NavItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Projects", href: "/project" },
  { label: "products", href: "#" },
  { label: "blog", href: "/blog-grid" },
  { label: "Contact Us", href: "/contact" },
];
