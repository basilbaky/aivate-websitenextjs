import { LEGAL_UPDATED } from "@/lib/legal-dates";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

const UPDATED = LEGAL_UPDATED["/responsible-ai"];

export const metadata = pageMetadata({
  title: "Responsible AI Policy",
  description:
    "How Aivate Technologies, an AI-driven marketing agency, uses AI: human review of all work, client data protection, transparency about AI content, and fair, lawful advertising.",
  path: "/responsible-ai",
});

const sections: LegalSection[] = [
  {
    id: "why",
    title: "Why we have this policy",
    body: (
      <p>
        {SITE.name} is an AI-driven agency: we use AI to research, write, design, analyse campaigns and automate work, and we build
        AI products and chatbots for clients. This policy explains the rules our team follows, so clients and their customers can
        trust the result.
      </p>
    ),
  },
  {
    id: "human-review",
    title: "People stay in charge",
    body: (
      <p>
        AI assists our team; it does not replace it. A person reviews, edits and approves all AI-assisted work, including copy,
        designs, code, ads and reports, before it goes to a client or goes live. People make the strategic and budget decisions on
        every account.
      </p>
    ),
  },
  {
    id: "data",
    title: "Client data and confidentiality",
    body: (
      <ul>
        <li>We only use business-grade AI tools whose terms do not allow our inputs to train public models.</li>
        <li>We do not enter clients&rsquo; confidential information or customers&rsquo; personal information into consumer AI tools.</li>
        <li>We give AI tools only the data a task needs, and we follow each client&rsquo;s own rules where they are stricter.</li>
        <li>
          Personal information is handled as set out in our <a href="/privacy-policy">Privacy policy</a>.
        </li>
      </ul>
    ),
  },
  {
    id: "accuracy",
    title: "Accuracy and originality",
    body: (
      <p>
        AI can be wrong. We fact-check claims, statistics and sources before publishing, and we do not publish AI content that
        invents reviews, testimonials, credentials or results. Content is checked for plagiarism and written to help readers, in line
        with search engines&rsquo; guidance on helpful content.
      </p>
    ),
  },
  {
    id: "transparency",
    title: "Transparency",
    body: (
      <p>
        We tell clients which parts of a project use AI. Chatbots and voice agents we build say they are AI, not people, and offer a
        way to reach a human. We label realistic AI-generated images or video of people or events where the audience could be
        misled, and we follow the AI disclosure rules of each ad platform.
      </p>
    ),
  },
  {
    id: "fairness",
    title: "Fairness and lawful advertising",
    body: (
      <p>
        We do not use AI to create deceptive ads, deepfakes of real people, or targeting that discriminates on protected grounds.
        Campaigns follow advertising law and platform policies in each market we serve, including Canada&rsquo;s Competition Act and
        CASL.
      </p>
    ),
  },
  {
    id: "ownership",
    title: "Ownership",
    body: (
      <p>
        Work we deliver, including AI-assisted work, is owned as set out in the client&rsquo;s agreement. We do not knowingly use AI
        to copy protected brands, artwork or other people&rsquo;s content.
      </p>
    ),
  },
  {
    id: "review",
    title: "Keeping this policy current",
    body: (
      <p>
        AI and the laws around it are changing quickly. We review this policy and the tools we use at least once a year. Questions or
        concerns? Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    ),
  },
];

export default function ResponsibleAiPage() {
  return (
    <LegalPage
      title="Responsible AI"
      path="/responsible-ai"
      updated={UPDATED}
      intro="We use AI to work faster and smarter for clients. These are the rules that keep that work accurate, private and fair."
      sections={sections}
    />
  );
}
