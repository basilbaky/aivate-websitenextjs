// Single source of truth for company facts. Header, footer, contact page,
// structured data (JSON-LD), sitemap and llms.txt all read from here, so a
// phone number or address only ever changes in one place.

export const SITE = {
  name: "Aivate Technologies",
  shortName: "Aivate",
  legalName: "Aivate Technologies",
  tagline: "Creative | Digital | AI | Cloud",
  // Production origin. Override per environment with NEXT_PUBLIC_SITE_URL.
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://aivatetech.com").replace(/\/$/, ""),
  description:
    "Aivate Technologies is an AI-driven growth agency. It uses AI to build websites and e-commerce stores, run SEO, AEO and GEO, manage Google Ads and Meta paid ads, automate business workflows with AI agents and chatbots, and deliver cloud and ERP solutions for businesses in Canada, India and the Middle East.",
  email: "info@aivatetech.com",
  phone: { display: "+1 (226) 980-7754", href: "tel:+12269807754" },
  logo: "/assets/images/logo/logo-400.webp",
  // Studio offices: used in the footer, contact page and LocalBusiness schema.
  offices: [
    {
      label: "Canada (HQ)",
      street: "1017 Western Rd",
      city: "London",
      region: "ON",
      postalCode: "N6G 1G5",
      country: "CA",
      lines: ["1017 Western Rd", "London, ON N6G 1G5", "Canada"],
    },
    {
      label: "India",
      street: "43/1574, Kochappilly Rd, Kesaveeyam, Palarivattom",
      city: "Kochi",
      region: "Kerala",
      postalCode: "682025",
      country: "IN",
      lines: ["43/1574, Kochappilly Rd, Palarivattom", "Kochi, Kerala 682025", "India"],
    },
  ],
  // Short service-area phrase for one-line mentions (footer). Same wording as SITE.description.
  serviceArea: "Canada, India & the Middle East",
  // Delivery regions (cities where the team works with clients).
  regions: ["London, Ontario", "Toronto", "Dubai", "Doha", "Kochi", "Bengaluru"],
  social: [
    { network: "facebook", label: "Facebook", href: "https://www.facebook.com/aivatetech" },
    { network: "instagram", label: "Instagram", href: "https://www.instagram.com/aivate_technologies/" },
    { network: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/aivatetech" },
    { network: "youtube", label: "YouTube", href: "https://www.youtube.com/@AivateTechnologies" },
  ],
  formEndpoint: "https://formspree.io/f/mzbnjrnb",
} as const;

export type SocialNetwork = (typeof SITE.social)[number]["network"];

export const absoluteUrl = (path = "/") => `${SITE.url}${path === "/" ? "" : path}`;
