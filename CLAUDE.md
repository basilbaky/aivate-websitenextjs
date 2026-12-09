# CLAUDE.md: Aivate Technologies website

Read this first. **Keep it current:** whenever you change the project's structure,
conventions, design system, SEO setup or open items, update this file in the same change.

@AGENTS.md

## What this is

Marketing website for **Aivate Technologies** ("Creative | Digital | AI | Cloud"): an **AI-first**
technology and digital growth company, HQ in London, Ontario (Canada), with a delivery centre in Kochi,
Kerala (India), serving Canada, India and the Middle East. It sells six services (AI solutions &
automation, web development, SEO/AEO/GEO, paid ads & social media marketing, cloud, ERP) and seven in-house AI
products (CURA, VOCO, VOLT, NOHO, SNIP, CHMP, RIVA).

**Positioning (client direction):** lead with **AI** everywhere, but always as an **agency that uses AI** ("AI-powered growth
agency"), never wording that makes Aivate sound like an AI product. The client corrected this. Give **paid ads** (Google Ads/PPC,
Meta, LinkedIn, TikTok; cost per lead and ROAS) equal weight with social media. The AI service lives
at `/digital` and the paid-ads + social service at `/social`; their slugs/names are in `lib/catalog.ts`.

- **Stack:** Next.js 16.5 (App Router, Turbopack, `cacheComponents: true`), React 19, TypeScript.
  No Tailwind. Every route is prerendered static HTML.
- **Node:** installed via nvm (`~/.nvm/versions/node/v26.x`). In a non-login shell, run
  `export PATH=~/.nvm/versions/node/v26.15.0/bin:$PATH` first.
- **Commands:** `npm run dev`, `npm run build`, `npm start`, `npm run lint`, `npx tsc --noEmit`.
- **Next 16 differs from older versions.** Read `node_modules/next/dist/docs/` before using an
  API. Known gotchas: `<Image priority>` is deprecated (use `preload` + `fetchPriority`),
  `images.qualities` is required, and route segment `export const dynamic` conflicts with
  `cacheComponents`.

## Two kinds of pages (important)

| | Redesigned pages | Legacy pages |
| --- | --- | --- |
| Routes | `/`, `/about`, `/services`, `/products`, `/project` (Our Work), `/contact`, `/faq` | service pages (`/webdevelopment`, `/seo`, `/social`, `/cloud`, `/digital`, `/erp`), product pages (`/cura`, `/voco`, `/volt`, `/noho`, `/snip`, `/chmp`, `/riva`), `/blog-grid`, and template pages |
| Shell | `components/PageShell.tsx` | `components/SiteShell.tsx` |
| CSS | `app/aivate.css` only | Bootstrap + theme CSS from `public/assets/css` + `aivate.css` |
| JS | Header drawer + contact form only | ~20 jQuery theme scripts (`components/ThemeScripts.tsx`) |

Both use the same new `Header` and `Footer`. Legacy pages were machine-converted from the old
static HTML (`scripts/convert-html.mjs`; **never re-run it**, since it overwrites hand edits).

Template/demo pages with placeholder content are `noindex` and left out of the sitemap:
`/blog-details`, `/gallery`, `/product-detail`, `/project-details`, `/service-details`.

### Migrating a legacy page to the new design
1. Rewrite `app/<route>/page.tsx` with `<PageShell schema={[...]}>` and components from
   `components/ui.tsx`. Remove the `SiteShell` import and any `styles`/`scripts*` props.
2. Use `pageMetadata({ title, description, path, keywords })` and add JSON-LD (breadcrumb, FAQ).
3. Put images through `scripts/optimize-images.mjs` and render them with `next/image`.
4. Update the tables above.

## Structure

```
app/
  layout.tsx            Root <html>, fonts (next/font), global metadata, Organization + WebSite JSON-LD
  aivate.css            The design system (all classes prefixed av-)
  page.tsx              Home
  about/ services/ products/ project/ contact/ faq/   Redesigned pages
  <legacy routes>/      Converted theme pages
  sitemap.ts robots.ts  Generated from lib/catalog.ts
  llms.txt/route.ts     /llms.txt summary for AI assistants (GEO)
  manifest.ts, favicon.ico, icon.png, apple-icon.png, opengraph-image.jpg (+ .alt.txt)
components/
  Header.tsx            Client. Logo left, nav centred, solid + outline pills right; CSS dropdowns; mobile drawer
  Footer.tsx            Footer (+ ScrollToTop used only by legacy pages)
  PageShell.tsx         Shell for redesigned pages
  SiteShell.tsx         Shell for legacy pages (loads theme CSS + jQuery)
  ui.tsx                Section primitives: Button, TextLink, SectionHead, SplitHead, PageHero,
                        SplitPanel, ClientLogos, Marquee, FaqList, CtaBand, ServiceCard,
                        WorkCard, ProductRows, Features, Stat, Arrow
  PanelVisuals.tsx      Coded illustrations for the home split panels (ChallengeVisual, OneTeamVisual)
  RotatingWord.tsx      Server, pure CSS. Cycling word in the home H1 (only the first word is real text)
  ContactForm.tsx       Client. Posts to Formspree; works without JS too
  SocialIcons.tsx       Inline SVG icons + <SocialLinks/>
  BrandLogo.tsx         Logo <img> (WebP 1x/2x; `light` = all-white reversed logo for dark backgrounds)
  JsonLd.tsx            Escaped <script type="application/ld+json">
lib/
  site.ts               Company facts: URL, email, phone, offices, regions, social links, form endpoint
  catalog.ts            SERVICES, PRODUCTS, WORK (portfolio + logo/card crops), PLATFORMS
  navigation.ts         mainNav (header bar + drawer) and footer links, built from catalog
  faqs.ts               All FAQ copy (rendered and emitted as FAQPage schema)
  seo.ts                pageMetadata() helper, SHARE_IMAGE, schema builders
scripts/
  optimize-images.mjs   Builds public/images/* (photos, collage crops, logo silhouettes) + OG image
  convert-html.mjs      One-off legacy converter. Do not run.
public/
  images/               Generated by optimize-images.mjs (commit them):
    photos/             Crisp photos for split panels
    work/               Brand-on-material crops (case-study cards)
    logos/              Client logos as navy silhouettes on transparent PNG
  assets/               Legacy theme CSS/JS/fonts/images (heavy originals live here)
```

**Single sources of truth:** edit contact details in `lib/site.ts`; services, products and portfolio
in `lib/catalog.ts`; FAQs in `lib/faqs.ts`. Header, footer, pages, sitemap, JSON-LD and
llms.txt all update from them.

## Design system (`app/aivate.css`)

Follows the **superside.com** reference closely in layout language. The client asked for this
explicitly: a first pass with dark gradients and image collages was rejected as "cluttered and blurry".

- **Page:** light cool off-white `--av-bg #F4F6FA`, navy-ink text `--av-ink #0A1033`.
- **Type:** Inter Tight (headings) + Inter (body) via `next/font`. Display titles (`.av-display`)
  are **uppercase, weight 300** and very large; section headings (`.av-h2`) are sentence case,
  weight 400. Eyebrows are small uppercase tracked labels. No trailing periods on headings.
- **Buttons:** flat solid pills (`.av-btn`: ink fill, royal on hover), outlined `.av-btn-ghost`,
  white `.av-btn-light` on coloured blocks. **No gradients, no shadows, no arrows in buttons.**
  (A gradient with background-size caused a dark sliver on the old button. Do not reintroduce it.)
- **Header:** logo LEFT, nav centred (`auto 1fr auto` grid), "Book a call" + "Contact" pills right.
  The client asked for the logo on the left; it was centred at first.
- **Colour blocks** (all tints of the logo blues): `.av-sky` #CFE3FF, `.av-aqua` #D3EEF9,
  `.av-ice` #E3E8FF for pastel split panels and the CTA; `.av-blue` #0B5BD8 for the case-study
  block; `.av-dark` #061A5C for stats and locations.
- **Sections:** `SplitPanel` (full-bleed half text / half media, like the reference's
  "challenge" panels; media is a photo via `image` or a coded visual via `visual`; tones include
  `mist` (light theme: #EAF2FF text half, sky visual half) and `dark` (navy text half, `--av-navy-2`
  visual half); on desktop a panel with a coded visual fills exactly one screen under the header
  (`100svh - --av-header-h`) with its text vertically centred (no space-between gaps), and the
  visuals stay compact enough to fit at 1280×720), `ClientLogos` (monochrome navy logo row), `ProductRows` (hairline list), `Features`
  (label/title/text columns separated by hairlines), `Stat` (big thin numbers), hairline FAQ.
- **Home hero:** text only, short and spacious: eyebrow ("AI · Web · SEO · Paid ads · Cloud"; the client
  preferred it to the regions line), 2-line H1 "Your AI-powered / marketing agency" ("AI-powered" in royal, `.av-accent`;
  the word before "agency" rolls through 10 client-chosen words via `components/RotatingWord.tsx`,
  pure CSS, see **Motion rules**. The client preferred this 2-line layout to a 3-line one),
  a lead that opens with the benefit in bold and then names the services, two buttons. The lead
  names services by their searched terms (web design, SEO and AI search, advertising, social media
  marketing, AI automation, digital marketing strategy) in a confident, strategic tone. The client
  found "get you found on Google and ChatGPT" cheap-sounding: avoid casual, salesy phrasing and
  never call the services "premium"; let the wording carry it. Phones get a
  smaller H1 (8.4vw) so line 2 ("social media agency") still fits. The client found the long version cramped and
  asked to remove the image bento under it. Keep it short; do not add images back there.
- **Images:** only crisp, single-subject images. Never show whole portfolio collages and never
  use the old banner images with dark faded edges. 14px radius on tiles, 20px on cards.
- Every rule is `av-`-prefixed or scoped under `.av` so it never clashes with the legacy theme.
  Inside `.av`, plain `a` inherits colour, so coloured link classes need `.av .x` specificity.
- Grid gotchas: use `minmax(0, 1fr)` tracks for image columns, and do not combine
  `min-height` with `aspect-ratio` on mobile (it forced a 427px-wide image on a 390px screen).

## SEO / AEO / GEO

- `pageMetadata()` sets title, description, keywords, canonical, Open Graph and Twitter on every
  page. Root title template: `%s | Aivate Technologies`. `metadataBase` = `SITE.url`.
- **Share image:** `app/opengraph-image.jpg` (1200×630), referenced explicitly through
  `SHARE_IMAGE`, because a page-level `openGraph` object otherwise drops the inherited image.
  Regenerate it with `node scripts/optimize-images.mjs`.
- **Structured data:** Organization + ProfessionalService (with `sameAs` social profiles,
  addresses, contact point) and WebSite on every page. Pages add BreadcrumbList, FAQPage,
  AboutPage, ContactPage, ItemList of Service / SoftwareApplication.
- **AEO:** FAQ answers lead with the direct answer; the home page "answer box" (`.av-answer`)
  defines the company in one quotable paragraph; FAQs use native `<details>` so the text is in
  the HTML.
- **GEO:** `/llms.txt`; robots.txt allows all crawlers, including AI bots; consistent entity
  facts (name, locations, services) everywhere, from `lib/site.ts`.
- **Keyword data** (OpenSEO, Dec 2026, monthly searches Canada / India, for "<term> agency"):
  digital marketing 3,600 / 49,500; marketing 4,400 / 12,100; advertising 1,900 / 9,900;
  SEO 2,400 / 6,600; web design 1,300 / 2,400; web development 390 / 2,400; social media
  590 / 2,900; creative 720 / 1,900; Google Ads 390 / 1,600; PPC 260 / 480; AI marketing 170 / n.a.;
  growth 40 / 140; paid ads 40 / 90; search 30 / 90; branding 590 / 2,900; software development
  480 / 6,600; performance marketing 140 / 3,600; AI automation 480 / 2,900; automation 50 / 390;
  ecommerce 260 / 880. UAE: AI 1,900; digital marketing 1,300; marketing 1,300; advertising 720.
- **Local "near me" searches** (OpenSEO, Dec 2026, monthly, Canada / India), used for the home
  challenge visual's examples: restaurants 11.1M / 30.4M; hotels 1M / 11.1M; gym 301K / 2.24M;
  spa 201K / 2.24M; hair salon 301K / 450K; dentist 246K / 450K; plumber 49.5K / 135K;
  accountant 9.9K / 4.4K. (UAE not fetched: out of OpenSEO credits.)
  People say "advertising" / "Google Ads", not "paid ads", when searching for an agency.
- `sitemap.xml` lists only indexable routes. Add new routes to `app/sitemap.ts`.

## Performance rules

- Redesigned pages load no jQuery, Bootstrap or icon fonts. Keep it that way: add CSS to
  `aivate.css` and prefer server components.
- Images: add a photo to `JOBS` (or a crop to `COLLAGES`) in `scripts/optimize-images.mjs`,
  run it, then use `next/image` with an honest `sizes`. Crops are `[left, top, width, height]`
  in source pixels of the 1536×1024 collages; preview them before using. Use `preload` + `fetchPriority="high"` only for the
  LCP image. `next.config.ts` serves AVIF, then WebP.
- `/images`, `/assets` and the image optimiser (`minimumCacheTTL`) cache for 30 days because
  file names are not hashed. If an image changes visibly, give it a new file name, or browsers
  may keep showing the old one.

## Motion rules (always apply to any animation)

The client wants motion **steady, smooth and never odd-looking**, and it must never cost page
speed or SEO/AEO/GEO/AIO (AI-overview) visibility. Every animation must follow these:

- **Fixed size, zero layout shift.** Animated content sits in a box whose size never changes
  (e.g. stack the states in one grid cell so the box takes the largest). Never animate `width`,
  `height`, margins or anything that reflows the page. Nothing around it may move.
- **No gaps, always centred.** A rotating word beside fixed text ("agency") is right-aligned in a
  window as wide as the widest word, and the line slides sideways (translateX, computed from each
  word's width in em) so the visible phrase stays centred. Widths in em are the same at every
  viewport; re-measure them if the font changes. The widest word + "agency" must fit line 2 at
  every width, phones included (H1 `max-width: 18ch`, phone size 8.4vw).
- **Words: high search volume AND one of our services**, and "Your AI-powered ___ agency" must
  read as a sentence (no "AI-powered AI ..."; no single-platform words like "Google Ads"). Pick from
  *Keyword data* under SEO. The first word is the only one Google reads, so it must be the top
  term. Current set (client's choice and order): marketing, growth, advertising, SEO, social media,
  web dev, web design, creative, branding, automation ("digital marketing" was too long).
- **Scene clocks are allowed** when every animation in a component shares one period, has no
  delay and mounts together (e.g. the home challenge visual: 6s per example; the example strip
  steps every 6s over 24s while the scene is faded out; the home One team card: 12s, keyframes generated
  in `teamCss()` in PanelVisuals.tsx from `ARRIVE`; its resting state shows every result done).
  CSS `:hover` interactions are welcome (behind `@media (hover: hover)`, via `translate`/`scale`/
  opacity so they never fight the scene's `transform`). Scroll-linked entrances
  (`animation-timeline: view()`) are fine too: they follow scroll position, not time.
- **No staggered per-item animations.** Never animate several sibling items with staggered delays
  (they drift out of sync, e.g. after a hot reload or tab throttling, and overlap). Move one
  strip/track instead. If a second animation is needed (the sideways re-centring), put it on a
  nested element that always mounts with the first and shares its duration and easing.
- **Compositor-only.** Animate only `transform` and `opacity`, with one smooth easing
  (`cubic-bezier(0.65, 0, 0.35, 1)`), even timing and an unhurried pace (2.5s or more per state).
- **CSS first, no JS.** Prefer CSS keyframes in `aivate.css` and server components. No animation
  libraries, no timers, no hydration just for motion.
- **Content first for crawlers and LCP.** The default, meaningful text is real HTML and is visible
  at t=0 (never fades in from 0, which delays LCP). Decorative alternates are not in the text
  content (use `aria-hidden` + CSS `content: attr(data-…)`), so search engines, AI assistants and
  screen readers read one clean sentence (the home H1 reads "Your AI-powered growth agency").
- **Reduced motion.** Under `prefers-reduced-motion: reduce` the animation stops and only the
  default state shows (the global rule at the end of `aivate.css` plus hiding the alternates).
- **Verify** before shipping: check the slot size stays constant across the whole cycle and
  check mid-transition frames on desktop (1440px) and mobile (390px).

## Open items / assumptions to confirm with the client

- **Production domain** assumed to be `https://www.aivatetech.com` (from the social handles).
  Set `NEXT_PUBLIC_SITE_URL` in production if it differs.
- **Email** standardised to `info@aivatetech.com`; the old site had three different addresses.
  **Phone** standardised to `+1 (226) 980-7754` (the old mobile menu said 2669807754).
- The Instagram handle URL is spelled `aivate_technologeis` as supplied. Confirm it's correct.
- Stats used: "2,000+ projects delivered" and "100+ cloud certifications" come from the old
  About page. Timelines in the FAQ (3–6 weeks for websites, 4–6 months for SEO), "reply within one
  business day" and "free strategy call" are standard agency claims that need confirming.
- Portfolio entries (`WORK`) were inferred from the mock-up collages in `public/assets/images/project`;
  the site shows single crops from them. Real project photography would look even better.
- No testimonials or team section yet: add real ones (not invented) when the client supplies them.
- Legacy service/product pages still use the jQuery theme. Migrate them to `PageShell` over time.
- The blog (`/blog-grid`, `/blog-details`) still has theme placeholder posts.

- **Entity wording:** the home H1, title and description now say "AI-powered marketing agency"
  (search data), but `SITE.description`, the "What does Aivate do?" FAQ and the About page still
  say "AI-powered growth agency". Confirm with the client and then make them consistent (GEO).

## Changelog

- 2026-12-10: Redesign. New design system, centre-logo header, footer with social profiles,
  rebuilt Home/About/Services/Products/Work/Contact/FAQ pages, SEO/AEO/GEO metadata and JSON-LD,
  sitemap/robots/llms.txt, optimised image pipeline, OG share image. Theme CSS moved from the
  root layout into `SiteShell`, so redesigned pages don't load it.
- 2026-12-10 (rev 2): Restyled to follow superside.com closely after client feedback: light page,
  thin uppercase display type (Inter Tight), flat solid pill buttons (fixes the dark sliver on
  "Book a call"), logo moved to the left of the header, pastel split panels, crisp single-scene
  image crops instead of collages and blurred banners, navy logo silhouettes, blue case-study
  block. Removed the old service banner images from public/images.
- 2026-12-10 (rev 3): AI-first positioning. New short hero ("AI that grows your business"), hero
  image bento removed (component, CSS, crops and public/images/tiles deleted). Services reordered with
  "AI Solutions & Automation" first (/digital); social became "Paid Ads & Social Media Marketing"
  (/social) with Google Ads/PPC/Meta ads keywords, copy and FAQs. Site description, default titles,
  knowsAbout, footer blurb and OG image text updated.
- 2026-12-10 (rev 3b): Footer logo was unreadable (navy mark on navy). Added a reversed all-white
  logo (`public/assets/images/logo/logo-white-{200,400}.webp`, built from logo.png's alpha by
  `reversedLogo()` in optimize-images.mjs). `<BrandLogo light>` and the OG image use it; the old
  logo-light files were deleted. Never put the colour logo on a dark background.
- 2026-12-10 (rev 3c): Home "The challenge" and "One team" panels: replaced stock photos (client said
  they looked AI-generated and did not match the copy) with coded visuals in components/PanelVisuals.tsx
  (search result + social ad + AI answer; one-team monthly report). "Your Business" is a placeholder
  brand, with no real ratings or numbers. Challenge is the light theme, One team the dark theme.
  Removed photos/portrait-blue.webp.
- 2026-12-10 (rev 3d): Hero reworded so Aivate reads as an agency that uses AI, not an AI:
  "Your AI-powered growth agency" plus a benefit-led lead. "AI-powered growth agency" is now the entity
  wording in SITE.description, the "What does Aivate do?" FAQ, home/about metadata and default titles.
- 2026-12-10 (rev 3e): Hero eyebrow is now "AI · Web · SEO · Paid ads · Cloud". "growth" in the H1
  animates through other service words (RotatingWord); reduced-motion users see "growth" only.
- 2026-12-10 (rev 3f): RotatingWord rebuilt as a server component with pure CSS: fixed-width slot
  (no width easing, no JS), words of similar width (growth/search/paid ads/web dev/creative), slide-up
  roll on transform + opacity, alternates as CSS pseudo-content so the H1 text stays clean for
  SEO/AEO/GEO. Added the Motion rules section.
- 2026-12-10 (rev 3g): Fixed overlapping words in the hero (per-word animations drifted out of sync).
  RotatingWord is now one vertical strip moved by a single transform animation, with the first word
  repeated at the end for a seamless loop. Added the "one animated element" motion rule.
- 2026-12-10 (rev 3h): Hero words chosen by search volume: H1 is now "Your AI-powered marketing
  agency", rolling through advertising / web design / Google Ads (4 words, 10.4s cycle). H1 max-width
  16ch -> 18ch and a smaller phone size so "advertising agency" fits line 2. Home title, description
  and keywords target marketing / advertising / Google Ads / web design agency. Keyword data recorded
  under SEO.
- 2026-12-10 (rev 3i): Rotating word moved onto its own line (H1 is now 3 lines), so short and long
  words both look right with no gaps. Words widened to cover every service: marketing, advertising,
  SEO, social media, web design, AI automation, creative (7 words, 18.2s cycle). Dropped "Google Ads"
  (single platform). Phone H1 size restored.
- 2026-12-10 (rev 3j): Back to the 2-line hero (client preference) with 10 client-chosen words:
  marketing, growth, advertising, SEO, social media, web dev, web design, creative, branding,
  automation (26s cycle). RotatingWord now emits its own keyframes from the word list: a vertical
  roll plus a sideways re-centring slide (both transform-only), words right-aligned against "agency".
- 2026-12-10 (rev 3k): Hero lead rewritten around searched service terms ("...one digital marketing
  strategy built for growth"); home meta description now lists the services (156 chars).
- 2026-12-10 (rev 3l): Challenge and One team panels fit one desktop screen each (text centred, the
  big gap between heading and paragraph removed, compact visuals). Panel visuals animate in CSS:
  cards/rows/bars enter scroll-linked (`animation-timeline: view()`, behind `@supports`), the search
  query types itself, the like and AI icons pulse, the Live dot pings, the latest bar breathes; cards
  lift on hover (via `translate`, so it never fights the entrance `transform`).
- 2026-12-10 (rev 3m): Challenge visual cycles through 4 example businesses (Dentist, Café, Plumber,
  Accountant; `SCENES` in PanelVisuals.tsx, CSS assumes exactly 4). Each 6s scene: query types, result
  appears, stars fill; the ad's orb drifts and a light sweeps it, a pointer likes the post and taps the
  CTA; the AI thinks (dots) then answers. A chip picker (CSS radios + `:has()`, no JS) lets visitors pick
  an example. Alternate examples are `data-t` pseudo-content so page text holds only the first one.
- 2026-12-10 (rev 3n): Removed the example picker (chips); the challenge visual only rotates
  automatically. Examples are now the most-searched local businesses: restaurants, hotels, gym,
  spa (see Local "near me" searches under SEO).
- 2026-12-10 (rev 3o): One team card is now a 12s story (CSS only, transform/opacity, generated
  per-row keyframes): a glowing dot runs a thread through the four services, filling it; each
  icon pops and rings, a light sweeps the row and a result chip pops in ("Chat answered", "Form
  filled", "Bids tuned", "All systems up"); then a "New enquiry" notification drops in and the
  month's bar springs up with a +1. A soft glow drifts behind the card. Hover: the card lifts, a
  row lights up, its icon grows and its chip shows. All decorative text is inside aria-hidden.
