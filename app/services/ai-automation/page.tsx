import { AiTasks } from "@/components/AiTasks";
import PageShell from "@/components/PageShell";
import { Button, CtaBand, FaqList, Features, PageHero, SectionHead, SplitHead, TextLink } from "@/components/ui";
import { AI_FAQS } from "@/lib/faqs";
import { breadcrumbSchema, faqSchema, pageMetadata, serviceSchema } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "AI Automation Agency in London, Ontario",
  description:
    "AI automation agency in London, Ontario building chatbots, AI agents and workflow automation that answer customers, follow up on leads and cut manual work.",
  path: "/services/ai-automation",
  keywords: ["AI automation agency", "AI automation London Ontario", "AI chatbot development", "AI agents for business", "business process automation", "AI solutions company", "systems integration"],
});

const CRUMBS = [
  { name: "Services", path: "/services" },
  { name: "AI & Automation", path: "/services/ai-automation" },
];

const HIGHLIGHTS = [
  { title: "Customers answered", text: "A chatbot that takes questions and books calls." },
  { title: "Leads followed up", text: "Messages and reminders sent on their own." },
  { title: "Less manual work", text: "Repetitive jobs handled, with your team in control." },
];

const INCLUDED = [
  { title: "AI chatbots", text: "Assistants for your website that answer questions, take enquiries and book calls." },
  { title: "AI agents", text: "Software that carries out multi-step tasks, with your team approving what matters." },
  { title: "Workflow automation", text: "Follow-ups, data entry and reminders that happen on their own." },
  { title: "Connected systems", text: "Your website, customer list, email and other tools sharing the same information." },
  { title: "Dashboards", text: "One clear view of enquiries, work in progress and what needs attention." },
  { title: "AI roadmap", text: "A plain plan showing where AI will save you time first, and where it will not." },
];

const STEPS = [
  { title: "Assess", text: "We look at where your team loses time and pick the best task to start with." },
  { title: "Design", text: "We plan how it will work, what data it needs and when a person steps in." },
  { title: "Build", text: "We build it, connect your tools and test it with your real questions." },
  { title: "Improve", text: "We watch how it performs, fix what it gets wrong and add the next task." },
];

const SERVICE = serviceSchema({
  name: "AI solutions and automation",
  path: "/services/ai-automation",
  description: "AI chatbots, AI agents, workflow automation, systems integration and dashboards.",
  includes: INCLUDED.map((i) => i.title),
});

export default function AiAutomationPage() {
  return (
    <PageShell schema={[SERVICE, breadcrumbSchema(CRUMBS), faqSchema(AI_FAQS)]}>
      <PageHero
        highlights={HIGHLIGHTS}
        eyebrow="AI & automation · London, Ontario"
        title="Let AI handle the busywork"
        intro="We set up AI that answers customers, follows up on leads and does the repetitive jobs, so your team can get on with the real work."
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
          <h2 className="av-eyebrow">What does an AI automation agency do?</h2>
          <p className="av-answer">
            <strong>An AI automation agency sets up AI to do repetitive work in your business for you.</strong> Aivate
            Technologies, based in London, Ontario, builds chatbots, AI agents and automated workflows, and connects them
            to the tools your team already uses.
          </p>
        </div>
      </section>

      <section className="av-section av-cloud">
        <div className="av-container">
          <SectionHead eyebrow="Where AI helps" title="What should AI take off your plate?" align="center" />
          <AiTasks />
        </div>
      </section>

      <section className="av-section av-dark av-deep" id="included">
        <div className="av-container">
          <SplitHead
            eyebrow="What's included"
            title="AI that fits how you work"
            intro="We start with one task that costs you time, prove it works, then build from there. People stay in charge of the decisions."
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
            <TextLink href="/products">Ready-made AI products</TextLink>
            <TextLink href="/services/web-development">Web design and development</TextLink>
            <TextLink href="/responsible-ai">How we use AI responsibly</TextLink>
          </div>
        </div>
      </section>

      <section className="av-section av-cloud">
        <div className="av-container av-faq-layout">
          <SectionHead eyebrow="FAQ" title="AI questions, answered" />
          <FaqList faqs={AI_FAQS} />
        </div>
      </section>

      <CtaBand title="Ready to save some time" text="Tell us which task eats your week. We'll reply within one business day with where to start." />
    </PageShell>
  );
}
