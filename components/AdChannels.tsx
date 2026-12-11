// /services/paid-ads-social-media "Where your ads run": three platforms beside one ad preview that switches
// with them. Same pattern and styles as SeoVisibility (radios + CSS :has(), HoverSelect for mice). The previews
// are decorative (aria-hidden); "Your Business" is a placeholder, with no invented results.

import { HoverSelect } from "./HoverSelect";

const CHANNELS = [
  { id: "google", kind: "Ready to buy", name: "Google Ads", text: "Show up the moment someone searches for what you sell." },
  { id: "meta", kind: "Discover you", name: "Facebook & Instagram ads", text: "Reach local people by interest, age and area as they scroll." },
  { id: "pro", kind: "Specific audiences", name: "LinkedIn & TikTok ads", text: "LinkedIn for business buyers, TikTok for short video audiences." },
];

export function AdChannels() {
  return (
    <HoverSelect className="av-found">
      <fieldset className="av-found-list">
        <legend className="av-sr-only">Three places your ads can run</legend>
        {CHANNELS.map((c, i) => (
          <label key={c.id} className="av-found-item">
            <input type="radio" name="av-ads" id={`av-ads-${c.id}`} className="av-sr-only" defaultChecked={i === 0} />
            <span className="av-found-ring" aria-hidden="true" />
            <span className="av-index">{c.kind}</span>
            <strong>{c.name}</strong>
            <span className="av-found-text">{c.text}</span>
          </label>
        ))}
      </fieldset>

      <div className="av-found-stage" aria-hidden="true">
        <div className="av-found-view" data-view="google">
          <p className="av-found-query">emergency plumber</p>
          <div className="av-found-card is-you">
            <small>Sponsored · yourbusiness.com</small>
            <b>Emergency Plumber | Here Today</b>
            <span>Fast repairs and clear pricing. Call now or book online.</span>
            <p className="av-found-chips">
              <em>Call now</em>
              <em>Get a quote</em>
            </p>
          </div>
          <div className="av-found-ghost">
            <i />
            <i />
          </div>
        </div>

        <div className="av-found-view" data-view="meta">
          <div className="av-found-card is-you">
            <b>Your Business</b>
            <small>Sponsored</small>
            <div className="av-found-creative">Leaky tap? Fixed today.</div>
            <p className="av-found-chips">
              <em>Book now</em>
            </p>
          </div>
        </div>

        <div className="av-found-view" data-view="pro">
          <div className="av-found-card is-you">
            <b>Your Business</b>
            <small>Promoted</small>
            <span>Managing an office building? Plan plumbing maintenance before something breaks.</span>
            <div className="av-found-creative is-dark">Maintenance plans for property managers</div>
            <p className="av-found-chips">
              <em>Learn more</em>
            </p>
          </div>
        </div>
      </div>
    </HoverSelect>
  );
}
