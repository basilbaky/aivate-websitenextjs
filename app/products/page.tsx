import PageShell from "@/components/PageShell";
import { Button, CtaBand, Features, PageHero, ProductRows, SplitHead } from "@/components/ui";
import { PRODUCT_PARTNER, PRODUCTS } from "@/lib/catalog";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "AI Products: CURA, VOCO, VOLT, SNIP & More",
  description:
    "CloudNate AI products from Aivate Technologies: knowledge assistant, speech intelligence, documentation, cloud cost, security testing and video monitoring.",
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
      creator: { "@type": "Organization", name: PRODUCT_PARTNER.name, url: PRODUCT_PARTNER.url },
    },
  })),
};

export default function ProductsPage() {
  return (
    <PageShell schema={[productSchema, breadcrumbSchema([{ name: "AI Products", path: "/products" }])]}>
      <PageHero
        eyebrow="AI products"
        title="AI that solves real problems"
        intro="Seven AI products for knowledge, speech, documentation, cloud cost, security and video, built by our partner CloudNate. Use them as they are or ask us about tailoring them to your data and systems."
        crumbs={[{ name: "AI Products", path: "/products" }]}
      >
        <div className="av-actions">
          <Button href="/contact">Book a product demo</Button>
        </div>
      </PageHero>

      <section className="av-section av-product-section">
        <div className="av-container">
          <ProductRows products={PRODUCTS} />
        </div>
      </section>

      <section className="av-section av-cloud">
        <div className="av-container">
          <SplitHead
            eyebrow="Custom AI"
            title="Need something specific?"
            intro="Working with CloudNate, we can adapt these products to your documents, systems and security rules, which is faster than starting from scratch."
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

      <CtaBand title="See it working with your data" text="Book a 30-minute walkthrough of any of these AI products." />
    </PageShell>
  );
}
