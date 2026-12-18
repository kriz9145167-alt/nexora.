import { useEffect, useState } from "react";
import "./App.css";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import {
  buildGmailUrl,
  buildMailtoUrl,
  CONTACT_INFO,
  copyToClipboard,
  isMobileDevice,
} from "./contact";
import AboutPage from "./pages/AboutPage";
import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import WorkPage from "./pages/WorkPage";
import { NAV_ITEMS, normalizePath } from "./routes";

function App() {
  const [currentPath, setCurrentPath] = useState(() =>
    normalizePath(window.location.pathname)
  );
  const [contactNotice, setContactNotice] = useState(null);

  useEffect(() => {
    function handlePopState() {
      setCurrentPath(normalizePath(window.location.pathname));
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const activeRoute = NAV_ITEMS.find((item) => item.path === currentPath);
    if (activeRoute) {
      document.title = activeRoute.title;
    }
  }, [currentPath]);

  useEffect(() => {
    if (!contactNotice) return undefined;
    const timer = setTimeout(() => setContactNotice(null), 7000);
    return () => clearTimeout(timer);
  }, [contactNotice]);

  function navigate(targetPath) {
    const nextPath = normalizePath(targetPath);
    if (nextPath !== window.location.pathname) {
      window.history.pushState({}, "", nextPath);
    }
    setCurrentPath(nextPath);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleCallClick(event) {
    if (isMobileDevice()) return;
    event.preventDefault();
    const copied = await copyToClipboard(CONTACT_INFO.phoneDisplay);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    setContactNotice({
      type: "phone",
      text: copied
        ? `Phone ${CONTACT_INFO.phoneDisplay} copied — dial on your phone or chat on WhatsApp.`
        : `Call ${CONTACT_INFO.phoneDisplay} or chat on WhatsApp.`,
      fallbackHref: CONTACT_INFO.phoneHref,
      fallbackLabel: "Open Phone App",
    });
  }

  async function handleEmailClick(event, subject, body) {
    event.preventDefault();
    const copied = await copyToClipboard(CONTACT_INFO.email);
    const gmailUrl = buildGmailUrl(subject, body);
    const mailtoUrl = buildMailtoUrl(subject, body);
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    setContactNotice({
      type: "email",
      text: copied
        ? `Opened Gmail & copied ${CONTACT_INFO.email}.`
        : `Opened Gmail compose for ${CONTACT_INFO.email}.`,
      fallbackHref: mailtoUrl,
      fallbackLabel: "Open Mail App",
    });
  }

  function renderPage() {
    switch (currentPath) {
      case "/about":
        return <AboutPage onNavigate={navigate} />;
      case "/services":
        return <ServicesPage />;
      case "/work":
        return <WorkPage />;
      case "/":
      default:
        return <HomePage onNavigate={navigate} />;
    }
  }

  return (
    <main>
      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
        onCallClick={handleCallClick}
        onEmailClick={handleEmailClick}
      />
      {renderPage()}
      <ContactSection
        onCallClick={handleCallClick}
        onEmailClick={handleEmailClick}
      />
      <Footer
        onNavigate={navigate}
        onCallClick={handleCallClick}
        onEmailClick={handleEmailClick}
      />

      {contactNotice && (
        <div className="contact-toast" role="status" aria-live="polite">
          <span>{contactNotice.text}</span>
          <div className="contact-toast-actions">
            {contactNotice.type === "phone" && (
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp ↗
              </a>
            )}
            <a href={contactNotice.fallbackHref}>{contactNotice.fallbackLabel}</a>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => setContactNotice(null)}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default App;
