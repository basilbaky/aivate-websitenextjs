import { LEGAL_UPDATED } from "@/lib/legal-dates";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

const UPDATED = LEGAL_UPDATED["/cookie-policy"];

export const metadata = pageMetadata({
  title: "Cookie Policy",
  description:
    "Aivate Technologies' website uses no advertising or analytics cookies. Learn what cookies are, what this site stores, and how to control cookies in your browser.",
  path: "/cookie-policy",
});

// Keep this page true to the code: if an analytics tag, pixel, chat widget or embed is added,
// list it in the table below and add a consent banner before it loads.
const sections: LegalSection[] = [
  {
    id: "summary",
    title: "The short version",
    body: (
      <p>
        This website does <strong>not</strong> use advertising, tracking or analytics cookies, and it does not load third-party
        pixels such as the Meta Pixel or Google Ads tags. That is why you see no cookie banner.
      </p>
    ),
  },
  {
    id: "what-are-cookies",
    title: "What cookies are",
    body: (
      <p>
        Cookies are small text files a website stores in your browser. Similar technologies include local storage and tracking
        pixels. They can be &ldquo;strictly necessary&rdquo; (needed for a site to work), or used for preferences, analytics or
        advertising.
      </p>
    ),
  },
  {
    id: "what-we-use",
    title: "What this website stores",
    body: (
      <>
        <div className="av-legal-table-wrap">
          <table className="av-legal-table">
            <thead>
              <tr>
                <th scope="col">Type</th>
                <th scope="col">Used here?</th>
                <th scope="col">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Strictly necessary</td>
                <td>Only if needed</td>
                <td>Our hosting provider may set a short-lived technical cookie for security or load balancing. It holds no profile of you.</td>
              </tr>
              <tr>
                <td>Preferences</td>
                <td>No</td>
                <td>We do not store your preferences.</td>
              </tr>
              <tr>
                <td>Analytics</td>
                <td>No</td>
                <td>We do not run Google Analytics or similar tools on this website.</td>
              </tr>
              <tr>
                <td>Advertising</td>
                <td>No</td>
                <td>No ad pixels, retargeting or cross-site tracking.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Our contact form sends your message to Formspree when you press &ldquo;Send message&rdquo;. It does not set cookies on
          this website. Fonts and images are served from our own domain, not from third-party services.
        </p>
      </>
    ),
  },
  {
    id: "third-party",
    title: "Links and social media",
    body: (
      <p>
        Our social icons are plain links. Facebook, Instagram and LinkedIn only set their own cookies if you click through to their
        sites, under their own policies.
      </p>
    ),
  },
  {
    id: "control",
    title: "How to control cookies",
    body: (
      <p>
        You can block or delete cookies in your browser settings (Chrome, Safari, Firefox and Edge all offer this under Privacy).
        Blocking cookies will not stop this website from working.
      </p>
    ),
  },
  {
    id: "changes",
    title: "If this changes",
    body: (
      <p>
        If we add analytics or advertising tools in future, we will update this page first and ask for your consent before any
        non-essential cookie is set, as required in Canada, India and the Middle East.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Questions? Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. See also our <a href="/privacy-policy">Privacy policy</a>.
      </p>
    ),
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie policy"
      path="/cookie-policy"
      updated={UPDATED}
      intro="This website does not track you. Here is exactly what it stores and how you stay in control."
      sections={sections}
    />
  );
}
