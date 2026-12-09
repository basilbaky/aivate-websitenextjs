import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import JsonLd from "./JsonLd";

/**
 * Shell for redesigned pages: header, <main>, footer and optional JSON-LD.
 * No jQuery, no Bootstrap, no icon fonts: only app/aivate.css, so these pages
 * stay fast. Use this for every new page.
 */
export default function PageShell({ children, schema = [] }: { children: ReactNode; schema?: object[] }) {
  return (
    <>
      <JsonLd data={schema} />
      <Header />
      <main id="main" className="av">
        {children}
      </main>
      <Footer />
    </>
  );
}
