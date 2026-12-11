import { PRODUCTS, SERVICES } from "@/lib/catalog";
import { footerCompany, footerLegal } from "@/lib/navigation";
import { SITE } from "@/lib/site";
import BrandLogo from "./BrandLogo";
import { SocialLinks } from "./SocialIcons";

type Link = { label: string; href: string };

// Evaluated once when the module loads (build time for static pages), not per render.
const YEAR = new Date().getFullYear();

const bySlug = (slugs: string[]): Link[] =>
  slugs.flatMap((slug) => SERVICES.filter((s) => s.slug === slug).map((s) => ({ label: s.short, href: s.href })));

const officeName = (o: (typeof SITE.offices)[number]) => `${o.city}, ${o.country === "CA" ? "Canada" : "India"}`;

/** A sub-column: sentence-case title (a link with a ↗ when it has a hub page) over muted rows. */
function SubColumn({ title, href, children }: { title: string; href?: string; children: React.ReactNode }) {
  return (
    <div className="av-footer-col">
      <h3 className="av-footer-sub">
        {href ? (
          <a href={href}>
            {title}
            <span aria-hidden="true"> ↗</span>
          </a>
        ) : (
          title
        )}
      </h3>
      <ul>{children}</ul>
    </div>
  );
}

const rows = (links: Link[]) =>
  links.map((l) => (
    <li key={l.href}>
      <a href={l.href}>{l.label}</a>
    </li>
  ));

// Layout after superside.com: two groups ("Services", "Navigation"), each under a hairline rule
// and a bold heading, split into sentence-case sub-columns; then a bottom row with the full white logo
// and copyright, underlined legal links, round social icons.
// Colour: pastel sky top with navy type; the bottom row sits on a logo-navy band (white wordmark).
// Offices are "+" rows (native <details>), so the full address is in the HTML for crawlers.
export default function Footer() {
  return (
    <footer className="av av-footer">
      <div className="av-container">
        <nav className="av-footer-groups" aria-label="Footer">
          <section className="av-footer-group av-footer-group-wide" aria-labelledby="ft-services">
            <h2 id="ft-services" className="av-footer-head">
              Services
            </h2>
            <div className="av-footer-cols">
              <SubColumn title="Marketing" href="/services">
                {rows(bySlug(["seo", "paid-ads-social-media", "web-development"]))}
              </SubColumn>
              <SubColumn title="AI & technology">{rows(bySlug(["ai-automation", "cloud", "erp"]))}</SubColumn>
              <SubColumn title="AI products" href="/products">
                {rows(PRODUCTS.map((p) => ({ label: p.name, href: p.href })))}
              </SubColumn>
            </div>
          </section>
          <section className="av-footer-group" aria-labelledby="ft-nav">
            <h2 id="ft-nav" className="av-footer-head">
              Navigation
            </h2>
            <div className="av-footer-cols">
              <SubColumn title="Company">{rows(footerCompany)}</SubColumn>
              <SubColumn title="Get in touch">
                <li>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </li>
                <li>
                  <a href={SITE.phone.href}>{SITE.phone.display}</a>
                </li>
                <li className="av-footer-label">
                  <h4>Offices</h4>
                </li>
                {SITE.offices.map((o) => (
                  <li key={o.label}>
                    <details className="av-footer-office">
                      <summary>{officeName(o)}</summary>
                      <address>
                        {SITE.name}
                        {o.lines.map((line) => (
                          <span key={line}>{line}</span>
                        ))}
                      </address>
                    </details>
                  </li>
                ))}
              </SubColumn>
            </div>
          </section>
        </nav>
        <div className="av-footer-bottom">
          <div className="av-footer-sign">
            <a href="/" aria-label={`${SITE.name} home`} className="av-footer-wordmark">
              <BrandLogo light lazy width={210} alt="" />
            </a>
            <p>
              © {YEAR} {SITE.name}. All rights reserved.
            </p>
          </div>
          <nav aria-label="Legal" className="av-footer-legal">
            <ul>{rows(footerLegal)}</ul>
          </nav>
          <div className="av-footer-end">
            <SocialLinks className="av-footer-social" />
          </div>
        </div>
      </div>
    </footer>
  );
}

// Kept for legacy theme pages: main.js animates this back-to-top button.
const WAVE_PATHS = [
  "M420,20c21.5-0.4,38.8-2.5,51.1-4.5c13.4-2.2,26.5-5.2,27.3-5.4C514,6.5,518,4.7,528.5,2.7c7.1-1.3,17.9-2.8,31.5-2.7c0,0,0,0,0,0v20H420z",
  "M420,20c-21.5-0.4-38.8-2.5-51.1-4.5c-13.4-2.2-26.5-5.2-27.3-5.4C326,6.5,322,4.7,311.5,2.7C304.3,1.4,293.6-0.1,280,0c0,0,0,0,0,0v20H420z",
  "M140,20c21.5-0.4,38.8-2.5,51.1-4.5c13.4-2.2,26.5-5.2,27.3-5.4C234,6.5,238,4.7,248.5,2.7c7.1-1.3,17.9-2.8,31.5-2.7c0,0,0,0,0,0v20H140z",
  "M140,20c-21.5-0.4-38.8-2.5-51.1-4.5c-13.4-2.2-26.5-5.2-27.3-5.4C46,6.5,42,4.7,31.5,2.7C24.3,1.4,13.6-0.1,0,0c0,0,0,0,0,0l0,20H140z",
];

export function ScrollToTop() {
  return (
    <div className="scrollToTop">
      <div className="arrowUp">
        <i className="fa-light fa-arrow-up"></i>
      </div>
      <div className="water" style={{ transform: "translate(0px, 40%)" }}>
        <svg viewBox="0 0 560 20" className="water_wave water_wave_back">
          <use href="#wave"></use>
        </svg>
        <svg viewBox="0 0 560 20" className="water_wave water_wave_front">
          <use href="#wave"></use>
        </svg>
        <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 20" style={{ display: "none" }}>
          <symbol id="wave">
            {WAVE_PATHS.map((d) => (
              <path key={d} d={d} fill="#"></path>
            ))}
          </symbol>
        </svg>
      </div>
    </div>
  );
}
