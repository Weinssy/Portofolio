"use client";

import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { PixelKitsune } from "@/components/pixel-kitsune";
import { UI_COPY } from "@/lib/i18n";

export default function NotFound() {
  const { locale } = useLanguage();

  return (
    <section className="mx-auto grid min-h-[60vh] max-w-[1380px] grid-cols-1 items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-12 lg:px-10">
      <div className="md:col-span-7">
        <p className="font-display text-6xl leading-none text-[#ef4444] sm:text-7xl">
          {UI_COPY.states.notFoundCode[locale]}
        </p>
        <h1 className="font-display mt-3 text-4xl uppercase text-[#f4f2ee] sm:text-6xl">
          {UI_COPY.states.notFoundHeading[locale]}
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#b0aca6]">
          {UI_COPY.states.notFoundDescription[locale]}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center bg-[#b91c1c] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#dc2626] active:bg-[#991b1b]"
          >
            {UI_COPY.states.returnHome[locale]}
          </Link>
          <Link
            href="/projects"
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#6b6863] bg-[#121212] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#f4f2ee] transition-colors hover:border-[#ef4444] active:bg-[#1a1a1a]"
          >
            <span>{UI_COPY.hero.primaryCta[locale]}</span>
            <ArrowRightIcon className="h-3.5 w-3.5 text-[#ef4444]" />
          </Link>
        </div>
      </div>

      <div className="flex justify-start md:col-span-5 md:justify-center">
        <PixelKitsune
          mood="curious"
          decorative={false}
          label={UI_COPY.states.notFoundKitsuneAlt[locale]}
          className="h-auto w-full max-w-[260px] sm:max-w-[300px]"
        />
      </div>
    </section>
  );
}
