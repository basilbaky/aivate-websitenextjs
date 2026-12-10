import type { MetadataRoute } from "next";
import { PRODUCTS, SERVICES } from "@/lib/catalog";
import { footerLegal } from "@/lib/navigation";
import { absoluteUrl } from "@/lib/site";

// Indexable routes only. Template/demo routes (blog-details, gallery,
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
    entry("/project", 0.7),
    entry("/faq", 0.6),
    entry("/blog-grid", 0.6, "weekly"),
    entry("/contact", 0.8),
    ...footerLegal.map((l) => entry(l.href, 0.3)),
  ];
}
