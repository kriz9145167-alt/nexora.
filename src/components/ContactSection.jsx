import { useState } from "react";
import {
  buildGmailUrl,
  buildMailtoUrl,
  buildWhatsappUrl,
  CONTACT_INFO,
  copyToClipboard,
} from "../contact";

export default function ContactSection({ onCallClick, onEmailClick }) {
  const [copiedField, setCopiedField] = useState("");
  const [name, setName] = useState("");
  const [replyTo, setReplyTo] = useState("");
  const [message, setMessage] = useState("");
  const [submittedLinks, setSubmittedLinks] = useState(null);

  async function handleCopy(event, field, value) {
    event.preventDefault();
    event.stopPropagation();
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopiedField(field);
      setTimeout(() => setCopiedField(""), 2000);
    }
  }

  function formatInquiryText() {
    const lines = [
      name.trim() ? `Name: ${name.trim()}` : null,
      replyTo.trim() ? `Contact: ${replyTo.trim()}` : null,
      message.trim()
        ? `Project Details:\n${message.trim()}`
        : "I would like to discuss a project with NEXORA.",
    ].filter(Boolean);
    return lines.join("\n\n");
  }

  function handleEmailSubmit(event) {
    const subject = name.trim()
      ? `Project Inquiry from ${name.trim()} — NEXORA`
      : "Project Inquiry — NEXORA";
    const body = formatInquiryText();
    onEmailClick(event, subject, body);
    setSubmittedLinks({
      gmail: buildGmailUrl(subject, body),
      mailto: buildMailtoUrl(subject, body),
    });
  }

  function handleWhatsappSend() {
    const intro = name.trim()
      ? `Hi NEXORA, I'm ${name.trim()}.`
      : "Hi NEXORA,";
    const text = [
      intro,
      replyTo.trim() ? `My contact: ${replyTo.trim()}` : null,
      message.trim() || "I would like to discuss a project.",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(buildWhatsappUrl(text), "_blank", "noopener,noreferrer");
  }

  return (
    <section className="contact-section container" id="contact">
      <p className="section-label">04 — HAVE A PROJECT?</p>
      <h2>
        Let's create
        <br />
        something <i>remarkable.</i>
      </h2>

      <div className="contact-actions">
        <a
          href={CONTACT_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="primary-btn"
        >
          Chat on WhatsApp <span>↗</span>
        </a>
        <a
          href={CONTACT_INFO.phoneHref}
          className="nav-cta"
          onClick={onCallClick}
        >
          Call {CONTACT_INFO.phoneDisplay} <span>↗</span>
        </a>
        <a
          href={CONTACT_INFO.gmailHref}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-cta"
          onClick={(event) => onEmailClick(event)}
        >
          Email {CONTACT_INFO.email} <span>↗</span>
        </a>
        <a
          href={CONTACT_INFO.instagramHref}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-cta"
        >
          Instagram <span>↗</span>
        </a>
      </div>

      <div className="contact-details">
        <a
          href={CONTACT_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card"
        >
          <span className="section-label">WHATSAPP</span>
          <strong>{CONTACT_INFO.phoneDisplay}</strong>
          <small>Chat directly on WhatsApp</small>
        </a>

        <div className="contact-card">
          <div className="contact-card-head">
            <span className="section-label">PHONE CALL</span>
            <button
              type="button"
              className="copy-btn"
              onClick={(event) =>
                handleCopy(event, "phone", CONTACT_INFO.phoneDisplay)
              }
            >
              {copiedField === "phone" ? "Copied" : "Copy"}
            </button>
          </div>
          <a
            href={CONTACT_INFO.phoneHref}
            className="contact-card-link"
            onClick={onCallClick}
          >
            <strong>{CONTACT_INFO.phoneDisplay}</strong>
          </a>
          <small>Click to copy or dial on mobile</small>
        </div>

        <div className="contact-card">
          <div className="contact-card-head">
            <span className="section-label">EMAIL</span>
            <button
              type="button"
              className="copy-btn"
              onClick={(event) =>
                handleCopy(event, "email", CONTACT_INFO.email)
              }
            >
              {copiedField === "email" ? "Copied" : "Copy"}
            </button>
          </div>
          <a
            href={CONTACT_INFO.gmailHref}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card-link"
            onClick={(event) => onEmailClick(event)}
          >
            <strong>{CONTACT_INFO.email}</strong>
          </a>
          <small>Opens Gmail or copies email address</small>
        </div>

        <a
          href={CONTACT_INFO.instagramHref}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-card"
        >
          <span className="section-label">INSTAGRAM</span>
          <strong>{CONTACT_INFO.instagramHandle}</strong>
          <small>Follow &amp; message us on Instagram</small>
        </a>

        <div className="contact-card contact-card-wide">
          <span className="section-label">STUDIO</span>
          <strong>{CONTACT_INFO.location}</strong>
          <small>Available for projects worldwide</small>
        </div>
      </div>

      <form className="contact-form" onSubmit={handleEmailSubmit}>
        <div className="contact-form-header">
          <span className="section-label">QUICK INQUIRY</span>
          <small>Send directly to {CONTACT_INFO.email} or WhatsApp</small>
        </div>

        <div className="contact-form-grid">
          <input
            type="text"
            placeholder="Your name"
            aria-label="Your name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <input
            type="text"
            placeholder="Your email or phone number"
            aria-label="Your email or phone number"
            value={replyTo}
            onChange={(event) => setReplyTo(event.target.value)}
          />
        </div>

        <textarea
          rows={3}
          placeholder="Tell us about your project..."
          aria-label="Project details"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />

        <div className="contact-actions">
          <button type="submit" className="primary-btn">
            Send via Email <span>↗</span>
          </button>
          <button
            type="button"
            className="nav-cta form-secondary-btn"
            onClick={handleWhatsappSend}
          >
            Send via WhatsApp <span>↗</span>
          </button>
        </div>

        {submittedLinks && (
          <p className="form-status-note">
            Inquiry ready —{" "}
            <a
              href={submittedLinks.gmail}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Gmail
            </a>{" "}
            or <a href={submittedLinks.mailto}>use default mail app</a>.
          </p>
        )}
      </form>
    </section>
  );
}
