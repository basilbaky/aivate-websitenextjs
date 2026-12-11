import { AdChannels } from "@/components/AdChannels";
import PageShell from "@/components/PageShell";
import { Button, CtaBand, FaqList, Features, PageHero, ReelStrip, SectionHead, SplitHead, TextLink } from "@/components/ui";
import { ADS_FAQS } from "@/lib/faqs";
import { breadcrumbSchema, faqSchema, pageMetadata, serviceSchema } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Advertising & Social Media Agency, London Ontario",
  description:
    "Advertising and social media agency in London, Ontario: Google Ads, Meta, LinkedIn and TikTok ads, social content and reels, with cost per lead reporting.",
  path: "/services/paid-ads-social-media",
  keywords: ["advertising agency London Ontario", "Google Ads agency", "social media agency", "PPC management", "Meta ads agency", "Facebook ads agency", "Instagram ads", "LinkedIn ads", "TikTok ads", "social media marketing agency"],
});

const CRUMBS = [
  { name: "Services", path: "/services" },
  { name: "Paid Ads & Social Media", path: "/services/paid-ads-social-media" },
];

const HIGHLIGHTS = [
  { title: "Ads that reach buyers", text: "Google, Facebook, Instagram, LinkedIn and TikTok." },
  { title: "Content that keeps you seen", text: "Social posts and short video reels." },
  { title: "Clear numbers", text: "Cost per lead, reported every month." },
];

const INCLUDED = [
  { title: "Google Ads", text: "Search, Performance Max, Display and YouTube campaigns, managed and tuned." },
  { title: "Social ads", text: "Facebook, Instagram, LinkedIn and TikTok campaigns aimed at the right people." },
  { title: "Social media content", text: "Posts planned and designed to keep your audience interested." },
  { title: "Video reels", text: "Short videos that show your business and stop people scrolling." },
  { title: "Conversion tracking", text: "We set up tracking, so you know which ads bring calls, forms and sales." },
  { title: "Monthly report", text: "Cost per lead and return on ad spend in plain language, with what we do next." },
];

const STEPS = [
  { title: "Plan", text: "We agree your goal, your audience and a budget that suits your market." },
  { title: "Create", text: "We write the ads, design the visuals and set up tracking." },
  { title: "Launch", text: "Campaigns go live, and we watch them closely from the start." },
  { title: "Improve", text: "We move spend to what brings the most leads and report every month." },
];

const SERVICE = serviceSchema({
  name: "Paid advertising and social media marketing",
  path: "/services/paid-ads-social-media",
  description: "Google Ads, Meta, LinkedIn and TikTok advertising, social media content and video reels.",
  includes: INCLUDED.map((i) => i.title),
});

export default function PaidAdsSocialPage() {
  return (
    <PageShell schema={[SERVICE, breadcrumbSchema(CRUMBS), faqSchema(ADS_FAQS)]}>
      <PageHero
        highlights={HIGHLIGHTS}
        eyebrow="Paid ads & social media · London, Ontario"
        title="Ads and social that bring in leads"
        intro="We run your ads and your social media together, and show you what each dollar brought back."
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
          <h2 className="av-eyebrow">What does an advertising agency do?</h2>
          <p className="av-answer">
            <strong>An advertising agency plans, creates and manages your ads so the right people see them.</strong>{" "}
            Aivate Technologies, based in London, Ontario, runs Google Ads and Facebook, Instagram, LinkedIn and TikTok
            ads, creates social media content and reels, and reports cost per lead every month.
          </p>
        </div>
      </section>

      <section className="av-section av-cloud">
        <div className="av-container">
          <SectionHead eyebrow="Paid ads" title="Where should your ads run?" align="center" />
          <AdChannels />
        </div>
      </section>

      <section className="av-section">
        <div className="av-container">
          <SectionHead eyebrow="Social media" title="Reels we've made for clients" align="center" />
        </div>
        <div style={{ marginTop: 48 }}>
          <ReelStrip />
        </div>
      </section>

      <section className="av-section av-dark av-deep" id="included">
        <div className="av-container">
          <SplitHead
            eyebrow="What's included"
            title="Paid and social, handled together"
            intro="One team runs the ads and the content, so your message matches wherever people see it."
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
            <TextLink href="/services/web-development">Web design and development</TextLink>
          </div>
        </div>
      </section>

      <section className="av-section av-cloud">
        <div className="av-container av-faq-layout">
          <SectionHead eyebrow="FAQ" title="Advertising questions, answered" />
          <FaqList faqs={ADS_FAQS} />
        </div>
      </section>

      <CtaBand title="Ready for more leads" text="Tell us who you want to reach. We'll reply within one business day with where to start." />
    </PageShell>
  );
}
