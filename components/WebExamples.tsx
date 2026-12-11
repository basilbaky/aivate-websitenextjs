// /services/web-development "What do you need?": three kinds of website beside a live client example that
// switches with them. Same pattern and styles as SeoVisibility (radios + CSS :has(), HoverSelect for mice).
// The examples are real sites from WEBSITES; hidden ones are visibility:hidden, so their links can't be focused.

import Image from "next/image";
import { WEBSITES } from "@/lib/catalog";
import { HoverSelect } from "./HoverSelect";

const TYPES = [
  { id: "business", kind: "Usually 3 to 6 weeks", name: "Business website", text: "Explains what you do and turns visitors into enquiries.", example: "Red Rabbit Learning Services" },
  { id: "store", kind: "Usually 6 to 12 weeks", name: "Online store", text: "Products, payments and orders, easy to manage yourself.", example: "Weave World" },
  { id: "booking", kind: "Appointments online", name: "Booking website", text: "Customers pick a service and book it without phoning.", example: "BK Auto Spa" },
];

export function WebExamples() {
  return (
    <HoverSelect className="av-found">
      <fieldset className="av-found-list">
        <legend className="av-sr-only">Three kinds of website we build</legend>
        {TYPES.map((t, i) => (
          <label key={t.id} className="av-found-item">
            <input type="radio" name="av-web" id={`av-web-${t.id}`} className="av-sr-only" defaultChecked={i === 0} />
            <span className="av-found-ring" aria-hidden="true" />
            <span className="av-index">{t.kind}</span>
            <strong>{t.name}</strong>
            <span className="av-found-text">{t.text}</span>
          </label>
        ))}
      </fieldset>

      <div className="av-found-stage">
        {TYPES.map((t) => {
          const site = WEBSITES.find((w) => w.name === t.example)!;
          return (
            <figure key={t.id} className="av-found-view av-found-site" data-view={t.id}>
              <a href={site.url} target="_blank" rel="noopener">
                <Image
                  src={site.shot}
                  alt={`${site.name} website, designed and built by Aivate Technologies`}
                  width={800}
                  height={500}
                  sizes="(max-width: 860px) 90vw, 560px"
                />
              </a>
              <figcaption>
                <strong>{site.name}</strong>
                <span>{[site.industry, site.location].filter(Boolean).join(" · ")}</span>
                <a href={site.url} target="_blank" rel="noopener" className="av-link">
                  Visit live site
                </a>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </HoverSelect>
  );
}
