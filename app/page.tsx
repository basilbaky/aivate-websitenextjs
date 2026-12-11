import PageShell from "@/components/PageShell";
import { ChallengeVisual, OneTeamVisual } from "@/components/PanelVisuals";
import { ProcessSteps } from "@/components/ProcessSteps";
import { RotatingWord } from "@/components/RotatingWord";
import {
  Button,
  ClientLogos,
  CtaBand,
  FaqList,
  Marquee,
  ProductRows,
  SectionHead,
  ServiceCard,
  SplitHead,
  SplitPanel,
  ReelStrip,
  Stat,
  TextLink,
} from "@/components/ui";
import { PLATFORMS, PRODUCTS, REELS, SERVICES } from "@/lib/catalog";
import { HOME_FAQS } from "@/lib/faqs";
import { faqSchema, pageMetadata, reelVideosSchema, serviceListSchema } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
    title: "SEO & Digital Marketing Agency in London, Ontario",
    description:
      "SEO & digital marketing agency in London, Ontario. Aivate combines web design, SEO, AI search optimization (AEO), paid ads and AI automation. Book a free call.",
    path: "/",
    keywords: [
      "SEO agency London Ontario",
      "digital marketing agency London Ontario",
      "web design London Ontario",
      "marketing agency",
      "digital marketing agency",
      "answer engine optimization",
      "AI marketing agency",
      "advertising agency",
      "Google Ads agency",
      "web design agency",
      "AI-driven agency",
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
  title: { absolute: "SEO & Digital Marketing Agency in London, Ontario | Aivate" },
};

export default function HomePage() {
  return (
    <PageShell schema={[serviceListSchema(SERVICES), reelVideosSchema(REELS), faqSchema(HOME_FAQS)]}>
      {/* Hero: says we are an agency that uses AI (not an AI product), then the outcome and services */}
      <section className="av-hero">
        <div className="av-container">
          <p className="av-eyebrow av-hero-eyebrow">
            <span>SEO · AEO · Web design · Paid ads · AI automation</span>{" "}
            <span>
              <span aria-hidden="true" className="av-eyebrow-sep">
                |{" "}
              </span>
              London, Ontario
            </span>
          </p>
          <h1 className="av-display">
            Your <span className="av-accent">AI-driven</span>{" "}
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
            <strong>More customers, less busywork.</strong> Aivate helps businesses across Canada, India and the
            Middle&nbsp;East rank higher on Google, get recommended in AI&nbsp;search and win more leads through web
            design, SEO, paid ads and AI&nbsp;automation.
          </p>
          <div className="av-actions">
            <Button href="/contact">Book a free strategy call</Button>
            <Button href="/services" variant="ghost">
              Explore services
            </Button>
          </div>
        </div>
      </section>

      {/* AI products */}
      <section className="av-section av-product-section">
        <div className="av-container">
          <SectionHead eyebrow="AI products" title="AI products from CloudNate, delivered by Aivate" align="center" />
          <ProductRows products={PRODUCTS} />
        </div>
      </section>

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

      {/* Platforms we work on: split head over a strip of monochrome platform marks */}
      <section className="av-dark av-platforms">
        <div className="av-container">
          <SplitHead
            eyebrow="Our platforms"
            title="Built on the platforms your business runs on"
            intro="We build, advertise and automate on the world's leading platforms, including Google, Meta, OpenAI, AWS, Shopify and HubSpot."
          />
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
          <strong>Aivate Technologies</strong> is an AI-driven growth agency headquartered in London,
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

      {/* Success stories: client reels as tilted video cards gliding in one row, three short notes under them */}
      <section className="av-section av-reels-section">
        <div className="av-container">
          <SectionHead
            eyebrow="Success stories"
            title="How growing brands stand out with Aivate"
            intro="Short-form video for our clients' Instagram, Facebook and paid social campaigns."
            align="center"
          />
        </div>
        <ReelStrip />
        <div className="av-container">
          <ul className="av-reel-notes">
            <li>
              <span className="av-eyebrow">Social media</span>
              <h3>Reels built for the first two seconds</h3>
            </li>
            <li>
              <span className="av-eyebrow">Paid ads</span>
              <h3>Creative ready for Meta and Google Ads</h3>
            </li>
            <li>
              <span className="av-eyebrow">Every industry</span>
              <h3>Restaurants, retail, trades and education</h3>
            </li>
          </ul>
          <div className="av-actions av-justify-center av-mt">
            <Button href="/portfolio">View all work</Button>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="av-section av-cloud">
        <div className="av-container">
          <SectionHead eyebrow="How we work" title="From first call to measurable growth" align="center" />
          <ProcessSteps />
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
            <Stat value="500+" label="Projects delivered" />
            <Stat value="100+" label="Cloud certifications" />
            <Stat value="6" label="Cities served across 3 regions" />
            <Stat value="7" label="AI products with our partner CloudNate" />
          </div>
        </div>
      </section>

      {/* Trust: client logos */}
      <section className="av-section">
        <div className="av-container">
          <h2
            className="av-display sm av-center"
            style={{ maxWidth: "20ch", marginInline: "auto", marginBottom: "clamp(40px,5vw,64px)" }}
          >
            The agency behind growing brands
          </h2>
        </div>
        <ClientLogos />
        <div className="av-container">
          <div className="av-actions av-justify-center av-mt">
            <Button href="/contact">Book a call</Button>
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
