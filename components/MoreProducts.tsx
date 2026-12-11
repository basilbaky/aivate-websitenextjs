// "More AI products" links at the foot of every product page.

import { TextLink } from "@/components/ui";
import { PRODUCTS } from "@/lib/catalog";

export default function MoreProducts({ path }: { path: string }) {
  return (
    <section className="av-section tight">
      <div className="av-container">
        <h2 className="av-eyebrow">More AI products</h2>
        <div className="av-actions" style={{ gap: 28 }}>
          {PRODUCTS.filter((p) => p.href !== path).map((p) => (
            <TextLink key={p.name} href={p.href}>
              {p.name}: {p.category}
            </TextLink>
          ))}
        </div>
      </div>
    </section>
  );
}
