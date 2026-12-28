import ArticlePage, { articleMetadata, type ArticleSection } from "@/components/ArticlePage";
import { AGENCY_FAQS } from "@/lib/faqs";
import { getPost } from "@/lib/posts";

const POST = getPost("how-to-know-if-a-marketing-agency-is-legit");

export const metadata = articleMetadata(POST, {
  title: "How to Know if a Marketing Agency Is Legit",
  description:
    "Paid for marketing before and got nothing? The red flags, the questions to ask and what you must own before you trust another marketing agency.",
  keywords: ["how to know if a marketing agency is legit", "marketing agency red flags", "questions to ask a marketing agency", "is a marketing agency worth it"],
});

const SECTIONS: ArticleSection[] = [
  {
    id: "bias",
    title: "Yes, we are an agency too",
    body: (
      <>
        <p>
          So read this with the same suspicion you would bring to anyone selling marketing. Then use the list on
          us as well. If an agency does not like these questions, that is an answer.
        </p>
      </>
    ),
  },
  {
    id: "red-flags",
    title: "What are the red flags?",
    body: (
      <>
        <ul>
          <li><strong>They guarantee first place.</strong> Google says plainly that <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" rel="noopener">no one can guarantee a #1 ranking</a>. Nobody can promise you the top answer in ChatGPT or Gemini either.</li>
          <li><strong>They claim a special relationship with Google.</strong> Google warns about this one too.</li>
          <li><strong>They cannot explain the work.</strong> &ldquo;It&rsquo;s technical&rdquo; is not an explanation.</li>
          <li><strong>They will keep your accounts in their name.</strong> Leaving would then mean starting again.</li>
          <li><strong>They rush you.</strong> A good offer is still good after you have slept on it.</li>
          <li><strong>They only talk about likes and views.</strong> You asked for customers.</li>
        </ul>
      </>
    ),
  },
  {
    id: "questions",
    title: "What should I ask before I sign?",
    body: (
      <>
        <ol>
          <li>What will you do in the first month, in plain words?</li>
          <li>Who will do the work, and who do I call?</li>
          <li>How will we both know if it is working?</li>
          <li>What is your fee, and what goes to the ads themselves?</li>
          <li>Can I speak to a client you work with now?</li>
          <li>What happens if I want to leave?</li>
          <li>What could make this fail?</li>
        </ol>
        <p>The last question tells you the most. An honest person will have an answer ready.</p>
      </>
    ),
  },
  {
    id: "own",
    title: "What must stay in my name?",
    body: (
      <>
        <p>Whoever you hire, you should own these and give the agency access to them:</p>
        <ul>
          <li>Your domain name and website</li>
          <li>Your Google Business Profile</li>
          <li>Your ad accounts and their history</li>
          <li>Your analytics and Search Console</li>
          <li>Your social media pages</li>
          <li>Your customer and email lists</li>
        </ul>
        <p>Ask for this in writing. If you have an agency now, check today, while things are friendly.</p>
      </>
    ),
  },
  {
    id: "burned",
    title: "What if I have already been let down?",
    body: (
      <>
        <p>
          Many owners feel foolish and tell nobody. You were not foolish. You trusted someone in a field that is
          hard to judge from outside.
        </p>
        <ol>
          <li>Get owner access to every account on the list above before you give notice.</li>
          <li>Ask for a plain list of what was done and what it led to.</li>
          <li>Read the notice period in your contract. If a lot of money is involved, ask a lawyer.</li>
          <li>Next time, start with one small, clear piece of work before you agree to a long contract.</li>
        </ol>
        <p>
          Sometimes the work was sound and needed longer. Our guide on{" "}
          <a href="/blog/how-long-does-seo-take">how long SEO takes</a> can help you judge, and{" "}
          <a href="/blog/cost-per-lead-and-roas">two simple sums</a> will show whether your ads paid for themselves.
        </p>
      </>
    ),
  },
];

export default function AgencyArticle() {
  return (
    <ArticlePage
      post={POST}
      opening="Maybe you have paid someone before. The reports were full of arrows pointing up, and the phone still did not ring. Now every agency sounds the same, and you are afraid of making the same mistake twice."
      answer="A legitimate marketing agency explains its work in plain words, shows real clients you can contact, keeps your accounts in your name and tells you what might not work. Walk away from anyone who guarantees first place on Google, hides what they do or rushes you to sign."
      sections={SECTIONS}
      faqs={AGENCY_FAQS}
      service={{ href: "/portfolio", title: "Put us to the test", text: "Look at real client work and live websites, then ask us the hard questions.", button: "See our work" }}
    />
  );
}
