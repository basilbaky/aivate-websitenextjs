import ArticlePage, { articleMetadata, type ArticleSection } from "@/components/ArticlePage";
import { KNOWLEDGE_ASSISTANT_FAQS } from "@/lib/faqs";
import { getPost } from "@/lib/posts";

const POST = getPost("what-is-an-ai-knowledge-assistant");

export const metadata = articleMetadata(POST, {
  title: "What Is an AI Knowledge Assistant? A Simple Guide",
  description:
    "An AI knowledge assistant answers questions from your own documents and shows the source. How it works, what it is good for and how to choose one.",
  keywords: ["AI knowledge assistant", "what is an AI knowledge assistant", "AI knowledge base", "AI assistant for business", "internal AI chatbot"],
});

/** [question, ordinary chatbot, AI knowledge assistant] */
const COMPARE = [
  ["Where do answers come from?", "Replies written in advance", "Your own documents and systems"],
  ["A question nobody planned for", "Usually fails", "Searches your material for an answer"],
  ["Can you check the answer?", "Rarely", "Yes, the source is shown"],
  ["Best for", "A short list of fixed questions", "Large or changing information"],
];

const SECTIONS: ArticleSection[] = [
  {
    id: "how",
    title: "How an AI knowledge assistant works",
    body: (
      <>
        <ol>
          <li><strong>You connect your material.</strong> Policies, manuals, price lists, help articles and records from your business systems.</li>
          <li><strong>Someone asks a question</strong> in everyday words, in a chat window, on WhatsApp or by phone.</li>
          <li><strong>The assistant searches that material</strong> and picks out the passages that matter.</li>
          <li><strong>It writes a short answer</strong> and names the documents it used, so the person can check.</li>
        </ol>
        <p>The important part is step three. The answer is built from your information, not from whatever a general AI model happens to remember.</p>
      </>
    ),
  },
  {
    id: "chatbot",
    title: "AI knowledge assistant vs chatbot",
    body: (
      <table className="av-pp-table">
        <thead>
          <tr>
            <th scope="col">Question</th>
            <th scope="col">Ordinary chatbot</th>
            <th scope="col">AI knowledge assistant</th>
          </tr>
        </thead>
        <tbody>
          {COMPARE.map(([q, bot, assistant]) => (
            <tr key={q}>
              <th scope="row">{q}</th>
              <td data-label="Ordinary chatbot">{bot}</td>
              <td data-label="AI knowledge assistant">{assistant}</td>
            </tr>
          ))}
        </tbody>
      </table>
    ),
  },
  {
    id: "uses",
    title: "What businesses use it for",
    body: (
      <>
        <h3>Staff questions</h3>
        <p>New starters ask how to book leave or where a procedure is, without interrupting a colleague.</p>
        <h3>Customer support</h3>
        <p>Customers get answers about orders, services and policies at any hour, and a person takes over when needed.</p>
        <h3>Sales</h3>
        <p>The team finds past proposals and product details in seconds, and starts a draft from them.</p>
        <h3>Operations and safety</h3>
        <p>People on site look up the current procedure instead of relying on a printed copy that may be old.</p>
      </>
    ),
  },
  {
    id: "choose",
    title: "How to choose one",
    body: (
      <>
        <p>Ask any supplier these six questions:</p>
        <ul>
          <li>Does every answer show its source?</li>
          <li>Can it say &ldquo;I don&rsquo;t know&rdquo; or pass the question to a person?</li>
          <li>Can you control which staff see which documents?</li>
          <li>Does it connect to the systems you already use?</li>
          <li>Where is your data stored, and who can read it?</li>
          <li>Can you see a log of what it was asked and what it answered?</li>
        </ul>
        <p>
          <a href="/products/cura">CURA</a>, the AI knowledge assistant we offer, shows sources, has permissions by team and lets you
          choose the cloud region your data sits in.
        </p>
      </>
    ),
  },
  {
    id: "start",
    title: "How to start without a big project",
    body: (
      <>
        <ol>
          <li>Pick one group with repeat questions, such as your support or HR team.</li>
          <li>Gather the documents they rely on, and remove the out-of-date ones.</li>
          <li>Write down twenty real questions and the correct answers.</li>
          <li>Test the assistant against that list before anyone else uses it.</li>
          <li>Roll it out to that group, read what people ask, and fill the gaps.</li>
        </ol>
        <p>
          Old or conflicting documents cause most wrong answers, so step two is worth the time. If you also want routine work done for
          you, see <a href="/blog/tasks-to-automate-with-ai">tasks a small business can automate with AI</a>.
        </p>
      </>
    ),
  },
];

export default function KnowledgeAssistantArticle() {
  return (
    <ArticlePage
      post={POST}
      answer="An AI knowledge assistant is software that answers questions using your organisation's own documents and systems, and shows where each answer came from. People ask in everyday words instead of searching folders. It is most useful where staff or customers ask the same kinds of questions again and again."
      sections={SECTIONS}
      faqs={KNOWLEDGE_ASSISTANT_FAQS}
      service={{ href: "/products/cura", title: "See one working", text: "CURA answers from your own documents and shows its sources.", button: "Explore CURA" }}
    />
  );
}
