import ArticlePage, { articleMetadata, type ArticleSection } from "@/components/ArticlePage";
import { CHATBOT_FAQS } from "@/lib/faqs";
import { getPost } from "@/lib/posts";

const POST = getPost("ai-chatbot-for-small-business");

export const metadata = articleMetadata(POST, {
  title: "AI Chatbot for Small Business: Do You Need One?",
  description:
    "Is an AI chatbot worth it for a small business? What it can answer, what should stay with your team, the risks to plan for and how to start small.",
  keywords: ["AI chatbot for small business", "website chatbot", "chatbot vs live chat", "AI automation"],
});

const SECTIONS: ArticleSection[] = [
  {
    id: "signs",
    title: "When does a chatbot help?",
    body: (
      <>
        <ul>
          <li>The same questions arrive again and again, such as hours, areas served or how to book.</li>
          <li>Enquiries come in evenings and weekends, when nobody is free to reply.</li>
          <li>Your team loses time collecting the same details before every quote.</li>
        </ul>
        <p>If you get only a few enquiries a week, a clear FAQ page and a quick reply may be enough.</p>
      </>
    ),
  },
  {
    id: "tasks",
    title: "What can it handle?",
    body: (
      <>
        <ul>
          <li>Answer common questions from information you have approved.</li>
          <li>Ask what the visitor needs and take their contact details.</li>
          <li>Offer booking times or send people to the right page.</li>
          <li>Pass the conversation to a person, with what has been said so far.</li>
        </ul>
      </>
    ),
  },
  {
    id: "human",
    title: "What should stay with a person?",
    body: (
      <>
        <p>
          Complaints, refunds, unusual requests and anything touching health, legal or money advice need a person.
          Make it easy to reach one at any point. A visitor stuck in a loop is worse off than one with no chatbot.
        </p>
      </>
    ),
  },
  {
    id: "start",
    title: "How to start small",
    body: (
      <>
        <ol>
          <li>List the questions you were asked most in the past month.</li>
          <li>Write a correct, short answer to each.</li>
          <li>Decide when the chatbot hands over to your team, and who receives it.</li>
          <li>Test it yourself with awkward and unexpected questions.</li>
          <li>Read the conversations each week and fill the gaps.</li>
        </ol>
      </>
    ),
  },
  {
    id: "privacy",
    title: "What about privacy?",
    body: (
      <>
        <p>
          Collect only what you need, say what you will do with it and check that the tool does not use your
          conversations to train public models. Our <a href="/responsible-ai">Responsible AI policy</a> sets out the
          rules we follow. For more ideas, see{" "}
          <a href="/blog/tasks-to-automate-with-ai">tasks a small business can automate with AI</a>.
        </p>
      </>
    ),
  },
];

export default function ChatbotArticle() {
  return (
    <ArticlePage
      post={POST}
      answer="An AI chatbot is worth considering if customers keep asking the same questions or contact you when nobody can reply. Let it handle routine answers and collect details, tell people it is AI, and always give them a way to reach a person."
      sections={SECTIONS}
      faqs={CHATBOT_FAQS}
      service={{ href: "/services/ai-automation", title: "Thinking about a chatbot?", text: "We build chatbots that hand over to your team.", button: "See AI services" }}
    />
  );
}
