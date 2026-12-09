import ContactForm from "@/components/ContactForm";
import PageShell from "@/components/PageShell";
import { SocialLinks } from "@/components/SocialIcons";
import { PageHero } from "@/components/ui";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { SITE, absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Us: Book a Free Strategy Call",
  description:
    "Contact Aivate Technologies in London, Ontario or Kochi, India. Email info@aivatetech.com or call +1 (226) 980-7754 to book a free strategy call about your website, marketing, cloud or AI project.",
  path: "/contact",
  keywords: ["contact Aivate Technologies", "web development quote", "digital marketing agency contact", "London Ontario IT company"],
});

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: absoluteUrl("/contact"),
  name: `Contact ${SITE.name}`,
  mainEntity: { "@id": `${SITE.url}/#organization` },
};

export default function ContactPage() {
  return (
    <PageShell schema={[contactSchema, breadcrumbSchema([{ name: "Contact", path: "/contact" }])]}>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your growth"
        intro="Tell us what you're working on. We'll reply within one business day with next steps, and the first strategy call is free."
        crumbs={[{ name: "Contact", path: "/contact" }]}
      />

      <section className="av-section" style={{ paddingTop: 0 }}>
        <div className="av-container av-contact">
          <div className="av-contact-info">
            <div>
              <h2>Email</h2>
              <a className="av-contact-value" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
            </div>
            <div>
              <h2>Phone</h2>
              <a className="av-contact-value" href={SITE.phone.href}>
                {SITE.phone.display}
              </a>
            </div>
            {SITE.offices.map((o) => (
              <div key={o.label}>
                <h2>{o.label}</h2>
                <address>
                  {o.lines.map((l) => (
                    <span key={l}>{l}</span>
                  ))}
                </address>
              </div>
            ))}
            <div>
              <h2>Follow Aivate</h2>
              <SocialLinks />
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </PageShell>
  );
}
