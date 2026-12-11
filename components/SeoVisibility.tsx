// /services/seo "Where you get found": three choices (Google, Maps, AI answers) beside one preview that
// switches with them. Hover (mouse), tap or arrow keys pick one. Native radios + CSS :has() do the work;
// HoverSelect only adds hover-to-select for mice. The previews are decorative (aria-hidden) and stacked in
// one grid cell, so nothing moves when they swap. "Your Business" is a placeholder, with no invented ratings.

import { HoverSelect } from "./HoverSelect";

const PLACES = [
  { id: "google", name: "Google search", kind: "SEO", text: "Your pages show up when people search for what you sell." },
  { id: "maps", name: "Google Maps", kind: "Local SEO", text: "Nearby customers find your listing, then call or visit." },
  { id: "ai", name: "AI answers", kind: "AEO & GEO", text: "ChatGPT, Gemini and AI overviews can understand and cite you." },
];

export function SeoVisibility() {
  return (
    <HoverSelect className="av-found">
      <fieldset className="av-found-list">
        <legend className="av-sr-only">Three places customers can find you</legend>
        {PLACES.map((p, i) => (
          <label key={p.id} className="av-found-item">
            <input type="radio" name="av-found" id={`av-found-${p.id}`} className="av-sr-only" defaultChecked={i === 0} />
            <span className="av-found-ring" aria-hidden="true" />
            <span className="av-index">{p.kind}</span>
            <strong>{p.name}</strong>
            <span className="av-found-text">{p.text}</span>
          </label>
        ))}
      </fieldset>

      <div className="av-found-stage" aria-hidden="true">
        <div className="av-found-view" data-view="google">
          <p className="av-found-query">plumber near me</p>
          <div className="av-found-card is-you">
            <small>yourbusiness.com</small>
            <b>Your Business | Local Plumber</b>
            <span>Same-day repairs. Clear pricing. Book online.</span>
          </div>
          <div className="av-found-ghost">
            <i />
            <i />
          </div>
          <div className="av-found-ghost">
            <i />
            <i />
          </div>
        </div>

        <div className="av-found-view" data-view="maps">
          <div className="av-found-map">
            <i className="av-found-pin" />
            <i className="av-found-pin" />
            <i className="av-found-pin is-you" />
          </div>
          <div className="av-found-card is-you">
            <b>Your Business</b>
            <span>Plumber · Open now</span>
            <p className="av-found-chips">
              <em>Call</em>
              <em>Directions</em>
              <em>Website</em>
            </p>
          </div>
        </div>

        <div className="av-found-view" data-view="ai">
          <p className="av-found-ask">Who can fix a leaking tap near me today?</p>
          <div className="av-found-card is-you">
            <b>AI answer</b>
            <span>
              <mark>Your Business</mark> offers same-day plumbing repairs in your area and takes bookings online.
            </span>
            <p className="av-found-chips">
              <em>Source: yourbusiness.com</em>
            </p>
          </div>
        </div>
      </div>
    </HoverSelect>
  );
}
