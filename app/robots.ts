import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

// Search engines and AI answer engines (GPTBot, ClaudeBot, PerplexityBot,
// Google-Extended...) are all allowed: being citable by AI assistants is part
// of the GEO strategy. Add a `disallow` rule here to opt a bot out.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: absoluteUrl("/"),
  };
}
