import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,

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
