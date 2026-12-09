import type { ReactNode } from "react";
import Header from "./Header";
import Footer, { ScrollToTop, type FooterSpacing } from "./Footer";
import ThemeScripts from "./ThemeScripts";

type Props = {
  children: ReactNode;
  /** Template-derived pages wrap everything in `.page-wrapper.bg-light`. */
  wrapped?: boolean;
  footerSpacing?: FooterSpacing;
  /** Extra page stylesheets, loaded after the theme CSS. */
  styles?: string[];
  scriptsBefore?: string[];
  scriptsAfter?: string[];
};

export default function SiteShell({
  children,
  wrapped = false,
  footerSpacing = "top",
  styles = [],
  scriptsBefore,
  scriptsAfter,
}: Props) {
  const page = (
    <>
      <Header />
      {children}
      <Footer spacing={footerSpacing} />
    </>
  );

  return (
    <>
      {styles.map((href) => (
        // React hoists these into <head>, after the "theme" group from the root layout.
        <link key={href} rel="stylesheet" href={href} precedence="page" />
      ))}
      {wrapped ? <div className="page-wrapper bg-light">{page}</div> : page}
      <ScrollToTop />
      <ThemeScripts before={scriptsBefore} after={scriptsAfter} />
    </>
  );
}
