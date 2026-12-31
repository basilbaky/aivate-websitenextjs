import ArticlePage, { articleMetadata, type ArticleSection } from "@/components/ArticlePage";
import { MAPS_FAQS } from "@/lib/faqs";
import { getPost } from "@/lib/posts";

const POST = getPost("rank-on-google-maps");

export const metadata = articleMetadata(POST, {
  title: "How to Rank on Google Maps in London, Ontario",
  description:
    "How to rank higher on Google Maps in London, Ontario: complete your Google Business Profile, collect genuine reviews and add local pages to your website.",
  keywords: ["rank on Google Maps", "local SEO London Ontario", "Google Business Profile optimisation", "local search ranking"],
});

const SECTIONS: ArticleSection[] = [
  {
    id: "factors",
    title: "What decides your Maps ranking?",
    body: (
      <>
        <p>
          <a href="https://support.google.com/business/answer/7091" rel="noopener">Google names three main factors</a>:
        </p>
        <ul>
          <li><strong>Relevance:</strong> how well your profile matches what the person searched for.</li>
          <li><strong>Distance:</strong> how far you are from the searcher or the place they named.</li>
          <li><strong>Prominence:</strong> how well known your business is, including reviews and links from other sites.</li>
        </ul>
        <p>You cannot change where someone is searching from, but you can improve the other two.</p>
      </>
    ),
  },
  {
    id: "profile",
    title: "1. Complete your Google Business Profile",
    body: (
      <>
        <ul>
          <li>Claim and verify the profile.</li>
          <li>Pick the primary category that best describes your main service.</li>
          <li>Add your address or service area, phone number, website and correct hours, including holidays.</li>
          <li>List your services and add recent, real photos of your work, team and premises.</li>
        </ul>
      </>
    ),
  },
  {
    id: "reviews",
    title: "2. Ask happy customers for reviews",
    body: (
      <>
        <p>
          Send a direct review link soon after the job is done, and reply to every review, good or bad. Do not offer
          discounts or gifts in return, and never write your own: both break Google&rsquo;s rules and can get reviews
          removed.
        </p>
      </>
    ),
  },
  {
    id: "website",
    title: "3. Make your website say where you work",
    body: (
      <>
        <p>
          Give each service its own page, mention London and the areas you serve in natural sentences, and put your
          address and phone number on the contact page. Your <a href="/services/web-development">website</a> should load
          quickly on a phone, because that is where most map searchers are.
        </p>
      </>
    ),
  },
  {
    id: "mentions",
    title: "4. Get listed consistently",
    body: (
      <>
        <p>
          Add your business to relevant local directories, your chamber of commerce and industry listings, using exactly
          the same name, address and phone number each time.
        </p>
      </>
    ),
  },
  {
    id: "mistakes",
    title: "Mistakes that hold businesses back",
    body: (
      <>
        <ul>
          <li>Stuffing keywords into the business name, which can get a profile suspended.</li>
          <li>Creating listings for addresses where you do not really operate.</li>
          <li>Leaving old hours or an old phone number online.</li>
          <li>Setting the profile up once and never updating it.</li>
        </ul>
        <p>
          Not on the map at all? Start with{" "}
          <a href="/blog/why-is-my-business-not-showing-up-on-google">why your business is not showing up on Google</a>.
        </p>
      </>
    ),
  },
];

export default function GoogleMapsArticle() {
  return (
    <ArticlePage
      post={POST}
      answer="To rank higher on Google Maps, verify and complete your Google Business Profile, choose the most accurate category, collect genuine reviews and make sure your website clearly says what you do and where. You cannot pay Google for a better local ranking."
      sections={SECTIONS}
      faqs={MAPS_FAQS}
      service={{ href: "/services/seo", title: "Want more local calls?", text: "We handle local SEO for businesses in London, Ontario.", button: "See SEO services" }}
    />
  );
}
