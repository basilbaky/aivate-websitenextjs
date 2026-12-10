import PageShell from "@/components/PageShell";
import { CtaBand, Features, PageHero, SplitHead, WorkCard } from "@/components/ui";
import { WORK } from "@/lib/catalog";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Work: Branding, Website & Digital Marketing Projects",
  description:
    "See Aivate Technologies projects: brand identities, websites, packaging and signage for 14 clients in retail, hospitality, automotive, finance and education.",
  path: "/project",
  keywords: ["branding portfolio", "website design portfolio", "logo and brand identity", "Aivate projects"],
});

const DELIVER = [
  { title: "Brand identity", text: "Logos, colour, typography and brand guidelines that make a business recognisable." },
  { title: "Packaging & print", text: "Packaging, menus, stationery and signage that carry the brand into the real world." },
  { title: "Websites & e-commerce", text: "Fast, search-ready websites and online stores that turn the brand into sales." },
  { title: "Campaigns & social", text: "Launch campaigns and social content that put the new brand in front of customers." },
];

export default function WorkPage() {
  return (
    <PageShell schema={[breadcrumbSchema([{ name: "Our Work", path: "/project" }])]}>
      <PageHero
        eyebrow="Our work"
        title="Brands built to be remembered"
        intro="From identity and packaging to signage and websites, what we've created for 14 clients in retail, hospitality, automotive, finance, education and manufacturing."
        crumbs={[{ name: "Our Work", path: "/project" }]}
      />

      <section className="av-section av-blue">
        <div className="av-container">
          <div className="av-work-grid">
            {WORK.map((w) => (
              <WorkCard key={w.slug} work={w} />
            ))}
          </div>
        </div>
      </section>

      <section className="av-section">
        <div className="av-container">
          <SplitHead
            eyebrow="What we deliver"
            title="Creative that does a job"
            intro="Every project starts with a business goal (more footfall, more enquiries, a premium price point), and the creative is designed to deliver it."
          />
          <Features items={DELIVER} />
        </div>
      </section>

      <CtaBand title="Your brand could be next" />
    </PageShell>
  );
}
