// Building blocks for redesigned pages. All server components, no client JS.
// Styling lives in app/aivate.css under the `av-` prefix.

import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { ReelPlayer } from "@/components/ReelPlayer";
import { StoryCursor } from "@/components/StoryCursor";
import type { Faq } from "@/lib/seo";
import type { Product, Reel, Service, Work } from "@/lib/catalog";
import { REELS, WORK, PRODUCT_PARTNER } from "@/lib/catalog";
import { PLATFORM_ICONS, PLATFORM_WORDMARKS } from "@/lib/platform-icons";

export function Arrow() {
  return (
    <svg className="av-arrow" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M2 7h10M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Flat pill button, as on the reference site: solid ink by default. */
export function Button({
  href,
  children,
  variant = "solid",
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost" | "light";
}) {
  const cls = variant === "solid" ? "av-btn" : `av-btn av-btn-${variant}`;
  return (
    <a href={href} className={cls}>
      {children}
    </a>
  );
}

/** Underlined text link with an arrow. */
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="av-link">
      {children} <Arrow />
    </a>
  );
}

export function SectionHead({
  eyebrow,
  title,
  intro,
  align = "left",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={`av-head av-head-${align}`}>
      {eyebrow && <p className="av-eyebrow">{eyebrow}</p>}
      <h2 className="av-h2">{title}</h2>
      {intro && <p className="av-lead">{intro}</p>}
    </div>
  );
}

/** Heading on the left, supporting paragraph on the right. */
export function SplitHead({ eyebrow, title, intro }: { eyebrow?: string; title: ReactNode; intro: ReactNode }) {
  return (
    <div className="av-head-split">
      <div className="av-head">
        {eyebrow && <p className="av-eyebrow">{eyebrow}</p>}
        <h2 className="av-h2">{title}</h2>
      </div>
      <p className="av-lead">{intro}</p>
    </div>
  );
}

/** Centred light hero for inner pages: breadcrumb, eyebrow, uppercase display title. */
export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  highlights,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  crumbs: { name: string; path: string }[];
  /** Service and product pages: a two-column hero with a "What you get" card of three points. */
  highlights?: { title: string; text?: string }[];
  children?: ReactNode;
}) {
  const breadcrumb = (
    <nav aria-label="Breadcrumb" className="av-crumbs">
      <ol>
        <li>
          <a href="/">Home</a>
        </li>
        {crumbs.map((c, i) => (
          <li key={c.path}>{i === crumbs.length - 1 ? <span aria-current="page">{c.name}</span> : <a href={c.path}>{c.name}</a>}</li>
        ))}
      </ol>
    </nav>
  );

  if (highlights) {
    return (
      <section className="av-page-hero split">
        <div className="av-container">
          {breadcrumb}
          <div className="av-hero-split">
            <div>
              <p className="av-eyebrow">{eyebrow}</p>
              <h1 className="av-hero-title">{title}</h1>
              <p className="av-lead">{intro}</p>
              {children}
            </div>
            <div className="av-hero-card">
              <p className="av-eyebrow">What you get</p>
              <ul>
                {highlights.map((h) => (
                  <li key={h.title}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 12.5l4 4 8-9" />
                    </svg>
                    <div>
                      <strong>{h.title}</strong>
                      {h.text && <span>{h.text}</span>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="av-page-hero">
      <div className="av-container">
        {breadcrumb}
        <p className="av-eyebrow">{eyebrow}</p>
        <h1 className="av-display">{title}</h1>
        <p className="av-lead">{intro}</p>
        {children}
      </div>
    </section>
  );
}

/**
 * Full-bleed half text / half media panel. The media is either a photo (`image`)
 * or a coded visual (`visual`, e.g. from components/PanelVisuals.tsx), which stays
 * sharp at any size and weighs nothing. `tone` colours the text half.
 */
export function SplitPanel({
  tone = "sky",
  reverse = false,
  eyebrow,
  title,
  children,
  image,
  imageAlt = "",
  visual,
  sizes = "(max-width: 860px) 100vw, 50vw",
}: {
  tone?: "sky" | "aqua" | "ice" | "white" | "mist" | "dark";
  reverse?: boolean;
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
  image?: string;
  imageAlt?: string;
  visual?: ReactNode;
  sizes?: string;
}) {
  return (
    <section className={`av-split av-split-${tone}${reverse ? " reverse" : ""}`}>
      <div className={`av-split-text av-${tone}`}>
        <div>
          <p className="av-eyebrow">{eyebrow}</p>
          <h2 className="av-h2">{title}</h2>
        </div>
        <div>{children}</div>
      </div>
      {visual ? (
        <div className="av-split-media is-visual">{visual}</div>
      ) : (
        <div className="av-split-media">{image && <Image src={image} alt={imageAlt} fill sizes={sizes} />}</div>
      )}
    </section>
  );
}

/**
 * Logo wall after the reference's "agency behind" block: two rows of navy silhouettes
 * (transparent PNGs from scripts/optimize-images.mjs) gliding in opposite directions, edges faded.
 * Each row is one track of two identical sets; the copy is aria-hidden with empty alts, so every
 * logo is announced once. Reduced motion shows the logos as a still, centred wall.
 */
export function ClientLogos({ items = WORK }: { items?: Work[] }) {
  const half = Math.ceil(items.length / 2);
  const rows = [items.slice(0, half), items.slice(half)];
  return (
    <div className="av-logos" role="region" aria-label="Clients">
      {rows.map((row, r) => (
        <div key={r} className={`av-logos-row${r ? " is-reverse" : ""}`}>
          {[false, true].map((hidden) => (
            <ul key={String(hidden)} aria-hidden={hidden || undefined}>
              {row.map((w) => (
                <li key={w.slug}>
                  <Image src={w.logo} alt={hidden ? "" : `${w.client} logo`} width={400} height={140} sizes="200px" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </div>
  );
}

/**
 * Success stories, matched to superside.com: tall 2:3 photo cards gliding sideways in one track.
 * Logo in white top-left; industry and the client name (serif) bottom-left. On hover the card
 * rises, the photo plays a three-frame reel of the client's deliverables (crossfade + slow zoom),
 * the service pills slide in under the name and an "Expand +" bubble follows the cursor (StoryCursor). The name links to the project on /portfolio.
 * The second copy (for the seamless loop) is aria-hidden, with empty alts, unfocusable links and
 * its text drawn from data-t by CSS, so the page text, crawlers and screen readers get each client once.
 */
export function SuccessStories({ items = WORK }: { items?: Work[] }) {
  const set = (hidden: boolean) => (
    <ul className="av-stories-set" aria-hidden={hidden || undefined}>
      {items.map((w) => {
        const tags = w.scope.split(", ").map((t) => t[0].toUpperCase() + t.slice(1));
        return (
          <li
            key={w.slug}
            className="av-story"
            style={{ "--tone": w.tone, "--f2": `url(${w.story[1]})`, "--f3": `url(${w.story[2]})` } as CSSProperties}
          >
            <div className="av-story-media">
              <Image
                src={w.story[0]}
                alt={hidden ? "" : `${w.client} branding by Aivate Technologies`}
                fill
                quality={90}
                sizes="248px"
              />
              {/* Reel frames 2 and 3: CSS backgrounds set only on hover, so they cost nothing until then. */}
              <span className="av-story-reel" aria-hidden="true">
                <i />
                <i />
              </span>
            </div>
            <Image className="av-story-logo" src={w.logo} alt="" width={400} height={140} sizes="160px" />
            <div className="av-story-text">
              {hidden ? (
                <>
                  <span className="av-story-industry" data-t={w.industry} />
                  <a className="av-story-client" href={`/portfolio#${w.slug}`} tabIndex={-1} data-t={w.client} />
                  <span className="av-story-tags">
                    {tags.map((t) => (
                      <span key={t} data-t={t} />
                    ))}
                  </span>
                </>
              ) : (
                <>
                  <span className="av-story-industry">{w.industry}</span>
                  <h3 className="av-story-client">
                    <a href={`/portfolio#${w.slug}`}>{w.client}</a>
                  </h3>
                  <ul className="av-story-tags" aria-label={`What we delivered for ${w.client}`}>
                    {tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
  return (
    <>
      <div className="av-stories" role="region" aria-label="Client success stories">
        <div className="av-stories-track">
          {set(false)}
          {set(true)}
        </div>
      </div>
      {/* Outside the row: the row's scroll-in transform would otherwise anchor this fixed bubble to it. */}
      <StoryCursor />
    </>
  );
}

/**
 * Client reels as tilted 9:16 cards gliding in one row (after superside.com's creative strip).
 * Each card is a poster image (next/image, lazy) with a muted looping video over it that
 * ReelPlayer plays silently while the card is on screen; sound only comes when a card is clicked,
 * which opens the full clip in a centred popup. The client name is a pastel tag
 * with a pointer, like a collaborator cursor. Hover straightens the card and shows a selection frame.
 * The cards are buttons, not links: the reels are Aivate's own work, played here, not on Instagram.
 */
export function ReelStrip({ items = REELS }: { items?: Reel[] }) {
  const set = (hidden: boolean) => (
    <ul className="av-reels-set" aria-hidden={hidden || undefined}>
      {items.map((r) => {
        const base = `/videos/reels/${r.slug}`;
        const media = (
          <>
            <Image
              src={`${base}.webp`}
              alt={hidden ? "" : `${r.client} ${r.title.toLowerCase()} by Aivate Technologies`}
              fill
              quality={85}
              sizes="(max-width: 760px) 156px, 212px"
            />
            <video muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1}>
              <source data-src={`${base}.webm`} type="video/webm" />
              <source data-src={`${base}.mp4`} type="video/mp4" />
            </video>
            <span className="av-reel-play" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path d="M5 3.2v9.6L13 8z" />
              </svg>
            </span>
            <span className="av-reel-frame" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
          </>
        );
        return (
          <li key={r.slug} className="av-reel">
            <button
              type="button"
              className="av-reel-card"
              data-reel={r.slug}
              data-client={r.client}
              data-industry={r.industry}
              data-title={r.title}
              tabIndex={hidden ? -1 : undefined}
              aria-label={hidden ? undefined : `Play the ${r.client} reel with sound`}
            >
              {media}
            </button>
            <span className="av-reel-tag">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2 1.5 14 7l-5.2 1.6L6.6 14z" />
              </svg>
              {hidden ? <span data-t={r.client} /> : r.client}
            </span>
          </li>
        );
      })}
    </ul>
  );
  return (
    <>
      <div className="av-reels" role="region" aria-label="Client reels">
        <div className="av-reels-track">
          {set(false)}
          {set(true)}
        </div>
      </div>
      <ReelPlayer />
    </>
  );
}

/**
 * Infinite scrolling strip of platform logos: a monochrome mark (PLATFORM_ICONS, currentColor) beside the
 * name, which stays real text. One track of two identical sets; the second is aria-hidden with its names in
 * data-t (CSS attr()), so the page text holds each platform once.
 */
export function Marquee({ items, label }: { items: string[]; label: string }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {items.map((t) => {
        const wordmark = PLATFORM_WORDMARKS.has(t);
        return (
          <li key={t} className={wordmark ? "av-wordmark" : undefined} data-t={hidden && !wordmark ? t : undefined}>
            {PLATFORM_ICONS[t] && (
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d={PLATFORM_ICONS[t]} />
              </svg>
            )}
            {!hidden && (wordmark ? <span className="av-sr-only">{t}</span> : t)}
          </li>
        );
      })}
    </ul>
  );
  return (
    <div className="av-marquee" role="region" aria-label={label}>
      <div className="av-marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

/** Accordion using native <details>: works without JS and its answers stay in the HTML for crawlers. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="av-faq">
      {faqs.map((f, i) => (
        <details key={f.q} open={i === 0}>
          <summary>
            <h3>{f.q}</h3>
            <span className="av-faq-icon" aria-hidden="true" />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({
  title = "Let's build what's next",
  text = "Tell us where you want to grow. We'll reply within one business day with a clear plan, timeline and estimate.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="av-section av-blue av-cta-band">
      <div className="av-container av-cta">
        <h2 className="av-display sm">{title}</h2>
        <p>{text}</p>
        <div className="av-actions">
          <Button href="/contact">Book a free strategy call</Button>
          <Button href="/portfolio" variant="ghost">
            See our work
          </Button>
        </div>
      </div>
    </section>
  );
}

/**
 * Service card. The heading link carries the descriptive anchor text (the service name) and
 * stretches over the whole card, so there is one crawlable link per card; "Learn more" is a
 * visual cue only. Cards use a row subgrid so titles, summaries, tags and "Learn more" line up
 * across a row.
 */
export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <article className="av-service-card">
      <span className="av-index" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3>
        <a href={service.href}>{service.name}</a>
      </h3>
      <p>{service.summary}</p>
      <ul className="av-tags" aria-label={`${service.name} services`}>
        {service.deliverables.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
      <span className="av-more" aria-hidden="true">
        Learn more <Arrow />
      </span>
    </article>
  );
}

/** One line icon per product (24px grid, stroked in currentColor). */
const PRODUCT_ICONS: Record<string, string> = {
  CURA: "M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5ZM9 10h7M9 14h4",
  VOCO: "M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5 11a7 7 0 0 0 14 0M12 18v3",
  VOLT: "M4 18a9 9 0 1 1 16 0M12 14l4-5M10.500 14.500a1.500 1.500 0 1 0 3 0 1.500 1.500 0 1 0-3 0",
  NOHO: "M6 3h8l5 5v13H6ZM14 3v5h5M9 13h7M9 17h7",
  SNIP: "M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9a4.500 4.500 0 0 0 1 9ZM9.500 13.500h5",
  CHMP: "M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6ZM8.500 12l2.500 2.500 4.500-5",
  RIVA: "M3 7h12v10H3ZM15 11l6-3v8l-6-3",
};

/** All seven products in one view: a 4 x 2 grid whose eighth cell is the demo link. Each card shows a
 *  short tagline; hover or focus swaps in the full summary (both stay in the HTML). */
export function ProductRows({ products }: { products: Product[] }) {
  return (
    <>
      <ul className="av-products">
        {products.map((p) => (
          <li key={p.name}>
            <a href={p.href}>
              <span className="av-product-mark">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={PRODUCT_ICONS[p.name]} />
                </svg>
              </span>
              <strong>{p.name}</strong>
              <span className="av-index">{p.category}</span>
              <span className="av-product-text">
                <span className="av-product-tagline">{p.tagline}</span>
                <span className="av-product-summary">{p.summary}</span>
              </span>
            </a>
          </li>
        ))}
        <li className="av-product-demo">
          <a href="/contact">
            <strong>See them in action</strong>
            <Arrow />
          </a>
        </li>
      </ul>
      <p className="av-product-partner">
        In partnership with{" "}
        <a href={PRODUCT_PARTNER.url} target="_blank" rel="noopener">
          {PRODUCT_PARTNER.name}
        </a>
        , the team behind these products
      </p>
    </>
  );
}

export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="av-stat">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

export function Features({
  items,
  cols = 4,
}: {
  items: { label?: string; title: string; text: string }[];
  cols?: 2 | 3 | 4;
}) {
  return (
    <div className={`av-features${cols === 3 ? " three" : cols === 2 ? " two" : ""}`}>
      {items.map((f, i) => (
        <div key={f.title}>
          <span className="av-index">{f.label ?? String(i + 1).padStart(2, "0")}</span>
          <h3>{f.title}</h3>
          <p>{f.text}</p>
        </div>
      ))}
    </div>
  );
}
