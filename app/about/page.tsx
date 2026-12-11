import PageShell from "@/components/PageShell";
import {
  Button,
  CtaBand,
  FaqList,
  Features,
  Marquee,
  PageHero,
  ProductRows,
  SectionHead,
  ServiceCard,
  SplitHead,
  SplitPanel,
  Stat,
} from "@/components/ui";
import { PLATFORMS, PRODUCTS, SERVICES } from "@/lib/catalog";
import { GENERAL_FAQS } from "@/lib/faqs";
import { aboutPageSchema, breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Us: Technology & Digital Growth Company",
  description:
    "Meet Aivate Technologies: an AI-driven growth agency in London, Ontario and Kochi, India. We use AI to deliver websites, SEO, paid ads, automation, cloud and ERP solutions that help businesses grow.",
  path: "/about",
  keywords: ["about Aivate Technologies", "technology company London Ontario", "IT company Kochi", "digital agency Canada India"],
});

const VALUES = [
  {
    title: "Clarity over jargon",
    text: "We explain what we will build, why, what it costs and how we will measure it, in plain language, before any work starts.",
  },
  {
    title: "Craft in every detail",
    text: "Fast pages, clean code, accessible design and on-brand creative. The details customers notice and search engines reward.",
  },
  {
    title: "Ownership, end to end",
    text: "One accountable team from strategy to launch and beyond. We stay to measure, support and improve what we deliver.",
  },
  {
    title: "Secure by default",
    text: "Security, privacy and governance are designed in from day one across websites, cloud platforms, ERP and AI systems.",
  },
];

const HOW = [
  { title: "Strategy first", text: "Every engagement starts with your business goals, customers and numbers, not with a template or a tool." },
  { title: "Small senior teams", text: "You work directly with the strategists, designers and engineers doing the work, with no hand-offs to juniors." },
  { title: "Short sprints, visible progress", text: "Work ships in one-to-two-week sprints with demos, so you see progress and steer early." },
  { title: "Measured after launch", text: "Monthly reporting on traffic, leads, rankings, uptime and cost shows exactly what changed." },
];

const COUNTRY: Record<string, string> = {
  "London (ON)": "Canada · HQ",
  Toronto: "Canada",
  Dubai: "United Arab Emirates",
  Doha: "Qatar",
  Kochi: "India · Delivery centre",
  Bengaluru: "India",
};

const ABOUT_FAQS = GENERAL_FAQS.filter((f) =>
  [
    "What does Aivate Technologies do?",
    "Where is Aivate Technologies located?",
    "Do you work with small businesses and startups?",
    "Can you build a custom AI solution for my business?",
  ].includes(f.q),
);

export default function AboutPage() {
  return (
    <PageShell schema={[aboutPageSchema(), breadcrumbSchema([{ name: "About", path: "/about" }]), faqSchema(ABOUT_FAQS)]}>
      <PageHero
        eyebrow="About Aivate"
        title="We help businesses grow with technology that works"
        intro="Aivate Technologies brings creative, digital, AI and cloud expertise together in one team, so growing businesses get one partner for everything from their first website to their AI roadmap."
        crumbs={[{ name: "About", path: "/about" }]}
      >
        <div className="av-actions">
          <Button href="/contact">Work with us</Button>
          <Button href="/portfolio" variant="ghost">
            See our work
          </Button>
        </div>
      </PageHero>

      {/* Story */}
      <SplitPanel
        tone="sky"
        eyebrow="Our story"
        title="Built to end the agency patchwork"
        image="/images/photos/team-meeting.webp"
        imageAlt="Aivate strategists and engineers planning a client project together"
      >
        <div className="av-prose">
          <p>
            Growing businesses were paying several vendors (a web designer, a marketing freelancer, an IT provider, a
            cloud consultant) and still had no one who saw the whole picture. Projects stalled between them, and
            nobody owned the result.
          </p>
          <p>
            So we built one team that does it all, properly: AI automation, websites, SEO, paid ads and social media, cloud and ERP, and AI products
            from our partner CloudNate, all under one strategy and one point of contact. Our headquarters is in London, Ontario, and
            our delivery centre is in Kochi, Kerala.
          </p>
        </div>
      </SplitPanel>

      {/* Numbers */}
      <section className="av-section">
        <div className="av-container">
          <div className="av-stats">
            <Stat value="500+" label="Projects delivered" />
            <Stat value="100+" label="Cloud certifications" />
            <Stat value="2" label="Offices: Canada and India" />
            <Stat value="7" label="AI products with our partner CloudNate" />
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="av-section av-cloud">
        <div className="av-container">
          <SectionHead eyebrow="Purpose" title="What drives us" />
          <div className="av-grid-2" style={{ gap: 16 }}>
            <div className="av-card tinted">
              <p className="av-eyebrow">Our mission</p>
              <p className="av-answer" style={{ fontSize: "clamp(1.3rem,2vw,1.7rem)" }}>
                To make modern technology (websites, search, cloud, ERP and AI) accessible and genuinely useful for every
                growing business, delivered with the care of a partner rather than a vendor.
              </p>
            </div>
            <div className="av-card tinted aqua">
              <p className="av-eyebrow">Our vision</p>
              <p className="av-answer" style={{ fontSize: "clamp(1.3rem,2vw,1.7rem)" }}>
                A world where any business, whatever its size, can compete on equal footing because it has the right
                digital foundations and intelligent tools working for it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="av-section">
        <div className="av-container">
          <SplitHead
            eyebrow="Our values"
            title="How we show up for every client"
            intro="Four principles guide every project, from a five-page website to a multi-country cloud migration."
          />
          <Features items={VALUES} />
        </div>
      </section>

      {/* How we work */}
      <SplitPanel
        tone="aqua"
        reverse
        eyebrow="How we work"
        title="A partnership model built around results"
        image="/images/photos/office-laptop.webp"
        imageAlt="Aivate specialist reviewing a client's monthly growth report"
      >
        <Features items={HOW} cols={2} />
      </SplitPanel>

      {/* Services */}
      <section className="av-section">
        <div className="av-container">
          <SplitHead
            eyebrow="What we do"
            title="Six services, one team"
            intro="Every capability shares the same strategy, data and reporting, so your website, marketing and systems work together."
          />
          <div className="av-grid-3">
            {SERVICES.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="av-section av-product-section">
        <div className="av-container">
          <SplitHead
            eyebrow="Our partnership"
            title="Seven AI products, with CloudNate"
            intro="We partner with CloudNate to bring their AI products to our clients, alongside our own strategy and delivery team."
          />
          <ProductRows products={PRODUCTS} />
        </div>
      </section>

      {/* Global presence */}
      <section className="av-section av-dark">
        <div className="av-container">
          <SplitHead
            eyebrow="Global presence"
            title="Local teams. International standards"
            intro="With offices in Canada and India and clients across the Middle East, we work in your time zone and to your market's compliance requirements."
          />
          <ul className="av-locations">
            {SITE.regions.map((r) => (
              <li key={r}>
                <strong>{r}</strong>
                <span>{COUNTRY[r]}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="av-mt">
          <Marquee items={PLATFORMS} label="Technology we work with" />
        </div>
      </section>

      {/* FAQ */}
      <section className="av-section">
        <div className="av-container av-faq-layout">
          <SectionHead eyebrow="FAQ" title="About Aivate, answered" />
          <FaqList faqs={ABOUT_FAQS} />
        </div>
      </section>

      <CtaBand title="Let's talk about your next stage of growth" />
    </PageShell>
  );
}
