import ArticlePage, { articleMetadata, type ArticleSection } from "@/components/ArticlePage";
import { CHATGPT_FAQS } from "@/lib/faqs";
import { getPost } from "@/lib/posts";

const POST = getPost("get-recommended-by-chatgpt");

export const metadata = articleMetadata(POST, {
  title: "How to Get Your Business Recommended by ChatGPT",
  description:
    "How to get your business recommended by ChatGPT and AI search: allow AI crawlers, answer real questions, keep your details consistent and earn mentions.",
  keywords: ["how to get recommended by ChatGPT", "AI search optimisation", "answer engine optimisation", "generative engine optimisation", "AEO GEO"],
});

const SECTIONS: ArticleSection[] = [
  {
    id: "how-it-works",
    title: "How does ChatGPT choose which businesses to mention?",
    body: (
      <>
        <p>
          When ChatGPT searches the web, it reads pages that match the question and writes an answer from them, often with
          links. It can only use what it can reach and understand. A business with clear pages, consistent details and
          mentions elsewhere gives it more to work with.
        </p>
        <p>
          This is often called answer engine optimisation (AEO) or generative engine optimisation (GEO). Both build on
          ordinary <a href="/services/seo">search engine optimisation</a>.
        </p>
      </>
    ),
  },
  {
    id: "crawlers",
    title: "1. Let AI crawlers read your website",
    body: (
      <>
        <p>
          Check your <code>robots.txt</code> file. OpenAI uses <strong>OAI-SearchBot</strong> to find pages for ChatGPT
          search, and says that sites which block it will not be shown in those answers. <strong>GPTBot</strong> is
          separate: it collects content for training models, so you can decide about each one. See{" "}
          <a href="https://platform.openai.com/docs/bots" rel="noopener">OpenAI&rsquo;s list of crawlers</a>.
        </p>
        <p>Also check your host or firewall. Some block AI bots by default, even when your robots.txt allows them.</p>
      </>
    ),
  },
  {
    id: "answers",
    title: "2. Answer the questions customers actually ask",
    body: (
      <>
        <ul>
          <li>Use the question as a heading, then answer it in the first sentence.</li>
          <li>Give each service its own page that says what it is, who it is for and where you offer it.</li>
          <li>Add a short FAQ to important pages.</li>
          <li>Keep the key text on the page itself, not inside images or downloads.</li>
        </ul>
      </>
    ),
  },
  {
    id: "consistent",
    title: "3. Keep your business details the same everywhere",
    body: (
      <>
        <p>
          Your name, address, phone number and services should match on your website, Google Business Profile, social
          pages and directories. Conflicting details make it harder to be sure they all describe one business.
        </p>
      </>
    ),
  },
  {
    id: "mentions",
    title: "4. Earn mentions on other websites",
    body: (
      <>
        <p>
          AI answers often draw on third-party sources, such as local news, industry directories, review sites and
          “best of” lists. Real reviews, partner listings and useful articles that others link to all help.
        </p>
      </>
    ),
  },
  {
    id: "check",
    title: "5. Check what AI says about you",
    body: (
      <>
        <p>
          Once a month, ask ChatGPT and other assistants the questions a customer would, such as “who does web design in
          London, Ontario?”. Note who is mentioned and which pages are cited. Those pages show you what to improve.
        </p>
      </>
    ),
  },
];

export default function ChatGptArticle() {
  return (
    <ArticlePage
      post={POST}
      answer="To be recommended by ChatGPT, your website must be open to its search crawler, say plainly what you do and where, and be backed up by other websites that mention you. Nobody can guarantee a recommendation, but these steps make one far more likely."
      sections={SECTIONS}
      faqs={CHATGPT_FAQS}
      service={{ href: "/services/seo", title: "Found by AI search?", text: "We do SEO and answer engine optimisation together.", button: "See SEO services" }}
    />
  );
}
