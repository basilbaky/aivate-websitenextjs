import ArticlePage, { articleMetadata, type ArticleSection } from "@/components/ArticlePage";
import { GHOSTING_FAQS } from "@/lib/faqs";
import { getPost } from "@/lib/posts";

const POST = getPost("why-do-customers-ghost-you");

export const metadata = articleMetadata(POST, {
  title: "Why Do Customers Ghost You After a Quote?",
  description:
    "You sent the price and heard nothing back. The usual reasons customers go quiet, what to write in a follow-up and when it is time to let it go.",
  keywords: ["why do customers ghost you", "why do clients ghost you", "how to follow up on a quote", "client not responding"],
});

const SECTIONS: ArticleSection[] = [
  {
    id: "personal",
    title: "Is it something I did?",
    body: (
      <>
        <p>
          Usually you cannot know, and that is what makes it hurt. A clear &ldquo;no&rdquo; ends the story. Silence
          leaves you rereading your own message, wondering if the price was too high or the tone was wrong.
        </p>
        <p>
          Think of the last quote you asked for and never answered. You probably did not dislike the person. You got
          busy, or felt awkward saying no. Your customers are no different.
        </p>
      </>
    ),
  },
  {
    id: "reasons",
    title: "Why do customers go quiet after asking the price?",
    body: (
      <>
        <ul>
          <li><strong>The price surprised them.</strong> Saying &ldquo;I can&rsquo;t afford it&rdquo; is embarrassing, so they say nothing.</li>
          <li><strong>They have a doubt they did not mention.</strong> What is included? What if it goes wrong?</li>
          <li><strong>They are comparing.</strong> A price with no explanation is easy to compare on price alone.</li>
          <li><strong>Someone else has to agree.</strong> A partner or a boss has not looked at it yet.</li>
          <li><strong>Life got in the way.</strong> They meant to reply, and now it feels too late.</li>
          <li><strong>Someone else answered first.</strong> By the time your quote arrived, they had already said yes.</li>
        </ul>
        <p>Only some of these are about price, and you can do something about most of them.</p>
      </>
    ),
  },
  {
    id: "message",
    title: "What should I say when a customer stops replying?",
    body: (
      <>
        <p>Make replying easy, and make &ldquo;no&rdquo; a safe answer. Here are three messages you can copy.</p>
        <p><strong>After two or three days, offer help:</strong></p>
        <p>
          &ldquo;Hi Sam, I wanted to check the quote reached you. Is there anything in it you would like me to explain
          or change?&rdquo;
        </p>
        <p><strong>About a week later, give them a choice:</strong></p>
        <p>
          &ldquo;Hi Sam, if the full job is more than you planned for, we could start with just the first part. Would
          that help?&rdquo;
        </p>
        <p><strong>A week or two after that, close it kindly:</strong></p>
        <p>
          &ldquo;Hi Sam, I&rsquo;ll close this quote for now so I&rsquo;m not filling your inbox. If the timing is
          better later, just reply here and we&rsquo;ll pick it up.&rdquo;
        </p>
        <p>
          The last one often feels the hardest to send. It also takes the pressure off both of you. Avoid &ldquo;Have you
          decided yet?&rdquo;, which asks for an answer without giving any help.
        </p>
      </>
    ),
  },
  {
    id: "prevent",
    title: "How do I stop it happening next time?",
    body: (
      <>
        <ol>
          <li>Reply quickly, even if it is only to say when the full quote will arrive.</li>
          <li>Ask about budget and timing before you write the quote.</li>
          <li>Say what the price includes, in plain words, next to the number.</li>
          <li>Offer two options, so the choice is not only yes or no.</li>
          <li>Agree the next step: &ldquo;Shall I call on Thursday to go through it?&rdquo;</li>
          <li>Give the quote an end date, so there is a natural reason to talk again.</li>
        </ol>
      </>
    ),
  },
  {
    id: "let-go",
    title: "When should I let it go?",
    body: (
      <>
        <p>
          After about three friendly messages with no answer, stop. It is not giving up. That energy belongs to
          the people who are talking to you.
        </p>
        <p>
          If follow-ups slip because you are the one doing the work, the quoting and the replying, a reminder in your
          calendar is a good start. Later, follow-up is one of the{" "}
          <a href="/blog/tasks-to-automate-with-ai">tasks a small business can automate</a>. And if people go quiet
          before they even ask for a price, read{" "}
          <a href="/blog/website-traffic-but-no-leads">why a website gets traffic but no leads</a>.
        </p>
      </>
    ),
  },
];

export default function GhostingArticle() {
  return (
    <ArticlePage
      post={POST}
      opening="You answered their questions. You worked out a fair price, maybe late in the evening. They said “thanks, I’ll get back to you”, and then nothing. If you keep checking your phone, this is for you."
      answer="Customers usually ghost you because the price surprised them, they have a doubt they did not mention, they are comparing options or life got busy. It is rarely personal. Send up to three short, friendly follow-ups that offer help and make it easy to say no, then let it go."
      sections={SECTIONS}
      faqs={GHOSTING_FAQS}
      service={{ href: "/services/ai-automation", title: "No time to chase?", text: "See how follow-ups can go out on time while you do the work.", button: "See how it works" }}
    />
  );
}
