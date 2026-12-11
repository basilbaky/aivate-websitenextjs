import type { Metadata } from "next";
import { SITE, absoluteUrl } from "./site";

type PageSeo = {
  /** Page title; the root layout appends " | Aivate". Keep it to 51 characters so Google shows it whole. */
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
  { name: "Search Engine Optimization (SEO)", path: "/services/seo" },
  { name: "Answer Engine Optimization (AEO)", path: "/services/seo" },
  { name: "Web Design & Development", path: "/services/web-development" },
  { name: "Paid Advertising", path: "/services/paid-ads-social-media" },
  { name: "AI Workflow Automation", path: "/services/ai-automation" },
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

/** One AI product page. The partner is credited as its creator; Aivate offers it. No price or rating is claimed. */
export function productSchema({ name, path, category, description, partner }: { name: string; path: string; category: string; description: string; partner: { name: string; url: string } }) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${absoluteUrl(path)}#software`,
    name,
    description,
    url: absoluteUrl(path),
    applicationCategory: "BusinessApplication",
    applicationSubCategory: category,
    creator: { "@type": "Organization", name: partner.name, url: partner.url },
    provider: { "@id": ORG_ID },
  };
}

/** One service, for its own page: who provides it, where, and what it includes. */
export function serviceSchema({ name, path, description, includes }: { name: string; path: string; description: string; includes: string[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name,
    serviceType: name,
    description,
    url: absoluteUrl(path),
    provider: { "@id": ORG_ID },
    areaServed: AREAS_SERVED,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name,
      itemListElement: includes.map((i) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: i } })),
    },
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

/** The client websites on /portfolio, each credited to the business entity as creator. */
export function websiteListSchema(sites: { name: string; url: string; summary: string; shot: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${absoluteUrl("/portfolio")}#websites`,
    name: `Websites by ${SITE.name}`,
    numberOfItems: sites.length,
    itemListElement: sites.map((w, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "WebSite",
        name: w.name,
        url: w.url,
        description: w.summary,
        image: absoluteUrl(w.shot),
        creator: { "@id": ORG_ID },
      },
    })),
  };
}

/** The brand and marketing projects on /portfolio. */
export function workListSchema(work: { slug: string; client: string; industry: string; scope: string; image: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${absoluteUrl("/portfolio")}#projects`,
    name: `Client projects by ${SITE.name}`,
    numberOfItems: work.length,
    itemListElement: work.map((w, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: `${w.client}: ${w.scope}`,
        url: `${absoluteUrl("/portfolio")}#${w.slug}`,
        image: absoluteUrl(w.image),
        about: w.industry,
        creator: { "@id": ORG_ID },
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

/**
 * One VideoObject per client reel (home strip), so search engines and AI assistants can index the
 * videos: name, description, poster, file URL and date. The publisher is the business entity.
 */
export function reelVideosSchema(reels: { slug: string; client: string; industry: string; title: string; uploaded: string; seconds: number }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Client reels by ${SITE.name}`,
    itemListElement: reels.map((r, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "VideoObject",
        name: `${r.client}: ${r.title}`,
        description: `${r.title} for ${r.client} (${r.industry.toLowerCase()}), made by ${SITE.name}.`,
        thumbnailUrl: absoluteUrl(`/videos/reels/${r.slug}.webp`),
        contentUrl: absoluteUrl(`/videos/reels/${r.slug}-full.mp4`),
        uploadDate: r.uploaded,
        duration: `PT${r.seconds}S`,
        publisher: { "@id": ORG_ID },
        creator: { "@id": ORG_ID },
      },
    })),
  };
}

/** The blog index and the articles it lists. */
export function blogSchema(posts: { href: string; title: string; accent: string; published: string; updated: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${absoluteUrl("/blog")}#blog`,
    url: absoluteUrl("/blog"),
    name: `${SITE.name} blog`,
    publisher: { "@id": ORG_ID },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: `${p.title} ${p.accent}`,
      url: absoluteUrl(p.href),
      datePublished: p.published,
      dateModified: p.updated,
    })),
  };
}

/** One blog article, written and published by the business. */
export function articleSchema(post: { href: string; title: string; summary: string; category: string; image: string; published: string; updated: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${absoluteUrl(post.href)}#article`,
    headline: post.title,
    description: post.summary,
    url: absoluteUrl(post.href),
    mainEntityOfPage: absoluteUrl(post.href),
    image: absoluteUrl(post.image),
    articleSection: post.category,
    datePublished: post.published,
    dateModified: post.updated,
    inLanguage: "en",
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}
