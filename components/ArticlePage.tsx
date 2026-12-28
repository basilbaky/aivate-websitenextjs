// The layout every blog article uses, after a superside.com article: centred headline with an
// italic ending, byline and share links; a side card and contents beside the cover photo,
// a short answer, the sections, FAQ and related articles.

import Image from "next/image";
import type { ReactNode } from "react";
import { BlogCta } from "@/components/Blog";
import { BlogCard } from "@/components/BlogCard";
import { BrandMark } from "@/components/BrandLogo";
import PageShell from "@/components/PageShell";
import { FaqList } from "@/components/ui";
import { coverImage, longDate, POSTS, type Post } from "@/lib/posts";
import { articleSchema, breadcrumbSchema, faqSchema, pageMetadata, type Faq } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export function articleMetadata(post: Post, { title, description, keywords }: { title: string; description: string; keywords: string[] }) {
  const seo = pageMetadata({ title, description, path: post.href, keywords });
  const image = { url: coverImage(post), width: 1024, height: 576, alt: post.alt };
  return {
    ...seo,
    openGraph: { ...seo.openGraph, type: "article" as const, publishedTime: post.published, modifiedTime: post.updated, images: [image] },
    twitter: { ...seo.twitter, images: [image.url] },
  };
}

export type ArticleSection = { id: string; title: string; body: ReactNode };

export default function ArticlePage({
  post,
  opening,
  answer,
  sections,
  faqs,
  service,
}: {
  post: Post;
  /** Optional: one short paragraph that names what the reader is feeling, before the answer. */
  opening?: string;
  /** The direct answer to the headline, in two or three sentences. Search and AI tools quote this. */
  answer: string;
  sections: ArticleSection[];
  faqs: Faq[];
  /** The Aivate service this article leads to. */
  service: { href: string; title: string; text: string; button: string };
}) {
  const headline = `${post.title} ${post.accent}`;
  const url = encodeURIComponent(absoluteUrl(post.href));
  const related = [...POSTS.filter((p) => p !== post && p.category !== post.category)];
  const at = POSTS.indexOf(post);
  const next = [...related.filter((p) => POSTS.indexOf(p) > at), ...related].slice(0, 3);

  return (
    <PageShell
      scene={<BlogCta />}
      schema={[
        articleSchema({ ...post, title: headline, image: coverImage(post) }),
        breadcrumbSchema([
          { name: "Blog", path: "/blog" },
          { name: headline, path: post.href },
        ]),
        faqSchema(faqs),
      ]}
    >
      <div className="av-blog">
        <header className="av-art-head">
          <div className="av-container">
            <p className="av-bl-kicker">
              <a href="/blog">Blog</a> • {post.category}
            </p>
            <h1>
              {post.title} <em>{post.accent}</em>
            </h1>
            <p className="av-art-by">
              <span className="av-bl-avatar">
                <BrandMark width={22} />
              </span>
              <span>
                By <a href="/about">Aivate Technologies</a> · Updated <time dateTime={post.updated}>{longDate(post.updated)}</time> ·{" "}
                {post.readMinutes} min to read
              </span>
            </p>
            <ul className="av-art-share" aria-label="Share this article">
              <li>
                <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`} rel="noopener" target="_blank">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} rel="noopener" target="_blank">
                  Facebook
                </a>
              </li>
              <li>
                <a href={`mailto:?subject=${encodeURIComponent(headline)}&body=${url}`}>Email</a>
              </li>
            </ul>
          </div>
        </header>

        <div className="av-container av-art">
          <figure className="av-art-cover">
            <Image src={coverImage(post)} alt={post.alt} width={1024} height={576} sizes="(max-width: 900px) 100vw, 800px" preload fetchPriority="high" />
          </figure>

          <aside className="av-art-side">
            <div className="av-art-offer">
              <h2>{service.title}</h2>
              <p>{service.text}</p>
              <a className="av-btn" href={service.href}>
                {service.button}
              </a>
            </div>
            <nav aria-label="On this page">
              <p>On this page</p>
              <ol>
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`}>{s.title}</a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <article className="av-art-body">
            {opening && <p className="av-art-opening">{opening}</p>}
            <p className="av-art-label">The short answer</p>
            <p className="av-art-answer">{answer}</p>
            {sections.map((s) => (
              <section key={s.id} id={s.id}>
                <h2>{s.title}</h2>
                {s.body}
              </section>
            ))}
            <section id="faq">
              <h2>Frequently asked questions</h2>
              <FaqList faqs={faqs} />
            </section>
          </article>
        </div>

        <section className="av-art-more" aria-labelledby="more-h">
          <div className="av-container">
            <h2 id="more-h">Keep reading</h2>
            <div className="av-bl-three">
              {next.map((p) => (
                <BlogCard key={p.href} post={p} sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 400px" />
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
