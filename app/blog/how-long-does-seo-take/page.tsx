import ArticlePage, { articleMetadata, type ArticleSection } from "@/components/ArticlePage";
import { SEO_TIME_FAQS } from "@/lib/faqs";
import { getPost } from "@/lib/posts";

const POST = getPost("how-long-does-seo-take");

export const metadata = articleMetadata(POST, {
  title: "How Long Does SEO Take to Work?",
  description:
    "SEO usually shows meaningful results in 4 to 6 months. See what happens month by month, what speeds it up and what slows it down.",
  keywords: ["how long does SEO take", "SEO timeline", "SEO results", "SEO for small business"],
});

const SECTIONS: ArticleSection[] = [
  {
    id: "why",
    title: "Why does SEO take time?",
    body: (
      <>
        <p>
          Google has to find your changes, index them and see how they compare with other pages. Trust, in the form of
          links, mentions and reviews, builds gradually. (
          <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" rel="noopener">Google&rsquo;s guidance on hiring an SEO</a>)
        </p>
      </>
    ),
  },
  {
    id: "timeline",
    title: "A typical timeline",
    body: (
      <>
        <ul>
          <li><strong>Month 1:</strong> audit, fix technical problems, set up measurement.</li>
          <li><strong>Months 2 to 3:</strong> improve key pages and publish new content. Impressions often start to rise.</li>
          <li><strong>Months 4 to 6:</strong> rankings move, and more visits and enquiries follow.</li>
          <li><strong>After 6 months:</strong> build on what works and go after harder keywords.</li>
        </ul>
        <p>This is a guide, not a promise: every site starts from a different place.</p>
      </>
    ),
  },
  {
    id: "faster",
    title: "What makes it faster",
    body: (
      <>
        <ul>
          <li>An established domain with some links already.</li>
          <li>A fast, well-built website.</li>
          <li>Local or specific searches with less competition.</li>
          <li>Quick approval of content and changes.</li>
        </ul>
      </>
    ),
  },
  {
    id: "slower",
    title: "What slows it down",
    body: (
      <>
        <ul>
          <li>A brand-new website.</li>
          <li>National keywords dominated by large companies.</li>
          <li>Pages that are thin, copied or blocked from Google.</li>
          <li>Changing web addresses without redirects.</li>
        </ul>
      </>
    ),
  },
  {
    id: "progress",
    title: "How to tell it is working early",
    body: (
      <>
        <p>
          Watch Google Search Console. Rising impressions and more search terms usually come before more clicks. If
          nothing has moved after three months, ask what was changed and why. If you need leads sooner, run{" "}
          <a href="/blog/google-ads-vs-meta-ads">paid ads</a> while SEO builds.
        </p>
        <p>
          Not sure the people doing your SEO are being straight with you? Here is{" "}
          <a href="/blog/how-to-know-if-a-marketing-agency-is-legit">how to know if a marketing agency is legit</a>.
        </p>
      </>
    ),
  },
];

export default function SeoTimeArticle() {
  return (
    <ArticlePage
      post={POST}
      answer="At Aivate we tell clients to expect meaningful SEO results in about 4 to 6 months. Some fixes show within weeks, while competitive keywords can take a year. Google's own guidance says it typically takes four months to a year."
      sections={SECTIONS}
      faqs={SEO_TIME_FAQS}
      service={{ href: "/services/seo", title: "Ready to start the clock?", text: "We begin with an audit of where you stand today.", button: "See SEO services" }}
    />
  );
}
