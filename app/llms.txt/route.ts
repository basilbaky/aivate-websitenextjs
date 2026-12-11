import { PRODUCTS, SERVICES, WEBSITES } from "@/lib/catalog";
import { CURA_FAQS, GENERAL_FAQS, RIVA_FAQS } from "@/lib/faqs";
import { footerLegal } from "@/lib/navigation";
import { POSTS } from "@/lib/posts";
import { SITE, absoluteUrl } from "@/lib/site";

// /llms.txt: a plain-language summary of the company for AI assistants and
// answer engines (https://llmstxt.org). Generated from the same data as the
// pages, so it never drifts. It reads no request data, so it is prerendered at build time.

export function GET() {
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    `- Website: ${SITE.url}`,
    `- Email: ${SITE.email}`,
    `- Phone: ${SITE.phone.display}`,
    ...SITE.offices.map((o) => `- ${o.label} office: ${o.lines.join(", ")}`),
    `- Regions served: ${SITE.regions.join(", ")}`,
    ...SITE.social.map((s) => `- ${s.label}: ${s.href}`),
    "",
    "## Services",
    "",
    ...SERVICES.map((s) => `- [${s.name}](${absoluteUrl(s.href)}): ${s.summary}`),
    "",
    "## AI products",
    "",
    ...PRODUCTS.map((p) => `- [${p.name}](${absoluteUrl(p.href)}) (${p.category}): ${p.summary}`),
    "",
    ...[["CURA", CURA_FAQS] as const, ["RIVA", RIVA_FAQS] as const].flatMap(([name, faqs]) => [`## ${name} questions`, "", ...faqs.flatMap((f) => [`### ${f.q}`, "", f.a, ""])]),
    "## Websites built",
    "",
    ...WEBSITES.map((w) => `- [${w.name}](${w.url}) (${[w.industry, w.location].filter(Boolean).join(", ")}): ${w.summary}`),
    "",
    "## Articles",
    "",
    ...POSTS.map((p) => `- [${p.title} ${p.accent}](${absoluteUrl(p.href)}): ${p.summary}`),
    "",
    "## Key pages",
    "",
    `- [About](${absoluteUrl("/about")})`,
    `- [Services](${absoluteUrl("/services")})`,
    `- [Our work](${absoluteUrl("/portfolio")})`,
    `- [FAQ](${absoluteUrl("/faq")})`,
    `- [Contact](${absoluteUrl("/contact")})`,
    "",
    "## Policies",
    "",
    ...footerLegal.map((l) => `- [${l.label}](${absoluteUrl(l.href)})`),
    "",
    "## FAQ",
    "",
    ...GENERAL_FAQS.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
