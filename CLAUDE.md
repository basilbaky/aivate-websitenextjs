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
at `/services/ai-automation` and the paid-ads + social service at `/services/paid-ads-social-media`; their
slugs/names are in `lib/catalog.ts`.

- **Stack:** Next.js 16.5 (App Router, Turbopack, `cacheComponents: true`), React 19, TypeScript.
  No Tailwind. Every route is prerendered static HTML.
- **Node:** installed via nvm (`~/.nvm/versions/node/v26.x`). In a non-login shell, run
  `export PATH=~/.nvm/versions/node/v26.15.0/bin:$PATH` first.
- **Commands:** `npm run dev`, `npm run build`, `npm start`, `npm run lint`, `npx tsc --noEmit`.
- **Next 16 differs from older versions.** Read `node_modules/next/dist/docs/` before using an
  API. Known gotchas: `<Image priority>` is deprecated (use `preload` + `fetchPriority`),
  `images.qualities` is required, and route segment `export const dynamic` conflicts with
  `cacheComponents`.

**No CloudNate mentions (client, 2026-12-11):** Aivate asked to remove every mention of CloudNate (the company
behind the seven AI products) because the arrangement is not confirmed with them. Do not name or link CloudNate
anywhere on the site until Aivate says so. Do not claim Aivate built the products either: no "our own products",
"built in-house" or `creator` in their schema. Aivate has permission to sell the products (confirmed
2026-12-11). Their descriptions (`summary` in catalog.ts, `answer` in products.ts) are the wording from the product
listing on cloudnate.com's home page, at Aivate's request: do not rewrite them. **Exception: CURA and RIVA** have our
own wording (see their section).

## Two kinds of pages (important)

| | Redesigned pages | Legacy pages |
| --- | --- | --- |
| Routes | `/`, `/about`, `/services`, `/products`, `/portfolio` (Our Work), `/services/seo`, `/services/web-development`, `/services/paid-ads-social-media`, `/services/ai-automation`, `/services/cloud-solutions`, `/services/erp-implementation`, product pages (`/products/<name>`), `/contact`, `/faq`, `/blog` and its articles, legal pages (`/privacy-policy`, `/terms`, `/cookie-policy`, `/accessibility`, `/responsible-ai`) | template pages (`/blog/sample-post` etc.) |
| Shell | `components/PageShell.tsx` | `components/SiteShell.tsx` |
| CSS | `app/aivate.css` only | Bootstrap + theme CSS from `public/assets/css` + `aivate.css` |
| JS | Header drawer + contact form only | ~20 jQuery theme scripts (`components/ThemeScripts.tsx`) |

Both use the same new `Header` and `Footer`. Legacy pages were machine-converted from the old
static HTML (`scripts/convert-html.mjs`; **never re-run it**, since it overwrites hand edits).

Template/demo pages with placeholder content are `noindex` and left out of the sitemap:
`/blog/sample-post`, `/product-detail`, `/project-details`, `/service-details` (`app/gallery` still exists but
`/gallery` now redirects to `/portfolio`).

## URL rules

- Lowercase, hyphenated, descriptive, nested under the section: `/services/<service>`, `/products/<name>`,
  `/blog/<post-slug>`. Never theme names like `blog-grid`. The menu label for the blog is **Blog** (not "Insights").
- `/blog`, `/portfolio`, `/services/seo` and `/services/web-development` match the live WordPress site: keep them.
- Never rename or remove a URL without adding a permanent redirect in `next.config.ts` (`moved` / `wordpress`
  lists). Redirects point straight at the final URL, never at another redirect.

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
  about/ services/ products/ portfolio/ contact/ faq/   Redesigned pages
  services/<slug>/ products/<name>/                     Service and product pages
  blog/                 Article list; one folder per article (blog/<slug>/page.tsx). sample-post is legacy
  sitemap.ts robots.ts  Generated from lib/catalog.ts
  llms.txt/route.ts     /llms.txt summary for AI assistants (GEO)
  manifest.ts, favicon.ico, icon.png, apple-icon.png, opengraph-image.jpg (+ .alt.txt)
components/
  Header.tsx            Client. Logo left, nav centred, solid + outline pills right; CSS mega menus; mobile drawer
  Footer.tsx            After superside.com: two groups (Services, Navigation) under a hairline + bold heading, with
                        sentence-case sub-columns (Marketing ↗, AI & technology, AI products ↗ | Company, Get in
                        touch with an "Offices" label over "+" office <details>); pastel sky top; bottom row on a
                        logo-navy band: full white logo (`<BrandLockupLight>`: image lockup + text tagline) + ©
                        (left), legal links (centre), round social icons (right).
                        (+ ScrollToTop, legacy only)
  LegalPage.tsx         Shared layout for legal pages: hero + "Last updated", sticky "On this page", numbered
                        sections with ids, "Other policies" pills. WebPage schema with dateModified.
  PageShell.tsx         Shell for redesigned pages
  SiteShell.tsx         Shell for legacy pages (loads theme CSS + jQuery)
  SeoVisibility.tsx     /services/seo "Where you get found": Google / Maps / AI answers picker (radios + :has)
  WebExamples.tsx       /services/web-development picker: three website types with live client examples
  AdChannels.tsx        /services/paid-ads-social-media picker: Google / Meta / LinkedIn & TikTok ad previews
  AiTasks.tsx           /services/ai-automation picker: chatbot / lead follow-up / document search previews
  CloudNeeds.tsx        /services/cloud-solutions picker: migrate / cost / managed previews
  ErpAreas.tsx          /services/erp-implementation picker: sales / stock / finance previews
  Slider.tsx            Client. Sideways scroll-snap list with clickable dots (the AI product cards)
  ProductPage.tsx       The one template for /products/<name> (content in lib/products.ts)
  ProcessSteps.tsx      Home "How we work": progress bar + 4-step grid (radios + :has); HoverSelect.tsx = client hover-to-select
  Blog.tsx              /blog after superside.com/blog (client reference): 2 featured, dark "Trending" band (posts 3-5),
                        then all posts with filters (BlogBrowser.tsx, client:
                        Category = `CATEGORY_GROUPS` in posts.ts, Sub-category = post category, chip rows, search, sort; sizes
                        copied from superside.com/blog, client asked for an exact match). BlogCard.tsx = one card; also BlogCta.
  ArticlePage.tsx       The one layout for every article: headline with italic ending, side offer + contents, a
                        cover photo, short answer, sections, FAQ, related posts. Also `articleMetadata()`.
  ui.tsx                Section primitives: Button, TextLink, SectionHead, SplitHead, PageHero,
                        SplitPanel, ClientLogos, SuccessStories, Marquee, FaqList, CtaBand,
                        ServiceCard, ProductRows, Features, Stat, Arrow
  PanelVisuals.tsx      Coded illustrations for the home split panels (ChallengeVisual, OneTeamVisual)
  ReelPlayer.tsx        Client. Reels strip behaviour: loops autoplay muted while on screen (loaded when first seen:
                        data-src only, no video bytes at page load; posters only for reduced motion / data saver);
                        click/tap opens a centred <dialog> playing the full clip with sound (<slug>-full.*)
  StoryCursor.tsx       Client. The "Expand +" bubble that follows the pointer over success-story cards
                        (the one JS exception to Motion rules: a cursor follower cannot be CSS; transform only)
  RotatingWord.tsx      Server, pure CSS. Cycling word in the home H1 (only the first word is real text)
  ContactForm.tsx       Client. Posts to Formspree; works without JS too
  SocialIcons.tsx       Inline SVG icons + <SocialLinks/>
  BrandLogo.tsx         Logo lockup used by header and footer: mark + "Aivate" image (lockup-*.webp; `light` = all-white
                        for dark backgrounds) with the "Creative | Digital | AI | Cloud" tagline as HTML text under it,
                        scaled to the logo width. Also `BrandMark` / `BrandWordmark` (mark or wordmark alone).
  JsonLd.tsx            Escaped <script type="application/ld+json">
lib/
  site.ts               Company facts: URL, email, phone, offices, regions, social links, form endpoint
  catalog.ts            SERVICES, PRODUCTS, WORK (all 14 portfolio clients: scope, brand tone, logo/card crops), REELS
                        (client videos: name, industry, title, date, Instagram link), WEBSITES (live client sites), PLATFORMS
  icons.ts              Line icons for the product cards and header menu rows
  navigation.ts         mainNav (header bar, mega menus + drawer), footer links and footerLegal (footer, legal pages, sitemap, llms.txt)
  products.ts           Page copy for the seven product pages (titles, picker, steps, FAQs)
  posts.ts              Published articles (title, summary, dates): blog page, sitemap and llms.txt read it
  faqs.ts               All FAQ copy (product FAQs are in products.ts) (rendered and emitted as FAQPage schema)
  platform-icons.ts     Monochrome platform marks for the Marquee (Simple Icons paths, CC0; AWS/Azure/OpenAI/Oracle from v9)
  seo.ts                pageMetadata() helper, SHARE_IMAGE, schema builders
scripts/
  optimize-images.mjs   Builds public/images/* (photos, collage crops, logo silhouettes) + OG image
  optimize-videos.mjs   From media-src/videos (FFMPEG=... node ...): reel loops <slug>.{webm,mp4,webp}, full clips with
                        sound <slug>-full.{webm,mp4}, and STILLS (logo/story/work images for clients known only from a
                        video). ONLY=stills|loops|full runs one step
  indexnow.mjs          After a deploy: node scripts/indexnow.mjs /blog/<slug> ... tells Bing a page changed (key: public/<key>.txt)
  convert-html.mjs      One-off legacy converter. Do not run.
public/
  images/               Generated by optimize-images.mjs (commit them):
    photos/             Crisp photos for split panels
    work/               Brand-on-material crops (case-study cards)
    logos/              Client logos as navy silhouettes on transparent PNG
  videos/reels/         Generated by optimize-videos.mjs (commit them): 12s muted 540x960 loops (VP9 + H.264) + WebP
                        poster, and the full clip with sound for the popup (<=720 wide, VP9/Opus + H.264/AAC)
  assets/               Legacy theme CSS/JS/fonts/images (heavy originals live here)
media-src/videos/       Raw client videos (git-ignored, never served). Sources for optimize-videos.mjs
```

**Single sources of truth:** edit contact details in `lib/site.ts`; services, products and portfolio
in `lib/catalog.ts`; FAQs in `lib/faqs.ts`. Header, footer, pages, sitemap, JSON-LD and
llms.txt all update from them.

## Design system (`app/aivate.css`)

Follows the **superside.com** reference closely in layout language. The client asked for this
explicitly: a first pass with dark gradients and image collages was rejected as "cluttered and blurry".

- **Page:** light cool off-white `--av-bg #F4F6FA`, navy-ink text `--av-ink #0A1033`.
- **Type:** Inter Tight (headings) + Inter (body) via `next/font`; Instrument Serif (`--font-serif`, not preloaded)
  for client names on the success-story cards and the Services menu tabs. Display titles (`.av-display`)
  are **uppercase, weight 300** and very large; section headings (`.av-h2`) are sentence case,
  weight 400. Eyebrows are small uppercase tracked labels. No trailing periods on headings.
- **Buttons:** flat solid pills (`.av-btn`: ink fill, royal on hover), outlined `.av-btn-ghost`,
  white `.av-btn-light` on coloured blocks. **No gradients, no shadows, no arrows in buttons.**
  (A gradient with background-size caused a dark sliver on the old button. Do not reintroduce it.)
- **Mobile drawer** is rendered only while open (keeps ~30 duplicate links and ~60 elements out of every page).
- **Header:** logo LEFT, nav centred (`auto 1fr auto` grid), "Book a call" + "Contact" pills right.
  The client asked for the logo on the left; it was centred at first.
- **Mega menus** (after superside.com, client reference): full-width panel under the header, page behind dimmed and
  blurred, a dot and flipped chevron on the open item; CSS only (hover / focus-within). Content is `menu` in
  `lib/navigation.ts`. Services: three columns under serif tabs (AI navy, Marketing sky, Web & cloud royal), rows with
  a one-line note and icon. AI Products: one tab over a three-column grid of the products, nothing else. Our Work: three
  client websites; Blog: the three most recent articles, both as picture cards (images load only when the menu opens, via `content-visibility`).
  Keep them compact (980px content width, 0.86rem rows, small tabs and icons): the client found the larger,
  full-width version "very very big".
  Client: each menu holds only content about its own page (no blog cards under products, no "resources" list).
  The mobile drawer lists `children`, not the menu rows.
- **Colour blocks** (all tints of the logo blues): `.av-sky` #CFE3FF, `.av-aqua` #D3EEF9,
  `.av-ice` #E3E8FF for pastel split panels and the CTA (`.av-sky` also backs the home success stories);
  `.av-blue` #0B5BD8 for the Our Work grid and the closing `CtaBand`; `.av-dark` #061A5C for stats and locations;
  `.av-cloud` #E6ECF7 (deeper tinted neutral) for alternating sections, replacing plain white sections.
- **Colour moods (after superside.com's colour system, in our blues; "Colour moods" block at the end of
  `aivate.css`):** one tinted neutral page, navy ink, and one bright accent, **spark** `--av-spark` #8FDCFF
  (the logo cyan lifted). Spark appears **only on dark or royal blocks**: primary buttons there are spark with
  navy text (white on hover), eyebrows, `.av-accent` words, the feature index and the stat top rules. Never use spark
  on light sections (too little contrast). Service cards rotate through mood tints in a checkerboard (spark / navy-2 /
  sky, then royal / ice / navy-2) via `--c-*` variables on `.av-service-card`. The footer palette is unchanged.
  `.av-deep` (#0A2A7A, Superside's "leaf" mid-dark) is used as `av-dark av-deep`, so all dark rules apply. The AI
  product grid (home, About, /products) does **not** use it: `.av-product-section` is navy to royal with a cyan
  glow, logo blues only (client rejected the coral/orange: "keep the colour palette of our theme"). `ProductRows` is a sideways slider after the product carousel on the client's reference (2026-12-11;
  grids were rejected): tall white cards (icon, name, category, full `summary`, "Read more" with a round arrow, the one
  arrow-button exception), three per screen, two on tablets, one on phones, with clickable dots under them
  (`components/Slider.tsx`; native scroll-snap, no autoplay). A card fills with spark (navy text) on hover.
- **Sections:** `SplitPanel` (full-bleed half text / half media, like the reference's
  "challenge" panels; media is a photo via `image` or a coded visual via `visual`; tones include
  `mist` (light theme: #EAF2FF text half, sky visual half) and `dark` (navy text half, `--av-navy-2`
  visual half); on desktop a panel with a coded visual fills exactly one screen under the header
  (`100svh - --av-header-h`) with its text vertically centred (no space-between gaps), and the
  visuals stay compact enough to fit at 1280×720), `ServiceCard` (the h3 link carries the service name as anchor text and stretches over the card, so there is one
  descriptive link per card; "Learn more" is an `aria-hidden` cue on a hairline at the bottom; cards use a row
  `subgrid` (span 5) so titles, summaries, tags and "Learn more" line up across a row), `ClientLogos` (logo wall under "The agency behind growing brands": two full-bleed rows of navy silhouettes
  gliding in opposite directions, 50s per loop, edges faded, pause on hover; a still centred wall for reduced motion), `SuccessStories` (after superside.com's success stories: 4:5 photo cards ~245px wide, 20px gaps, 10px
  radius, never wider than the frames' native 232-294px so photos are shown 1:1 (the 388px version looked big and
  soft: do not enlarge these crops); white logo top-left (navy silhouette + CSS filter), industry caps and the client
  name in Instrument Serif bottom-left over brand-`tone` fades; one track glides at ~40px/s (95s loop), pauses on
  hover; on hover the card rises 8px, the photo plays a 3-frame reel of the client's deliverables (`story` frames
  1-3; crossfade + slow zoom, one 7.5s clock), service pills slide in, and an "Expand +" glass bubble follows the
  cursor (`components/StoryCursor.tsx`, rendered outside the row because the row's scroll-in transform would anchor
  a fixed element); frames 2-3 are CSS backgrounds set only on hover, so they load on demand (zero bytes at page
  load); frame 1 goes through next/image at quality 90; the name links to `/portfolio#<slug>`; touch screens show
  frame 1 and the pills; a plain snap scroller for reduced motion), `ProductRows` (product slider, see Colour moods), `Features`
  (label/title/text columns separated by hairlines), `ProcessSteps` (home "How we work", see below), `Stat` (big thin numbers), hairline FAQ, `Marquee` (platform strip: monochrome mark in currentColor + the name as
  text, from `PLATFORM_ICONS`; AWS and Odoo are wordmark logos shown alone with an sr-only name; on the home page it
  sits in its own `.av-dark .av-platforms` band under a SplitHead, after the reference's "Our partners" block. Say
  "platforms", never "partners": no partnership is confirmed).
- **Our Work (`/portfolio`, `components/Portfolio.tsx`)**, rebuilt after the client said a plain thumbnail grid
  "shows no value": navy hero where the numbers come first (three icon cards, gradient digits that roll with a filling bar every 7s,
  `HeroStats`), then a short H1 and one line
  (client: few words), a jump menu to each kind of work (`.av-pf-jumps`: websites, reels, logos, graphic design, all
  clients; client asked), beside three stacked websites (`HeroStack`; client likes the three-up stack, not a one-at-a-time carousel): each window links to the live site; hovering
  a window or its icon pill rolls that site to the front (radios + `:has()` + `HoverSelect`, no autoplay); four `FEATURED` projects (screenshot, which
  scrolls on hover when a tall capture exists, brand image when we did the brand, delivered tags, live link; the order of
  `WEBSITES` and `FEATURED` is the client's: Red Rabbit, Neeraavi, La Pizza, Weave World, BK Auto Spa, Mattress Matters,
  Kloth, Etherlight, then the rest); a grid of the other live sites; the reels
  strip (`#reels`); a logo grid (`LogoGrid`, `#logos`, every client in `WORK`, at the client's request); a
  graphic design grid (`#branding`); an "At a glance" table of every client (for AEO/AIO); FAQ; CTA. Counts come from `WEBSITES` / `WORK`.
  No invented results or quotes: add case studies only when the client supplies them. Every `Website` needs a `shot`:
  put the capture in git-ignored `media-src/mockups`, add it to `scripts/optimize-screenshots.mjs` and run it.
  Peppermoon's site showed "under maintenance" on 2026-12-11, so it has no website card.
- **Reels strip (`ReelStrip` in ui.tsx) = the home success stories** ("Success stories / How growing brands stand out
  with Aivate", light page background, "View all work" under it). It replaced the `SuccessStories` photo cards (client);
  that component, `StoryCursor` and their CSS are now unused on the site. After superside.com's creative strip. Tilted 9:16 cards (212px, 156px on phones; static
  `rotate`/`translate` per `nth-child(3n…)`) in one gliding track (40s loop, pause on hover); each card is a lazy
  next/image poster with a muted `<video>` over it that **plays on its own, silently,** while on screen (client; **sound only after a click**; `ReelPlayer`); the client name is a
  pastel collaborator-cursor tag (sky / aqua / ice, never spark on this light section) whose arrow always points into
  its own card (tags on the right edge point up-left, tags on the left edge are mirrored to point up-right); hover straightens the card and shows
  a selection frame with corner handles and a round play badge (always visible on touch). Cards are **buttons, not
  links** (client: the reels are Aivate's own work; do not link to Instagram): a click opens a centred popup
  (native `<dialog>`, dimmed + blurred backdrop, page scroll locked, Esc / close button / backdrop click to close): a navy
  panel exactly as wide as the 9:16 video, with the client's industry (spark caps) and name (Instrument Serif) and the
  close button in a header row above it. It plays the full clip with sound, fetched only then; the strip loops pause while it is open. Three short notes under
  the strip (`.av-reel-notes`). Each reel is also a VideoObject in `reelVideosSchema()` (seo.ts) on the home page.
  Add a reel: put the raw file in media-src/videos, add it to `CLIPS` in optimize-videos.mjs (pick `start` and `poster`
  seconds), run it, add the entry to `REELS` (with `seconds`, the full clip's length; the VideoObject points at the
  full clip).
- **Home hero:** text only, short and spacious: eyebrow ("SEO · AEO · Web design · Paid ads · AI automation | London,
  Ontario"; two spans, the location drops to its own line under 760px), 2-line H1 "Your AI-driven / marketing agency"
  ("AI-driven" in royal, `.av-accent`; the client chose "AI-driven" over "AI-powered";
  the word before "agency" rolls through 10 client-chosen words via `components/RotatingWord.tsx`,
  pure CSS, see **Motion rules**. The client preferred this 2-line layout to a 3-line one),
  a lead that opens with the benefit in bold, then says who (businesses across Canada, India and the Middle East:
  regions, not cities, matching SITE.description; London, Ontario is in the eyebrow, title and meta) and what
  (rank on Google, get recommended in AI search, win leads via web design, SEO, paid ads, AI automation), two buttons. Home title/description target "SEO & digital marketing agency in London, Ontario"
  (local SEO, client direction). The client
  found "get you found on Google and ChatGPT" cheap-sounding: avoid casual, salesy phrasing and
  never call the services "premium"; let the wording carry it. Phones get a
  smaller H1 (8.4vw) so line 2 ("social media agency") still fits. The client found the long version cramped and
  asked to remove the image bento under it. Keep it short; do not add images back there.
- **How we work (`components/ProcessSteps.tsx`):** after the adsninza.com audit form (client reference): a "Step N of 4 /
  N% of the way" progress bar over one bordered 4-cell grid (phase, title, one line each, a radio ring top-right), then one
  CTA row ("It starts with a free strategy call" + Book a free call). Hover (mice, via `HoverSelect.tsx`), tap or arrow
  keys pick a step (native radios + `:has()`, works without JS): the bar fills (scaleX), the counters roll (one strip
  each), the chosen cell turns white and its ring fills with a soft ping, earlier rings show as done. Keep it this
  simple: a richer version with detail panels and previews was rejected as "too much".
- **Images:** only crisp, single-subject images. Never show whole portfolio collages and never
  use the old banner images with dark faded edges. 14px radius on tiles, 20px on cards.
- Every rule is `av-`-prefixed or scoped under `.av` so it never clashes with the legacy theme.
  Inside `.av`, plain `a` inherits colour, so coloured link classes need `.av .x` specificity.
- Grid gotchas: use `minmax(0, 1fr)` tracks for image columns, and do not combine
  `min-height` with `aspect-ratio` on mobile (it forced a 427px-wide image on a 390px screen).

## Service pages (new design)

`/services/seo` (the sample), `/services/web-development` (`WebExamples`, `WEB_FAQS`; WooCommerce, care after launch and
redirects on redesign are confirmed by Aivate) and `/services/paid-ads-social-media` (`AdChannels`, `ReelStrip`,
`ADS_FAQS`) and `/services/ai-automation` (`AiTasks`, `AI_FAQS`, must match /responsible-ai) are done, as are `/services/cloud-solutions` (`CloudNeeds`, `CLOUD_FAQS`) and
`/services/erp-implementation` (`ErpAreas`, `ERP_FAQS`): all six service pages use the new design. Each needs the city in its
title/description, `serviceSchema()` and links to related services. Service and product pages pass `highlights` to `PageHero`: a left-aligned
two-column hero on `--av-mist` with a sentence-case H1 and a white "What you get" card of three points (the client
rejected both the tall centred hero and a compacted one). Text and CSS only: no images or JS. Order: `PageHero` → a "What is …?" answer paragraph
(`.av-answer`) →
one simple interaction on `.av-cloud` (`SeoVisibility`) → "What's included" (`Features` 3-col on `av-dark av-deep`) →
four steps (`Features`) → FAQ (`SEO_FAQS` in lib/faqs.ts) → `CtaBand`. Short copy. No case studies until a client
project with that service and real results exists.

## CURA and RIVA pages (their own layout, not `ProductPage`)

`components/CuraPage.tsx` and `RivaPage.tsx` (client, 2026-12-11): the copy is **Aivate's own wording**, rewritten so
the pages rank separately from the product owner's (**do not paste the owner's text back**; never name or link CloudNate).
Claim only what the products are described as doing, and **no figures** (savings, ROI, accuracy) until the client proves
them. Targets: "AI knowledge assistant", "AI agents for business" (CURA); "AI video analytics", "AI CCTV monitoring",
"PPE detection" (RIVA); search volumes not checked (OpenSEO out of credits). Design is ours: dark navy hero, logo blues only,
same type as the other product pages, icon cards (`ProductTiles`, `ProductIcon`), `ProductAnswer` ("What is …?"), FAQ
with FAQPage schema (`CURA_FAQS`, `RIVA_FAQS` in lib/faqs.ts), no extra JS (the
CURA agent filter is radios + `:has()`). Images live in `public/images/products/aivate/`: CURA art is drawn in our
blues with the Aivate mark by `scripts/make-product-art.mjs`; RIVA photos have only their orange overlays recoloured by
`scripts/optimize-product-images.mjs` (+ `tint.mjs`). Sources are in git-ignored `media-src/products`. Camera vendor
logos are in `public/images/products/cameras/`.

**To confirm with the client:** permission to reuse the product artwork, photos and portraits; and that setup "within
days" and per-camera pricing (RIVA FAQ) are true.

## SEO / AEO / GEO

- `pageMetadata()` sets title, description, keywords, canonical, Open Graph and Twitter on every
  page. Root title template: `%s | Aivate` (keep page titles to 51 characters). `metadataBase` = `SITE.url`.
- **Share image:** `app/opengraph-image.jpg` (1200×630), referenced explicitly through
  `SHARE_IMAGE`, because a page-level `openGraph` object otherwise drops the inherited image.
  Regenerate it with `node scripts/optimize-images.mjs`.
- **Structured data:** one business entity, `["ProfessionalService","LocalBusiness"]` (with `sameAs` social
  profiles, addresses, contact point, `areaServed` as City/AdministrativeArea/Country objects led by London,
  Ontario, and a `hasOfferCatalog` of SEO, AEO, web design, paid advertising and AI automation) and WebSite on every page. Pages add BreadcrumbList, FAQPage,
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
- Meta descriptions: about 140-155 characters (audit tools fail anything wider than ~920px).
- **Security headers** are set for every route in `next.config.ts`. The CSP does not restrict scripts or styles (static Next
  pages need inline ones) but does limit `form-action`: a new form endpoint must be added there.
- **Home audit (SEOmator, 2026-12-11)**, findings deliberately left: inline JS / page weight / text-to-HTML ratio (Next's
  page data; the page is ~40KB compressed), compression and snippet blocking (false positives on the live site), image
  dimensions and lazy loading (`fill` images and closed menu images), video captions, E-E-A-T items (need real people,
  reviews and certifications from the client).
- `sitemap.xml` lists only indexable routes. Add new routes to `app/sitemap.ts` **and** to `SOURCES` in
  `scripts/sitemap-dates.mjs`.
- **Sitemap lastmod = real content change date; never new Date()/now(); no date → omit tag.** Page dates come from git
  (`lib/page-dates.json`, rebuilt by `prebuild`; commit it), blog dates from `lib/posts.ts`, legal dates from
  `lib/legal-dates.ts`. `npm test` (also run by `prebuild`) fails if the sitemap code reads the clock.

## Performance rules

- Redesigned pages load no jQuery, Bootstrap or icon fonts. Keep it that way: add CSS to
  `aivate.css` and prefer server components.
- Images: add a photo to `JOBS` (or a crop to `COLLAGES`) in `scripts/optimize-images.mjs`,
  run it, then use `next/image` with an honest `sizes`. Crops are `[left, top, width, height]`
  in source pixels of the 1536×1024 collages; preview them before using. Use `preload` + `fetchPriority="high"` only for the
  LCP image. `next.config.ts` serves AVIF, then WebP.
- Videos: never put raw footage in `public/` (it is deployed). Encode through `scripts/optimize-videos.mjs`
  (540x960, no audio, ~12s, VP9 first then H.264 with faststart; bitrate-capped to ~1-2 MB a clip), ship `<source data-src>`
  and let `ReelPlayer` load each loop when it scrolls into view; full clips with sound load only when the popup opens. Check a mid-clip frame for quality after any encoder change.
- `/images`, `/assets`, `/videos` and the image optimiser (`minimumCacheTTL`) cache for 30 days because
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
- **Words: high search volume AND one of our services**, and "Your AI-driven ___ agency" must
  read as a sentence (no "AI-driven AI ..."; no single-platform words like "Google Ads"). Pick from
  *Keyword data* under SEO. The first word is the only one Google reads, so it must be the top
  term. Current set (client's choice and order): marketing, growth, advertising, SEO, social media,
  web dev, web design, creative, branding, automation ("digital marketing" was too long).
- **Continuous tracks** (Marquee, ClientLogos rows, SuccessStories) move one track of two identical sets by `translateX(-50%)`,
  linear and slow (about 70px/s). The second set is `aria-hidden` with empty alts and its text in `data-t`
  (CSS `attr()`), so page text holds each item once.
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
- **Never fade readable text part-way** (it fails the contrast audit mid-animation): slide it with `transform`, and
  if it must appear, switch opacity 0 → 1 in one step.
- **Compositor-only.** Animate only `transform` and `opacity`, with one smooth easing
  (`cubic-bezier(0.65, 0, 0.35, 1)`), even timing and an unhurried pace (2.5s or more per state).
- **CSS first, no JS.** Prefer CSS keyframes in `aivate.css` and server components. No animation
  libraries, no timers, no hydration just for motion.
- **Content first for crawlers and LCP.** The default, meaningful text is real HTML and is visible
  at t=0 (never fades in from 0, which delays LCP). Decorative alternates are not in the text
  content (use `aria-hidden` + CSS `content: attr(data-…)`), so search engines, AI assistants and
  screen readers read one clean sentence (the home H1 reads "Your AI-driven marketing agency").
- **Reduced motion.** Under `prefers-reduced-motion: reduce` the animation stops and only the
  default state shows (the global rule at the end of `aivate.css` plus hiding the alternates).
- **Verify** before shipping: check the slot size stays constant across the whole cycle and
  check mid-transition frames on desktop (1440px) and mobile (390px).

## Responsive rules (always apply to any layout change)

The site must work on every device type without breaking. Last full audit: 2026-12-11, every route in headless Chrome
at all the sizes below (Safari/iOS and physical devices not tested).

**Test sizes** (width × height; touch emulation up to 1024 wide and in landscape phone sizes):

| Device | Sizes |
| --- | --- |
| Folded foldable | 280×653 |
| Phones | 320×568, 360×740, 390×844, 430×932 |
| Phones sideways | 667×375, 932×430 |
| Tablets | 600×960, 768×1024, 820×1180, 1024×1366 |
| Laptops | 1001×700, 1180×820, 1280×720, 1440×900 |
| Large screens | 1920×1080, 2560×1440 |

**Pass criteria:** no sideways page scroll; no clipped or overlapping text; no text under ~11px (decorative
illustrations excepted); tap targets at least 24px high on touch screens; menu, popups and pickers fully usable,
including on a 375px-tall screen.

**Main breakpoints:** header nav becomes the drawer at 1000px (`Header.tsx` closes the drawer from 1001px: keep the two
in step); "Contact" pill hidden under 1180px; split panels stack at 860px; legal pages and Our Work go one column at
900px; extra-narrow fixes at 340px.

**Rules, each from a real bug:**
- **Never put `backdrop-filter`, `filter` or `transform` on `.av-header`** (or any parent of a `position: fixed`
  element): it becomes the containing block, and the mobile menu collapsed to 56px. The header blur is on
  `.av-header::before`.
- **Grid tracks that must shrink are `minmax(0, 1fr)`, never `1fr`**, including the single column of a stacked mobile
  layout and grids that hold buttons. A `1fr` track grows to its widest unbreakable child and widens the page.
- **Long unbreakable content** (domains, emails, `nowrap` labels) needs `min-width: 0` plus wrapping. Large buttons
  wrap under 400px (safety-net block at the end of `aivate.css`).
- **Tables never rely on sideways scrolling on phones.** The Our Work client table stacks into labelled blocks at 900px
  (two per row on tablets); every `<td>` needs `data-label`. The cookie table shrinks and wraps.
- **Popups and drawers must fit a sideways phone:** size with `svh`, let them scroll, and check 667×375 (the reel popup
  puts its title beside the video there).
- Full-height sections use `min-height` with `svh`, never a fixed `height`.
- On touch screens tap targets are about 48px (44px for footer rows) and phone text is at least 12px, because SEO audit
  tools score both. Grow hit areas inside `@media (pointer: coarse)` (the "Mobile usability" block at the end of
  `aivate.css`), so the compact mouse layout stays as designed.
- Form fields stay 16px or larger (smaller makes iOS zoom in on focus).
- Hover effects sit behind `@media (hover: hover)`; anything shown on hover also needs a touch equivalent.

**Verify** after any layout change: run through the sizes above, and check
`document.documentElement.scrollWidth <= clientWidth` (with mobile emulation also compare `window.innerWidth` to the
device width). Then open the mobile menu and a reel popup.

## Open items / assumptions to confirm with the client

- **Production domain** is `https://aivatetech.com`, confirmed by Aivate (the live site redirects `www` to it).
  Set `NEXT_PUBLIC_SITE_URL` to override.
- The live site also has Branding & Design, Email Marketing and Team pages that the new site lacks; they
  redirect to `/services` and `/about`. Confirm with the client whether to build them.
- **Email** standardised to `info@aivatetech.com`; the old site had three different addresses.
  **Phone** standardised to `+1 (226) 980-7754` (the old mobile menu said 2669807754).
- Stats used: "100+ projects delivered" and "50+ cloud certifications" (both corrected by Aivate, 2026-12-11). Timelines in the FAQ (3–6 weeks for websites, 4–6 months for SEO), "reply within one
  business day" and "free strategy call" are confirmed by Aivate (2026-12-11).
- Portfolio entries (`WORK`) are the 14 clients on aivatetech.com/portfolio (Dec 2026) plus Atlantic Shades and Capital Enterprises (clients, from their reels). Their collages are in
  `public/assets/images/project` (1-6) and `project/mockup` (the rest; Weave World was downloaded from the live
  site; the 01_16_57 file is Aivate's own branding, not a client). Scopes come from the portfolio titles, the
  Peppermoon case study and the collages. **No case study publishes a measurable result**, so the site shows
  no numbers: ask the client for real figures (traffic, leads, ROAS) and add them only when supplied.
  Real project photography would look even better than the AI mock-ups.
- **Reels:** the `bridal-makeup` clip's client name is unknown (shown as "Makeup studio"), and its source is a 464x832
  WhatsApp copy: ask for the original. Atlantic Shades (Halifax, Nova Scotia) and Capital Enterprises (construction) are
  in `WORK` with images built from their reels (STILLS step in optimize-videos.mjs); their scope "Social media, video
  reels" is inferred from the reels: confirm.
- **Client websites (`WEBSITES`)**: 12 live links on `/portfolio#websites` (plus `websiteListSchema`,
  `WORK_FAQS` and llms.txt, all from the one list). Links are followed (no nofollow). Kloth is linked over `http`
  because its HTTPS certificate does not cover the domain: switch once fixed.
- No testimonials or team section yet: add real ones (not invented) when the client supplies them.
- Only the template pages (including `/blog/sample-post`) still use the jQuery theme.
- Product pages other than CURA and RIVA: only the descriptions are confirmed. The headlines, examples, features, steps and FAQs in
  `lib/products.ts` were rewritten from the old pages and Aivate said the features are not correct as they stand.
- **Blog:** seventeen articles (listed in `lib/posts.ts`; one moved from WordPress, nine written 2026-12-11, three on
  2026-12-23, four on 2026-12-28; **the client has not yet reviewed the last seven**). The two product
  guides (`what-is-an-ai-knowledge-assistant`, `what-is-ai-video-analytics`) link to CURA and RIVA and are linked back
  from those pages (`GUIDES` in ProductAnswer.tsx, plus a "From our blog" card, `ProductGuide`, after the FAQ); **the client has not yet approved them.** To add one: add it to `lib/posts.ts`, put a **real photograph** in git-ignored
  `media-src/blog/<slug>.jpg`, record it in `scripts/blog-image-credits.md` and run `node scripts/optimize-blog-images.mjs` (WebP 16:9), add FAQs to `lib/faqs.ts`, then create
  `app/blog/<slug>/page.tsx` using `ArticlePage` (copy any existing one). No invented statistics or prices. Change
  `updated` only when the text changes. Covers are CC0 photographs: the client rejected AI-generated images as looking artificial, so never use them.
  `/blog/sample-post` is still a theme placeholder (`noindex`, nothing links to it).
- **Blog direction (client, 2026-12-28): "feel it first, sell it last".** New articles answer the worried question an owner
  really types (checked in Google autocomplete), not a service pitch. Pattern: `opening` prop on `ArticlePage` (one short
  serif paragraph naming the feeling), direct short answer, question headings, help they can use for free, a soft side card
  and no product names in the text. Next ideas: wasting money on ads, tired of running your business, marketing without
  social media, "will AI take my job". Never promise a top spot in Google, ChatGPT or Gemini.
- **Blog design:** superside.com/blog **layout**, in Aivate's own blue theme (client rejected the reference's green/lime).
  Keep it compact (1120px container, 3.25rem title): the client found the larger version "too big". Blog pages end with
  a **closing scene** (`PageShell scene={<BlogCta />}`): a real Lake Louise photo (`images/blog/lake-louise.webp`, CC0)
  behind the call to action and a white-text footer, under a navy wash. Blog pages only; the footer elsewhere is unchanged.

- **Entity wording:** the agency descriptor is "AI-driven" everywhere (H1, `SITE.description`, FAQ, About,
  default titles). The H1 says "marketing agency", `SITE.description` "growth agency": confirm one with the client.
- **Local focus:** the home page targets London, Ontario. If the client wants a different primary city, change
  the home metadata, hero eyebrow/lead, the London FAQ in `lib/faqs.ts` and `AREAS_SERVED` in `lib/seo.ts`.

- **Legal pages:** Aivate is reviewing them and will confirm back (2026-12-11). The assumptions below are confirmed
  by Aivate. They were drafted to match what the site actually does (no
  cookies or analytics, Formspree for the contact form, self-hosted fonts) and name PIPEDA/CASL (Canada), the DPDP Act
  (India), UAE PDPL and Qatar's PDPPL. Retention periods (enquiries 2 years, client records up to 7), the 30-day reply,
  the privacy officer (uses info@), the AI-tool rules in /responsible-ai and the WCAG 2.1 AA claim are confirmed. **If analytics, a pixel, a chat widget or an embed is ever added, update /cookie-policy and the privacy
  policy first and add a consent banner.** Change the page's date in `lib/legal-dates.ts` whenever its text changes.

- **Footer location line** is deliberately short ("Based in London, Ontario · Serving Canada, India & the
  Middle East", from `SITE.serviceArea`). Do not put the city list back: a site-wide city list adds no
  ranking value and looks like a doorway signal. The cities live in schema `areaServed`, the location FAQ,
  About and llms.txt.

## Changelog

- 2026-12-11: AI products section recoloured to the Aivate blues only; coral and amber removed (client).
- 2026-12-11: AI products changed from a 3×3 grid to a slider with clickable dots (client).
- 2026-12-11: AI product cards are now a 3×3 grid showing the full description with a "Read more" button (client).
- 2026-12-11: Sitemap audit: every URL now has a real `lastmod` (git, posts.ts, legal-dates.ts), with a build guard.
- 2026-12-11: Header dropdowns replaced by full-width mega menus after superside.com (client): Services in three
  columns with serif colour tabs; AI Products as a product grid; Our Work and Blog as three picture cards.
- 2026-12-11: Blog redone to match superside.com/blog colours and layout (client), with real CC0 photo covers (AI images rejected) and seven new articles, in the site's blue theme.
- 2026-12-11: Blog index restyled after superside.com/blog (client): serif-italic title, featured cards, Trending band, grid.
- 2026-12-11: Blog rebuilt in the new design with the one real WordPress article, and added back to the menu, footer,
  sitemap and llms.txt.
- 2026-12-11: 404 page moved to `PageShell`: its legacy shell was loading the old theme CSS on every page.
- 2026-12-11: All seven product pages rebuilt on one template (`ProductPage` + `lib/products.ts`).
- 2026-12-11: Cloud and ERP service pages rebuilt in the new design; all six service pages are migrated.
- 2026-12-11: `/services/ai-automation` rebuilt in the new design.
- 2026-12-11: `/services/paid-ads-social-media` rebuilt in the new design, with ad previews and the client reels.
- 2026-12-11: `/services/web-development` rebuilt in the new design, with three live client examples.
- 2026-12-11: `/services/seo` rebuilt in the new design as the sample service page.
- 2026-12-11: Audit fixes: advertising / Google Ads and web design agency page titles, title suffix shortened to
  "| Aivate", placeholder blog hidden from search and menus.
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
- 2026-12-10 (rev 4): Local SEO pass. "AI-powered" -> "AI-driven" across the site (client). Hero eyebrow
  "SEO · AEO · Web design · Paid ads · AI automation | London, Ontario"; lead names London, Ontario and the
  outcomes. Home title "SEO & Digital Marketing Agency in London, Ontario | Aivate" with a 159-char description.
  Business schema is now ProfessionalService + LocalBusiness with structured areaServed and hasOfferCatalog.
  Two new home FAQs (AI-driven SEO agency; leads for London, Ontario businesses), also in FAQPage schema.
- 2026-12-10 (rev 4a): Service cards: "Learn more" pinned to the bottom on a hairline and aligned across each row
  (row subgrid). One crawlable link per card, the h3 link with the service name as anchor text, stretched over the
  card; the whole-card `<a>` wrapping block content is gone. Tags list labelled for screen readers.
- 2026-12-10 (rev 4b): Footer restyled after the client's npdigital.com reference (the first pass, with both addresses
  under the logo, was judged cluttered). Near-black navy with a soft royal glow bottom-right; a short brand block (logo,
  "AI-driven digital marketing agency in London, Ontario.", email, phone, plain social icons with `rel="me"`); four even
  columns with bold uppercase white headings over muted rows: Services, AI Products, Company, Offices. Offices are
  native `<details>` "+" rows ("London, Canada", "Kochi, India") whose `<address>` stays in the HTML for crawlers.
  Keep the brand block short; do not put addresses or a blurb back under the logo.
- 2026-12-10 (rev 4c): Legal pages (privacy policy, terms of use, cookie policy, accessibility, responsible AI) on a
  shared `LegalPage` layout, linked from the footer, sitemap (priority 0.3) and llms.txt. Footer bottom bar rebuilt
  after superside.com (logo + ©, underlined legal links, round social icons); the logo and socials moved out of the
  top brand block, which is now a short statement with email and phone.
- 2026-12-10 (rev 4d): Footer palette and rhythm. The near-black version and then a plain light one were both rejected.
  Now logo colours only, 60-30-10: logo navy `#061A5C` base, white text, logo cyan accent (small uppercase column
  headings, "AI-driven" in the statement, "+" icons, hovers, social hover fill); a 4px navy-royal-cyan stripe on top
  echoes the mark; the bottom bar (white logo + ©, legal links, round icons) sits on a deeper navy `#04124A` band.
  Compact 8px rhythm (statement 1.12rem, links 0.92rem, 10px row gap, 16px under headings, 64px top padding): the client
  found large type and big gaps odd. Office "+" rows show a focus ring for keyboard users only.
- 2026-12-10 (rev 4e): Footer again. The navy version and its "AI-driven..." statement were rejected (statement too big,
  palette unsatisfying). Now the full-colour logo leads at 240px (new `logo-600.webp` from `largeLogo()` in
  optimize-images.mjs, `<BrandLogo large>`), with email and phone under it; the statement is gone. Palette is the
  logo's own: sky tint `#E6F0FF` with a faint cyan wash top-right, royal column headings, logo-navy links, cyan "+",
  and a full-bleed logo-navy `#061A5C` bottom bar (©, legal links, round icons with cyan hover). Headings line up with
  the top of the logo.
- 2026-12-10 (rev 4f): Footer shows only the logo mark (the "A" with dot and swoosh), not the "Aivate" wordmark or the
  "Creative | Digital | AI | Cloud" tagline (client). `<BrandMark>` (112px, 88px on phones) serves
  `logo/mark-{120,240}.webp`, cropped from logo.png by `logoMark()` (`MARK_CROP`) in optimize-images.mjs. The rev 4e
  `logo-600.webp` / `<BrandLogo large>` were removed.
- 2026-12-10 (rev 4g): Footer rebuilt to follow the superside.com footer, which the client pointed to as the target:
  one quiet surface (pale logo-blue tint `#EEF3FB`), structure from type and hairlines instead of colour bands. Two
  groups, "Services" (Marketing ↗ /services: SEO, Paid Ads & Social, Web Development; AI & technology: AI & Automation,
  Cloud, ERP; AI products ↗ /products) and "Navigation" (Company, now with an "LLM info" link to /llms.txt; Get in
  touch: email, phone, office "+" rows). Each group has a hairline rule and a bold 1.12rem heading; sub-column titles
  are 1.15rem sentence case with royal ↗ when linked; rows are muted grey, royal on hover. Bottom row: 64px logo mark
  over ©, underlined legal links, ink-outlined round icons that fill navy on hover. The navy band is gone.
- 2026-12-10 (rev 4h): Footer bottom row matches superside.com: the "Aivate" wordmark (cropped from logo.png,
  `WORDMARK_CROP`, `wordmark-{200,400}.webp`, `<BrandWordmark>`) with © under it on the left, legal links centred,
  round icons plus the logo mark on a 48px sky tile on the right (like their "S" badge). The row is a 3-column grid
  (`auto 1fr auto`) so it never wraps at desktop widths; it stacks under 1100px. "Get in touch" has an "Offices"
  label (small uppercase ink heading) above the London and Kochi rows; people search "<company> office".
- 2026-12-10 (rev 4i): Footer colour, after the pale version was called plain white. Superside layout kept; the surface
  is now the logo's own gradient: `linear-gradient(125deg, #061A5C, #0A2A7A, #0B4FC0)` with a cyan light top-right and a
  deeper navy shade bottom-left (analogous blues, not flat, not near-black). Text uses tints of the same hue, not grey:
  white headings, `#DFE9FF` rows, `#B9CEFF` for © and addresses, light cyan `#8FDCFF` for ↗, "+", the Offices label
  and hover underlines; all pass WCAG AA on the royal end. White wordmark (`wordmark-white-*.webp`, built in
  `logoMark()`; `<BrandWordmark light>`), colour mark on a white tile, white-outlined icons that fill white on hover.
  (Superseded by rev 4k.)
- 2026-12-10 (rev 4j): Footer tightened to superside.com proportions (client: gaps too big, bottom row too large).
  24px under group headings, sub-titles 1.05rem with 10px below, rows 0.9rem with 6px gaps, 28px between sub-column
  rows; bottom row: 132px wordmark, © 0.84rem, legal links 0.78rem, 36px icons, 40px mark tile; top padding 48-72px.
- 2026-12-10 (rev 4k): Footer colour chosen by the client from five options shown side by side (midnight, royal,
  sky, sky + navy, gradient): **sky + navy**. Top: pastel sky `#DCEAFF`, navy `#061A5C` headings, `#22346E` rows,
  `#4A5A8A` addresses, royal `#0B5BD8` for ↗, "+", the Offices label and hovers. Bottom row: a full-bleed logo-navy
  band (a `::before` layer, `inset: 0 -100vmax`, footer `overflow: clip`; no seam) with white wordmark, `#C3D1F5` text
  and light cyan `#8FDCFF` accents. Colours are CSS variables on `.av-footer`; the band only re-scopes them. Rejected
  before this: near-black, light grey, flat navy, pale tint, royal gradient. **Do not change the footer palette
  without the client asking.** The temporary /footer-preview route was deleted.
- 2026-12-10 (rev 4l): Clients and success stories after the superside.com reference. WORK now holds all 14 clients
  from aivatetech.com/portfolio (added PNJ Automobiles, Wealth Pulse, Nimitique, Weave World, Prangottil Renovations,
  Green Valley Exteriors, Miracle CNC Shop, Mattress Hut; Peppermoon's scope now includes website, social and Meta &
  Google Ads from its case study), each with a brand `tone`. Home logo wall: "The agency behind growing brands in
  Canada, India & the Middle East" over two rows of seven logos with faded outer columns. Home success stories: an
  `.av-sky` block with a centred head over a full-bleed gliding track of brand-coloured cards (`SuccessStories`).
  No results numbers: the live case studies have none. Centred section headings use `text-wrap: balance`.
- 2026-12-10 (rev 4m): Logo wall animated (client): two rows of seven gliding in opposite directions, full bleed.
  Heading shortened to "The agency behind growing brands" (location dropped; it is in the hero eyebrow already).
  La Pizza and SJ EduSolutions logo crops tightened (a tile seam and a speck showed beside them).
- 2026-12-10 (rev 4l): Platforms strip after a "partners" reference: the home Marquee moved out of the logo-wall
  section into its own navy band with a SplitHead ("Our platforms" / "Built on the platforms your business already runs
  on" + lead). Items now show a monochrome brand mark beside the name (`lib/platform-icons.ts`); added Google Ads. The
  second set is aria-hidden with names in `data-t`, per the motion rules.
- 2026-12-10 (rev 4m): Platforms band matched to the reference layout: two-line heading at 4.2rem max (21ch), lead
  bottom-right in a 1.5fr/1fr split, strip inside the container with wider faded edges, logos at full white.
- 2026-12-10 (rev 4n): Success stories rebuilt after the superside.com recording: tall photo cards (a product scene
  per client, `story` crops in optimize-images.mjs, `story` path in WORK), white logo top-left, industry, name and
  services at the bottom over brand-tone fades, a sideways glide plus a scroll-linked rise-in for the row.
- 2026-12-10 (rev 4o): Success stories made to match superside.com exactly (client): 2:3 cards, Instrument Serif names,
  12px industry caps, hover lift 10px + 102% photo zoom + service pills sliding in, "Expand +" cursor bubble
  (StoryCursor.tsx) linking to the project on /project (Our Work cards now carry `id={slug}`), ~40px/s glide.
- 2026-12-10 (rev 5): Colour language after superside.com, kept to Aivate's blues (client). New tokens `--av-spark`
  #8FDCFF, `--av-spark-2`, `--av-cloud` #E6ECF7. Spark accent on dark/royal blocks (buttons, eyebrows, accent words,
  stat rules); `CtaBand` is now a royal block (`.av-blue .av-cta-band`) instead of sky, so it no longer merges with the
  sky footer; white sections became `.av-cloud`; service cards rotate through mood tints.
- 2026-12-10 (rev 5a): AI product rows restyled after Superside's comparison table: `.av-deep` blocks on home, About
  and /products, letter tiles, spark highlight on hover/focus. Row hairlines moved from the link to the `li` so rounded
  highlighted rows don't bend them.
- 2026-12-10 (rev 4p): Success-story cards made smaller (~245px, 4:5) and sharp: frames at native size, no upscaling
  (the enlarged 600px masters were removed). Hover now plays a 3-frame reel per client (product, website, signage)
  loaded on demand; next.config `qualities` gains 90. Expand bubble moved outside the transformed row.
- 2026-12-10 (rev 5b): Home "How we work" is now `ProcessSteps`: progress bar + bordered 4-step grid with radio rings
  and one CTA, after adsninza.com (client). Earlier tries (hover-only effects; a detail-panel walkthrough) were rejected.
- 2026-12-10 (rev 5c): Footer bottom row (client): the full white logo (`<BrandLogo light>`, 180px: mark, "Aivate"
  wordmark and tagline) replaces the wordmark above the ©; the logo mark tile beside the social icons is removed, so the
  right side is icons only. The tagline blurred as pixels at footer size, so the footer uses `<BrandLockupLight>`: a
  white mark + "Aivate" image without the tagline (`lockup-white-{240,480}.webp`, `lockupWhite()` in
  optimize-images.mjs) at 210px with "Creative | Digital | AI | Cloud" as crisp text spread across its width. Social
  icons 40px with 14px gaps. Legal links and icons are vertically centred on the logo block (client), not bottom-aligned.
- 2026-12-11: Home: the AI products block moved up to sit directly under the hero, before the logo wall (client).
- 2026-12-11: Home: the logo wall ("The agency behind growing brands") moved down to sit just before the FAQ (client).
- 2026-12-11: Home: the Services grid moved up to sit directly under the AI products (client).
- 2026-12-11: AI products changed from a long row list to a compact 4×2 grid so every product is seen at once (client).
- 2026-12-11: AI product cards redesigned after "looks crowded": white cards, one accent colour and icon each, short taglines (`tagline` in PRODUCTS), full summary on hover; the home block has a centred heading and no intro paragraph.
- 2026-12-11: AI products block recoloured to the client's warm reference palette (cream, amber, orange, coral, charcoal).
- 2026-12-11: AI products attributed to CloudNate across copy, metadata, schema, llms.txt and terms; section colours now blend Aivate blues with CloudNate coral/amber.
- 2026-12-11: Home reels strip ("Made to stop the scroll") after the success stories: six client videos as tilted gliding
  cards with name tags and a hover selection frame (`ReelStrip`, `ReelAutoplay`, `REELS`, `reelVideosSchema`). Videos
  encoded by the new `scripts/optimize-videos.mjs` (243 MB of raw footage -> ~1-1.6 MB WebM per clip); raw files moved
  from public/assets/videos to git-ignored media-src/videos; `/videos` cached 30 days.
- 2026-12-11: Reels moved into the success-stories slot (client): the `SuccessStories` photo cards were removed from the
  home page and the reel strip now sits under "How growing brands stand out with Aivate". Reel cards no longer link to
  Instagram (client). Atlantic Shades added to `WORK` (logo, story frames and work card cut from its reel).
- 2026-12-11: Reel cards are now play buttons: a click opens a popup (`ReelPlayer`, native `<dialog>`) with the full clip
  and sound, encoded on demand-only files (`<slug>-full.*`, 2-6 MB WebM). Capital Enterprises added to `WORK` (logo cut
  from the dark logo on overcast sky in its reel). VideoObject schema now points at the full clips with real durations.
- 2026-12-11: Reels no longer autoplay (client): previews play only on hover, a click opens the popup with sound. Popup
  restyled as a centred navy panel sized to the video with the client's industry and name above it. Name-tag arrows on
  left-side tags mirrored so each points into its own video.
- 2026-12-11: Reels autoplay again, muted (client clarified: videos should play, but no audio until clicked).
- 2026-12-11: Our Work lists 12 live client websites with schema, a short FAQ and llms.txt entries (client supplied the links).
- 2026-12-11: Our Work shows screenshot cards for six client websites (Clean Monkey added to `WEBSITES`).
- 2026-12-11: SEO URL clean-up: `/blog-grid` -> `/blog` (menu "Insights" -> "Blog"), `/project` -> `/portfolio`, services
  nested under `/services/`, products under `/products/`; permanent redirects for the old paths and the live WordPress
  URLs; canonical domain changed to non-www.
- 2026-12-11: Our Work redesigned around proof (hero, featured projects, screenshot grid for all 13 sites, brand grid,
  client table, `workListSchema`). `WorkCard` and `WebsiteList` removed.
- 2026-12-11: Header logo tagline was unreadable (client): `BrandLogo` now draws it as bold SVG text under the mark and
  wordmark. Logo size and header layout unchanged.
- 2026-12-11: Tagline removed from the logo image in the header too and set as styled HTML under it (client). Header and
  footer share `BrandLogo`; `BrandLockupLight` and the SVG-text version are gone.
- 2026-12-11: Responsive audit across 17 screen sizes. Fixed the mobile menu (collapsed to the header height), sideways
  scroll on the cookie policy and Our Work, the client table on phones and tablets, the tiny reel popup on sideways
  phones, 280px overflow, and small tap targets on touch screens. Added the Responsive rules section.
- 2026-12-11: All CloudNate mentions removed from pages, metadata, schema, llms.txt and terms (client: not yet
  confirmed with CloudNate).
- 2026-12-11: Product descriptions replaced with the wording from cloudnate.com's home page listing (client).
- 2026-12-11: Client answers: stats are now 100+ projects and 50+ cloud certifications; Clean Monkey's website removed
  from the site (do not add it back; its brand work stays); Atlantic Shades and Capital Enterprises scope is website,
  social media, SEO and video reels. Blog wording approved, London, Ontario confirmed as the main city, client work
  cleared to show, and the old Branding, Email Marketing and Team pages are not wanted. The bridal-makeup name,
  Peppermoon site and Kloth certificate are to be left as they are.
- 2026-12-11: CURA and RIVA rebuilt with the product owner's full text, artwork redrawn in Aivate blues, FAQs and schema (client).
- 2026-12-11: CURA and RIVA copy rewritten in Aivate's own words for SEO; unverified figures removed (client).
- 2026-12-11: Two blog guides added for CURA and RIVA, linked both ways (client).
- 2026-12-12: SEO audit fixes: security headers, shorter meta descriptions, drawer rendered only when open, no empty
  reel-popup heading, social links carry text.
- 2026-12-11: Mobile header: Book a call and the menu button now sit at the right edge (grid-column 3) instead of next to the logo.
- 2026-12-12: YouTube channel added to `SITE.social` (footer, mobile menu, contact page, `sameAs` schema, llms.txt).
- 2026-12-23: Three new blog articles (AEO vs SEO vs GEO, AI chatbot for small business, cost per lead and ROAS).
- 2026-12-28: Four emotion-led articles (customers ghosting, traffic but no leads, not showing up on Google, is an agency
  legit), the `opening` paragraph and a "Running a business" blog category.
- 2026-12-28: Older articles link to the four new ones; IndexNow key and script; two over-long meta tags shortened.
