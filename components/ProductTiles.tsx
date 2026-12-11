// A grid of icon cards. `numbered` shows the order instead, with a line joining the steps.

import ProductIcon, { type IconName } from "@/components/ProductIcon";

export default function ProductTiles({
  items,
  numbered = false,
}: {
  items: { icon?: IconName; label?: string; title: string; text: string }[];
  numbered?: boolean;
}) {
  const List = numbered ? "ol" : "ul";
  return (
    <List className={`av-pp-tiles${numbered ? " is-steps" : ""}`}>
      {items.map((t, i) => (
        <li key={t.title}>
          {numbered ? (
            <span className="av-pp-num" aria-hidden="true">
              {i + 1}
            </span>
          ) : (
            t.icon && <ProductIcon name={t.icon} />
          )}
          {t.label && <span className="av-index">{t.label}</span>}
          <h3>{t.title}</h3>
          <p>{t.text}</p>
        </li>
      ))}
    </List>
  );
}
