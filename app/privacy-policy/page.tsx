import { LEGAL_UPDATED } from "@/lib/legal-dates";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

const UPDATED = LEGAL_UPDATED["/privacy-policy"];
const HQ = SITE.offices[0];

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Aivate Technologies collects, uses, shares and protects personal information, in line with PIPEDA (Canada), India's DPDP Act and UAE data protection law.",
  path: "/privacy-policy",
});

const Mail = () => <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;

const sections: LegalSection[] = [
  {
    id: "summary",
    title: "The short version",
    body: (
      <ul>
        <li>We only collect what you give us (for example through the contact form) and basic technical data our servers need.</li>
        <li>We use it to reply to you, deliver our services and run this website. We never sell personal information.</li>
        <li>This website does not use advertising or analytics cookies.</li>
        <li>
          You can ask to see, correct or delete your information at any time by emailing <Mail />.
        </li>
      </ul>
    ),
  },
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          {SITE.name} (&ldquo;Aivate&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is a digital marketing and technology agency
          headquartered at {HQ.lines.join(", ")}, with a delivery centre in Kochi, India. We are responsible for the personal
          information described in this policy.
        </p>
        <p>
          This policy covers {SITE.url.replace(/^https?:\/\//, "")} and the ways we handle information when you contact us,
          become a client or apply to work with us. It does not cover third-party websites we link to.
        </p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "Information we collect",
    body: (
      <>
        <p>
          <strong>Information you give us.</strong> When you fill in our contact form, email, call or book a meeting, we collect
          your name, work email, phone number (optional), company, the service you are interested in and anything you write in
          your message.
        </p>
        <p>
          <strong>Client information.</strong> When you hire us, we collect billing and contact details for your team and, where the
          work needs it, access to accounts such as your website, analytics, ad platforms or CRM.
        </p>
        <p>
          <strong>Technical information.</strong> Like every website, our hosting provider automatically receives your IP address,
          browser type, the pages you request and the time of the request. These server logs are used for security and
          troubleshooting and are kept for a short period.
        </p>
        <p>
          <strong>Job applicants.</strong> If you apply to work with us, we collect your CV and the information you choose to share.
        </p>
        <p>We do not knowingly collect information from children under 16, and we do not ask for sensitive personal information.</p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use it",
    body: (
      <ul>
        <li>To answer your enquiry, prepare proposals and schedule calls.</li>
        <li>To deliver, manage and invoice the services you hire us for.</li>
        <li>To keep this website secure, working and fast.</li>
        <li>To send you updates you have asked for. You can unsubscribe at any time.</li>
        <li>To meet legal, tax and accounting obligations.</li>
      </ul>
    ),
  },
  {
    id: "legal-basis",
    title: "Consent and legal basis",
    body: (
      <>
        <p>
          We collect and use personal information with your consent, which you give when you send us your details, or where it
          is needed to perform a contract with you, to meet a legal obligation, or for our legitimate business interests (such as
          keeping the website secure). You can withdraw consent at any time, subject to legal or contractual limits.
        </p>
        <p>
          We follow Canada&rsquo;s Personal Information Protection and Electronic Documents Act (PIPEDA), India&rsquo;s Digital
          Personal Data Protection Act, 2023, and, for clients in the Middle East, the UAE Personal Data Protection Law and
          Qatar&rsquo;s Personal Data Privacy Protection Law, as they apply to us. Marketing emails follow Canada&rsquo;s Anti-Spam
          Legislation (CASL).
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <p>We never sell or rent personal information. We share it only with:</p>
        <ul>
          <li>
            <strong>Service providers</strong> who help us run our business, such as our website host, our form provider
            (Formspree, which receives contact form submissions), email and file storage, accounting software and video-call tools.
            They may only use the information to provide their service to us.
          </li>
          <li>
            <strong>Our own team</strong> in Canada and India, on a need-to-know basis.
          </li>
          <li>
            <strong>Authorities</strong> when the law requires it, or to protect our rights, clients or the public.
          </li>
          <li>
            <strong>A buyer or successor</strong> if our business is sold or merged, under the same protections.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "client-data",
    title: "Data we handle for clients",
    body: (
      <p>
        When we run campaigns, build websites or automate workflows for a client, we may process personal information about that
        client&rsquo;s own customers (for example leads from an ad form or contacts in a CRM). In that case we act on the
        client&rsquo;s instructions as their service provider, under our written agreement with them. The client&rsquo;s own
        privacy policy applies to that information. Questions about it should go to the client first.
      </p>
    ),
  },
  {
    id: "ai-tools",
    title: "AI tools",
    body: (
      <p>
        We use AI tools in our work. We do not put a client&rsquo;s confidential or personal information into AI tools that use it
        to train public models, and a person reviews AI-assisted work before it is delivered. See our{" "}
        <a href="/responsible-ai">Responsible AI policy</a> for details.
      </p>
    ),
  },
  {
    id: "transfers",
    title: "International transfers",
    body: (
      <p>
        We work from Canada and India, and some of our service providers store data in other countries, including the United
        States. Information may therefore be processed outside your country, where privacy laws may differ. We use contracts and
        security measures to protect it wherever it is processed.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <p>
        We keep enquiries for up to two years if they do not lead to a project, client records for as long as the relationship
        lasts plus the period tax and accounting laws require (generally up to seven years), and server logs for a short period.
        After that we delete or anonymise the information.
      </p>
    ),
  },
  {
    id: "security",
    title: "How we protect it",
    body: (
      <p>
        We use encrypted connections (HTTPS), access controls, two-factor authentication on business accounts and least-privilege
        access to client systems. No method of transmission or storage is completely secure. If a breach creates a real risk of
        significant harm, we will notify you and the relevant regulator as the law requires.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>Depending on where you live, you have the right to:</p>
        <ul>
          <li>access the personal information we hold about you;</li>
          <li>correct it if it is wrong or incomplete;</li>
          <li>ask us to delete it, or withdraw your consent;</li>
          <li>object to marketing, or unsubscribe from it at any time;</li>
          <li>nominate someone to exercise your rights (India);</li>
          <li>complain to a regulator.</li>
        </ul>
        <p>
          Email <Mail /> to make a request. We reply within 30 days. In Canada you can also contact the Office of the Privacy
          Commissioner of Canada; in India, the Data Protection Board of India.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: (
      <p>
        This website does not set advertising or analytics cookies. Read our <a href="/cookie-policy">Cookie policy</a> for the
        details and what would change if we add any.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy as our services or the law change. The date at the top shows the latest version. If a change is
        significant, we will say so on this page and, where appropriate, tell you directly.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact our privacy officer",
    body: (
      <address className="av-legal-address">
        <strong>Privacy Officer, {SITE.name}</strong>
        <span>{HQ.lines.join(", ")}</span>
        <span>
          Email: <Mail />
        </span>
        <span>
          Phone: <a href={SITE.phone.href}>{SITE.phone.display}</a>
        </span>
      </address>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      path="/privacy-policy"
      updated={UPDATED}
      intro="What we collect, why we collect it, who we share it with and the choices you have. Written in plain language."
      sections={sections}
    />
  );
}
