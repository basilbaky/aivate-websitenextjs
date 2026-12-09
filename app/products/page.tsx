import PageShell from "@/components/PageShell";
import { Button, CtaBand, Features, PageHero, ProductRows, SplitHead } from "@/components/ui";
import { PRODUCTS } from "@/lib/catalog";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { SITE, absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "AI Products: CURA, VOCO, VOLT, NOHO, SNIP, CHMP & RIVA",
  description:
    "AI products built by Aivate Technologies: knowledge assistants, speech intelligence, documentation automation, cloud cost optimisation, security testing and AI video monitoring.",
  path: "/products",
  keywords: ["AI products", "AI knowledge assistant", "speech to text AI", "cloud cost optimisation tool", "AI video monitoring"],
});

const productSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: PRODUCTS.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "SoftwareApplication",
      name: p.name,
      applicationCategory: "BusinessApplication",
      description: p.summary,
      url: absoluteUrl(p.href),
      publisher: { "@type": "Organization", name: SITE.name },
    },
  })),
};

export default function ProductsPage() {
  return (
    <PageShell schema={[productSchema, breadcrumbSchema([{ name: "AI Products", path: "/products" }])]}>
      <PageHero
        eyebrow="AI products"
        title="AI that solves real problems"
        intro="Seven AI products for knowledge, speech, documentation, cloud cost, security and video, built by our team. Use them as they are or let us tailor them to your data and systems."
        crumbs={[{ name: "AI Products", path: "/products" }]}
      >
        <div className="av-actions">
          <Button href="/contact">Book a product demo</Button>
        </div>
      </PageHero>

      <section className="av-section" style={{ paddingTop: 0 }}>
        <div className="av-container">
          <ProductRows products={PRODUCTS} />
        </div>
      </section>

      <section className="av-section av-white">
        <div className="av-container">
          <SplitHead
            eyebrow="Custom AI"
            title="Need something specific?"
            intro="Because we built these products ourselves, we can adapt them to your documents, systems and security rules, which is faster than starting from scratch."
          />
          <Features
            cols={3}
            items={[
              { title: "Your cloud, your rules", text: "Deployments planned around your AWS, Azure or Google Cloud setup." },
              { title: "Grounded in your data", text: "AI tuned to your own documents, processes and terminology." },
              { title: "Integrated", text: "Connects to the tools your team already uses every day." },
            ]}
          />
        </div>
      </section>

      <CtaBand title="See it working with your data" text="Book a 30-minute walkthrough of any Aivate AI product." />
    </PageShell>
  );
}
