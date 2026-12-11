import { CloudNeeds } from "@/components/CloudNeeds";
import PageShell from "@/components/PageShell";
import { Button, CtaBand, FaqList, Features, PageHero, SectionHead, SplitHead, TextLink } from "@/components/ui";
import { CLOUD_FAQS } from "@/lib/faqs";
import { breadcrumbSchema, faqSchema, pageMetadata, serviceSchema } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cloud Migration & Managed Services, London Ontario",
  description:
    "Cloud services in London, Ontario: strategy, migration and managed services on AWS, Microsoft Azure and Google Cloud, with security and cost control built in.",
  path: "/services/cloud-solutions",
  keywords: ["cloud migration services", "managed cloud services", "cloud services London Ontario", "AWS consulting", "Azure services", "Google Cloud consulting"],
});

const CRUMBS = [
  { name: "Services", path: "/services" },
  { name: "Cloud", path: "/services/cloud-solutions" },
];

const HIGHLIGHTS = [
  { title: "A smooth move", text: "Your systems migrated in tested stages." },
  { title: "Security built in", text: "Access controls and backups from the start." },
  { title: "A bill you understand", text: "Budgets and alerts, so there are no surprises." },
];

const INCLUDED = [
  { title: "Cloud strategy", text: "A plain plan for what to move, which platform suits you and what it will cost." },
  { title: "Migration", text: "Your applications and data moved in stages, tested before you switch." },
  { title: "Managed services", text: "Monitoring, updates and fixes, so your team doesn't have to watch servers." },
  { title: "Security", text: "Access controls, encryption and sensible rules set up from the start." },
  { title: "Backup and recovery", text: "Copies of your data, and a tested way to get back if something fails." },
  { title: "Cost control", text: "Budgets, alerts and regular reviews, so the monthly bill has no surprises." },
];

const STEPS = [
  { title: "Assess", text: "We look at what you run today, what it costs and where the risks are." },
  { title: "Plan", text: "We agree the platform, the order of the move and the budget." },
  { title: "Migrate", text: "We move one piece at a time and test each before going further." },
  { title: "Manage", text: "We monitor, secure and tune your setup as the business grows." },
];

const SERVICE = serviceSchema({
  name: "Cloud solutions",
  path: "/services/cloud-solutions",
  description: "Cloud strategy, migration and managed services on AWS, Microsoft Azure and Google Cloud.",
  includes: INCLUDED.map((i) => i.title),
});

export default function CloudPage() {
  return (
    <PageShell schema={[SERVICE, breadcrumbSchema(CRUMBS), faqSchema(CLOUD_FAQS)]}>
      <PageHero
        highlights={HIGHLIGHTS}
        eyebrow="Cloud solutions · London, Ontario"
        title="Cloud without the headaches"
        intro="We move your systems to AWS, Azure or Google Cloud, keep them secure and stop you paying for what you don't use."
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
          <h2 className="av-eyebrow">What are cloud services?</h2>
          <p className="av-answer">
            <strong>Cloud services run your software and data on secure online servers instead of your own hardware.</strong>{" "}
            Aivate Technologies, based in London, Ontario, plans, migrates and manages those systems on AWS, Microsoft
            Azure and Google Cloud.
          </p>
        </div>
      </section>

      <section className="av-section av-cloud">
        <div className="av-container">
          <SectionHead eyebrow="How we help" title="What do you need from the cloud?" align="center" />
          <CloudNeeds />
        </div>
      </section>

      <section className="av-section av-dark av-deep" id="included">
        <div className="av-container">
          <SplitHead
            eyebrow="What's included"
            title="From first plan to daily care"
            intro="One team plans the move, carries it out and looks after it, with security and cost in view the whole way."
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
            <TextLink href="/products/snip">SNIP: find wasted cloud spend</TextLink>
            <TextLink href="/services/erp-implementation">ERP implementation</TextLink>
          </div>
        </div>
      </section>

      <section className="av-section av-cloud">
        <div className="av-container av-faq-layout">
          <SectionHead eyebrow="FAQ" title="Cloud questions, answered" />
          <FaqList faqs={CLOUD_FAQS} />
        </div>
      </section>

      <CtaBand title="Ready to move" text="Tell us what you run today. We'll reply within one business day with where to start." />
    </PageShell>
  );
}
