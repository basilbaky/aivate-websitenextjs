import ArticlePage, { articleMetadata, type ArticleSection } from "@/components/ArticlePage";
import { AEO_FAQS } from "@/lib/faqs";
import { getPost } from "@/lib/posts";

const POST = getPost("aeo-vs-seo-vs-geo");

export const metadata = articleMetadata(POST, {
  title: "AEO vs SEO vs GEO: What Is the Difference?",
  description:
    "AEO, SEO and GEO explained in plain words: what each one does, how they overlap and what a small business should do first to be found in search and AI.",
  keywords: ["AEO vs SEO", "what is AEO", "what is GEO", "answer engine optimisation", "generative engine optimisation"],
});

const SECTIONS: ArticleSection[] = [
  {
    id: "meaning",
    title: "What does each term mean?",
    body: (
      <>
        <ul>
          <li><strong>SEO</strong> (search engine optimisation) helps your pages rank in results on Google and Bing.</li>
          <li><strong>AEO</strong> (answer engine optimisation) helps your content get used as the direct answer, such as a featured snippet or a voice assistant&rsquo;s reply.</li>
          <li><strong>GEO</strong> (generative engine optimisation) helps AI tools such as ChatGPT, Gemini and Perplexity mention or cite your business.</li>
        </ul>
        <p>The names are newer than the ideas, and people do not all use them the same way. Judge an offer by the work in it, not the label.</p>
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
                <th scope="col">SEO</th>
                <th scope="col">AEO</th>
                <th scope="col">GEO</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">Goal</th><td>Rank</td><td>Be the answer</td><td>Be mentioned</td></tr>
              <tr><th scope="row">Seen in</th><td>Search results</td><td>Answer boxes, voice</td><td>AI replies</td></tr>
              <tr><th scope="row">Relies on</th><td>Useful, fast pages and links</td><td>Clear questions and answers</td><td>Consistent facts and outside mentions</td></tr>
            </tbody>
          </table>
        </div>
      </>
    ),
  },
  {
    id: "overlap",
    title: "Where do they overlap?",
    body: (
      <>
        <p>
          Most of the work is shared. A page that loads quickly, can be crawled, answers a real question plainly and
          shows who is behind it helps all three. Google says its AI features need no special markup: the usual{" "}
          <a href="/services/seo">SEO</a> basics apply.
        </p>
      </>
    ),
  },
  {
    id: "first",
    title: "What should you do first?",
    body: (
      <>
        <ol>
          <li>Make sure your pages can be found and read by search engines.</li>
          <li>Give each service its own page that says what it is and where you offer it.</li>
          <li>Answer common questions in the first sentence under a clear heading.</li>
          <li>Keep your name, address and phone number the same everywhere.</li>
          <li>Earn reviews and mentions on other trusted websites.</li>
        </ol>
        <p>
          For the AI side in more detail, read{" "}
          <a href="/blog/get-recommended-by-chatgpt">how to get your business recommended by ChatGPT</a>.
        </p>
      </>
    ),
  },
];

export default function AeoSeoGeoArticle() {
  return (
    <ArticlePage
      post={POST}
      answer="SEO helps your pages rank in search results, AEO helps your content get used as the direct answer, and GEO helps AI assistants mention your business. They share most of the same work, so start with solid SEO and write clear answers to real questions."
      sections={SECTIONS}
      faqs={AEO_FAQS}
      service={{ href: "/services/seo", title: "Found where people ask", text: "We do SEO, AEO and GEO together.", button: "See SEO services" }}
    />
  );
}
