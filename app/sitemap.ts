import type { MetadataRoute } from "next";
import { PRODUCTS, SERVICES } from "@/lib/catalog";
import { footerLegal } from "@/lib/navigation";
import { coverImage, POSTS } from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";

// Indexable routes only. Template/demo routes (blog/sample-post, gallery,
// product-detail, project-details, service-details) are left out on purpose and
// marked noindex in their own metadata.
export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "monthly") => ({
    url: absoluteUrl(path),
    changeFrequency,
    priority,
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
