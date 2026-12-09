"use client";

import { Fragment } from "react";
import { usePathname } from "next/navigation";
import { mainNav, type NavItem } from "@/lib/navigation";

const isActive = (item: NavItem, pathname: string): boolean =>
  item.href === pathname || (item.children ?? []).some((c) => isActive(c, pathname));

// The theme's main.js clones this <ul> into the sticky header and the mobile
// menu, so the markup (class names, nesting) must stay exactly as the theme expects.
// Links are plain <a> on purpose: every page load re-runs the jQuery theme init.
export default function MainNav() {
  const pathname = usePathname();

  return (
    <ul className="navigation">
      {mainNav.map((item, i) => {
        const active = isActive(item, pathname);
        const liClass = [item.children ? "menu-item-has-children" : "", active ? "active" : ""]
          .filter(Boolean)
          .join(" ");
        return (
          <Fragment key={item.label}>
            {/* Reproduces the whitespace between the theme's inline-block <li>s. */}
            {i > 0 && " "}
            <li className={liClass || undefined}>
              <a href={item.href} className={active && !item.children ? "active" : undefined}>
                {item.label}
              </a>
              {item.children && (
                <ul className="sub-menu">
                  {item.children.map((child) => (
                    <li key={child.href} className={child.href === pathname ? "active" : undefined}>
                      <a href={child.href}>{child.label}</a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </Fragment>
        );
      })}
    </ul>
  );
}
