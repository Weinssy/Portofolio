"use client";

import { useLanguage } from "@/components/language-provider";
import { UI_COPY } from "@/lib/i18n";

export default function Loading() {
  const { locale } = useLanguage();

  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto flex min-h-[50vh] max-w-[1380px] flex-col items-center justify-center px-4 py-16 text-center"
    >
      <div
        aria-hidden="true"
        className="h-9 w-9 rounded-full border-2 border-[#262626] border-t-[#ef4444] motion-safe:animate-spin"
      />
      <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-[#f4f2ee]">
        {UI_COPY.states.loadingLabel[locale]}
      </p>
    </div>
  );
}
