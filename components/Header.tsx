"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { mainNav, type NavItem, type NavMenu } from "@/lib/navigation";
import { SITE } from "@/lib/site";
import BrandLogo from "./BrandLogo";
import { SocialLinks } from "./SocialIcons";

// Header modelled on the superside.com reference: logo on the left, menu centred,
// a solid "Book a call" pill and an outlined secondary pill on the right.
// Mega menus (full-width panel: service columns, product grid, recent work or articles) open on hover and keyboard
// focus (CSS :focus-within), so they work without JavaScript; JS is only used for the
// mobile drawer.
//
// Links are plain <a>: legacy pages re-run the jQuery theme on every full load.

const isActive = (item: NavItem, path: string): boolean =>
  item.href === path || (item.children ?? []).some((c) => c.href === path);

function Chevron() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function Tab({ label, href, tone }: { label: string; href: string; tone: string }) {
  return (
    <a className={`av-mega-tab is-${tone}`} href={href}>
      {label} <span aria-hidden="true">↗</span>
    </a>
  );
}

function Rows({ items, path }: { items: NavItem[]; path: string }) {
  return (
    <ul className="av-mega-rows">
      {items.map((row) => (
        <li key={row.label}>
          <a href={row.href} aria-current={row.href === path ? "page" : undefined}>
            <strong>{row.label}</strong>
            <span>{row.note}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={row.icon} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

function MegaMenu({ menu, path }: { menu: NavMenu; path: string }) {
  if ("groups" in menu) {
    return (
      <div className="av-mega">
        <div className="av-mega-inner is-groups">
          {menu.groups.map((group) => (
            <div key={group.heading}>
              <Tab label={group.heading} href={group.href} tone={group.tone} />
              <Rows items={group.items} path={path} />
            </div>
          ))}
        </div>
      </div>
    );
  }
  if ("tab" in menu) {
    return (
      <div className="av-mega">
        <div className="av-mega-inner is-grid">
          <Tab {...menu.tab} tone="navy" />
          <Rows items={menu.items} path={path} />
        </div>
      </div>
    );
  }
  return (
    <div className="av-mega">
      <div className="av-mega-inner is-cards">
        <div className="av-mega-head">
          <p className="av-mega-heading">{menu.heading}</p>
          <a className="av-mega-all" href={menu.all.href}>
            {menu.all.label} →
          </a>
        </div>
        <ul className="av-mega-feature">
          {menu.features.map((f) => (
            <li key={f.href}>
              <a href={f.href}>
                <span className="av-mega-shot">
                  {/* sizes is above the 312px slot on purpose: screenshot text needs the extra pixels to stay crisp. */}
                  <Image src={f.image} alt={f.alt} fill quality={90} sizes="480px" />
                </span>
                <span className="av-mega-title">{f.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// Home and Contact are reachable from the logo and the buttons, so the bar skips them.
const BAR_ITEMS = mainNav.filter((i) => i.href !== "/" && i.href !== "/contact");

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("av-lock", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    // Rotating a tablet can reach the desktop layout, which has no burger: close the drawer there.
    // Keep this width in step with the burger breakpoint in aivate.css.
    const desktop = window.matchMedia("(min-width: 1001px)");
    const onWide = () => desktop.matches && setOpen(false);
    desktop.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className="av av-header">
      <a className="av-skip" href="#main">
        Skip to content
      </a>
      <div className="av-header-inner">
        <a href="/" className="av-header-logo" aria-label={`${SITE.name} home`}>
          <BrandLogo />
        </a>

        <nav className="av-header-nav" aria-label="Primary">
          <ul className="av-nav">
            {BAR_ITEMS.map((item) => (
              <li key={item.label} className={item.menu ? "has-menu" : undefined}>
                <a href={item.href} aria-current={isActive(item, path) ? "page" : undefined}>
                  {item.label}
                  {item.menu && <Chevron />}
                </a>
                {item.menu && <MegaMenu menu={item.menu} path={path} />}
              </li>
            ))}
          </ul>
        </nav>

        <div className="av-header-actions">
          <a href="/contact" className="av-btn av-btn-sm">
            Book a call
          </a>
          <a href="/contact" className="av-btn av-btn-sm av-btn-ghost">
            Contact
          </a>
          <button
            type="button"
            className="av-burger"
            aria-expanded={open}
            aria-controls="av-drawer"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Filled only when open: its links repeat the header bar and footer, and would add ~60 elements
          and ~30 duplicate links to every page. */}
      <div id="av-drawer" className="av-drawer" hidden={!open}>
        {open && (
          <>
            <ul>
              {mainNav.map((item) => (
                <li key={item.label}>
                  <a href={item.href} aria-current={isActive(item, path) ? "page" : undefined}>
                    {item.label}
                  </a>
                  {item.children && (
                    <ul>
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <a href={c.href}>{c.label}</a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <a href="/contact" className="av-btn">
              Book a free strategy call
            </a>
            <p className="av-drawer-meta">
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              <a href={SITE.phone.href}>{SITE.phone.display}</a>
            </p>
            <SocialLinks />
          </>
        )}
      </div>
    </header>
  );
}
