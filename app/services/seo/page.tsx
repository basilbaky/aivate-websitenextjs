import PageShell from "@/components/PageShell";
import { SeoVisibility } from "@/components/SeoVisibility";
import { Button, CtaBand, FaqList, Features, PageHero, SectionHead, SplitHead, TextLink } from "@/components/ui";
import { SEO_FAQS } from "@/lib/faqs";
import { breadcrumbSchema, faqSchema, pageMetadata, serviceSchema } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "SEO Services in London, Ontario: Local, AEO & GEO",
  description:
    "SEO services in London, Ontario: technical SEO, local SEO, content and AI search optimisation (AEO and GEO) to get you found on Google, Maps and ChatGPT.",
  path: "/services/seo",
  keywords: ["SEO services", "SEO agency London Ontario", "local SEO", "technical SEO audit", "generative engine optimisation", "answer engine optimisation"],
});

const CRUMBS = [
  { name: "Services", path: "/services" },
  { name: "SEO", path: "/services/seo" },
];

const HIGHLIGHTS = [
  { title: "Higher on Google", text: "Show up when people search for what you sell." },
  { title: "Found on Maps", text: "A local listing that brings calls and visits." },
  { title: "Quoted by AI", text: "Clear answers that ChatGPT and Gemini can cite." },
];

const INCLUDED = [
  { title: "Technical SEO", text: "We fix speed, structure and anything stopping Google from reading your site." },
  { title: "Local SEO", text: "Your Google Business Profile, map listing and local pages, kept accurate and active." },
  { title: "Keywords and content", text: "Pages written around what your customers actually type." },
  { title: "AI search", text: "Clear answers and structured data, so AI tools can quote your business." },
  { title: "Links and trust", text: "Mentions and links from relevant sites that help your pages rank." },
  { title: "Monthly report", text: "Rankings, visits and leads in plain language, with what we do next." },
];

const STEPS = [
  { title: "Audit", text: "We check your site, your Google listing and your competitors." },
  { title: "Plan", text: "We pick the searches worth winning and the pages to work on first." },
  { title: "Improve", text: "We make the technical fixes, write the content and update your listing." },
  { title: "Report", text: "Each month you see what moved, and we agree what comes next." },
];

const SERVICE = serviceSchema({
  name: "SEO, AEO & GEO services",
  path: "/services/seo",
  description: "Technical SEO, local SEO, content, answer engine optimisation and generative engine optimisation.",
  includes: INCLUDED.map((i) => i.title),
});

export default function SeoPage() {
  return (
    <PageShell
      schema={[SERVICE, breadcrumbSchema(CRUMBS), faqSchema(SEO_FAQS)]}
    >
      <PageHero
        highlights={HIGHLIGHTS}
        eyebrow="SEO services · London, Ontario"
        title="SEO that gets you found"
        intro="We help your business show up on Google, on Maps and in AI answers, so more of the people already searching get in touch."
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
          <h2 className="av-eyebrow">What are SEO services?</h2>
          <p className="av-answer">
            <strong>SEO services help your website show up when people search for what you sell.</strong> Aivate
            Technologies, based in London, Ontario, handles technical SEO, local SEO and content for Google and Google
            Maps, plus AEO and GEO so AI tools like ChatGPT and Gemini can find and cite your business.
          </p>
        </div>
      </section>

      <section className="av-section av-cloud">
        <div className="av-container">
          <SectionHead eyebrow="Where you get found" title="Customers search in three places" align="center" />
          <SeoVisibility />
        </div>
      </section>

      <section className="av-section av-dark av-deep" id="included">
        <div className="av-container">
          <SplitHead
            eyebrow="What's included"
            title="Everything your search presence needs"
            intro="One team handles the technical work, the content and your local listing, and reports on all of it together."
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
            <TextLink href="/services/web-development">Web design and development</TextLink>
            <TextLink href="/services/paid-ads-social-media">Google Ads and paid advertising</TextLink>
          </div>
        </div>
      </section>

      <section className="av-section av-cloud">
        <div className="av-container av-faq-layout">
          <SectionHead eyebrow="FAQ" title="SEO questions, answered" />
          <FaqList faqs={SEO_FAQS} />
        </div>
      </section>

      <CtaBand title="Ready to be found" text="Tell us what you want to be found for. We'll reply within one business day with where to start." />
    </PageShell>
  );
}
