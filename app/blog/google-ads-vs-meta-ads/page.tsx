import ArticlePage, { articleMetadata, type ArticleSection } from "@/components/ArticlePage";
import { ADS_VS_FAQS } from "@/lib/faqs";
import { getPost } from "@/lib/posts";

const POST = getPost("google-ads-vs-meta-ads");

export const metadata = articleMetadata(POST, {
  title: "Google Ads vs Meta Ads: Which Should You Start With?",
  description:
    "Google Ads or Meta ads for a small business? Compare how each finds customers, when to use which, and how to judge them by cost per lead.",
  keywords: ["Google Ads vs Meta Ads", "Google Ads or Facebook Ads", "PPC for small business", "cost per lead"],
});

const SECTIONS: ArticleSection[] = [
  {
    id: "difference",
    title: "What is the difference?",
    body: (
      <>
        <p>
          <strong>Google Ads</strong> shows your ad to someone who is searching right now. <strong>Meta ads</strong> show
          your ad to people while they scroll, chosen by who they are and what they have shown interest in. One meets
          demand; the other creates it.
        </p>
      </>
    ),
  },
  {
    id: "compare",
    title: "Side by side",
    body: (
      <>
        <div className="av-art-table">
          <table>
            <thead>
              <tr>
                <td />
                <th scope="col">Google Ads</th>
                <th scope="col">Meta ads</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">Reaches people</th><td>Searching now</td><td>Browsing their feed</td></tr>
              <tr><th scope="row">Best for</th><td>Urgent or planned needs</td><td>Visual products and new ideas</td></tr>
              <tr><th scope="row">You need</th><td>Good keywords and a focused page</td><td>Strong photos or video</td></tr>
              <tr><th scope="row">You usually pay</th><td>Per click</td><td>Per view or click</td></tr>
            </tbody>
          </table>
        </div>
      </>
    ),
  },
  {
    id: "google",
    title: "When to start with Google Ads",
    body: (
      <>
        <ul>
          <li>People search for your service when they need it.</li>
          <li>One customer is worth enough to cover several clicks.</li>
          <li>You want calls and quote requests quickly.</li>
        </ul>
      </>
    ),
  },
  {
    id: "meta",
    title: "When to start with Meta ads",
    body: (
      <>
        <ul>
          <li>Your product looks good in a photo or short video.</li>
          <li>Few people search for it yet.</li>
          <li>You want to reach people in a particular area, or bring back past visitors.</li>
        </ul>
      </>
    ),
  },
  {
    id: "measure",
    title: "How to judge which one works",
    body: (
      <>
        <p>
          Track enquiries and sales, not likes or clicks. Compare <strong>cost per lead</strong> (ad spend divided by
          enquiries) and, for online shops, <strong>return on ad spend</strong> (sales divided by ad spend). Send each ad
          to a matching <a href="/blog/landing-page-vs-website">landing page</a> so you can see what it produced.
        </p>
      </>
    ),
  },
];

export default function GoogleVsMetaArticle() {
  return (
    <ArticlePage
      post={POST}
      answer="Start with Google Ads if people already search for what you sell, such as an emergency plumber or a dentist nearby. Start with Meta ads (Facebook and Instagram) if people need to see your product before they want it, such as fashion, food or a new service."
      sections={SECTIONS}
      faqs={ADS_VS_FAQS}
      service={{ href: "/services/paid-ads-social-media", title: "Not sure where to spend?", text: "We run Google, Meta, LinkedIn and TikTok ads.", button: "See paid ads services" }}
    />
  );
}
