import ArticlePage, { articleMetadata, type ArticleSection } from "@/components/ArticlePage";
import { CLOUD_MOVE_FAQS } from "@/lib/faqs";
import { getPost } from "@/lib/posts";

const POST = getPost("cloud-migration-checklist");

export const metadata = articleMetadata(POST, {
  title: "Cloud Migration Checklist for Small Businesses",
  description:
    "A cloud migration checklist for small businesses: what to list, back up, move first and test, so you switch to the cloud without losing data or time.",
  keywords: ["cloud migration checklist", "moving to the cloud small business", "cloud migration steps", "AWS Azure migration"],
});

const SECTIONS: ArticleSection[] = [
  {
    id: "before",
    title: "Before you move",
    body: (
      <>
        <ul>
          <li>List your applications, files, email, databases and who uses them.</li>
          <li>Note what you pay now, including hardware and support.</li>
          <li>Check where your data is legally allowed to be stored.</li>
          <li>Decide what can be retired instead of moved.</li>
        </ul>
      </>
    ),
  },
  {
    id: "plan",
    title: "Make the plan",
    body: (
      <>
        <ul>
          <li>Choose a provider that supports your software.</li>
          <li>Decide who gets access to what, and turn on multi-factor sign-in.</li>
          <li>Set a budget alert so the bill never surprises you.</li>
          <li>Pick a quiet time for the switch and tell your team.</li>
        </ul>
      </>
    ),
  },
  {
    id: "move",
    title: "Move in stages",
    body: (
      <>
        <ol>
          <li>Back up everything, and test that you can restore it.</li>
          <li>Move something low-risk first, such as archived files.</li>
          <li>Test with a few users and fix problems.</li>
          <li>Move the main systems.</li>
          <li>Keep the old system available until the new one has run well.</li>
        </ol>
      </>
    ),
  },
  {
    id: "after",
    title: "After the move",
    body: (
      <>
        <ul>
          <li>Check backups are running in the new setup.</li>
          <li>Remove access for anyone who no longer needs it.</li>
          <li>Review the bill monthly and switch off what you do not use.</li>
        </ul>
      </>
    ),
  },
];

export default function CloudChecklistArticle() {
  return (
    <ArticlePage
      post={POST}
      answer="To move to the cloud safely: list everything you run, decide what needs to move, take a backup and test that it restores, move something low-risk first, then move the rest and keep the old system until you are sure the new one works."
      sections={SECTIONS}
      faqs={CLOUD_MOVE_FAQS}
      service={{ href: "/services/cloud-solutions", title: "Planning a move?", text: "We plan, migrate and look after cloud systems.", button: "See cloud services" }}
    />
  );
}
