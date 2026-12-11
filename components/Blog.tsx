// Blog building blocks, after superside.com/blog: two featured cards, a dark "Trending" band,
// then every article with filters. Colours are scoped to .av-blog in aivate.css.

import { BlogBrowser } from "@/components/BlogBrowser";
import { BlogCard } from "@/components/BlogCard";
import { Button } from "@/components/ui";
import type { Post } from "@/lib/posts";

export function BlogList({ posts }: { posts: Post[] }) {
  const featured = posts.slice(0, 2);
  const [lead, ...side] = posts.slice(2, 5);

  return (
    <>
      <section className="av-bl-featured" aria-label="Featured articles">
        <div className="av-container av-bl-two">
          {featured.map((p, i) => (
            <BlogCard key={p.href} post={p} heading="h2" byline eager={i === 0} sizes="(max-width: 640px) 100vw, 610px" />
          ))}
        </div>
      </section>

      <section className="av-bl-trending" aria-labelledby="bl-trending">
        <div className="av-container">
          <div className="av-bl-head">
            <p>Trending</p>
            <h2 id="bl-trending">Grow with AI and search</h2>
          </div>
          <div className="av-bl-lead-grid">
            <BlogCard post={lead} byline sizes="(max-width: 900px) 100vw, 820px" />
            <div className="av-bl-side">
              {side.map((p) => (
                <BlogCard key={p.href} post={p} sizes="(max-width: 900px) 100vw, 390px" />
              ))}
            </div>
          </div>
        </div>
      </section>

      <BlogBrowser posts={posts} />
    </>
  );
}

/** The blog's closing call to action. */
export function BlogCta() {
  return (
    <section className="av-bl-cta">
      <div className="av-container">
        <h2>
          Your <em>growth team,</em>
          <br />
          powered by AI
        </h2>
        <p>Tell us about your business. We&rsquo;ll reply within one business day with where to start.</p>
        <Button href="/contact">Book a free strategy call</Button>
      </div>
    </section>
  );
}
