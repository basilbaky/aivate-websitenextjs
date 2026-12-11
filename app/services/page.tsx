import PageShell from "@/components/PageShell";
import { Button, CtaBand, FaqList, PageHero, SectionHead, ServiceCard, SplitPanel } from "@/components/ui";
import { SERVICES } from "@/lib/catalog";
import { GENERAL_FAQS } from "@/lib/faqs";
import { breadcrumbSchema, faqSchema, pageMetadata, serviceListSchema } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "AI, SEO, Web Design & Advertising Services",
  description:
    "Explore Aivate Technologies services: AI solutions and automation, website design and development, SEO, AEO and GEO, paid ads and social media marketing, cloud solutions and ERP implementation.",
  path: "/services",
  keywords: ["AI automation services", "AI chatbot development", "web development services", "SEO services", "PPC management", "Google Ads management", "Meta ads agency", "social media marketing", "cloud migration", "ERP implementation"],
});

const FAQS = GENERAL_FAQS.filter((f) =>
  [
    "How much does a website cost with Aivate?",
    "How long does SEO take to show results?",
    "Which cloud platforms do you work with?",
    "Which ERP systems does Aivate implement?",
  ].includes(f.q),
);

export default function ServicesPage() {
  return (
    <PageShell schema={[serviceListSchema(SERVICES), breadcrumbSchema([{ name: "Services", path: "/services" }]), faqSchema(FAQS)]}>
      <PageHero
        eyebrow="Services"
        title="Everything your business needs to grow"
        intro="Six connected services delivered by one team: a website that converts, marketing that brings the right people to it, and the cloud, ERP and AI systems that keep the business running."
        crumbs={[{ name: "Services", path: "/services" }]}
      >
        <div className="av-actions">
          <Button href="/contact">Get a proposal</Button>
        </div>
      </PageHero>

      <section className="av-section" style={{ paddingTop: 0 }}>
        <div className="av-container">
          <h2 className="av-sr-only">Our services</h2>
          <div className="av-grid-3">
            {SERVICES.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <SplitPanel
        tone="sky"
        eyebrow="Better together"
        title="One strategy across every channel and system"
        image="/images/photos/office-laptop.webp"
        imageAlt="Aivate specialist reviewing website, search and campaign performance"
      >
        <ul className="av-checks">
          <li>
            <strong>Web + SEO:</strong> sites built with technical SEO, schema markup and Core Web Vitals in mind, so
            they rank sooner.
          </li>
          <li>
            <strong>SEO + social:</strong> one content plan feeds search, social and paid campaigns.
          </li>
          <li>
            <strong>Cloud + ERP:</strong> secure, cost-controlled infrastructure for the systems operations depend on.
          </li>
          <li>
            <strong>AI where it helps:</strong> automation and assistants added where they save real time.
          </li>
        </ul>
      </SplitPanel>

      <section className="av-section">
        <div className="av-container av-faq-layout">
          <SectionHead eyebrow="FAQ" title="Service questions, answered" />
          <FaqList faqs={FAQS} />
        </div>
      </section>

      <CtaBand />
    </PageShell>
  );
}
