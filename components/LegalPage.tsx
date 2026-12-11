import type { ReactNode } from "react";
import PageShell from "./PageShell";
import { PageHero } from "./ui";
import { breadcrumbSchema, legalPageSchema } from "@/lib/seo";
import { footerLegal } from "@/lib/navigation";

export type LegalSection = { id: string; title: string; body: ReactNode };

/** Long-form date for people, e.g. "December 10, 2026". */
const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

/**
 * Shared layout for the legal pages (privacy, terms, cookies, accessibility, responsible AI):
 * hero with the last-updated date, a sticky "On this page" list and numbered sections.
 * Every section has an id, so search engines and AI assistants can deep-link a clause.
 */
export default function LegalPage({
  title,
  path,
  intro,
  updated,
  sections,
}: {
  title: string;
  path: string;
  intro: ReactNode;
  /** ISO date (YYYY-MM-DD) of the last change. Update it whenever the text changes. */
  updated: string;
  sections: LegalSection[];
}) {
  const others = footerLegal.filter((l) => l.href !== path);
  return (
    <PageShell schema={[legalPageSchema({ name: title, path, updated }), breadcrumbSchema([{ name: title, path }])]}>
      <PageHero eyebrow="Legal" title={title} intro={intro} crumbs={[{ name: title, path }]}>
        <p className="av-legal-updated">
          Last updated <time dateTime={updated}>{longDate(updated)}</time>
        </p>
      </PageHero>
      <section className="av-section av-legal-section">
        <div className="av-container av-legal">
          <nav className="av-legal-toc" aria-label="On this page">
            <p className="av-legal-toc-title">On this page</p>
            <ol>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>
          <article className="av-legal-body">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
                <h2 id={`${s.id}-h`}>
                  <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h2>
                {s.body}
              </section>
            ))}
            <aside className="av-legal-more" aria-label="Other legal pages">
              <p>Other policies</p>
              <ul>
                {others.map((l) => (
                  <li key={l.href}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </aside>
          </article>
        </div>
      </section>
    </PageShell>
  );
}
