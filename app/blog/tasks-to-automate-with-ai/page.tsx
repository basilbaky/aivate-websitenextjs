import ArticlePage, { articleMetadata, type ArticleSection } from "@/components/ArticlePage";
import { AI_TASKS_FAQS } from "@/lib/faqs";
import { getPost } from "@/lib/posts";

const POST = getPost("tasks-to-automate-with-ai");

export const metadata = articleMetadata(POST, {
  title: "7 Tasks a Small Business Can Automate With AI",
  description:
    "Seven tasks small businesses can automate with AI, from answering enquiries to data entry, plus what to keep human and how to start safely.",
  keywords: ["AI automation for small business", "tasks to automate with AI", "AI chatbot for business", "workflow automation"],
});

const SECTIONS: ArticleSection[] = [
  {
    id: "tasks",
    title: "Seven tasks worth automating",
    body: (
      <>
        <h3>1. Answering common questions</h3>
        <p>A chatbot can handle hours, prices you publish and “do you do this?”, and pass harder questions to a person.</p>
        <h3>2. Following up with new leads</h3>
        <p>Send a reply within minutes of an enquiry, then remind your team to call.</p>
        <h3>3. Booking and reminders</h3>
        <p>Let customers choose a time and receive reminders, so fewer appointments are missed.</p>
        <h3>4. Data entry</h3>
        <p>Pull details from forms, emails and invoices into your CRM or accounting system.</p>
        <h3>5. Finding information in documents</h3>
        <p>Ask a question and get the answer from your own manuals and policies, with a link to the source.</p>
        <h3>6. Asking for reviews</h3>
        <p>Send a polite request after each completed job.</p>
        <h3>7. Weekly reports</h3>
        <p>Gather leads, sales and ad spend into one summary.</p>
      </>
    ),
  },
  {
    id: "human",
    title: "What should stay human",
    body: (
      <>
        <ul>
          <li>Complaints and sensitive conversations.</li>
          <li>Decisions about hiring, credit, health or legal matters.</li>
          <li>Final approval of anything you publish.</li>
        </ul>
        <p>Here is <a href="/responsible-ai">how we use AI responsibly</a>.</p>
      </>
    ),
  },
  {
    id: "start",
    title: "How to start",
    body: (
      <>
        <ol>
          <li>Write down the tasks your team repeats each week.</li>
          <li>Pick one that takes a lot of time and is low risk.</li>
          <li>Automate it, and check the results for a few weeks.</li>
          <li>Only then move to the next one.</li>
        </ol>
        <p>
          Following up on quotes is often a good first choice. See{" "}
          <a href="/blog/why-do-customers-ghost-you">why customers ghost you, and what to write</a>.
        </p>
      </>
    ),
  },
  {
    id: "privacy",
    title: "Protect customer information",
    body: (
      <>
        <p>
          Do not paste customers&rsquo; personal details into free consumer AI tools. Use business tools with clear data
          terms, share only what the task needs, and tell people when they are talking to a bot.
        </p>
      </>
    ),
  },
];

export default function AiTasksArticle() {
  return (
    <ArticlePage
      post={POST}
      answer="The best tasks to automate with AI are the ones you repeat every day and can easily check: answering common questions, following up with new leads, booking appointments and copying information between systems. Keep a person in charge of anything that affects money, health or someone's rights."
      sections={SECTIONS}
      faqs={AI_TASKS_FAQS}
      service={{ href: "/services/ai-automation", title: "Which task first?", text: "We build chatbots and automated workflows around how you work.", button: "See AI automation" }}
    />
  );
}
