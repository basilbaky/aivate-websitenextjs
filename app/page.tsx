import PageShell from "@/components/PageShell";
import { ChallengeVisual, OneTeamVisual } from "@/components/PanelVisuals";
import { RotatingWord } from "@/components/RotatingWord";
import {
  Button,
  ClientLogos,
  CtaBand,
  FaqList,
  Features,
  Marquee,
  ProductRows,
  SectionHead,
  ServiceCard,
  SplitHead,
  SplitPanel,
  Stat,
  TextLink,
  WorkCard,
} from "@/components/ui";
import { PLATFORMS, PRODUCTS, SERVICES, WORK } from "@/lib/catalog";
import { HOME_FAQS } from "@/lib/faqs";
import { faqSchema, pageMetadata, serviceListSchema } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
    title: "AI-Powered Marketing Agency: Advertising, SEO, Social Media & Web Design",
    description:
      "Aivate Technologies is an AI-powered marketing agency for web design, SEO, advertising, social media and AI automation in Canada, India and the Middle East.",
    path: "/",
    keywords: [
      "marketing agency",
      "digital marketing agency",
      "AI marketing agency",
      "advertising agency",
      "Google Ads agency",
      "web design agency",
      "AI-powered agency",
      "AI automation agency",
      "AI solutions company",
      "web development company",
      "Google Ads management",
      "Meta ads agency",
      "SEO services",
      "cloud services",
      "ERP implementation",
      "London Ontario",
      "Kochi",
    ],
  }),
  // The home page uses the full title, without the "| Aivate Technologies" suffix.
  title: { absolute: "Aivate Technologies | AI-Powered Growth Agency" },
};

const STEPS = [
  { label: "01 · Discover", title: "A free strategy call", text: "We learn your goals, customers, systems and budget, and tell you honestly where to start." },
  { label: "02 · Plan", title: "A fixed-scope proposal", text: "Clear deliverables, timeline, price and the metrics we will move. No surprises." },
  { label: "03 · Build", title: "Short, visible sprints", text: "Design, development and campaigns ship in one-to-two-week sprints with your feedback built in." },
  { label: "04 · Grow", title: "Measured every month", text: "Ongoing SEO, paid ads, support and optimisation, with a monthly report on what changed." },
];

export default function HomePage() {
  return (
    <PageShell schema={[serviceListSchema(SERVICES), faqSchema(HOME_FAQS)]}>
      {/* Hero: says we are an agency that uses AI (not an AI product), then the outcome and services */}
      <section className="av-hero">
        <div className="av-container">
          <p className="av-eyebrow">AI · Web · SEO · Paid ads · Cloud</p>
          <h1 className="av-display">
            Your <span className="av-accent">AI-powered</span>{" "}
            <RotatingWord
              after="agency"
              words={[
                // em = rendered width at the H1 font (see RotatingWord). Order chosen by the client.
                { text: "marketing", em: 5.291 },
                { text: "growth", em: 4.096 },
                { text: "advertising", em: 5.882 },
                { text: "SEO", em: 1.811 },
                { text: "social media", em: 6.304 },
                { text: "web dev", em: 4.027 },
                { text: "web design", em: 5.592 },
                { text: "creative", em: 4.212 },
                { text: "branding", em: 4.723 },
                { text: "automation", em: 6.059 },
              ]}
            />
          </h1>
          <p className="av-lead">
            <strong>More customers, less busywork.</strong> We bring web design, SEO and AI&nbsp;search,
            advertising, social media marketing and AI&nbsp;automation together in one digital marketing strategy
            built for growth.
          </p>
          <div className="av-actions">
            <Button href="/contact">Book a free strategy call</Button>
            <Button href="/services" variant="ghost">
              Explore services
            </Button>
          </div>
        </div>
      </section>

      {/* Trust: client logos + platforms */}
      <section className="av-section">
        <div className="av-container">
          <h2
            className="av-display sm av-center"
            style={{ maxWidth: "20ch", marginInline: "auto", marginBottom: "clamp(40px,5vw,64px)" }}
          >
            Trusted by growing brands in Canada, India &amp; the Middle East
          </h2>
          <ClientLogos />
          <div className="av-actions av-justify-center av-mt">
            <Button href="/contact">Book a call</Button>
          </div>
        </div>
        <div className="av-mt">
          <Marquee items={PLATFORMS} label="Platforms we build on" />
        </div>
      </section>

      {/* The challenge (answer-engine friendly definition) */}
      <SplitPanel
        tone="mist"
        eyebrow="The challenge"
        title="Your customers search, scroll and ask AI before they ever call you"
        visual={<ChallengeVisual />}
      >
        <p>
          <strong>Aivate Technologies</strong> is an AI-powered growth agency headquartered in London,
          Ontario, with a delivery centre in Kochi, India. We make sure that when people look for what you offer on
          Google, social media or AI assistants like ChatGPT, they find you, trust you and get in touch.
        </p>
      </SplitPanel>

      {/* One team */}
      <SplitPanel
        tone="dark"
        reverse
        eyebrow="One team"
        title="AI, website, paid ads and cloud, finally working together"
        visual={<OneTeamVisual />}
      >
        <p>
          Most businesses juggle a web agency, a marketing freelancer, an IT vendor and a cloud consultant. Aivate
          replaces that patchwork with one accountable team, one strategy and one monthly report.
        </p>
        <div className="av-actions">
          <Button href="/about" variant="light">About Aivate</Button>
        </div>
      </SplitPanel>

      {/* Services */}
      <section className="av-section">
        <div className="av-container">
          <SplitHead
            eyebrow="Services"
            title="Everything you need to launch, grow and scale"
            intro="Pick a single service or combine them into one growth programme: the same team, strategy and reporting across all of it."
          />
          <div className="av-grid-3">
            {SERVICES.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Success stories: bold colour block */}
      <section className="av-section av-blue">
        <div className="av-container">
          <SectionHead eyebrow="Success stories" title="Brands we've helped stand out" align="center" />
          <div className="av-work-grid">
            {WORK.slice(0, 3).map((w) => (
              <WorkCard key={w.slug} work={w} />
            ))}
          </div>
          <div className="av-actions av-justify-center av-mt">
            <Button href="/project" variant="light">
              View all work
            </Button>
          </div>
        </div>
      </section>

      {/* AI products */}
      <section className="av-section">
        <div className="av-container">
          <SplitHead
            eyebrow="AI products"
            title="Our own AI products, ready to deploy"
            intro="We don't only consult on AI, we ship it. Seven products built by our team solve real operational problems and adapt to your data."
          />
          <ProductRows products={PRODUCTS} />
        </div>
      </section>

      {/* Process */}
      <section className="av-section av-white">
        <div className="av-container">
          <SectionHead eyebrow="How we work" title="From first call to measurable growth" align="center" />
          <Features items={STEPS} />
        </div>
      </section>

      {/* Numbers */}
      <section className="av-section av-dark">
        <div className="av-container">
          <SplitHead
            eyebrow="Why Aivate"
            title="Senior people. Smart systems. Measurable growth"
            intro="Strategy led from Canada, engineering from our Kochi delivery centre: senior thinking at a sensible cost, across time zones."
          />
          <div className="av-stats">
            <Stat value="2,000+" label="Projects delivered" />
            <Stat value="100+" label="Cloud certifications" />
            <Stat value="6" label="Cities served across 3 regions" />
            <Stat value="7" label="AI products built in-house" />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="av-section">
        <div className="av-container av-faq-layout">
          <div className="av-head">
            <p className="av-eyebrow">FAQ</p>
            <h2 className="av-h2">Questions, answered</h2>
            <TextLink href="/faq">All questions</TextLink>
          </div>
          <FaqList faqs={HOME_FAQS} />
        </div>
      </section>

      <CtaBand />
    </PageShell>
  );
}
