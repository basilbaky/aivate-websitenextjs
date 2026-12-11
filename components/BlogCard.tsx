// One article card, used by the blog index (server and client) and "Keep reading".

import Image from "next/image";
import { BrandMark } from "@/components/BrandLogo";
import { coverImage, longDate, type Post } from "@/lib/posts";

/** The heading link stretches over the card: one link per article. */
export function BlogCard({
  post,
  sizes,
  heading: H = "h3",
  byline,
  eager,
}: {
  post: Post;
  sizes: string;
  heading?: "h2" | "h3";
  byline?: boolean;
  /** The first card on /blog is the largest image above the fold. */
  eager?: boolean;
}) {
  return (
    <article className="av-bl-card">
      <div className="av-bl-cover">
        <Image
          src={coverImage(post)}
          alt={post.alt}
          width={1024}
          height={576}
          sizes={sizes}
          preload={eager}
          fetchPriority={eager ? "high" : undefined}
        />
      </div>
      <div className="av-bl-text">
        <p className="av-bl-meta">
          {post.category} <span aria-hidden="true">•</span> {post.readMinutes} min to read
        </p>
        <H>
          <a href={post.href}>
            {post.title} {post.accent}
          </a>
        </H>
        <p className="av-bl-summary">{post.summary}</p>
        {byline && (
          <div className="av-bl-byline">
            <span className="av-bl-avatar">
              <BrandMark width={26} />
            </span>
            <p>
              <strong>Aivate Technologies</strong>
              <time dateTime={post.published}>{longDate(post.published)}</time>
            </p>
          </div>
        )}
      </div>
    </article>
  );
}
