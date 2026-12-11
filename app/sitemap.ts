import type { MetadataRoute } from "next";
import { PRODUCTS, SERVICES } from "@/lib/catalog";
import { footerLegal } from "@/lib/navigation";
import { LEGAL_UPDATED } from "@/lib/legal-dates";
import PAGE_DATES from "@/lib/page-dates.json";
import { coverImage, POSTS } from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";

// Indexable routes only. Template/demo routes (blog/sample-post, gallery,
// product-detail, project-details, service-details) are left out on purpose and
// marked noindex in their own metadata.
//
// lastModified = the date the page's content really changed; never the current date.
// No known date -> the tag is left out.
//   pages         lib/page-dates.json (from git, see scripts/sitemap-dates.mjs)
//   blog          `updated` in lib/posts.ts
//   legal pages   LEGAL_UPDATED in lib/legal-dates.ts (the same date the page shows)
export default function sitemap(): MetadataRoute.Sitemap {
  const dates: Record<string, string | undefined> = { ...PAGE_DATES, ...LEGAL_UPDATED };
  const entry = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "monthly") => ({
    url: absoluteUrl(path),
    changeFrequency,
    priority,
    ...(dates[path] && { lastModified: dates[path] }),
  });
  return [
    entry("/", 1, "weekly"),
    entry("/about", 0.9),
    entry("/services", 0.9),
    ...SERVICES.map((s) => entry(s.href, 0.8)),
    entry("/products", 0.8),
    ...PRODUCTS.map((p) => entry(p.href, 0.7)),
    entry("/portfolio", 0.7),
    { ...entry("/blog", 0.6, "weekly"), lastModified: POSTS.map((p) => p.updated).sort().at(-1) },
    ...POSTS.map((p) => ({ ...entry(p.href, 0.7), lastModified: p.updated, images: [absoluteUrl(coverImage(p))] })),
    entry("/faq", 0.6),
    entry("/contact", 0.8),
    ...footerLegal.map((l) => entry(l.href, 0.3)),
  ];
}
