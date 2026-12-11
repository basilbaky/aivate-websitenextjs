"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { mainNav, type NavItem } from "@/lib/navigation";
import { SITE } from "@/lib/site";
import BrandLogo from "./BrandLogo";
import { SocialLinks } from "./SocialIcons";

// Header modelled on the superside.com reference: logo on the left, menu centred,
// a solid "Book a call" pill and an outlined secondary pill on the right.
// Dropdowns open on hover and keyboard focus (CSS :focus-within), so they work
// without JavaScript; JS is only used for the mobile drawer.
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
              <li key={item.label} className={item.children ? "has-menu" : undefined}>
                <a href={item.href} aria-current={isActive(item, path) ? "page" : undefined}>
                  {item.label}
                  {item.children && <Chevron />}
                </a>
                {item.children && (
                  <div className="av-dropdown">
                    <ul>
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <a href={child.href} aria-current={child.href === path ? "page" : undefined}>
                            <strong>{child.label}</strong>
                            {child.note && <span>{child.note}</span>}
                          </a>
                        </li>
                      ))}
                    </ul>
                    <a className="av-dropdown-all" href={item.href}>
                      View all {item.label.toLowerCase()} →
                    </a>
                  </div>
                )}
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

      <div id="av-drawer" className="av-drawer" hidden={!open}>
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
      </div>
    </header>
  );
}
