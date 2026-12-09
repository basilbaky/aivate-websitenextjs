import { PRODUCTS, SERVICES } from "@/lib/catalog";
import { footerCompany } from "@/lib/navigation";
import { SITE } from "@/lib/site";
import BrandLogo from "./BrandLogo";
import { SocialLinks } from "./SocialIcons";

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div className="av-footer-col">
      <h2 className="av-footer-title">{title}</h2>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href}>{l.label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Evaluated once when the module loads (build time for static pages), not per render.
const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="av av-footer">
      <div className="av-container">
        <div className="av-footer-top">
          <div className="av-footer-brand">
            <a href="/" aria-label={`${SITE.name} home`}>
              <BrandLogo light lazy alt="" />
            </a>
            <p>
              AI automation, websites, SEO, paid ads, cloud and ERP for growing businesses in Canada,
              India and the Middle East.
            </p>
            <SocialLinks />
          </div>
          <Column title="Services" links={SERVICES.map((s) => ({ label: s.short, href: s.href }))} />
          <Column title="AI Products" links={PRODUCTS.map((p) => ({ label: p.name, href: p.href }))} />
          <Column title="Company" links={footerCompany} />
          <div className="av-footer-col">
            <h2 className="av-footer-title">Talk to us</h2>
            <ul>
              <li>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              <li>
                <a href={SITE.phone.href}>{SITE.phone.display}</a>
              </li>
            </ul>
            {SITE.offices.map((o) => (
              <address key={o.label}>
                <strong>{o.label}</strong>
                {o.lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
            ))}
          </div>
        </div>
        <div className="av-footer-bottom">
          <p>
            © {YEAR} {SITE.name}. All rights reserved.
          </p>
          <p>Serving {SITE.regions.join(" · ")}</p>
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
