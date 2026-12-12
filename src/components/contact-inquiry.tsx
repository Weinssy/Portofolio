"use client";

import { useState, type FormEvent } from "react";
import { AlertIcon, CheckIcon, CopyIcon, MailIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import {
  buildMailtoHref,
  formatInquiryClipboardText,
  validateInquiry,
  type InquiryErrors,
} from "@/lib/contact-utils";
import { UI_COPY } from "@/lib/i18n";

export function ContactInquiry() {
  const { locale } = useLanguage();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const formCopy = UI_COPY.contact.form;

  function validateCurrent(): boolean {
    const nextErrors = validateInquiry({ name, email, message }, locale);
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatusMessage(null);
    if (!validateCurrent()) {
      return;
    }

    const href = buildMailtoHref({ name, email, message });
    setStatusMessage(formCopy.draftOpened[locale]);
    window.location.href = href;
  }

  async function handleCopyBrief() {
    setStatusMessage(null);
    if (!validateCurrent()) {
      return;
    }

    const formatted = formatInquiryClipboardText({ name, email, message });
    try {
      await navigator.clipboard.writeText(formatted);
      setStatusMessage(formCopy.briefCopied[locale]);
    } catch {
      setStatusMessage(UI_COPY.contact.copyFailed[locale]);
    }
  }

  return (
    <div className="mt-6">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="contact-inquiry-panel"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex min-h-[44px] items-center gap-2.5 border border-[#525252] bg-[#121212] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#f4f2ee] transition-colors hover:border-[#ef4444] hover:bg-[#1a1a1a] active:bg-[#262626]"
      >
        <MailIcon className="h-4 w-4 text-[#ef4444]" />
        <span>
          {open
            ? UI_COPY.contact.closeForm[locale]
            : UI_COPY.contact.statusCta[locale]}
        </span>
      </button>

      {open && (
        <form
          id="contact-inquiry-panel"
          noValidate
          onSubmit={handleSubmit}
          className="mt-4 space-y-4 border border-[#262626] bg-[#121212] p-5"
        >
          <div>
            <label
              htmlFor="inquiry-name"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-[#f4f2ee]"
            >
              {formCopy.nameLabel[locale]}
            </label>
            <input
              id="inquiry-name"
              name="name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder={formCopy.namePlaceholder[locale]}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "inquiry-name-error" : undefined}
              className="min-h-[44px] w-full border border-[#525252] bg-[#0a0a0a] px-3.5 py-2 text-sm text-[#f4f2ee] placeholder:text-[#8c8882] focus:border-[#ef4444]"
            />
            {errors.name && (
              <p
                id="inquiry-name-error"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#ef4444]"
              >
                <AlertIcon className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="inquiry-email"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-[#f4f2ee]"
            >
              {formCopy.emailLabel[locale]}
            </label>
            <input
              id="inquiry-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              placeholder={formCopy.emailPlaceholder[locale]}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "inquiry-email-error" : undefined}
              className="min-h-[44px] w-full border border-[#525252] bg-[#0a0a0a] px-3.5 py-2 text-sm text-[#f4f2ee] placeholder:text-[#8c8882] focus:border-[#ef4444]"
            />
            {errors.email && (
              <p
                id="inquiry-email-error"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#ef4444]"
              >
                <AlertIcon className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="inquiry-message"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-[#f4f2ee]"
            >
              {formCopy.messageLabel[locale]}
            </label>
            <textarea
              id="inquiry-message"
              name="message"
              rows={4}
              value={message}
              onChange={(event) => {
                setMessage(event.target.value);
                if (errors.message) {
                  setErrors((prev) => ({ ...prev, message: undefined }));
                }
              }}
              placeholder={formCopy.messagePlaceholder[locale]}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? "inquiry-message-error" : undefined
              }
              className="w-full border border-[#525252] bg-[#0a0a0a] px-3.5 py-2.5 text-sm text-[#f4f2ee] placeholder:text-[#8c8882] focus:border-[#ef4444]"
            />
            {errors.message && (
              <p
                id="inquiry-message-error"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#ef4444]"
              >
                <AlertIcon className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.message}</span>
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center justify-center bg-[#b91c1c] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#dc2626] active:bg-[#991b1b]"
            >
              {formCopy.sendDraft[locale]}
            </button>
            <button
              type="button"
              onClick={handleCopyBrief}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#525252] bg-[#0a0a0a] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#f4f2ee] transition-colors hover:border-[#ef4444] hover:bg-[#1a1a1a]"
            >
              <CopyIcon className="h-3.5 w-3.5" />
              <span>{formCopy.copyBrief[locale]}</span>
            </button>
          </div>

          <div aria-live="polite" className="min-h-[20px]">
            {statusMessage && (
              <p className="flex items-center gap-2 text-xs font-medium text-[#f4f2ee]">
                <CheckIcon className="h-3.5 w-3.5 text-[#ef4444]" />
                <span>{statusMessage}</span>
              </p>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
