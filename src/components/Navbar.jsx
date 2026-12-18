import { CONTACT_INFO } from "../contact";
import { NAV_ITEMS } from "../routes";

export default function Navbar({
  currentPath,
  onNavigate,
  onCallClick,
  onEmailClick,
}) {
  function handleNavClick(event, path) {
    event.preventDefault();
    onNavigate(path);
  }

  return (
    <>
      <div className="announcement">
        <span>INDEPENDENT DIGITAL STUDIO · {CONTACT_INFO.studioTag}</span>
        <div className="announcement-links">
          <a href={CONTACT_INFO.phoneHref} onClick={onCallClick}>
            Call {CONTACT_INFO.phoneDisplay}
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
      </div>

      <header className="container navbar">
        <a
          href="/"
          className="brand"
          onClick={(event) => handleNavClick(event, "/")}
        >
          NEXORA<span>®</span>
          <small>DIGITAL STUDIO</small>
        </a>

        <nav aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                className={isActive ? "active" : undefined}
                aria-current={isActive ? "page" : undefined}
                onClick={(event) => handleNavClick(event, item.path)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <a href="#contact" className="nav-cta">
          Let's talk <span>↗</span>
        </a>
      </header>
    </>
  );
}
