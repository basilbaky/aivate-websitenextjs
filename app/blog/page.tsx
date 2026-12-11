import { BlogCta, BlogList } from "@/components/Blog";
import PageShell from "@/components/PageShell";
import { POSTS } from "@/lib/posts";
import { blogSchema, breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Blog: SEO, AI Search, Ads & Web Design Advice",
  description:
    "Practical guides on SEO, Google Maps, AI search, Google Ads, websites, AI automation, cloud and ERP for small businesses, from Aivate Technologies.",
  path: "/blog",
  keywords: ["digital marketing blog", "local SEO tips", "AI search optimisation", "small business marketing advice"],
});

export default function BlogPage() {
  return (
    <PageShell scene={<BlogCta />} schema={[blogSchema(POSTS), breadcrumbSchema([{ name: "Blog", path: "/blog" }])]}>
      <div className="av-blog">
        <header className="av-bl-hero">
          <div className="av-container">
            <p className="av-bl-kicker">Our blog</p>
            <h1>
              Digital <em>Growth</em>
            </h1>
            <p>
              Practical ideas on search, AI, ads and websites. The Aivate blog helps growing businesses get found and win
              more customers.
            </p>
          </div>
        </header>
        <BlogList posts={POSTS} />
      </div>
    </PageShell>
  );
}
