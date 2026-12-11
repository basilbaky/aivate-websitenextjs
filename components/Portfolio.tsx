import Image from "next/image";
import { HoverSelect } from "./HoverSelect";
import { FEATURED, WEBSITES, WORK, type Website, type Work } from "@/lib/catalog";

// Sections of /portfolio. Server components (only the hero picker adds a few lines of client JS for
// hover), and every fact is real HTML text.

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");
const siteFor = (slug: string) => WEBSITES.find((w) => w.work === slug);
const place = (s: { industry: string; location?: string }) => [s.industry, s.location].filter(Boolean).join(" · ");

const shotFor = (slug: string) => WEBSITES.find((w) => w.shot === `/images/sites/${slug}.webp`)!;

export const featuredSites = FEATURED.map((f) => shotFor(f.slug));

/** A browser window around a screenshot. With `link`, the whole window opens the live site. */
function Browser({ url, link, children }: { url: string; link?: { label: string; pick: string }; children: React.ReactNode }) {
  const inside = (
    <>
      <span className="av-browser-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        {host(url)}
      </span>
      {children}
    </>
  );
  return link ? (
    <a className="av-browser" href={url} target="_blank" rel="noopener" aria-label={link.label} data-pick={link.pick}>
      {inside}
    </a>
  ) : (
    <div className="av-browser">{inside}</div>
  );
}

const STAT_ICONS = {
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  star: "M12 3l2.700 5.600 6.100.800-4.500 4.200 1.100 6-5.400-3-5.400 3 1.100-6-4.500-4.200 6.100-.800Z",
  check: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM8 12.500l2.700 2.700L16 9.500",
};

/** Hero numbers, one card each. Each digit is one strip that rolls to its value, again every 7s (CSS only). The real number is
 *  screen-reader and crawler text; the rolling digits are pseudo-content, so page text stays clean. */
export function HeroStats({ items }: { items: { value: string; label: string; icon: keyof typeof STAT_ICONS }[] }) {
  return (
    <ul className="av-pf-stats">
      {items.map(({ value, label, icon }) => (
        <li key={label}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={STAT_ICONS[icon]} />
          </svg>
          <strong>
            <span className="av-sr-only">{value} </span>
            <span className="av-roll" aria-hidden="true">
              {[...value].map((ch, i) =>
                /\d/.test(ch) ? (
                  // Eleven lines: one full turn of 0-9 that starts and ends on this digit.
                  <i key={i} data-t={Array.from({ length: 11 }, (_, n) => (Number(ch) + n) % 10).join("\n")} />
                ) : (
                  <b key={i} data-t={ch} />
                ),
              )}
            </span>
          </strong>
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}

/** One line icon per hero site (24px grid, stroked in currentColor). */
const HERO_SITES = [
  { name: "Red Rabbit Learning Services", label: "Red Rabbit", icon: "M2 9l10-5 10 5-10 5ZM6 11.500V17c3 3 9 3 12 0v-5.500M22 9v6" },
  { name: "Neeraavi", icon: "M10 3h4M10.500 3v5L8 11.500V21h8v-9.500L13.500 8V3M8 15h8" },
  { name: "BK Auto Spa", icon: "M5 17H3v-5l2-5h14l2 5v5h-2M7 17h10M3 12h18M7 17a2 2 0 1 1-4 0M21 17a2 2 0 1 1-4 0" },
];

/** Hero websites: three stacked browser windows, each a link to the live site. Hovering a window, or
 *  its icon below, rolls that site to the front (radios + CSS :has; HoverSelect adds the hover). The front image at
 *  load is the page's largest, so it is preloaded. */
export function HeroStack() {
  const sites = HERO_SITES.map((h) => ({ ...h, site: WEBSITES.find((w) => w.name === h.name)! }));
  return (
    <HoverSelect className="av-pf-show">
      <div className="av-pf-stack">
        {sites.map(({ site }, i) => (
          <Browser
            key={site.url}
            url={site.url}
            link={{ label: `Visit the ${site.name} website (opens in a new tab)`, pick: `pf-site-${i}` }}
          >
            <Image
              src={site.shot}
              alt={`${site.name} website designed by Aivate Technologies`}
              width={800}
              height={500}
              sizes="(max-width: 900px) 75vw, 460px"
              {...(i === 0 ? { preload: true, fetchPriority: "high" as const } : {})}
            />
          </Browser>
        ))}
      </div>
      <fieldset className="av-pf-picks">
        <legend className="av-sr-only">Choose a website to preview</legend>
        {sites.map((s, i) => (
          <label key={s.name} htmlFor={`pf-site-${i}`}>
            <input type="radio" name="pf-site" id={`pf-site-${i}`} className="av-sr-only" defaultChecked={i === 0} />
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={s.icon} />
            </svg>
            <span>{s.label ?? s.name}</span>
          </label>
        ))}
      </fieldset>
    </HoverSelect>
  );
}

/** Large alternating rows: the live website (scrolls on hover) with the brand work beside it. */
export function FeaturedProjects() {
  return (
    <div className="av-pf-features">
      {FEATURED.map(({ slug, tall }) => {
        const site = shotFor(slug);
        const work = WORK.find((w) => w.slug === site.work);
        const name = work?.client ?? site.name;
        return (
          <article className="av-pf-feature" id={slug} key={slug}>
            <div className="av-pf-stage" style={{ background: work?.tone ?? "var(--av-navy-2)" }}>
              <Browser url={site.url}>
                <div className={tall ? "av-pf-scroll" : "av-pf-thumb"}>
                  <Image
                    src={tall ? site.shot.replace(".webp", "-tall.webp") : site.shot}
                    alt={`${name} website designed and built by Aivate Technologies`}
                    width={800}
                    height={tall ?? 500}
                    sizes="(max-width: 900px) 90vw, 600px"
                  />
                </div>
              </Browser>
            </div>
            <div className="av-pf-copy">
              <p className="av-pf-meta">{place(site)}</p>
              <h3>{name}</h3>
              <p className="av-lead">{site.summary}</p>
              <h4>What we delivered</h4>
              <ul className="av-pf-tags">
                {(work?.scope ?? "Website design & development").split(", ").map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {work && (
                <div className="av-pf-brand">
                  <Image
                    src={work.image}
                    alt={`${work.client} brand identity designed by Aivate Technologies`}
                    fill
                    sizes="(max-width: 900px) 90vw, 440px"
                  />
                </div>
              )}
              <a className="av-btn" href={site.url} target="_blank" rel="noopener">
                Visit {host(site.url)} ↗
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function SiteGrid({ sites }: { sites: Website[] }) {
  return (
    <ul className="av-pf-grid">
      {sites.map((s) => (
        <li key={s.url} id={s.work}>
          <Browser url={s.url}>
            <div className="av-pf-thumb">
              <Image
                src={s.shot}
                alt={`${s.name} website built by Aivate Technologies`}
                width={800}
                height={500}
                sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 400px"
              />
            </div>
          </Browser>
          <p className="av-pf-meta">{place(s)}</p>
          <h3>
            <a href={s.url} target="_blank" rel="noopener">
              {s.name}
              <span className="av-sr-only"> website (opens in a new tab)</span>
            </a>
          </h3>
          <p>{s.summary}</p>
        </li>
      ))}
    </ul>
  );
}

export function BrandGrid({ work }: { work: Work[] }) {
  return (
    <ul className="av-pf-brands">
      {work.map((w) => (
        // Clients with a website card above already own the #slug anchor.
        <li key={w.slug} id={siteFor(w.slug) ? undefined : w.slug}>
          <div className="av-pf-brand">
            <Image
              src={w.image}
              alt={`${w.client} branding by Aivate Technologies`}
              fill
              sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 400px"
            />
          </div>
          <p className="av-pf-meta">{w.industry}</p>
          <h3>{w.client}</h3>
          <p>{w.scope}</p>
        </li>
      ))}
    </ul>
  );
}

/** Every client logo on a white tile. The alt text claims the design only where the scope says we did it. */
export function LogoGrid() {
  return (
    <ul className="av-pf-logos">
      {WORK.map((w) => (
        <li key={w.slug}>
          <Image src={w.logo} alt={/logo|identity|branding/i.test(w.scope) ? `${w.client} logo designed by Aivate Technologies` : `${w.client} logo`} width={400} height={140} sizes="180px" />
        </li>
      ))}
    </ul>
  );
}

/** Every client once: websites first, then brand-only projects. */
export const CLIENTS = [
  ...WEBSITES.map((s) => {
    const w = WORK.find((x) => x.slug === s.work);
    return {
      name: w?.client ?? s.name,
      industry: w?.industry ?? s.industry,
      location: s.location,
      delivered: w?.scope ?? "Website design & development",
      url: s.url as string | undefined,
    };
  }),
  ...WORK.filter((w) => !siteFor(w.slug)).map((w) => ({
    name: w.client,
    industry: w.industry,
    location: undefined as string | undefined,
    delivered: w.scope,
    url: undefined as string | undefined,
  })),
];

/** A plain table of the whole client list: easy to scan, and easy for search and AI answers to quote. */
export function ClientTable() {
  return (
    <div className="av-pf-table" role="region" aria-label="All client projects" tabIndex={0}>
      <table>
        <caption className="av-sr-only">Client projects by Aivate Technologies</caption>
        <thead>
          <tr>
            <th scope="col">Client</th>
            <th scope="col">Industry</th>
            <th scope="col">Location</th>
            <th scope="col">What we delivered</th>
            <th scope="col">Website</th>
          </tr>
        </thead>
        <tbody>
          {CLIENTS.map((c) => (
            <tr key={c.name}>
              <th scope="row">{c.name}</th>
              <td data-label="Industry">{c.industry}</td>
              <td data-label="Location">{c.location ?? "–"}</td>
              <td data-label="Delivered">{c.delivered}</td>
              <td data-label="Website">
                {c.url ? (
                  <a href={c.url} target="_blank" rel="noopener">
                    {host(c.url)}
                  </a>
                ) : (
                  "–"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
