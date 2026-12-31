import ArticlePage, { articleMetadata, type ArticleSection } from "@/components/ArticlePage";
import { LANDING_PAGE_FAQS } from "@/lib/faqs";
import { getPost } from "@/lib/posts";

const POST = getPost("landing-page-vs-website");

export const metadata = articleMetadata(POST, {
  title: "Landing Page vs Website: Which Gets More Leads?",
  description:
    "Landing page or website? Use a landing page to turn ad clicks into leads and a website to build trust and rank on Google. Compare both and choose.",
  keywords: ["landing page vs website", "do I need a landing page or a website", "small business lead generation", "landing page for Google Ads"],
});

const SECTIONS: ArticleSection[] = [
  {
    id: "landing-page",
    title: "What is a landing page?",
    body: (
      <>
              <p>
              A landing page is a single web page with one goal: to get the visitor to take a specific action. That might
              be filling out a form, booking an appointment, downloading a guide, signing up or calling you. Landing pages
              are mostly used for ad campaigns, promotions and product launches.
            </p>
            <ul>
              <li>One focused message</li>
              <li>Little or no navigation, so visitors are not distracted</li>
              <li>One clear call to action</li>
              <li>Usually linked from Google Ads or social media ads</li>
            </ul>
            <h3>Example</h3>
            <p>
              A mattress store runs an ad for a limited-time sale. The ad opens a page with one headline about the offer,
              a photo, and a short form asking for a name, phone number and email to book a store visit. There is nothing
              else to click. The goal is a lead, not browsing.
            </p>
      </>
    ),
  },
  {
    id: "website",
    title: "What is a website?",
    body: (
      <>
              <p>
              A website is your business online: several pages that explain what you sell, who you are and how to reach
              you. A typical small business site has a home page, an about page, a page for each service or product, a
              blog and a contact page.
            </p>
            <ul>
              <li>Answers the questions people have before they buy</li>
              <li>Shows your work, reviews and story, which builds trust</li>
              <li>Gives Google a page to show for each thing you offer</li>
              <li>Keeps bringing visitors when you are not running ads</li>
            </ul>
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
                <th scope="col">Landing page</th>
                <th scope="col">Website</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">Goal</th><td>One action</td><td>Information, trust and enquiries</td></tr>
              <tr><th scope="row">Size</th><td>One page</td><td>Several pages</td></tr>
              <tr><th scope="row">Menu</th><td>Little or none</td><td>Full menu</td></tr>
              <tr><th scope="row">Visitors come from</th><td>Ads, emails, social posts</td><td>Google, referrals, people who know your name</td></tr>
              <tr><th scope="row">Good for SEO</th><td>Limited</td><td>Yes</td></tr>
              <tr><th scope="row">Best for</th><td>A campaign or offer</td><td>Long-term growth</td></tr>
            </tbody>
          </table>
        </div>
      </>
    ),
  },
  {
    id: "choose",
    title: "Which one do you need?",
    body: (
      <>
              <h3>Start with a landing page if</h3>
            <ul>
              <li>You are about to run ads for one service, product or offer</li>
              <li>You want to test whether people want something before building more</li>
              <li>You have an event or a launch with a fixed date</li>
            </ul>
            <h3>Start with a website if</h3>
            <ul>
              <li>Customers search for your business before they visit or call</li>
              <li>You offer several services or products</li>
              <li>
                You want enquiries from <a href="/services/seo">search engine optimisation (SEO)</a>, not only from ads
              </li>
            </ul>
            <h3>Use both if</h3>
            <p>
              You want leads now and growth later. The website earns trust and search traffic over time, while landing
              pages give your <a href="/services/paid-ads-social-media">paid ads</a> somewhere focused to send people.
            </p>
      </>
    ),
  },
  {
    id: "more-leads",
    title: "How to get more leads from either",
    body: (
      <>
              <h3>1. Make the next step obvious</h3>
            <p>Use a button that says what happens: “Book a free consultation”, “Get a quote” or “Claim your offer”.</p>
            <h3>2. Show why you can be trusted</h3>
            <p>Add real customer reviews, testimonials, your Google rating and any certifications.</p>
            <h3>3. Design for phones first</h3>
            <p>Many of your visitors will be on a phone. Text should be easy to read and buttons easy to tap.</p>
            <h3>4. Make it load fast</h3>
            <p>People leave slow pages. Keep images small and remove anything the page does not need.</p>
            <h3>5. Keep forms short</h3>
            <p>Name, phone and email are enough to start a conversation. Every extra field gives people a reason to stop.</p>
            <p>
              <a href="/services/web-development">See how we build websites and landing pages</a>
            </p>
            <p>
              Already getting visitors, but no calls? Read{" "}
              <a href="/blog/website-traffic-but-no-leads">why a website gets traffic but no leads</a>.
            </p>
      </>
    ),
  },
];

export default function LandingPageVsWebsiteArticle() {
  return (
    <ArticlePage
      post={POST}
      answer="Use a landing page when you are paying for clicks and want one action, such as a booking or a call. Use a website when you want people to find you on Google and trust you before they get in touch. Many small businesses do best with both."
      sections={SECTIONS}
      faqs={LANDING_PAGE_FAQS}
      service={{ href: "/services/web-development", title: "Need either one?", text: "We design and build websites and landing pages.", button: "See web development" }}
    />
  );
}
