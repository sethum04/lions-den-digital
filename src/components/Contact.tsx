import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  ArrowUp,
  ArrowLeft,
  Check,
  Copy,
  Mail,
  BookOpen,
} from "lucide-react";
import { profile, services } from "../data/portfolio";
import { Wordmark } from "./LionMark";

export function EnquiryForm({ topic }: { topic: string }) {
  const [ready, setReady] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(topic || "Website development");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const options = [
    ...new Set([
      ...services.map((s) => s.title),
      "General enquiry",
      ...(topic ? [topic] : []),
    ]),
  ];
  const draft = `Hi Sesethu,\n\n${message.trim()}\n\n${name.trim()}\n${email.trim()}`;
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(`${service} | ${name.trim()}`)}&body=${encodeURIComponent(draft)}`;
  function submit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError("Please add your name and a short project description.");
      return;
    }
    setError("");
    setReady(true);
  }
  return ready ? (
    <div className="draft-preview">
      <p className="eyebrow section-label">
        <Check size={13} /> Draft prepared
      </p>
      <h2>
        Your enquiry is <em>ready.</em>
      </h2>
      <p className="modal-lead">
        Review your note, then open your email app to send it to Sesethu.
        Nothing has been sent yet.
      </p>
      <dl className="draft-meta">
        <div>
          <dt>To</dt>
          <dd>{profile.email}</dd>
        </div>
        <div>
          <dt>Subject</dt>
          <dd>
            {service} | {name.trim()}
          </dd>
        </div>
      </dl>
      <p className="draft-body">{draft}</p>
      <div className="inline-actions">
        <a className="button button-dark" href={mailto}>
          Open email app <Mail size={15} />
        </a>
        <button className="quiet-action" onClick={() => setReady(false)}>
          <ArrowLeft size={14} /> Edit note
        </button>
      </div>
    </div>
  ) : (
    <form className="enquiry-form" onSubmit={submit}>
      <p className="eyebrow section-label">Project enquiry</p>
      <h2>
        Let's <em>talk.</em>
      </h2>
      <p className="modal-lead">
        Tell me what you would like to build or organise.
      </p>
      <div className="form-pair">
        <label>
          Your name
          <input
            required
            autoComplete="name"
            name="name"
            value={name}
            maxLength={120}
            placeholder="Your full name"
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label>
          Email address
          <input
            required
            type="email"
            autoComplete="email"
            name="email"
            value={email}
            maxLength={240}
            placeholder="you@example.com"
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
      </div>
      <label>
        What can I help with?
        <select value={service} onChange={(e) => setService(e.target.value)}>
          {options.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label>
        Your project
        <textarea
          required
          rows={4}
          maxLength={4000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="A little about your website, database, or spreadsheet..."
        />
      </label>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button className="button button-dark" type="submit">
        Prepare email draft <ArrowUpRight size={16} />
      </button>
      <p className="form-note">
        Preview your message before sending it from your email app.
      </p>
      <div className="direct-email">
        Or email me directly
        <br />
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </div>
    </form>
  );
}

export function Contact({
  onEnquiry,
  onGuide,
}: {
  onEnquiry: () => void;
  onGuide: () => void;
}) {
  const [copyState, setCopyState] = useState("Copy email");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState("Email copied");
    } catch {
      setCopyState("Select the address to copy");
    }
    window.setTimeout(() => setCopyState("Copy email"), 2800);
  }
  return (
    <footer id="contact" className="contact-section">
      <div className="page-width">
        <div className="contact-layout">
          <div>
            <p className="eyebrow">
              <span className="label-rule" />
              05 / Get in touch
            </p>
            <h2>
              Let's build something <em>useful.</em>
            </h2>
            <button onClick={onEnquiry} className="button button-gold">
              Start a conversation <ArrowUpRight size={16} />
            </button>
          </div>
          <div className="contact-info">
            <p className="eyebrow">Direct contact</p>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <button
              className="copy-email"
              onClick={copyEmail}
              aria-live="polite"
            >
              {copyState === "Email copied" ? (
                <Check size={12} />
              ) : (
                <Copy size={12} />
              )}
              {copyState}
            </button>
            <a className="contact-phone" href={profile.phoneLink}>
              {profile.phone}
            </a>
            <p>{profile.location}</p>
            <div className="social-links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <ArrowUpRight size={13} />
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-line">
          <a href="#top" aria-label="Lions Den Digital home">
            <Wordmark />
          </a>
          <span>&copy; {new Date().getFullYear()} Sesethu Matyolo</span>
          <div>
            <button onClick={onGuide}>
              <BookOpen size={13} /> Code guide
            </button>
            <a href="#top">
              Back to top <ArrowUp size={13} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
