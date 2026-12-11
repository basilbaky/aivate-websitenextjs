// "From our blog" on the CURA and RIVA pages: the product's guide article as a wide card.

import { BlogCard } from "@/components/BlogCard";
import { SectionHead } from "@/components/ui";
import { getPost } from "@/lib/posts";

export default function ProductGuide({ slug }: { slug: string }) {
  return (
    <section className="av-section">
      <div className="av-container">
        <SectionHead eyebrow="From our blog" title="Read the guide" />
        <div className="av-pp-body av-pp-guide">
          <BlogCard post={getPost(slug)} sizes="(max-width: 760px) 100vw, 480px" />
        </div>
      </div>
    </section>
  );
}
