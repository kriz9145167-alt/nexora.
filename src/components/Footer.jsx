import { CONTACT_INFO } from "../contact";

export default function Footer({ onNavigate, onCallClick, onEmailClick }) {
  function handleBrandClick(event) {
    event.preventDefault();
    onNavigate("/");
  }

  return (
    <footer className="footer">
      <div className="container footer-content">
        <a
          href="/"
          className="brand footer-brand"
          onClick={handleBrandClick}
        >
          NEXORA<span>®</span>
          <small>DIGITAL STUDIO</small>
        </a>

        <div className="footer-contact">
          <a
            href={CONTACT_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          <span>·</span>
          <a
            href={CONTACT_INFO.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
          <span>·</span>
          <a href={CONTACT_INFO.phoneHref} onClick={onCallClick}>
            {CONTACT_INFO.phoneDisplay}
          </a>
          <span>·</span>
          <a
            href={CONTACT_INFO.gmailHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => onEmailClick(event)}
          >
            {CONTACT_INFO.email}
          </a>
        </div>

        <span>© 2026 NEXORA. ALL RIGHTS RESERVED.</span>
      </div>
    </footer>
  );
}
