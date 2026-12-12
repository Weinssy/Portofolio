import { PROFILE } from "@/data/profile";
import { UI_COPY, type Locale } from "@/lib/i18n";

export interface InquiryInput {
  name: string;
  email: string;
  message: string;
}

export interface InquiryErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateInquiry(
  input: InquiryInput,
  locale: Locale
): InquiryErrors {
  const errors: InquiryErrors = {};

  if (input.name.trim().length < 2) {
    errors.name = UI_COPY.contact.form.errors.nameRequired[locale];
  }

  if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = UI_COPY.contact.form.errors.emailInvalid[locale];
  }

  if (input.message.trim().length < 10) {
    errors.message = UI_COPY.contact.form.errors.messageShort[locale];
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
