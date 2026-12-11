// /services/erp-implementation "What should your ERP bring together?": three areas of a business beside one
// preview that switches with them. Same pattern and styles as SeoVisibility (radios + CSS :has(), HoverSelect
// for mice). The previews are decorative (aria-hidden) examples of one record flowing through the system.

import { HoverSelect } from "./HoverSelect";

const AREAS = [
  { id: "sales", kind: "Sales", name: "Orders and customers", text: "Quotes, orders and customer history in one place." },
  { id: "stock", kind: "Operations", name: "Stock and purchasing", text: "See what you have, what is on the way and what to reorder." },
  { id: "money", kind: "Finance", name: "Invoices and accounts", text: "Invoices, payments and reports without retyping anything." },
];

const PREVIEWS = [
  { id: "sales", rows: ["Quote sent to customer", "Quote accepted", "Order created automatically", "Warehouse told to pack it"] },
  { id: "stock", rows: ["Order reserves the stock", "Stock falls below your minimum", "Purchase order drafted", "Delivery updates the count"] },
  { id: "money", rows: ["Order shipped", "Invoice created from the order", "Payment matched to the invoice", "Reports update themselves"] },
];

export function ErpAreas() {
  return (
    <HoverSelect className="av-found">
      <fieldset className="av-found-list">
        <legend className="av-sr-only">Three parts of your business an ERP connects</legend>
        {AREAS.map((a, i) => (
          <label key={a.id} className="av-found-item">
            <input type="radio" name="av-erp" id={`av-erp-${a.id}`} className="av-sr-only" defaultChecked={i === 0} />
            <span className="av-found-ring" aria-hidden="true" />
            <span className="av-index">{a.kind}</span>
            <strong>{a.name}</strong>
            <span className="av-found-text">{a.text}</span>
          </label>
        ))}
      </fieldset>

      <div className="av-found-stage" aria-hidden="true">
        {PREVIEWS.map((p) => (
          <div key={p.id} className="av-found-view" data-view={p.id}>
            {p.rows.map((row, i) => (
              <p key={row} className="av-found-flow">
                <i>{i + 1}</i>
                {row}
              </p>
            ))}
          </div>
        ))}
      </div>
    </HoverSelect>
  );
}
