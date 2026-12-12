import { PROFILE } from "@/data/profile";
import { UI_COPY, type Locale } from "@/lib/i18n";

export interface InquiryInput {
  name: string;
  email: string;
  message: string;
}

export type InquiryErrorKeys = {
  name?: "nameRequired";
  email?: "emailInvalid";
  message?: "messageShort";
};

export interface InquiryErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getInquiryErrorKeys(input: InquiryInput): InquiryErrorKeys {
  const keys: InquiryErrorKeys = {};

  if (input.name.trim().length < 2) {
    keys.name = "nameRequired";
  }

  if (!EMAIL_PATTERN.test(input.email.trim())) {
    keys.email = "emailInvalid";
  }

  if (input.message.trim().length < 10) {
    keys.message = "messageShort";
  }

  return keys;
}

export function validateInquiry(
  input: InquiryInput,
  locale: Locale
): InquiryErrors {
  const keys = getInquiryErrorKeys(input);
  const errors: InquiryErrors = {};

  if (keys.name) {
    errors.name = UI_COPY.contact.form.errors[keys.name][locale];
  }
  if (keys.email) {
    errors.email = UI_COPY.contact.form.errors[keys.email][locale];
  }
  if (keys.message) {
    errors.message = UI_COPY.contact.form.errors[keys.message][locale];
  }

  return errors;
}

export function formatInquiryClipboardText(input: InquiryInput): string {
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  return [
    `To: ${PROFILE.email}`,
    `From: ${name} (${email})`,
    "",
    message,
  ].join("\n");
}

export function buildMailtoHref(input: InquiryInput): string {
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  const subject = `Portfolio Inquiry from ${name}`;
  const body = `Name: ${name}\nReply Email: ${email}\n\n${message}`;

  return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall back to execCommand when Clipboard API permissions are restricted.
    }
  }

  if (typeof document === "undefined") {
    return false;
  }

  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    area.style.pointerEvents = "none";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}
