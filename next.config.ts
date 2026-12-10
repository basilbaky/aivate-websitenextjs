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
    return [
      { source: "/images/:path*", headers: month },
      { source: "/assets/:path*", headers: month },
    ];
  },

  // Keep links to the old static site (e.g. /about.html) working.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/404.html", destination: "/", permanent: false },
      { source: "/:slug.html", destination: "/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
