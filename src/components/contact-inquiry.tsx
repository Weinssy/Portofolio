"use client";

import { useRef, useState, type FormEvent } from "react";
import { AlertIcon, CheckIcon, CopyIcon, MailIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import {
  buildMailtoHref,
  copyTextToClipboard,
  formatInquiryClipboardText,
  getInquiryErrorKeys,
  type InquiryErrorKeys,
} from "@/lib/contact-utils";
import { UI_COPY } from "@/lib/i18n";

type StatusState =
  | { kind: "success"; key: "draftOpened" | "briefCopied" }
  | { kind: "error"; key: "copyBriefFailed" }
  | null;

export function ContactInquiry() {
  const { locale } = useLanguage();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errorKeys, setErrorKeys] = useState<InquiryErrorKeys>({});
  const [status, setStatus] = useState<StatusState>(null);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  const formCopy = UI_COPY.contact.form;

  function validateAndFocus(): boolean {
    const nextKeys = getInquiryErrorKeys({ name, email, message });
    setErrorKeys(nextKeys);

    if (nextKeys.name) {
      nameRef.current?.focus();
      return false;
    }
    if (nextKeys.email) {
      emailRef.current?.focus();
      return false;
    }
    if (nextKeys.message) {
      messageRef.current?.focus();
      return false;
    }
    return true;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);
    if (!validateAndFocus()) {
      return;
    }

    const href = buildMailtoHref({ name, email, message });
    setStatus({ kind: "success", key: "draftOpened" });
    window.location.href = href;
  }

  async function handleCopyBrief() {
    setStatus(null);
    if (!validateAndFocus()) {
      return;
    }

    const formatted = formatInquiryClipboardText({ name, email, message });
    const copied = await copyTextToClipboard(formatted);
    setStatus(
      copied
        ? { kind: "success", key: "briefCopied" }
        : { kind: "error", key: "copyBriefFailed" }
    );
  }

  return (
    <div className="mt-6">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="contact-inquiry-panel"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex min-h-[44px] items-center gap-2.5 border border-[#6b6863] bg-[#121212] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#f4f2ee] transition-colors hover:border-[#ef4444] hover:bg-[#1a1a1a] active:bg-[#262626]"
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
              ref={nameRef}
              id="inquiry-name"
              name="name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                if (errorKeys.name) {
                  setErrorKeys((prev) => ({ ...prev, name: undefined }));
                }
              }}
              placeholder={formCopy.namePlaceholder[locale]}
              aria-invalid={Boolean(errorKeys.name)}
              aria-describedby={errorKeys.name ? "inquiry-name-error" : undefined}
              className="min-h-[44px] w-full border border-[#6b6863] bg-[#0a0a0a] px-3.5 py-2 text-sm text-[#f4f2ee] placeholder:text-[#8c8882] focus:border-[#ef4444]"
            />
            {errorKeys.name && (
              <p
                id="inquiry-name-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#ef4444]"
              >
                <AlertIcon className="h-3.5 w-3.5 shrink-0" />
                <span>{formCopy.errors[errorKeys.name][locale]}</span>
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
              ref={emailRef}
              id="inquiry-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (errorKeys.email) {
                  setErrorKeys((prev) => ({ ...prev, email: undefined }));
                }
              }}
              placeholder={formCopy.emailPlaceholder[locale]}
              aria-invalid={Boolean(errorKeys.email)}
              aria-describedby={
                errorKeys.email ? "inquiry-email-error" : undefined
              }
              className="min-h-[44px] w-full border border-[#6b6863] bg-[#0a0a0a] px-3.5 py-2 text-sm text-[#f4f2ee] placeholder:text-[#8c8882] focus:border-[#ef4444]"
            />
            {errorKeys.email && (
              <p
                id="inquiry-email-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#ef4444]"
              >
                <AlertIcon className="h-3.5 w-3.5 shrink-0" />
                <span>{formCopy.errors[errorKeys.email][locale]}</span>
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
              ref={messageRef}
              id="inquiry-message"
              name="message"
              rows={4}
              value={message}
              onChange={(event) => {
                setMessage(event.target.value);
                if (errorKeys.message) {
                  setErrorKeys((prev) => ({ ...prev, message: undefined }));
                }
              }}
              placeholder={formCopy.messagePlaceholder[locale]}
              aria-invalid={Boolean(errorKeys.message)}
              aria-describedby={
                errorKeys.message ? "inquiry-message-error" : undefined
              }
              className="w-full border border-[#6b6863] bg-[#0a0a0a] px-3.5 py-2.5 text-sm text-[#f4f2ee] placeholder:text-[#8c8882] focus:border-[#ef4444]"
            />
            {errorKeys.message && (
              <p
                id="inquiry-message-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#ef4444]"
              >
                <AlertIcon className="h-3.5 w-3.5 shrink-0" />
                <span>{formCopy.errors[errorKeys.message][locale]}</span>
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
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#6b6863] bg-[#0a0a0a] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#f4f2ee] transition-colors hover:border-[#ef4444] hover:bg-[#1a1a1a] active:bg-[#262626]"
            >
              <CopyIcon className="h-3.5 w-3.5" />
              <span>{formCopy.copyBrief[locale]}</span>
            </button>
          </div>

          <div aria-live="polite" className="min-h-[20px]">
            {status && (
              <p
                className={`flex items-center gap-2 text-xs font-medium ${
                  status.kind === "error" ? "text-[#ef4444]" : "text-[#f4f2ee]"
                }`}
              >
                {status.kind === "error" ? (
                  <AlertIcon className="h-3.5 w-3.5 shrink-0 text-[#ef4444]" />
                ) : (
                  <CheckIcon className="h-3.5 w-3.5 shrink-0 text-[#ef4444]" />
                )}
                <span>{formCopy[status.key][locale]}</span>
              </p>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
