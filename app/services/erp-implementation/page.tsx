import { ErpAreas } from "@/components/ErpAreas";
import PageShell from "@/components/PageShell";
import { Button, CtaBand, FaqList, Features, PageHero, SectionHead, SplitHead, TextLink } from "@/components/ui";
import { ERP_FAQS } from "@/lib/faqs";
import { breadcrumbSchema, faqSchema, pageMetadata, serviceSchema } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Odoo & NetSuite ERP Implementation, London Ontario",
  description:
    "ERP implementation in London, Ontario: Odoo and NetSuite selection, setup, data migration, training and support for finance, inventory, sales and operations.",
  path: "/services/erp-implementation",
  keywords: ["ERP implementation", "ERP consulting London Ontario", "Odoo implementation", "NetSuite implementation", "ERP consulting"],
});

const CRUMBS = [
  { name: "Services", path: "/services" },
  { name: "ERP", path: "/services/erp-implementation" },
];

const HIGHLIGHTS = [
  { title: "One shared system", text: "Sales, stock and accounts in the same place." },
  { title: "Your data moved across", text: "Customers, products and balances, checked." },
  { title: "A trained team", text: "Learning on their own day-to-day tasks." },
];

const INCLUDED = [
  { title: "Choosing the system", text: "We compare Odoo and NetSuite against how you work and what you can spend." },
  { title: "Setup", text: "Finance, inventory, sales and operations configured around your processes." },
  { title: "Data migration", text: "Customers, products and balances moved across and checked." },
  { title: "Connections", text: "Your website, online store and other tools linked to the same records." },
  { title: "Training", text: "Your team learns the system on their own day-to-day tasks." },
  { title: "Support", text: "Help after go-live, with fixes and changes as your business grows." },
];

const STEPS = [
  { title: "Map", text: "We write down how orders, stock and money move through your business today." },
  { title: "Configure", text: "We set up the system and show it to you as it takes shape." },
  { title: "Migrate", text: "We move your data, test it with your team and train them." },
  { title: "Go live", text: "You switch over, and we stay close while everyone settles in." },
];

const SERVICE = serviceSchema({
  name: "ERP implementation",
  path: "/services/erp-implementation",
  description: "Odoo and Oracle NetSuite selection, implementation, data migration, training and support.",
  includes: INCLUDED.map((i) => i.title),
});

export default function ErpPage() {
  return (
    <PageShell schema={[SERVICE, breadcrumbSchema(CRUMBS), faqSchema(ERP_FAQS)]}>
      <PageHero
        highlights={HIGHLIGHTS}
        eyebrow="ERP implementation · London, Ontario"
        title="Run your business in one system"
        intro="We set up Odoo or NetSuite so sales, stock and accounts share the same information, and your team stops typing it twice."
        crumbs={CRUMBS}
      >
        <div className="av-actions">
          <Button href="/contact">Book a free strategy call</Button>
          <Button href="#included" variant="ghost">
            See what&apos;s included
          </Button>
        </div>
      </PageHero>

      {/* The quotable definition for featured snippets and AI overviews: a question, then the direct answer. */}
      <section className="av-section tight">
        <div className="av-container">
          <h2 className="av-eyebrow">What is ERP implementation?</h2>
          <p className="av-answer">
            <strong>
              ERP implementation is setting up one system to run your finance, stock, sales and operations, and moving
              your business onto it.
            </strong>{" "}
            Aivate Technologies, based in London, Ontario, implements and supports Odoo and Oracle NetSuite.
          </p>
        </div>
      </section>

      <section className="av-section av-cloud">
        <div className="av-container">
          <SectionHead eyebrow="One system" title="What should your ERP bring together?" align="center" />
          <ErpAreas />
        </div>
      </section>

      <section className="av-section av-dark av-deep" id="included">
        <div className="av-container">
          <SplitHead
            eyebrow="What's included"
            title="Everything from choosing to support"
            intro="One team helps you pick the system, sets it up, moves your data and stays on after you go live."
          />
          <div style={{ marginTop: 56 }}>
            <Features items={INCLUDED} cols={3} />
          </div>
        </div>
      </section>

      <section className="av-section">
        <div className="av-container">
          <SectionHead eyebrow="How it works" title="Four clear steps" />
          <div style={{ marginTop: 48 }}>
            <Features items={STEPS} />
          </div>
          <div className="av-actions" style={{ marginTop: 40, gap: 28 }}>
            <TextLink href="/services/cloud-solutions">Cloud solutions</TextLink>
            <TextLink href="/services/ai-automation">AI and automation</TextLink>
          </div>
        </div>
      </section>

      <section className="av-section av-cloud">
        <div className="av-container av-faq-layout">
          <SectionHead eyebrow="FAQ" title="ERP questions, answered" />
          <FaqList faqs={ERP_FAQS} />
        </div>
      </section>

      <CtaBand title="Ready for one system" text="Tell us how you work today. We'll reply within one business day with where to start." />
    </PageShell>
  );
}
