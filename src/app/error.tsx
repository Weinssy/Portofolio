"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { UI_COPY } from "@/lib/i18n";

export default function ErrorBoundary({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { locale } = useLanguage();

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-[1380px] flex-col items-start justify-center px-4 py-20 sm:px-6 lg:px-10">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#ef4444]">
        {UI_COPY.states.errorEyebrow[locale]}
      </p>
      <h1 className="font-display mt-2 text-5xl uppercase text-[#f4f2ee] sm:text-6xl">
        {UI_COPY.states.errorHeading[locale]}
      </h1>
      <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#b0aca6]">
        {UI_COPY.states.errorDescription[locale]}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-[44px] items-center bg-[#b91c1c] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#dc2626] active:bg-[#991b1b]"
        >
          {UI_COPY.states.retryAction[locale]}
        </button>
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center border border-[#6b6863] bg-[#121212] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#f4f2ee] transition-colors hover:border-[#ef4444] active:bg-[#1a1a1a]"
        >
          {UI_COPY.states.returnHome[locale]}
        </Link>
      </div>
    </section>
  );
}
