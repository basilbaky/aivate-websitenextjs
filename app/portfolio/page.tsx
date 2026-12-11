import PageShell from "@/components/PageShell";
import { BrandGrid, CLIENTS, ClientTable, featuredSlugs, FeaturedProjects, HeroStack, HeroStats, SiteGrid } from "@/components/Portfolio";
import { Button, CtaBand, FaqList, SectionHead, SplitHead, TextLink } from "@/components/ui";
import { WEBSITES, WORK } from "@/lib/catalog";
import { WORK_FAQS } from "@/lib/faqs";
import { breadcrumbSchema, faqSchema, pageMetadata, websiteListSchema, workListSchema } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Work: Website Design & Branding Portfolio",
  description:
    "See live websites and brands by Aivate Technologies, a web design agency in London, Ontario: online stores, restaurants, auto detailing, renovation and more.",
  path: "/portfolio",
  keywords: ["website design portfolio", "web design London Ontario", "e-commerce website portfolio", "branding portfolio", "logo and brand identity", "Aivate projects"],
});

const OTHER_SITES = WEBSITES.filter((w) => !w.work || !featuredSlugs.includes(w.work));
const OTHER_WORK = WORK.filter((w) => !featuredSlugs.includes(w.slug));

export default function WorkPage() {
  return (
    <PageShell
      schema={[
        breadcrumbSchema([{ name: "Our Work", path: "/portfolio" }]),
        websiteListSchema(WEBSITES),
        workListSchema(WORK),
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
                { value: "500+", label: "Projects delivered", icon: "check" },
              ]}
            />
            <h1 className="av-display">Web design portfolio</h1>
            <p className="av-lead">Websites, online stores and brands by Aivate Technologies in London, Ontario.</p>
            <div className="av-actions">
              <Button href="/contact">Book a free call</Button>
              <Button href="#featured" variant="ghost">
                See the projects
              </Button>
            </div>
          </div>
          <HeroStack />
        </div>
      </section>

      <section className="av-section" id="featured">
        <div className="av-container">
          <SplitHead
            eyebrow="Featured projects"
            title="Brand and website, built together"
            intro="Four businesses where we carried one identity from the logo and packaging through to the website customers use."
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

      <section className="av-section" id="branding">
        <div className="av-container">
          <SplitHead
            eyebrow="Branding & social"
            title="Brands customers recognise"
            intro="Logos, packaging, print, signage, vehicle graphics and social content."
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
