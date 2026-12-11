// /services/cloud-solutions "What do you need from the cloud?": three needs beside one preview that switches
// with them. Same pattern and styles as SeoVisibility (radios + CSS :has(), HoverSelect for mice). The previews
// are decorative (aria-hidden) examples, with no invented savings or uptime figures.

import { HoverSelect } from "./HoverSelect";

const NEEDS = [
  { id: "move", kind: "Migration", name: "Move to the cloud", text: "We move your apps and data across in planned stages, so work carries on." },
  { id: "cost", kind: "Cost control", name: "Lower the bill", text: "We find servers and storage you pay for but don't use." },
  { id: "run", kind: "Managed services", name: "Keep it running", text: "We watch your systems, apply updates and check your backups." },
];

const PREVIEWS = [
  { id: "move", rows: ["Check what you run today", "Copy data across safely", "Test before switching", "Switch over at a quiet time"] },
  { id: "cost", rows: ["Idle server: switch off", "Oversized database: scale down", "Old backups: move to cheaper storage", "Budget alert: turned on"] },
  { id: "run", rows: ["Website: online", "Backups: checked", "Security updates: applied", "Alerts: sent to our team"] },
];

export function CloudNeeds() {
  return (
    <HoverSelect className="av-found">
      <fieldset className="av-found-list">
        <legend className="av-sr-only">Three things we do in the cloud</legend>
        {NEEDS.map((n, i) => (
          <label key={n.id} className="av-found-item">
            <input type="radio" name="av-cl" id={`av-cl-${n.id}`} className="av-sr-only" defaultChecked={i === 0} />
            <span className="av-found-ring" aria-hidden="true" />
            <span className="av-index">{n.kind}</span>
            <strong>{n.name}</strong>
            <span className="av-found-text">{n.text}</span>
          </label>
        ))}
      </fieldset>

      <div className="av-found-stage" aria-hidden="true">
        {PREVIEWS.map((p) => (
          <div key={p.id} className="av-found-view" data-view={p.id}>
            {p.rows.map((row, i) => (
              <p key={row} className="av-found-flow">
                <i>{p.id === "move" ? i + 1 : "✓"}</i>
                {row}
              </p>
            ))}
          </div>
        ))}
      </div>
    </HoverSelect>
  );
}
