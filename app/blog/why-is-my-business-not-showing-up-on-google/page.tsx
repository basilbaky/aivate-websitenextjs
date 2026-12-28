import ArticlePage, { articleMetadata, type ArticleSection } from "@/components/ArticlePage";
import { NOT_ON_GOOGLE_FAQS } from "@/lib/faqs";
import { getPost } from "@/lib/posts";

const POST = getPost("why-is-my-business-not-showing-up-on-google");

export const metadata = articleMetadata(POST, {
  title: "Why Is My Business Not Showing Up on Google?",
  description:
    "You search for your own business and it is not there. How to find the cause, whether you are new, already verified or have suddenly disappeared.",
  keywords: [
    "why is my business not showing up on google",
    "business not showing up on google maps after verification",
    "why did my business disappear from google",
    "why can't i find my business on google",
  ],
});

const SECTIONS: ArticleSection[] = [
  {
    id: "check",
    title: "Are you really missing?",
    body: (
      <>
        <p>Google does not show everyone the same results. Do these three searches in a private window:</p>
        <ol>
          <li><strong>Your exact business name and city.</strong> This shows whether Google knows you at all.</li>
          <li><strong>site:yourwebsite.com</strong> (use your own address). This gives a rough idea of which of your pages Google has.</li>
          <li><strong>Your service and city</strong>, such as &ldquo;plumber in London Ontario&rdquo;. This is what new customers type.</li>
        </ol>
        <p>
          If you appear for your name but not for your service, you are not missing. You are ranked too low to be seen,
          which is a different problem with a different fix.
        </p>
      </>
    ),
  },
  {
    id: "new",
    title: "My business is new",
    body: (
      <>
        <p>
          You may only need to wait a little. Google says{" "}
          <a href="https://support.google.com/business/answer/145585" rel="noopener">new businesses can take up to a month to appear in search results</a>.
          Use the time to add and verify your Business Profile, because only verified businesses can show their details on
          Maps and Search.
        </p>
      </>
    ),
  },
  {
    id: "verified",
    title: "I am verified but still not showing on Google Maps",
    body: (
      <>
        <p>This one is maddening, because you did what you were told. Check these in order:</p>
        <ul>
          <li><strong>You edited something recently.</strong> Google says changes can take up to three days to appear.</li>
          <li><strong>Your details are thin or wrong.</strong> Look at your category, address or service area, and hours.</li>
          <li><strong>You are far from the person searching.</strong> <a href="https://support.google.com/business/answer/7091" rel="noopener">Distance is one of Google&rsquo;s main local factors</a>, so you may show up in one street and not in another.</li>
          <li><strong>Others are better known.</strong> Reviews and links from other websites help Google judge that.</li>
        </ul>
        <p>
          Our guide to <a href="/blog/rank-on-google-maps">ranking on Google Maps</a> goes through each fix.
        </p>
      </>
    ),
  },
  {
    id: "disappeared",
    title: "My business was there and has disappeared",
    body: (
      <>
        <p>Take a breath before you change anything. A rushed fix can make this worse.</p>
        <ol>
          <li>Sign in to the Google account that manages your profile and look for a message. Google notifies you there if a profile is suspended.</li>
          <li>Read which rule it mentions, and correct that first.</li>
          <li>Gather proof that matches your profile&rsquo;s name and address, such as your registration, licence or a utility bill.</li>
          <li>Then <a href="https://support.google.com/business/answer/4569145" rel="noopener">send an appeal</a>. Google says you can submit it only once, so have everything ready.</li>
        </ol>
        <p>
          <strong>Do not create a second profile for the same business.</strong> Google specifically tells you not to.
        </p>
      </>
    ),
  },
  {
    id: "website",
    title: "My website is not showing up on Google",
    body: (
      <>
        <p>
          Your Business Profile and your website are separate, so one can appear without the other. Google Search Console
          is free. Paste your page into its URL Inspection tool to see whether Google has it, and why not.
        </p>
        <p>
          Common causes are a very new website, a &ldquo;do not index&rdquo; setting left on after the build, or a site
          that says almost nothing about what you do and where. If you were found before a redesign and not after, check
          that your old page addresses lead to the new ones.
        </p>
      </>
    ),
  },
  {
    id: "today",
    title: "What can I do today?",
    body: (
      <>
        <p>
          Do the three searches, sign in to your profile, and fix the first wrong detail you find. That is enough for one
          evening. Then ask your last happy customer for an honest review. If you are also wondering about AI
          assistants, see <a href="/blog/get-recommended-by-chatgpt">how to get recommended by ChatGPT</a>.
        </p>
      </>
    ),
  },
];

export default function NotOnGoogleArticle() {
  return (
    <ArticlePage
      post={POST}
      opening="You type in the name of the business you built, and Google shows you someone else. It can feel as if you don’t exist. You do, and there is nearly always an ordinary reason."
      answer="Your business is usually missing from Google because it is new, its Business Profile is not verified, its details are incomplete, or the profile has been suspended. If you appear for your name but not for your service, you are listed but ranked too low. Search for your exact name first to find out which it is."
      sections={SECTIONS}
      faqs={NOT_ON_GOOGLE_FAQS}
      service={{ href: "/services/seo", title: "Still can’t find yourself?", text: "See the places customers look, and what each one needs.", button: "See where you get found" }}
    />
  );
}
