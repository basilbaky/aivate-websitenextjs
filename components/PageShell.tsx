import Image from "next/image";
import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import JsonLd from "./JsonLd";

/**
 * Shell for redesigned pages: header, <main>, footer and optional JSON-LD.
 * No jQuery, no Bootstrap, no icon fonts: only app/aivate.css, so these pages
 * stay fast. Use this for every new page.
 */
export default function PageShell({
  children,
  schema = [],
  scene,
}: {
  children: ReactNode;
  schema?: object[];
  /** A closing call to action that shares one full-width photo with the footer (blog pages). */
  scene?: ReactNode;
}) {
  return (
    <>
      <JsonLd data={schema} />
      <Header />
      <main id="main" className="av">
        {children}
      </main>
      {scene ? (
        <div className="av-scene">
          <Image src="/images/blog/lake-louise.webp" alt="" fill sizes="100vw" className="av-scene-photo" />
          <div className="av av-blog">{scene}</div>
          <Footer />
        </div>
      ) : (
        <Footer />
      )}
    </>
  );
}
