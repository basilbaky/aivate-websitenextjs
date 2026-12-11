import PageShell from "@/components/PageShell";
import { BrandGrid, CLIENTS, ClientTable, featuredSites, FeaturedProjects, HeroStack, HeroStats, LogoGrid, SiteGrid } from "@/components/Portfolio";
import { Button, CtaBand, FaqList, ReelStrip, SectionHead, SplitHead, TextLink } from "@/components/ui";
import { REELS, WEBSITES, WORK } from "@/lib/catalog";
import { WORK_FAQS } from "@/lib/faqs";
import { breadcrumbSchema, faqSchema, pageMetadata, reelVideosSchema, websiteListSchema, workListSchema } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Work: Website Design & Branding Portfolio",
  description:
    "See live websites and brands by Aivate Technologies, a web design agency in London, Ontario: online stores, restaurants, auto detailing, renovation and more.",
  path: "/portfolio",
  keywords: ["website design portfolio", "web design London Ontario", "e-commerce website portfolio", "branding portfolio", "logo and brand identity", "Aivate projects"],
});

const OTHER_SITES = WEBSITES.filter((w) => !featuredSites.includes(w));
const OTHER_WORK = WORK.filter((w) => !featuredSites.some((s) => s.work === w.slug));

const JUMPS = [
  { href: "#featured", label: "Websites" },
  { href: "#reels", label: "Social media reels" },
  { href: "#logos", label: "Logo design" },
  { href: "#branding", label: "Graphic design" },
  { href: "#clients", label: "All clients" },
];

export default function WorkPage() {
  return (
    <PageShell
      schema={[
        breadcrumbSchema([{ name: "Our Work", path: "/portfolio" }]),
        websiteListSchema(WEBSITES),
        workListSchema(WORK),
        reelVideosSchema(REELS),
        faqSchema(WORK_FAQS),
      ]}
    >
      <section className="av-dark av-pf-hero">
        <div className="av-container av-pf-hero-grid">
          <div>
            <nav aria-label="Breadcrumb" className="av-crumbs">
              <ol>
                <li>
                  <a href="/">Home</a>
                </li>
                <li>
                  <span aria-current="page">Our Work</span>
                </li>
              </ol>
            </nav>
            <HeroStats
              items={[
                { value: String(WEBSITES.length), label: "Live websites", icon: "globe" },
                { value: String(CLIENTS.length), label: "Client brands", icon: "star" },
                { value: "100+", label: "Projects delivered", icon: "check" },
              ]}
            />
            <h1 className="av-display">Web design portfolio</h1>
            <p className="av-lead">Websites, logos, graphic design and social media reels by Aivate Technologies in London, Ontario.</p>
            <nav aria-label="Types of work" className="av-pf-jumps">
              <ul>
                {JUMPS.map((j) => (
                  <li key={j.href}>
                    <a href={j.href}>
                      {j.label} <span aria-hidden="true">↓</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="av-actions">
              <Button href="/contact">Book a free call</Button>
            </div>
          </div>
          <HeroStack />
        </div>
      </section>

      <section className="av-section" id="featured">
        <div className="av-container">
          <SplitHead
            eyebrow="Featured projects"
            title="Websites built around each business"
            intro="Leadership coaching, craft spirits, a restaurant and an online scrubs store, each with a live website you can visit."
          />
          <FeaturedProjects />
        </div>
      </section>

      <section className="av-section av-cloud" id="websites">
        <div className="av-container">
          <SplitHead
            eyebrow="Websites"
            title="More websites we've built"
            intro="Service businesses, online stores and professional firms. Select any one to open the live site."
          />
          <SiteGrid sites={OTHER_SITES} />
        </div>
      </section>

      <section className="av-section" id="reels">
        <div className="av-container">
          <SectionHead eyebrow="Social media" title="Reels we've made for clients" align="center" />
        </div>
        <div style={{ marginTop: 48 }}>
          <ReelStrip />
        </div>
      </section>

      <section className="av-section av-cloud" id="logos">
        <div className="av-container">
          <SplitHead eyebrow="Logo design" title="Logos and identities" intro="Marks designed to work on a shopfront, a package, a van and a phone screen." />
          <LogoGrid />
        </div>
      </section>

      <section className="av-section" id="branding">
        <div className="av-container">
          <SplitHead
            eyebrow="Graphic design"
            title="Brands customers recognise"
            intro="Packaging, print, stationery, signage and vehicle graphics."
          />
          <BrandGrid work={OTHER_WORK} />
        </div>
      </section>

      <section className="av-section av-cloud" id="clients">
        <div className="av-container">
          <SectionHead eyebrow="At a glance" title="Who we've worked with" />
          <ClientTable />
          <div className="av-pf-links">
            <TextLink href="/services/web-development">Website design & development</TextLink>
            <TextLink href="/services/seo">SEO, AEO & GEO</TextLink>
            <TextLink href="/services/paid-ads-social-media">Paid ads & social media</TextLink>
          </div>
        </div>
      </section>

      <section className="av-section">
        <div className="av-container">
          <SectionHead eyebrow="FAQ" title="Questions about our work" />
          <FaqList faqs={WORK_FAQS} />
        </div>
      </section>

      <CtaBand title="Your business could be next" />
    </PageShell>
  );
}
