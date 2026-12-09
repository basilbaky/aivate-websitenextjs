import type { ReactNode } from "react";
import Header from "./Header";
import Footer, { ScrollToTop } from "./Footer";
import ThemeScripts from "./ThemeScripts";

// LEGACY shell for pages still built on the original jQuery/Bootstrap theme
// (service pages, product pages, blog, gallery...). It loads the theme CSS and
// the ~20 theme scripts. Redesigned pages use <PageShell> instead, which loads
// none of this. See CLAUDE.md, "Migrating a legacy page".

// Theme stylesheets in the original cascade order, served from /public so their
// relative url() references keep working. React hoists them into <head>.
const THEME_CSS = [
  "/assets/css/bootstrap.min.css",
  "/assets/fontawesome/css/fontawesome.min.css",
  "/assets/css/flaticon.min.css",
  "/assets/css/fancybox.min.css",
  "/assets/css/swiper-bundle.min.css",
  "/assets/css/animate.min.css",
  "/assets/css/select2.min.css",
  "/assets/css/jquery-ui.min.css",
  "/assets/css/odometer.css",
  "/assets/css/style.css",
];

export type FooterSpacing = "top" | "bottom";

type Props = {
  children: ReactNode;
  /** Template-derived pages wrap everything in `.page-wrapper.bg-light`. */
  wrapped?: boolean;
  /** Kept for API compatibility with converted pages; the new footer has fixed spacing. */
  footerSpacing?: FooterSpacing;
  /** Extra page stylesheets, loaded after the theme CSS. */
  styles?: string[];
  scriptsBefore?: string[];
  scriptsAfter?: string[];
};

export default function SiteShell({ children, wrapped = false, styles = [], scriptsBefore, scriptsAfter }: Props) {
  // A div, not <main>: many converted pages already render their own <main>.
  const body = <div id="main">{children}</div>;
  return (
    <>
      {THEME_CSS.map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="theme" />
      ))}
      {styles.map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="page" />
      ))}
      <Header />
      {wrapped ? <div className="page-wrapper bg-light">{body}</div> : body}
      <Footer />
      <ScrollToTop />
      <ThemeScripts before={scriptsBefore} after={scriptsAfter} />
    </>
  );
}
