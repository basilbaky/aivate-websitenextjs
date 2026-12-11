// /services/ai-automation "What should AI take off your plate?": three jobs beside one preview that switches
// with them. Same pattern and styles as SeoVisibility (radios + CSS :has(), HoverSelect for mice). The previews
// are decorative (aria-hidden) examples with placeholder content, no invented results. The assistant says it is
// AI and offers a person, as /responsible-ai promises.

import { HoverSelect } from "./HoverSelect";

const TASKS = [
  { id: "chat", kind: "AI chatbots", name: "Answer customers", text: "A chat assistant replies day or night, and passes people to your team when needed." },
  { id: "flow", kind: "Workflow automation", name: "Follow up on leads", text: "Every enquiry is saved, replied to and booked without anyone copying and pasting." },
  { id: "docs", kind: "Knowledge search", name: "Find information", text: "Your team asks a question and gets the answer from your own documents." },
];

const FLOW = ["New enquiry from your website", "Saved to your customer list", "Reply sent with available times", "Your team gets a reminder"];

export function AiTasks() {
  return (
    <HoverSelect className="av-found">
      <fieldset className="av-found-list">
        <legend className="av-sr-only">Three jobs AI can take on</legend>
        {TASKS.map((t, i) => (
          <label key={t.id} className="av-found-item">
            <input type="radio" name="av-ai" id={`av-ai-${t.id}`} className="av-sr-only" defaultChecked={i === 0} />
            <span className="av-found-ring" aria-hidden="true" />
            <span className="av-index">{t.kind}</span>
            <strong>{t.name}</strong>
            <span className="av-found-text">{t.text}</span>
          </label>
        ))}
      </fieldset>

      <div className="av-found-stage" aria-hidden="true">
        <div className="av-found-view" data-view="chat">
          <p className="av-found-ask">Are you open on Saturday?</p>
          <div className="av-found-card is-you">
            <b>AI assistant</b>
            <span>Yes, we&apos;re open Saturday from 9 to 4. Would you like me to book you in?</span>
            <p className="av-found-chips">
              <em>Book a time</em>
              <em>Talk to a person</em>
            </p>
          </div>
        </div>

        <div className="av-found-view" data-view="flow">
          {FLOW.map((step, i) => (
            <p key={step} className="av-found-flow">
              <i>{i + 1}</i>
              {step}
            </p>
          ))}
        </div>

        <div className="av-found-view" data-view="docs">
          <p className="av-found-query">What is our refund policy?</p>
          <div className="av-found-card is-you">
            <b>Answer</b>
            <span>Customers can ask for a refund within 30 days with a receipt.</span>
            <p className="av-found-chips">
              <em>Source: Store policy, page 2</em>
            </p>
          </div>
        </div>
      </div>
    </HoverSelect>
  );
}
