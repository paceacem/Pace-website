/**
 * PACE Website — Contact Form Component
 * Validates the form, then opens the visitor's email app with the message
 * pre-filled and addressed to PACE (no backend required).
 */
import { SITE_CONFIG } from '../utils/constants.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const status = getStatusElement(form);

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector("#form-name")?.value.trim();
    const email = form.querySelector("#form-email")?.value.trim();
    const subject = form.querySelector("#form-subject")?.value.trim();
    const message = form.querySelector("#form-message")?.value.trim();

    if (!name || !email || !subject || !message) {
      showStatus(status, "Please fill in all fields.", "error");
      return;
    }
    if (!EMAIL_PATTERN.test(email)) {
      showStatus(status, "Please enter a valid email address.", "error");
      return;
    }

    const body = `${message}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${SITE_CONFIG.contactEmail}`
      + `?subject=${encodeURIComponent(`[PACE Website] ${subject}`)}`
      + `&body=${encodeURIComponent(body)}`;

    showStatus(
      status,
      `Your email app should open with the message ready to send. If it doesn't, email us directly at ${SITE_CONFIG.contactEmail}.`,
      "success"
    );
    form.reset();
  });
}

function getStatusElement(form) {
  let status = form.querySelector(".form-status");
  if (!status) {
    status = document.createElement("p");
    status.className = "form-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    form.appendChild(status);
  }
  return status;
}

function showStatus(el, text, type) {
  el.textContent = text;
  el.dataset.type = type;
}
