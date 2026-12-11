// The one template for /products/<slug>. Content lives in lib/products.ts. The picker reuses the service
// pages' styles (.av-found*): native radios + CSS :has() by position, HoverSelect for mice, previews decorative.

import PageShell from "@/components/PageShell";
import { HoverSelect } from "@/components/HoverSelect";
import { Button, CtaBand, FaqList, Features, PageHero, SectionHead, SplitHead, TextLink } from "@/components/ui";
import { PRODUCTS, PRODUCT_PARTNER } from "@/lib/catalog";
import { PRODUCT_CONTENT } from "@/lib/products";
import { breadcrumbSchema, faqSchema, pageMetadata, productSchema } from "@/lib/seo";

export function productMetadata(slug: string) {
  const { title, description, keywords } = PRODUCT_CONTENT[slug];
  return pageMetadata({ title, description, keywords, path: `/products/${slug}` });
}

export default function ProductPage({ slug }: { slug: string }) {
  const c = PRODUCT_CONTENT[slug];
  const path = `/products/${slug}`;
  const product = PRODUCTS.find((p) => p.href === path)!;
  const { name, category } = product;
  const crumbs = [
    { name: "AI Products", path: "/products" },
    { name, path },
  ];
  const others = PRODUCTS.filter((p) => p.href !== path);

  return (
    <PageShell
      schema={[
        productSchema({ name, path, category, description: c.description, partner: PRODUCT_PARTNER }),
        breadcrumbSchema(crumbs),
        faqSchema(c.faqs),
      ]}
    >
      <PageHero
        eyebrow={`${name} · ${category}`}
        title={c.headline}
        intro={c.intro}
        crumbs={crumbs}
        highlights={c.included}
      >
        <div className="av-actions">
          <Button href="/contact">Book a demo</Button>
          <Button href="#included" variant="ghost">
            See how it works
          </Button>
        </div>
      </PageHero>

      {/* The quotable definition for featured snippets and AI overviews: a question, then the direct answer. */}
      <section className="av-section tight">
        <div className="av-container">
          <h2 className="av-eyebrow">What is {name}?</h2>
          <p className="av-answer">
            <strong>{c.answer[0]}</strong> {c.answer[1]}
          </p>
        </div>
      </section>

      <section className="av-section av-cloud">
        <div className="av-container">
          <SectionHead eyebrow="Examples" title={c.pickerTitle} align="center" />
          <HoverSelect className="av-found av-found-nth">
            <fieldset className="av-found-list">
              <legend className="av-sr-only">Three ways to use {name}</legend>
              {c.picks.map((p, i) => (
                <label key={p.name} className="av-found-item">
                  <input type="radio" name="av-product" className="av-sr-only" defaultChecked={i === 0} />
                  <span className="av-found-ring" aria-hidden="true" />
                  <span className="av-index">{p.kind}</span>
                  <strong>{p.name}</strong>
                  <span className="av-found-text">{p.text}</span>
                </label>
              ))}
            </fieldset>
            <div className="av-found-stage" aria-hidden="true">
              {c.picks.map((p) => (
                <div key={p.name} className="av-found-view">
                  {p.rows.map((row, i) => (
                    <p key={row} className="av-found-flow">
                      <i>{i + 1}</i>
                      {row}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </HoverSelect>
        </div>
      </section>

      <section className="av-section av-dark av-deep" id="included">
        <div className="av-container">
          <SplitHead eyebrow="What you get" title={c.includedTitle} intro={c.includedIntro} />
          <div style={{ marginTop: 56 }}>
            <Features items={c.included} cols={3} />
          </div>
        </div>
      </section>

      <section className="av-section">
        <div className="av-container">
          <SectionHead eyebrow="How it works" title="Four clear steps" />
          <div style={{ marginTop: 48 }}>
            <Features items={c.steps} />
          </div>
          <p className="av-lead" style={{ marginTop: 40 }}>
            {name} is offered by Aivate in partnership with{" "}
            <a href={PRODUCT_PARTNER.url} target="_blank" rel="noopener" className="av-link">
              {PRODUCT_PARTNER.name}
            </a>
            , the team behind it.
          </p>
        </div>
      </section>

      <section className="av-section av-cloud">
        <div className="av-container av-faq-layout">
          <SectionHead eyebrow="FAQ" title={`${name} questions, answered`} />
          <FaqList faqs={c.faqs} />
        </div>
      </section>

      <section className="av-section tight">
        <div className="av-container">
          <h2 className="av-eyebrow">More AI products</h2>
          <div className="av-actions" style={{ gap: 28 }}>
            {others.map((p) => (
              <TextLink key={p.name} href={p.href}>
                {p.name}: {p.category}
              </TextLink>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={`See ${name} in action`} text="Tell us what you want it to do. We'll reply within one business day to set up a demo." />
    </PageShell>
  );
}
