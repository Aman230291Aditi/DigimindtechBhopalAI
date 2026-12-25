"use client";

import { FormEvent, useState } from "react";

type Props = {
  /** Your office photo (wide, about 1542 x 461). */
  imageSrc?: string;
  /** Send the form to your API. Throw an error if it fails. */
  onSubmit?: (data: Record<string, string>) => Promise<void>;
};

const projects = [
  "Automating internal workflows across CRM, support, and operations",
  "Integrating systems such as Salesforce, HubSpot, Slack, or internal tools",
  "Building internal AI assistants or operational agents",
  "Creating data pipelines and automated reporting",
];
const callSteps = [
  "Identify automation opportunities",
  "Review the current tool stack",
  "Discuss a possible implementation approach",
];
// The options are hidden in the screenshot. Replace with your own.
const subjects = ["Workflow automation", "System integration", "AI assistants", "Data and reporting"];

// Replace every [bracketed] value with your real details.
const offices = [
  { country: "India", address: "[Office address, city, state, PIN code]", phone: "[+91 phone number]", email: "[India email]" },
  { country: "Dubai", address: "[Office address, area, Dubai, UAE]", phone: "[+971 phone number]", email: "[Dubai email]" },
];

// Placeholders stay as plain text; real values become clickable links.
function ContactLink({ scheme, value }: { scheme: "tel" | "mailto"; value: string }) {
  if (value.startsWith("[")) return <span>{value}</span>;
  return <a href={`${scheme}:${scheme === "tel" ? value.replace(/[^+\d]/g, "") : value}`}>{value}</a>;
}

function CheckList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="cp-list">
      <h2>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <svg viewBox="0 0 16 12" aria-hidden="true"><path d="M1 6l4.5 4.5L15 1" /></svg>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Field({ label, name, type = "text", required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <label className="cp-field">
      <span>{label}</span>
      <input name={name} type={type} required={required} />
    </label>
  );
}

export default function Page({ imageSrc, onSubmit }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "unwired">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!onSubmit) return setStatus("unwired");
    const form = e.currentTarget;
    setStatus("sending");
    try {
      await onSubmit(Object.fromEntries(new FormData(form)) as Record<string, string>);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const messages = {
    idle: "",
    sending: "",
    sent: "Your message has been sent.",
    error: "Your message was not sent. Please try again.",
    unwired: "This form is not connected yet. Please email us instead.",
  };

  return (
    <main className="cp">
      <style>{css}</style>

      <header className="cp-hero cp-wrap">
        <h1>Contact</h1>
        <p className="cp-lead">We help teams automate operational workflows and integrate core systems.</p>
        <p>Tell us about your environment and what you’re trying to improve. We’ll review the details and suggest the most practical next step.</p>
      </header>

      <svg width="0" height="0" aria-hidden="true">
        <clipPath id="cp-shape" clipPathUnits="objectBoundingBox">
          <path transform="scale(0.0006485 0.002169)" d="M0 0C0 27 22 47 55 47H240C268 47 285 60 300 75L325 100C340 118 352 126 375 126H1542V461H375C350 461 340 452 325 440L295 410C280 393 262 383 235 383H55C22 383 0 362 0 330Z" />
        </clipPath>
      </svg>
      <div className="cp-photo">
        {imageSrc && <img src={imageSrc} alt="Two colleagues talking in an office lounge" />}
      </div>

      <section className="cp-body cp-wrap">
        <div className="cp-info">
          <CheckList title="Typical projects we work on:" items={projects} />
          <hr />
          <CheckList title="During the call we usually:" items={callSteps} />
          <div className="cp-contacts">
            <a href="tel:18003568933"><span>Call us at:</span>1-800-356-8933</a>
            <a href="mailto:hello@aifusuinx.com"><span>Email us:</span>hello@aifusuinx.com</a>
          </div>
        </div>

        <form className="cp-card" onSubmit={handleSubmit}>
          <svg className="cp-phone" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 3h3l2 5-2.5 1.5a11 11 0 005 5L14 12l5 2v3a3 3 0 01-3 3C9 20 2 13 2 6a3 3 0 013-3zM14 3a7 7 0 017 7M14 6.5a3.5 3.5 0 013.5 3.5" />
          </svg>
          <h2>Schedule a discovery call</h2>
          <p className="cp-intro">Tell us a bit about your systems and goals.<br />We’ll follow up with the next steps.</p>

          <div className="cp-grid">
            <div className="cp-full"><Field label="Name" name="name" required /></div>
            <Field label="Phone" name="phone" type="tel" />
            <Field label="Business email" name="email" type="email" required />
            <Field label="Company name" name="company" />
            <label className="cp-field">
              <span>Subject</span>
              <select name="subject" defaultValue="">
                <option value="">Select</option>
                {subjects.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label className="cp-field cp-full">
              <span>Message</span>
              <textarea name="message" rows={6} required placeholder="Tell us about the workflow or systems you’re looking to improve." />
            </label>
          </div>

          <p className="cp-note">We’ll only use your info to respond to your inquiry.</p>
          <button type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending" : "Send message"}
            <svg viewBox="0 0 18 14" aria-hidden="true"><path d="M1 7h15M10 1l6 6-6 6" /></svg>
          </button>
          <p className="cp-status" role="status">{messages[status]}</p>
        </form>
      </section>

      <section className="cp-offices cp-wrap">
        <h2>Our offices</h2>
        <div>
          {offices.map((o) => (
            <address key={o.country}>
              <h3>{o.country}</h3>
              <p>{o.address}</p>
              <p>Phone: <ContactLink scheme="tel" value={o.phone} /></p>
              <p>Email: <ContactLink scheme="mailto" value={o.email} /></p>
            </address>
          ))}
        </div>
      </section>

      <svg className="cp-wave" viewBox="0 0 1542 134" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0C0 32 22 56 55 56H240C268 56 285 68 300 85L325 110C340 128 352 133 375 133H1542V134H0Z" />
      </svg>
      <section className="cp-next">
        <div className="cp-wrap">
          <p>After you reach out</p>
          <h2>What happens next</h2>
        </div>
      </section>
    </main>
  );
}

const css = `/* Hallmark · design: from user screenshot (by request) · no theme dealt */
/* critique: fidelity to the reference comes first */
/* waive 9: uppercase labels and eyebrow are part of the reference */
@import url("https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&display=swap");
:root {
  --cp-ink: #050505; --cp-text: #1c1c2b; --cp-muted: #74736f; --cp-paper: #ffffff;
  --cp-soft: #f9f8f6; --cp-line: #e8e6e2; --cp-accent: #6a0dff; --cp-lilac: #dcd4ff;
  --cp-photo: #8a6f57; --cp-font: "Instrument Sans", system-ui, sans-serif;
}
html, body { margin: 0; overflow-x: clip; }
.cp { font-family: var(--cp-font); color: var(--cp-text); background: var(--cp-paper); line-height: 1.5; }
.cp *, .cp *::before { box-sizing: border-box; }
.cp h1, .cp h2, .cp p { margin: 0; font-weight: 500; overflow-wrap: break-word; min-width: 0; }
.cp p { font-weight: 400; }
.cp-wrap { width: 100%; max-width: 1240px; margin: 0 auto; padding: 0 30px; }
.cp-hero { padding-top: 140px; font-size: 1.125rem; color: var(--cp-ink); position: relative; z-index: 1; }
.cp-hero h1 { font-size: clamp(2.75rem, 6vw, 4rem); line-height: 1.1; margin-bottom: 36px; }
.cp-hero .cp-lead { font-size: 1.5rem; font-weight: 500; margin-bottom: 30px; }
.cp { background-image: linear-gradient(var(--cp-lilac), var(--cp-paper) 300px); background-repeat: no-repeat; }
.cp-photo { aspect-ratio: 1542 / 461; min-height: 260px; margin-top: 2px; background: var(--cp-photo); clip-path: url(#cp-shape); }
.cp-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.cp-body { display: grid; grid-template-columns: minmax(0, 495px) minmax(0, 576px); justify-content: space-between; gap: 40px; align-items: start; }
.cp-info { padding-top: 60px; }
.cp-list h2 { font-size: 1.25rem; margin-bottom: 20px; }
.cp-list ul { list-style: none; margin: 0; padding: 0; }
.cp-list li { display: flex; gap: 17px; margin-bottom: 9px; }
.cp svg { fill: none; stroke: currentColor; stroke-width: 2; }
.cp-list svg { flex: none; width: 16px; height: 12px; margin-top: 8px; color: var(--cp-accent); }
.cp hr { border: 0; border-top: 1px solid var(--cp-line); margin: 62px 0; }
.cp-contacts { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 15px; margin-top: 62px; }
.cp-contacts a { background: var(--cp-soft); border-radius: 8px; padding: 18px 20px; color: inherit; text-decoration: none; font-weight: 500; overflow-wrap: anywhere; }
.cp-contacts span { display: block; font-size: .75rem; font-weight: 400; text-transform: uppercase; letter-spacing: .08em; }
.cp-card { position: relative; margin-top: -140px; background: var(--cp-soft); border-radius: 20px; padding: 36px 39px 38px; }
.cp .cp-phone { display: block; width: 46px; height: 46px; margin: 0 auto 18px; stroke-width: .8; }
.cp-card h2 { text-align: center; font-size: 1.5rem; color: var(--cp-ink); padding-bottom: 18px; border-bottom: 1px solid var(--cp-line); }
.cp-card .cp-intro { text-align: center; color: var(--cp-muted); margin: 14px 0 24px; }
.cp-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 14px; }
.cp-full { grid-column: 1 / -1; }
.cp-field { display: block; }
.cp-field span { display: block; font-size: .75rem; text-transform: uppercase; margin-bottom: 4px; }
.cp-field :is(input, select, textarea) { width: 100%; font: inherit; color: var(--cp-ink); background: var(--cp-paper); border: 1px solid var(--cp-line); border-radius: 8px; padding: 0 16px; }
.cp-field :is(input, select) { height: 46px; }
.cp-field textarea { padding-block: 10px; resize: vertical; display: block; }
.cp .cp-note { font-size: .875rem; color: var(--cp-muted); margin: 20px 0 22px; }
.cp button { display: inline-flex; align-items: center; gap: 20px; font: inherit; font-weight: 600; color: var(--cp-paper); background: var(--cp-ink); border: 0; border-radius: 99px; padding: 14px 25px; cursor: pointer; transition: transform .2s; }
.cp button:hover { transform: translateY(-2px); }
.cp button:active { transform: none; }
.cp button:disabled { opacity: .6; cursor: wait; }
.cp button svg { width: 18px; height: 14px; }
.cp :is(a, button, input, select, textarea):focus-visible { outline: 2px solid var(--cp-accent); outline-offset: 2px; }
.cp .cp-status:not(:empty) { margin-top: 14px; }
.cp .cp-wave { display: block; width: 100%; height: 107px; margin-top: 60px; fill: var(--cp-soft); stroke: none; }
.cp-next { background: var(--cp-soft); padding: 80px 0; color: var(--cp-ink); }
.cp-next p { font-size: .8rem; text-transform: uppercase; letter-spacing: .1em; }
.cp-next h2 { font-size: clamp(2rem, 5vw, 2.75rem); }
.cp-offices { padding-top: 72px; }
.cp-offices h2 { font-size: 2rem; margin-bottom: 24px; }
.cp-offices > div { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 15px; }
.cp-offices address { background: var(--cp-soft); border-radius: 8px; padding: 24px; font-style: normal; overflow-wrap: anywhere; }
.cp-offices h3 { margin: 0 0 10px; font-size: 1.25rem; font-weight: 500; }
.cp-offices p { margin-top: 6px; }
.cp-offices a { color: inherit; }
@media (max-width: 900px) {
  .cp-hero { padding-top: 80px; }
  .cp-body { grid-template-columns: minmax(0, 1fr); }
  .cp-card { margin-top: 0; }
}
@media (max-width: 520px) {
  .cp-grid > * { grid-column: 1 / -1; }
  .cp-card { padding: 28px 20px; }
}
@media (prefers-reduced-motion: reduce) { .cp button { transition: none; } }
`;