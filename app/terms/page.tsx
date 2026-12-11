import { LEGAL_UPDATED } from "@/lib/legal-dates";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

const UPDATED = LEGAL_UPDATED["/terms"];

export const metadata = pageMetadata({
  title: "Terms of Use",
  description:
    "The terms for using the Aivate Technologies website: content and intellectual property, acceptable use, AI product information, liability and governing law (Ontario, Canada).",
  path: "/terms",
});

const Mail = () => <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;

const sections: LegalSection[] = [
  {
    id: "agreement",
    title: "Agreement to these terms",
    body: (
      <p>
        These terms apply to your use of {SITE.url.replace(/^https?:\/\//, "")} (the &ldquo;website&rdquo;), run by {SITE.name}{" "}
        (&ldquo;Aivate&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). By using the website you accept them. If you do not agree,
        please do not use it.
      </p>
    ),
  },
  {
    id: "client-work",
    title: "Client projects",
    body: (
      <p>
        These terms cover the website only. Projects we deliver for clients (websites, SEO, paid advertising, AI automation, cloud,
        ERP and our AI products) are governed by the proposal, statement of work or service agreement signed with each client. If
        those documents conflict with these terms, the signed agreement wins.
      </p>
    ),
  },
  {
    id: "content",
    title: "Website content",
    body: (
      <p>
        We write the content on this website to inform, not as professional, legal or financial advice. We keep it accurate and up
        to date, but results described (such as rankings, leads or return on ad spend) depend on each business and market and are
        not guaranteed. Prices, features and availability may change without notice.
      </p>
    ),
  },
  {
    id: "ip",
    title: "Intellectual property",
    body: (
      <>
        <p>
          The website and its content, including text, design, graphics, logos and code, belong to Aivate or its licensors and are protected by copyright and trademark law.
          The AI products CURA, RIVA, VOCO, NOHO, CHMP, VOLT and SNIP and their names belong to their respective owners.
          Client names and logos shown in our work belong to their owners.
        </p>
        <p>
          You may view, share links to and print pages for your own, non-commercial use. You may not copy, republish or sell our
          content, or use our name or logos, without our written permission. Short quotations with a link back to the source are
          welcome.
        </p>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <p>When using the website, you agree not to:</p>
        <ul>
          <li>break any law, or use the website to send spam or misleading information;</li>
          <li>try to gain unauthorised access to the website, its servers or our systems;</li>
          <li>upload or send malware, or disrupt the website&rsquo;s operation;</li>
          <li>scrape the website in a way that overloads it, or use it to build a competing service;</li>
          <li>pretend to be someone else when contacting us.</li>
        </ul>
        <p>
          Search engines and AI assistants are welcome to read and cite our pages. Our <a href="/llms.txt">llms.txt</a> file
          summarises the company for them.
        </p>
      </>
    ),
  },
  {
    id: "submissions",
    title: "What you send us",
    body: (
      <p>
        When you send us a message, brief or files, you confirm you have the right to share them. We use them to answer you and
        prepare a proposal, and we treat project details as confidential. Personal information is handled as described in our{" "}
        <a href="/privacy-policy">Privacy policy</a>.
      </p>
    ),
  },
  {
    id: "third-party",
    title: "Third-party links",
    body: (
      <p>
        The website links to other sites, such as our social media profiles and platforms we work with. We do not control them and
        are not responsible for their content or privacy practices.
      </p>
    ),
  },
  {
    id: "disclaimer",
    title: "Disclaimer",
    body: (
      <p>
        The website is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. To the extent the law allows, we make no
        warranties that it will be uninterrupted, error-free or free of harmful components, and we disclaim all implied warranties,
        including fitness for a particular purpose.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <p>
        To the extent the law allows, Aivate is not liable for any indirect, incidental, special or consequential loss, or for lost
        profits, revenue or data, arising from your use of the website or reliance on its content. Nothing in these terms limits
        liability that cannot be limited by law.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: (
      <p>
        These terms are governed by the laws of the Province of Ontario and the federal laws of Canada that apply there. Any dispute
        about the website will be heard in the courts of Ontario, unless the law of your country gives you the right to bring it
        elsewhere.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        We may update these terms from time to time. The date at the top shows the latest version. Using the website after a
        change means you accept the updated terms.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Questions about these terms? Email <Mail /> or call <a href={SITE.phone.href}>{SITE.phone.display}</a>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      path="/terms"
      updated={UPDATED}
      intro="The rules for using this website. Client projects are covered by the agreement we sign with each client."
      sections={sections}
    />
  );
}
