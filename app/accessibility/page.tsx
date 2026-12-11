import { LEGAL_UPDATED } from "@/lib/legal-dates";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

const UPDATED = LEGAL_UPDATED["/accessibility"];

export const metadata = pageMetadata({
  title: "Accessibility Statement",
  description:
    "Aivate Technologies' commitment to an accessible website: our WCAG 2.1 AA target, AODA (Ontario) approach, known limitations and how to ask for information in another format.",
  path: "/accessibility",
});

const sections: LegalSection[] = [
  {
    id: "commitment",
    title: "Our commitment",
    body: (
      <p>
        {SITE.name} wants everyone to be able to use our website and work with us, including people with disabilities. We follow
        the principles of the Accessibility for Ontarians with Disabilities Act (AODA): dignity, independence, integration and equal
        opportunity.
      </p>
    ),
  },
  {
    id: "standard",
    title: "Our standard",
    body: (
      <p>
        We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1, level AA, which is the standard named in Ontario&rsquo;s
        Integrated Accessibility Standards Regulation. We apply the same standard to the websites we build for clients, unless a
        client asks for a higher one.
      </p>
    ),
  },
  {
    id: "what-we-do",
    title: "What we have done",
    body: (
      <ul>
        <li>Semantic HTML with one main heading per page, landmarks and a logical heading order.</li>
        <li>Every function works with a keyboard, with a visible focus outline.</li>
        <li>Text and buttons meet colour-contrast requirements.</li>
        <li>Images have text alternatives, or are marked as decorative.</li>
        <li>Form fields have labels, and form errors and confirmations are announced to screen readers.</li>
        <li>Animations stop when your device is set to reduce motion.</li>
        <li>Pages work when zoomed to 200% and on small screens.</li>
      </ul>
    ),
  },
  {
    id: "limitations",
    title: "Known limitations",
    body: (
      <p>
        Some older service and product pages still use our previous design and may not yet fully meet WCAG 2.1 AA. We are moving
        them to the new design. If something on those pages is hard to use, contact us and we will give you the information another
        way.
      </p>
    ),
  },
  {
    id: "formats",
    title: "Alternative formats",
    body: (
      <p>
        If you need any information from this website in another format, such as plain text, large print or a phone conversation,
        ask us and we will provide it at no cost, as soon as we can.
      </p>
    ),
  },
  {
    id: "feedback",
    title: "Feedback",
    body: (
      <>
        <p>Tell us about any barrier you meet. We reply within two business days.</p>
        <ul>
          <li>
            Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </li>
          <li>
            Phone: <a href={SITE.phone.href}>{SITE.phone.display}</a>
          </li>
          <li>Mail: {SITE.offices[0].lines.join(", ")}</li>
        </ul>
      </>
    ),
  },
];

export default function AccessibilityPage() {
  return (
    <LegalPage
      title="Accessibility"
      path="/accessibility"
      updated={UPDATED}
      intro="We build for everyone. Here is the standard we work to, what we have done and how to tell us about a barrier."
      sections={sections}
    />
  );
}
