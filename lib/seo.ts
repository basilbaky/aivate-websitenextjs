import type { Metadata } from "next";
import { SITE, absoluteUrl } from "./site";

type PageSeo = {
  /** Page title; the root layout appends " | Aivate Technologies". */
  title: string;
  /** 140-160 characters: what the page answers, with the main keyword early. */
  description: string;
  /** Route path, e.g. "/about". Sets the canonical URL and og:url. */
  path: string;
  keywords?: string[];
};

// A page-level openGraph object replaces the parent one wholesale, which would drop
// the image Next derives from app/opengraph-image.jpg, so it is set explicitly.
export const SHARE_IMAGE = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Aivate Technologies — web development, digital marketing, cloud and AI solutions",
};

/**
 * Per-page metadata with canonical URL, Open Graph and Twitter tags.
 * Every page shares with the branded card (app/opengraph-image.jpg, built by
 * scripts/optimize-images.mjs).
 */
export function pageMetadata({ title, description, path, keywords }: PageSeo): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: "en_CA",
      url: path,
      title: `${title} | ${SITE.name}`,
      description,
      images: [SHARE_IMAGE],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${SITE.name}`, description, images: [SHARE_IMAGE.url] },
  };
}

// ---------- Structured data (schema.org JSON-LD) ----------

const ORG_ID = `${SITE.url}/#organization`;

const ontario = { "@type": "AdministrativeArea", name: "Ontario", containedInPlace: { "@type": "Country", name: "Canada" } };

// Primary market first (London, Ontario HQ), then the other delivery regions in SITE.regions.
const AREAS_SERVED = [
  { "@type": "City", name: "London", containedInPlace: ontario },
  { "@type": "City", name: "Toronto", containedInPlace: ontario },
  ontario,
  { "@type": "Country", name: "Canada" },
  { "@type": "City", name: "Kochi", containedInPlace: { "@type": "AdministrativeArea", name: "Kerala" } },
  { "@type": "City", name: "Bengaluru", containedInPlace: { "@type": "AdministrativeArea", name: "Karnataka" } },
  { "@type": "Country", name: "India" },
  { "@type": "City", name: "Dubai", containedInPlace: { "@type": "Country", name: "United Arab Emirates" } },
  { "@type": "City", name: "Doha", containedInPlace: { "@type": "Country", name: "Qatar" } },
];

// The offer catalog in the business schema; each links to the page that describes it.
const CORE_SERVICES = [
  { name: "Search Engine Optimization (SEO)", path: "/seo" },
  { name: "Answer Engine Optimization (AEO)", path: "/seo" },
  { name: "Web Design & Development", path: "/webdevelopment" },
  { name: "Paid Advertising", path: "/social" },
  { name: "AI Workflow Automation", path: "/digital" },
];

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    // ProfessionalService is itself a LocalBusiness (and an Organization); both are listed for clarity.
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": ORG_ID,
    name: SITE.name,
    alternateName: SITE.shortName,
    url: SITE.url,
    logo: absoluteUrl(SITE.logo),
    image: absoluteUrl("/opengraph-image.jpg"),
    description: SITE.description,
    slogan: SITE.tagline,
    email: SITE.email,
    telephone: SITE.phone.href.replace("tel:", ""),
    sameAs: SITE.social.map((s) => s.href),
    address: SITE.offices.map((o) => ({
      "@type": "PostalAddress",
      streetAddress: o.street,
      addressLocality: o.city,
      addressRegion: o.region,
      postalCode: o.postalCode,
      addressCountry: o.country,
    })),
    areaServed: AREAS_SERVED,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Digital marketing and AI services",
      itemListElement: CORE_SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, url: absoluteUrl(s.path), areaServed: AREAS_SERVED },
      })),
    },
    knowsAbout: [
      "Artificial intelligence",
      "AI automation",
      "AI chatbots",
      "Website development",
      "Search engine optimisation",
      "Answer engine optimisation",
      "Generative engine optimisation",
      "Pay-per-click advertising",
      "Google Ads",
      "Meta advertising",
      "Performance marketing",
      "Social media marketing",
      "Cloud computing",
      "ERP implementation",
      "Digital transformation",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: SITE.email,
      telephone: SITE.phone.href.replace("tel:", ""),
      availableLanguage: ["English"],
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    publisher: { "@id": ORG_ID },
    inLanguage: "en",
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export type Faq = { q: string; a: string };

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceListSchema(services: { name: string; summary: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: s.name,
        description: s.summary,
        url: absoluteUrl(s.href),
        provider: { "@id": ORG_ID },
      },
    })),
  };
}

export function aboutPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: absoluteUrl("/about"),
    name: `About ${SITE.name}`,
    mainEntity: { "@id": ORG_ID },
  };
}

/** WebPage schema for a legal page, with its last-modified date and the business as publisher. */
export function legalPageSchema({ name, path, updated }: { name: string; path: string; updated: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name: `${name} | ${SITE.name}`,
    inLanguage: "en",
    dateModified: updated,
    isPartOf: { "@id": `${SITE.url}/#website` },
    publisher: { "@id": ORG_ID },
    about: { "@id": ORG_ID },
  };
}
