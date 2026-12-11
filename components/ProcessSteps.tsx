// Home "How we work": four steps in one bordered grid under a "Step N of 4" progress bar.
// Hover (mouse), tap or arrow keys pick a step: the bar fills to it, its ring fills, and the
// steps before it show as done. Native radios + CSS :has() do the work; HoverSelect only adds
// hover-to-select for mice. The progress header is decorative (aria-hidden): the steps are the text.

import { HoverSelect } from "./HoverSelect";

const STEPS = [
  { phase: "Discover", title: "A free strategy call", text: "We learn your goals and budget, and tell you honestly where to start." },
  { phase: "Plan", title: "A fixed-scope proposal", text: "Deliverables, timeline, price and the metrics we will move. No surprises." },
  { phase: "Build", title: "Short, visible sprints", text: "Work ships every one to two weeks, with your feedback built in." },
  { phase: "Grow", title: "Measured every month", text: "SEO, ads and optimisation, with a monthly report on what changed." },
];

export function ProcessSteps() {
  return (
    <HoverSelect className="av-steps">
      <div className="av-steps-progress" aria-hidden="true">
        <p className="av-steps-meta">
          <span className="av-steps-swap">
            <span className="av-steps-strip">
              {STEPS.map((s, i) => (
                <span key={s.phase}>Step {i + 1} of 4</span>
              ))}
            </span>
          </span>
          <span className="av-steps-swap av-steps-swap-end">
            <span className="av-steps-strip">
              {STEPS.map((s, i) => (
                <span key={s.phase}>{(i + 1) * 25}% of the way</span>
              ))}
            </span>
          </span>
        </p>
        <span className="av-steps-bar" />
      </div>

      <fieldset className="av-steps-grid">
        <legend className="av-sr-only">How we work, in four steps</legend>
        {STEPS.map((s, i) => (
          <label key={s.phase} className="av-step" data-step={i + 1}>
            <input type="radio" name="av-steps" className="av-sr-only" defaultChecked={i === 0} />
            <span className="av-step-ring" aria-hidden="true" />
            <span className="av-step-phase">
              {String(i + 1).padStart(2, "0")} · {s.phase}
            </span>
            <strong className="av-step-title">{s.title}</strong>
            <span className="av-step-text">{s.text}</span>
          </label>
        ))}
      </fieldset>

      <div className="av-steps-foot">
        <p>It starts with a free strategy call</p>
        <a href="/contact" className="av-btn">
          Book a free call
        </a>
      </div>
    </HoverSelect>
  );
}
