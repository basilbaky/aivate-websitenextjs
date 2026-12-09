# Aivate Technologies website (Next.js)

> **Start with [CLAUDE.md](CLAUDE.md)**: it describes the current structure, the design system, the SEO setup and open items. Parts of this README describe the original migration only.

The Aivate site, migrated from the static HTML in `../html` to Next.js 16 (App Router).
Every page is prerendered as static HTML at build time.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure

| Path | What it is |
| --- | --- |
| `app/layout.tsx` | Root `<html>`, default metadata, and the theme stylesheets in cascade order |
| `app/<page>/page.tsx` | One route per old `.html` page (`about.html` becomes `/about`, `index.html` becomes `/`) |
| `app/not-found.tsx` | The old `404.html` |
| `components/SiteShell.tsx` | Wraps every page: header, footer, scroll-to-top, page CSS, theme scripts |
| `components/Header.tsx`, `MainNav.tsx`, `Footer.tsx` | Shared header and footer, written once instead of copied into 25 files |
| `lib/navigation.ts` | Menu and footer links: edit here to change the nav everywhere |
| `components/ThemeScripts.tsx` | Loads the original jQuery theme (`public/assets/js`) after React hydrates |
| `public/assets/` | The original CSS, fonts, images, and JS, unchanged except for one bug fix in `main.js` |
| `public/assets/js/pages/` | Page-specific inline scripts from the old HTML (FAQ accordions, counters, orbit tabs) |
| `scripts/convert-html.mjs` | The one-off HTML-to-JSX converter that produced the page files |

## How the theme JavaScript works

The theme (sliders, counters, WOW animations, the mobile menu) is jQuery code that
expects a fresh page load. To keep it working unchanged:

- `ThemeScripts` loads the scripts in their original order **after** hydration,
  so jQuery's DOM changes never clash with React.
- Internal links are plain `<a href>` tags, not `next/link`. Each click is a full
  page load, so the theme starts fresh on every page, as it did before.

To move a page to client-side navigation, rewrite its jQuery widgets as React
components first. Then `next/link` can be used for that page.

## Adding a page

Create `app/<slug>/page.tsx`:

```tsx
import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = { title: "New Page", description: "..." };

export default function NewPage() {
  return <SiteShell>{/* sections */}</SiteShell>;
}
```

Options on `SiteShell`: `styles` (extra CSS such as `/assets/css/webdevelopment.css`),
`wrapped` (adds the template's `.page-wrapper`), `footerSpacing="bottom"`,
`scriptsBefore` / `scriptsAfter`.

## Old URLs

`next.config.ts` permanently redirects `/<page>.html` to `/<page>`, so existing links and
search results keep working.

## The converter

`node scripts/convert-html.mjs` regenerates all page files from `../html`.
**It overwrites them**, so do not run it once you have edited pages by hand.
