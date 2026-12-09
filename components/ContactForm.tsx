"use client";

import { useState, type FormEvent } from "react";
import { SERVICES } from "@/lib/catalog";
import { SITE } from "@/lib/site";

type State = { kind: "idle" | "sending" | "ok" | "error"; message?: string };

/**
 * Posts to Formspree (SITE.formEndpoint). Without JavaScript the form still
 * submits as a normal POST and Formspree shows its own confirmation page.
 */
export default function ContactForm() {
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ kind: "sending" });
    try {
      const res = await fetch(SITE.formEndpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setState({ kind: "ok", message: "Thank you! We'll get back to you within one business day." });
    } catch {
      setState({
        kind: "error",
        message: `Sorry, something went wrong. Please email us at ${SITE.email} or call ${SITE.phone.display}.`,
      });
    }
  }

  return (
    <form className="av-form" action={SITE.formEndpoint} method="post" onSubmit={onSubmit}>
      <div className="av-field">
        <label htmlFor="cf-name">Full name</label>
        <input id="cf-name" name="name" autoComplete="name" required />
      </div>
      <div className="av-field">
        <label htmlFor="cf-email">Work email</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="av-field">
        <label htmlFor="cf-phone">Phone (optional)</label>
        <input id="cf-phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <div className="av-field">
        <label htmlFor="cf-company">Company</label>
        <input id="cf-company" name="company" autoComplete="organization" />
      </div>
      <div className="av-field full">
        <label htmlFor="cf-service">What do you need help with?</label>
        <select id="cf-service" name="service" defaultValue="">
          <option value="" disabled>
            Choose a service
          </option>
          {SERVICES.map((s) => (
            <option key={s.slug}>{s.name}</option>
          ))}
          <option>AI products / custom AI</option>
          <option>Not sure yet</option>
        </select>
      </div>
      <div className="av-field full">
        <label htmlFor="cf-message">Tell us about your project</label>
        <textarea id="cf-message" name="message" required placeholder="Goals, timeline, budget range…" />
      </div>
      {/* Honeypot for bots; Formspree ignores submissions that fill it. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden="true" />
      <input type="hidden" name="_subject" value="New enquiry from aivatetech.com" />
      {state.message && (
        <p className="av-form-status" role="status" data-state={state.kind}>
          {state.message}
        </p>
      )}
      <button type="submit" className="av-btn" disabled={state.kind === "sending"}>
        {state.kind === "sending" ? "Sending…" : "Send message"}
      </button>
      <p className="av-form-note">We reply within one business day. Your details are only used to respond to your enquiry.</p>
    </form>
  );
}
