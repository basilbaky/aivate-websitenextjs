import PageShell from "@/components/PageShell";
import { CtaBand, FaqList, PageHero } from "@/components/ui";
import { GENERAL_FAQS } from "@/lib/faqs";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "FAQ: Websites, SEO, Cloud, ERP & AI",
  description:
    "Answers to common questions about Aivate Technologies: website cost and timelines, SEO vs AEO vs GEO, cloud platforms, ERP systems, custom AI and how to start a project.",
  path: "/faq",
  keywords: ["website cost", "how long does SEO take", "what is GEO", "AEO vs SEO", "ERP implementation FAQ"],
});

export default function FaqPage() {
  return (
    <PageShell schema={[faqSchema(GENERAL_FAQS), breadcrumbSchema([{ name: "FAQ", path: "/faq" }])]}>
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        intro="Straight answers about working with Aivate: pricing, timelines, platforms, and what SEO, AEO and GEO mean for your business."
        crumbs={[{ name: "FAQ", path: "/faq" }]}
      />
      <section className="av-section">
        <div className="av-container" style={{ maxWidth: 960 }}>
          <h2 className="av-sr-only">Questions and answers</h2>
          <FaqList faqs={GENERAL_FAQS} />
        </div>
      </section>
      <CtaBand title="Still have a question?" text="Ask us directly. A real person replies within one business day." />
    </PageShell>
  );
}
