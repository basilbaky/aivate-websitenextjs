// Writes lib/page-dates.json: for each page, the date its content last changed, taken from
// the git commit dates of the files that hold that content. Never the current date.
// Runs before every build (`prebuild`); commit the result. On a host with no git history
// (shallow clone) the committed file is kept as it is.
// Shared files (header, footer, layout, CSS, ui.tsx, seo.ts) are left out on purpose:
// changing them is not a content change.
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const git = (...args) => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();

const page = (route) => `app${route === "/" ? "" : route}/page.tsx`;
const service = (slug, component) => [`/services/${slug}`, [page(`/services/${slug}`), `components/${component}.tsx`]];
const product = (name) => [`/products/${name}`, [page(`/products/${name}`), "lib/products.ts"]];

/** Route -> the files that hold its content. Add a new page here. */
const SOURCES = Object.fromEntries([
  ["/", [page("/"), "components/PanelVisuals.tsx", "components/ProcessSteps.tsx"]],
  ["/about", [page("/about")]],
  ["/services", [page("/services")]],
  service("seo", "SeoVisibility"),
  service("web-development", "WebExamples"),
  service("paid-ads-social-media", "AdChannels"),
  service("ai-automation", "AiTasks"),
  service("cloud-solutions", "CloudNeeds"),
  service("erp-implementation", "ErpAreas"),
  ["/products", [page("/products")]],
  ...["voco", "volt", "noho", "snip", "chmp"].map(product),
  ["/products/cura", [page("/products/cura"), "components/CuraPage.tsx"]],
  ["/products/riva", [page("/products/riva"), "components/RivaPage.tsx", "lib/faqs.ts"]],
  ["/portfolio", [page("/portfolio"), "components/Portfolio.tsx", "lib/catalog.ts"]],
  ["/faq", [page("/faq")]],
  ["/contact", [page("/contact"), "components/ContactForm.tsx"]],
]);

let usable = false;
try {
  usable = git("rev-parse", "--is-shallow-repository") === "false";
} catch {}

if (!usable) {
  console.log("sitemap dates: no full git history here, keeping lib/page-dates.json");
} else {
  const dates = {};
  for (const [route, files] of Object.entries(SOURCES)) {
    const date = git("log", "-1", "--format=%cs", "--", ...files);
    if (date) dates[route] = date; // no commit yet -> no date -> no <lastmod>
  }
  writeFileSync("lib/page-dates.json", `${JSON.stringify(dates, null, 2)}\n`);
  console.log(`sitemap dates: ${Object.keys(dates).length} pages`);
}
