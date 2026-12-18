const PHONE_RAW = "+919526391783";
const WHATSAPP_DIGITS = "919526391783";
const EMAIL_ADDRESS = "krishnaramesg3321@gmail.com";
const DEFAULT_SUBJECT = "Project Inquiry — NEXORA";
const DEFAULT_BODY = "Hi NEXORA,\n\nI would like to discuss a project.";

export function buildWhatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject = DEFAULT_SUBJECT, body = DEFAULT_BODY) {
  return `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export function buildGmailUrl(subject = DEFAULT_SUBJECT, body = DEFAULT_BODY) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    EMAIL_ADDRESS
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const CONTACT_INFO = {
  phoneDisplay: "+91 9526391783",
  phoneHref: `tel:${PHONE_RAW}`,
  whatsappHref: buildWhatsappUrl("Hi NEXORA, I would like to discuss a project."),
  email: EMAIL_ADDRESS,
  emailHref: buildMailtoUrl(),
  gmailHref: buildGmailUrl(),
  instagramHandle: "@nexora_digital._studio",
  instagramHref:
    "https://www.instagram.com/nexora_digital._studio?evlk=MXRwaHIzcHE5Z2pzNw==",
  location: "TVM, India",
  studioTag: "TVM, INDIA · EST. 2026",
};

export function isMobileDevice() {
  if (typeof navigator === "undefined") return false;
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

export async function copyToClipboard(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to textarea copy when Clipboard API is restricted.
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
