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

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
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
    areaServed: ["Canada", "India", "United Arab Emirates", "Qatar"],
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
