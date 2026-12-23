import ArticlePage, { articleMetadata, type ArticleSection } from "@/components/ArticlePage";
import { AD_NUMBERS_FAQS } from "@/lib/faqs";
import { getPost } from "@/lib/posts";

const POST = getPost("cost-per-lead-and-roas");

export const metadata = articleMetadata(POST, {
  title: "Cost per Lead and ROAS: Are Your Ads Working?",
  description:
    "How to work out cost per lead, cost per customer and return on ad spend (ROAS), with simple examples, so you can tell whether your ads are paying off.",
  keywords: ["cost per lead", "what is ROAS", "how to calculate ROAS", "break-even ROAS", "Google Ads results"],
});

const SECTIONS: ArticleSection[] = [
  {
    id: "cpl",
    title: "How do you work out cost per lead?",
    body: (
      <>
        <p>
          <strong>Cost per lead = ad spend ÷ number of leads.</strong> If you spend $1,000 and get 40 enquiries, each
          lead costs $25. The figures here are examples, not benchmarks.
        </p>
        <p>
          Then go one step further. If 8 of those 40 become customers, each customer cost $125. Compare that with the
          profit a customer brings you, not just the first sale if they usually return.
        </p>
      </>
    ),
  },
  {
    id: "roas",
    title: "How do you work out ROAS?",
    body: (
      <>
        <p>
          <strong>ROAS = sales from ads ÷ ad spend.</strong> If $1,000 of ads brings $4,000 of sales, your ROAS is 4,
          often written 4:1. It suits online shops, where each sale can be traced.
        </p>
      </>
    ),
  },
  {
    id: "breakeven",
    title: "What is your break-even ROAS?",
    body: (
      <>
        <p>
          <strong>Break-even ROAS = 1 ÷ profit margin</strong>, using the margin before ad costs. At a 50% margin you
          break even at 2. At 25% you need 4, so the same ROAS of 4 that looks strong makes no profit at all.
        </p>
      </>
    ),
  },
  {
    id: "track",
    title: "What do you need to track?",
    body: (
      <>
        <ul>
          <li>Form enquiries and phone calls, not only clicks.</li>
          <li>Online sales and their value.</li>
          <li>Which ad or search brought each one.</li>
          <li>Which leads became customers, noted by whoever follows up.</li>
        </ul>
        <p>Set this up before the ads start. Money spent without tracking teaches you very little.</p>
      </>
    ),
  },
  {
    id: "improve",
    title: "How can you improve the numbers?",
    body: (
      <>
        <ul>
          <li>Stop showing ads for searches that will never buy.</li>
          <li>Send each ad to a <a href="/blog/landing-page-vs-website">matching landing page</a>.</li>
          <li>Reply to leads quickly, while they are still interested.</li>
          <li>Move budget towards the ads that bring customers, not just cheap clicks.</li>
        </ul>
      </>
    ),
  },
];

export default function AdNumbersArticle() {
  return (
    <ArticlePage
      post={POST}
      answer="Cost per lead is your ad spend divided by the number of enquiries, and ROAS is the sales from your ads divided by the spend. Your ads are working when a customer brings in more profit than it costs to win them."
      sections={SECTIONS}
      faqs={AD_NUMBERS_FAQS}
      service={{ href: "/services/paid-ads-social-media", title: "Want clearer numbers?", text: "We report cost per lead and return on ad spend.", button: "See paid ads services" }}
    />
  );
}
