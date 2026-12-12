import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,

  images: {
    // AVIF first (smallest), WebP fallback. Sources live in public/images and are
    // produced by scripts/optimize-images.mjs.
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90], // 90: the small success-story frames, shown at native size
    // Masters are at most 1600px wide; no need for 2048/3840 variants.
    deviceSizes: [480, 640, 828, 1080, 1280, 1600],
    // Same 30 days as the headers below: image files are not content-hashed.
    minimumCacheTTL: 2592000,
  },

  async headers() {
    // 30 days: file names are not content-hashed, so a re-optimised image keeps its URL.
    const month = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];
    // Security headers for every response (HSTS is added by the host). The CSP deliberately does not
    // restrict scripts or styles: prerendered Next pages need inline ones.
    const security = [
      { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self' https://formspree.io" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
    ];
    return [
      { source: "/:path*", headers: security },
      { source: "/images/:path*", headers: month },
      { source: "/assets/:path*", headers: month },
      { source: "/videos/:path*", headers: month },
    ];
  },

  async redirects() {
    // Old addresses -> current ones, so existing rankings and links carry over.
    const moved: [string, string][] = [
      // Earlier builds of this site (each also had a .html version).
      ["/blog-grid", "/blog"],
      ["/blog-details", "/blog"],
      ["/project", "/portfolio"],
      ["/digital", "/services/ai-automation"],
      ["/webdevelopment", "/services/web-development"],
      ["/seo", "/services/seo"],
      ["/social", "/services/paid-ads-social-media"],
      ["/cloud", "/services/cloud-solutions"],
      ["/erp", "/services/erp-implementation"],
      ...["cura", "voco", "volt", "noho", "snip", "chmp", "riva"].map((p): [string, string] => [`/${p}`, `/products/${p}`]),
    ];
    // The WordPress site at aivatetech.com (URLs taken from its sitemap, Dec 2026).
    const wordpress: [string, string][] = [
      ["/about-us", "/about"],
      ["/team", "/about"],
      ["/gallery", "/portfolio"],
      ["/projects/:slug", "/portfolio"],
      ["/services/paid-advertising", "/services/paid-ads-social-media"],
      ["/services/social-media-marketing", "/services/paid-ads-social-media"],
      ["/services/branding-and-design", "/services"],
      ["/services/email-marketing", "/services"],
      ["/category/:slug", "/blog"],
      ["/wp-sitemap.xml", "/sitemap.xml"],
    ];
    return [
      ...[...moved, ...wordpress].map(([source, destination]) => ({ source, destination, permanent: true })),
      ...moved.map(([source, destination]) => ({ source: `${source}.html`, destination, permanent: true })),
      // The one real WordPress post, republished under /blog.
      {
        source: "/2026/03/10/landing-page-vs-website-which-drives-more-leads-for-small-businesses",
        destination: "/blog/landing-page-vs-website",
        permanent: true,
      },
      // Any other dated WordPress URL.
      { source: "/:year(\\d{4})/:month(\\d{2})/:day(\\d{2})/:slug", destination: "/blog", permanent: false },
      // Other links to the old static site (e.g. /about.html).
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/404.html", destination: "/", permanent: false },
      { source: "/:slug.html", destination: "/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
