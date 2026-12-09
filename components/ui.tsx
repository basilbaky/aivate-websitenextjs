// Building blocks for redesigned pages. All server components, no client JS.
// Styling lives in app/aivate.css under the `av-` prefix.

import Image from "next/image";
import type { ReactNode } from "react";
import type { Faq } from "@/lib/seo";
import type { Product, Service, Work } from "@/lib/catalog";
import { WORK } from "@/lib/catalog";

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
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  crumbs: { name: string; path: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="av-page-hero">
      <div className="av-container">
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

/** Client logos as navy silhouettes (transparent PNGs from scripts/optimize-images.mjs). */
export function ClientLogos() {
  return (
    <ul className="av-logos" aria-label="Clients">
      {WORK.map((w) => (
        <li key={w.slug}>
          <Image src={w.logo} alt={`${w.client} logo`} width={400} height={140} sizes="180px" />
        </li>
      ))}
    </ul>
  );
}

/** Infinite scrolling strip of words (CSS animation; stops for reduced motion). */
export function Marquee({ items, label }: { items: string[]; label: string }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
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
    <section className="av-section av-sky">
      <div className="av-container av-cta">
        <h2 className="av-display sm">{title}</h2>
        <p>{text}</p>
        <div className="av-actions">
          <Button href="/contact">Book a free strategy call</Button>
          <Button href="/project" variant="ghost">
            See our work
          </Button>
        </div>
      </div>
    </section>
  );
}

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <article className="av-service-card">
      <a href={service.href}>
        <span className="av-index">{String(index + 1).padStart(2, "0")}</span>
        <h3>{service.name}</h3>
        <p>{service.summary}</p>
        <ul className="av-tags">
          {service.deliverables.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <span className="av-more">
          Learn more <Arrow />
        </span>
      </a>
    </article>
  );
}

export function WorkCard({ work }: { work: Work }) {
  return (
    <figure className="av-work-card">
      <div className="av-work-media">
        <Image
          src={work.image}
          alt={`${work.client} brand identity designed by Aivate Technologies`}
          fill
          sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 400px"
        />
      </div>
      <figcaption>
        <span className="av-index">{work.industry}</span>
        <strong>{work.client}</strong>
        <span className="av-work-scope">{work.scope}</span>
      </figcaption>
    </figure>
  );
}

export function ProductRows({ products }: { products: Product[] }) {
  return (
    <ul className="av-rows">
      {products.map((p) => (
        <li key={p.name}>
          <a href={p.href}>
            <strong>{p.name}</strong>
            <span className="av-index">{p.category}</span>
            <p>{p.summary}</p>
            <Arrow />
          </a>
        </li>
      ))}
    </ul>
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
