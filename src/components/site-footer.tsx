"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ContactInquiry } from "@/components/contact-inquiry";
import {
  AlertIcon,
  ArchiveGridIcon,
  CheckIcon,
  CopyIcon,
  GithubIcon,
  MailIcon,
  PinIcon,
} from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { PROFILE } from "@/data/profile";
import { copyTextToClipboard } from "@/lib/contact-utils";
import { UI_COPY } from "@/lib/i18n";

export function SiteFooter() {
  const { locale } = useLanguage();
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle"
  );
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopyEmail() {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    const ok = await copyTextToClipboard(PROFILE.email);
    setCopyState(ok ? "copied" : "failed");
    timerRef.current = window.setTimeout(() => {
      setCopyState("idle");
      timerRef.current = null;
    }, 2600);
  }

  return (
    <footer id="contact" className="border-t border-[#262626] bg-[#0a0a0a]">
      <div className="mx-auto max-w-[1380px] px-4 py-14 sm:px-6 md:py-18 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="lg:col-span-4">
            <h2 className="font-display text-4xl uppercase leading-[0.95] text-[#f4f2ee] sm:text-5xl">
              {UI_COPY.contact.headingLine1[locale]}
              <br />
              <span className="text-[#ef4444]">
                {UI_COPY.contact.headingLine2[locale]}
              </span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#b0aca6]">
              {UI_COPY.contact.lead[locale]}
            </p>
            <ContactInquiry />
          </div>

          <div className="space-y-4 lg:col-span-4 lg:pt-2">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262626] pb-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex min-h-[44px] min-w-0 items-center gap-3.5 text-sm text-[#f4f2ee] transition-colors hover:text-[#ef4444] active:opacity-80"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#6b6863] text-[#ef4444] transition-colors group-hover:border-[#ef4444]">
                  <MailIcon />
                </span>
                <span className="min-w-0 truncate">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#b0aca6]">
                    {UI_COPY.contact.directEmailLabel[locale]}
                  </span>
                  <span className="block truncate font-medium">
                    {PROFILE.email}
                  </span>
                </span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 border border-[#6b6863] bg-[#121212] px-3 text-xs font-semibold text-[#f4f2ee] transition-colors hover:border-[#ef4444] hover:bg-[#1a1a1a] active:bg-[#262626]"
              >
                {copyState === "copied" ? (
                  <>
                    <CheckIcon className="h-3.5 w-3.5 text-[#ef4444]" />
                    <span>{UI_COPY.contact.emailCopied[locale]}</span>
                  </>
                ) : copyState === "failed" ? (
                  <>
                    <AlertIcon className="h-3.5 w-3.5 text-[#ef4444]" />
                    <span>{UI_COPY.contact.copyFailed[locale]}</span>
                  </>
                ) : (
                  <>
                    <CopyIcon className="h-3.5 w-3.5" />
                    <span>{UI_COPY.contact.copyEmail[locale]}</span>
                  </>
                )}
              </button>
              <span className="sr-only" aria-live="polite">
                {copyState === "copied"
                  ? UI_COPY.contact.emailCopied[locale]
                  : copyState === "failed"
                    ? UI_COPY.contact.copyFailed[locale]
                    : ""}
              </span>
            </div>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[44px] items-center gap-3.5 border-b border-[#262626] pb-4 text-sm text-[#f4f2ee] transition-colors hover:text-[#ef4444] active:opacity-80"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#6b6863] text-[#ef4444] transition-colors group-hover:border-[#ef4444]">
                <GithubIcon />
              </span>
              <span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#b0aca6]">
                  {UI_COPY.contact.githubLabel[locale]}
                </span>
                <span className="block font-medium">{PROFILE.githubDisplay}</span>
              </span>
            </a>

            <Link
              href="/projects"
              className="group flex min-h-[44px] items-center gap-3.5 border-b border-[#262626] pb-4 text-sm text-[#f4f2ee] transition-colors hover:text-[#ef4444] active:opacity-80"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#6b6863] text-[#ef4444] transition-colors group-hover:border-[#ef4444]">
                <ArchiveGridIcon />
              </span>
              <span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#b0aca6]">
                  {UI_COPY.contact.archiveLabel[locale]}
                </span>
                <span className="block font-medium">
                  {UI_COPY.archive.heading[locale]} (10)
                </span>
              </span>
            </Link>

            <div className="flex min-h-[44px] items-center gap-3.5 text-sm text-[#f4f2ee]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#6b6863] text-[#ef4444]">
                <PinIcon />
              </span>
              <span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#b0aca6]">
                  {UI_COPY.contact.locationLabel[locale]}
                </span>
                <span className="block font-medium">
                  {PROFILE.location[locale]}
                </span>
              </span>
            </div>
          </div>

          <div className="md:col-span-2 lg:col-span-4">
            <div className="relative overflow-hidden bg-[#0a0a0a]">
              <Image
                src="/images/footer-laptop.png"
                alt={UI_COPY.contact.laptopAlt[locale]}
                width={1280}
                height={800}
                sizes="(max-width: 1023px) 100vw, 440px"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#262626]">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-4 px-4 py-5 text-xs text-[#b0aca6] sm:px-6 lg:px-10">
          <p>
            © 2026 {PROFILE.fullName} ({PROFILE.handle})
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center px-2.5 transition-colors hover:text-[#f4f2ee] active:text-[#ef4444]"
            >
              {UI_COPY.nav.home[locale]}
            </Link>
            <Link
              href="/projects"
              className="inline-flex min-h-[44px] items-center px-2.5 transition-colors hover:text-[#f4f2ee] active:text-[#ef4444]"
            >
              {UI_COPY.nav.projects[locale]}
            </Link>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center px-2.5 transition-colors hover:text-[#f4f2ee] active:text-[#ef4444]"
            >
              GitHub
            </a>
            <a
              href="#main-content"
              className="inline-flex min-h-[44px] items-center px-2.5 text-[#ef4444] transition-colors hover:text-[#f4f2ee] active:opacity-80"
            >
              {UI_COPY.contact.backToTop[locale]}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
