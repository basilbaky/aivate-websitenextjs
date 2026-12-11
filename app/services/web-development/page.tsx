import PageShell from "@/components/PageShell";
import { WebExamples } from "@/components/WebExamples";
import { Button, CtaBand, FaqList, Features, PageHero, SectionHead, SplitHead, TextLink } from "@/components/ui";
import { WEBSITES } from "@/lib/catalog";
import { WEB_FAQS } from "@/lib/faqs";
import { breadcrumbSchema, faqSchema, pageMetadata, serviceSchema } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Web Design & Development Agency, London Ontario",
  description:
    "Web design agency in London, Ontario building fast, SEO-ready business websites and online stores on WordPress, Shopify, Webflow and Next.js. See live work.",
  path: "/services/web-development",
  keywords: ["web design agency", "web design London Ontario", "website design company", "web development services", "e-commerce website development", "Shopify developer", "WordPress development"],
});

const CRUMBS = [
  { name: "Services", path: "/services" },
  { name: "Web Development", path: "/services/web-development" },
];

const HIGHLIGHTS = [
  { title: "A design that fits your brand", text: "Made around what you sell." },
  { title: "Fast on every screen", text: "Easy to use on phones and computers." },
  { title: "Easy to update", text: "Change text, photos and products yourself." },
];

const INCLUDED = [
  { title: "Custom design", text: "A layout designed around your brand and what you sell, not a generic template." },
  { title: "Works on every screen", text: "Clear and easy to use on phones, tablets and desktops." },
  { title: "Easy to update", text: "Change text, photos and products yourself, without calling a developer." },
  { title: "Online selling", text: "Product pages, secure checkout and order management when you need them." },
  { title: "Ready for search", text: "Fast pages and clean structure, so Google and AI tools can read them." },
  { title: "Care after launch", text: "Updates and fixes, so the site stays secure and current." },
];

const STEPS = [
  { title: "Plan", text: "We agree your goals, pages and content, with a fixed-price proposal." },
  { title: "Design", text: "You see how it will look and ask for changes before we build." },
  { title: "Build", text: "We develop the site and test it on phones and computers." },
  { title: "Launch", text: "We put it live, show you how to update it and stay on hand." },
];

const SERVICE = serviceSchema({
  name: "Web design and development",
  path: "/services/web-development",
  description: "Design and development of business websites, online stores and booking websites.",
  includes: INCLUDED.map((i) => i.title),
});

export default function WebDevelopmentPage() {
  return (
    <PageShell schema={[SERVICE, breadcrumbSchema(CRUMBS), faqSchema(WEB_FAQS)]}>
      <PageHero
        highlights={HIGHLIGHTS}
        eyebrow="Web design & development · London, Ontario"
        title="Websites that win you customers"
        intro="We design and build fast, good-looking websites and online stores that are easy to run after launch."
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
          <h2 className="av-eyebrow">What does a web design agency do?</h2>
          <p className="av-answer">
            <strong>A web design agency plans, designs and builds your website, then helps you keep it running.</strong>{" "}
            Aivate Technologies, based in London, Ontario, builds business websites, online stores and booking websites
            on WordPress, Shopify, Webflow and Next.js, ready for Google from the first day.
          </p>
        </div>
      </section>

      <section className="av-section av-cloud">
        <div className="av-container">
          <SectionHead eyebrow="Live examples" title="What kind of website do you need?" align="center" />
          <WebExamples />
          <p style={{ textAlign: "center", marginTop: 32 }}>
            <TextLink href="/portfolio#websites">See all {WEBSITES.length} websites we&apos;ve built</TextLink>
          </p>
        </div>
      </section>

      <section className="av-section av-dark av-deep" id="included">
        <div className="av-container">
          <SplitHead
            eyebrow="What's included"
            title="Everything your website needs"
            intro="One team handles the design, the build and the care afterwards, so nothing falls between suppliers."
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
            <TextLink href="/services/seo">SEO services</TextLink>
            <TextLink href="/services/paid-ads-social-media">Google Ads and paid advertising</TextLink>
          </div>
        </div>
      </section>

      <section className="av-section av-cloud">
        <div className="av-container av-faq-layout">
          <SectionHead eyebrow="FAQ" title="Website questions, answered" />
          <FaqList faqs={WEB_FAQS} />
        </div>
      </section>

      <CtaBand title="Ready for a better website" text="Tell us about your business. We'll reply within one business day with where to start." />
    </PageShell>
  );
}
