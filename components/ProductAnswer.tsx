// The quotable definition under each hero, for featured snippets and AI overviews: a question, the product
// owner's one-sentence answer (`summary` in catalog.ts), then who offers it and where.

import { TextLink } from "@/components/ui";
import { PRODUCTS } from "@/lib/catalog";

const GUIDES: Record<string, { href: string; label: string }> = {
  CURA: { href: "/blog/what-is-an-ai-knowledge-assistant", label: "Guide: what is an AI knowledge assistant?" },
  RIVA: { href: "/blog/what-is-ai-video-analytics", label: "Guide: what is AI video analytics?" },
};

export default function ProductAnswer({ name }: { name: string }) {
  const product = PRODUCTS.find((p) => p.name === name)!;
  return (
    <section className="av-section tight">
      <div className="av-container">
        <h2 className="av-eyebrow">What is {name}?</h2>
        <p className="av-answer">
          <strong>{product.summary}</strong> {name} is available through Aivate Technologies in London, Ontario, serving businesses across Canada, India and the Middle East.
        </p>
        <div className="av-actions" style={{ gap: 28 }}>
          <TextLink href={GUIDES[name].href}>{GUIDES[name].label}</TextLink>
          <TextLink href="/services/ai-automation">See our AI automation services</TextLink>
        </div>
      </div>
    </section>
  );
}
