import ArticlePage, { articleMetadata, type ArticleSection } from "@/components/ArticlePage";
import { NO_LEADS_FAQS } from "@/lib/faqs";
import { getPost } from "@/lib/posts";

const POST = getPost("website-traffic-but-no-leads");

export const metadata = articleMetadata(POST, {
  title: "Website Traffic but No Leads? Here Is Why",
  description:
    "People visit your website, but nobody calls or writes. How to find out where they give up, with simple checks you can do yourself in one evening.",
  keywords: ["website traffic but no leads", "why is my website not converting", "traffic but no sales", "website not getting enquiries"],
});

const SECTIONS: ArticleSection[] = [
  {
    id: "test-form",
    title: "First, is your contact form working?",
    body: (
      <>
        <p>
          Check this before you blame yourself or your website. Fill in your own form from your phone and see whether the message
          arrives. Look in the spam folder too. Then tap your phone number and check that it calls the right place.
        </p>
        <p>A broken form looks exactly like nobody being interested.</p>
      </>
    ),
  },
  {
    id: "visitors",
    title: "Are the right people visiting?",
    body: (
      <>
        <p>A visit is not always a possible customer. Look at your analytics and ask three questions:</p>
        <ul>
          <li><strong>Where are they?</strong> Visitors from places you do not serve will never call.</li>
          <li><strong>Which page do they land on?</strong> Someone reading a how-to article may only want the answer.</li>
          <li><strong>How long do they stay?</strong> Many visits of a second or two may be bots or accidental clicks.</li>
        </ul>
        <p>
          If most visitors were never going to buy, the page may be fine. You need different visitors, not a new website.
        </p>
      </>
    ),
  },
  {
    id: "why-leave",
    title: "Why do the right visitors leave without calling?",
    body: (
      <>
        <p>Often they liked you, but something small made them unsure:</p>
        <ul>
          <li><strong>They could not tell what you do.</strong> &ldquo;Quality solutions for you&rdquo; could be anyone.</li>
          <li><strong>They could not tell if you are for them.</strong> No area, no type of customer, no hint of price.</li>
          <li><strong>They were not sure they could trust you.</strong> No real photos, reviews or names.</li>
          <li><strong>They did not know what happens next.</strong> &ldquo;Submit&rdquo; feels like a risk. &ldquo;We&rsquo;ll call you back tomorrow&rdquo; does not.</li>
          <li><strong>It was hard work on a phone.</strong> Tiny text, a slow page or a form with ten boxes.</li>
        </ul>
      </>
    ),
  },
  {
    id: "stranger",
    title: "The five-second test",
    body: (
      <>
        <p>
          You know your business too well to see your website as a stranger does. So hand your phone to someone who does
          not know your work. Show them the home page for five seconds, take it back and ask:
        </p>
        <ol>
          <li>What does this business do?</li>
          <li>Who is it for?</li>
          <li>What would you do next if you wanted it?</li>
        </ol>
        <p>If they hesitate, you have found a problem. Do not explain or defend it. Just write down what they say.</p>
      </>
    ),
  },
  {
    id: "fix",
    title: "What should I fix first?",
    body: (
      <>
        <ol>
          <li>Repair anything broken: the form, the phone link, the email address.</li>
          <li>Rewrite the first line to say what you do, for whom and where.</li>
          <li>Put one clear button at the top of the page, and repeat it at the end.</li>
          <li>Cut the form to a name, a way to reply and one question.</li>
          <li>Add proof beside the button: a real review or a photo of real work.</li>
          <li>Say what happens after they write, and how soon.</li>
        </ol>
        <p>
          Change one or two things at a time, and give each change a few weeks. Otherwise you will not know what worked.
          If your visitors come from ads, a{" "}
          <a href="/blog/landing-page-vs-website">page made for that one offer</a> may do better than your home page. If
          they do write and then vanish, read <a href="/blog/why-do-customers-ghost-you">why customers ghost you</a>.
        </p>
      </>
    ),
  },
];

export default function NoLeadsArticle() {
  return (
    <ArticlePage
      post={POST}
      opening="The numbers say people are coming. The phone says otherwise. You paid for this website, you were proud of it, and now you wonder what everyone sees that you don’t."
      answer="A website that gets traffic but no leads usually has one of three problems: something is broken, the wrong people are visiting, or the right people cannot quickly see what you do, why to trust you and what to do next. Test your contact form first, then check who visits, then fix the page."
      sections={SECTIONS}
      faqs={NO_LEADS_FAQS}
      service={{ href: "/services/web-development", title: "Too close to see it?", text: "Sometimes it takes a second pair of eyes. See how we plan a page.", button: "See our approach" }}
    />
  );
}
