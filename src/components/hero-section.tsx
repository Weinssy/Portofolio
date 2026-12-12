"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, PinIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { PROFILE } from "@/data/profile";
import { UI_COPY } from "@/lib/i18n";

export function HeroSection() {
  const { locale } = useLanguage();

  return (
    <section
      aria-labelledby="hero-name"
      className="relative overflow-x-clip border-b border-[#262626] bg-[#0a0a0a]"
    >
      {/* Single subtle crimson rim falloff behind portrait (R-13 dose cap). */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[16%] h-[420px] w-[420px] -translate-x-1/2 rounded-full opacity-25 blur-3xl sm:h-[520px] sm:w-[520px]"
        style={{
          background:
            "radial-gradient(circle, rgba(185,28,28,0.55) 0%, rgba(10,10,10,0) 70%)",
        }}
      />

      <div className="relative mx-auto max-w-[1380px] px-4 pt-4 sm:px-6 md:pt-6 lg:px-10 lg:pt-6">
        <div className="relative flex flex-col lg:min-h-[710px] lg:justify-end">
          <div
            aria-hidden="true"
            className="pointer-events-none relative z-0 flex w-full justify-center overflow-hidden pt-1 select-none lg:absolute lg:inset-x-0 lg:top-0 lg:pt-0"
          >
            <span className="font-display hero-wordmark block w-full text-center text-[clamp(4.2rem,22vw,18.5rem)] uppercase leading-[0.84] tracking-[-0.015em]">
              PORTFOLIO
            </span>
          </div>

          <div className="relative z-10 mx-auto -mt-[clamp(2.4rem,10vw,6.2rem)] w-[min(86vw,380px)] sm:w-[min(70vw,440px)] lg:pointer-events-none lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:w-[min(46vw,570px)] lg:-translate-x-1/2">
            <Image
              src="/images/hero-portrait.png"
              alt={UI_COPY.hero.portraitAlt[locale]}
              width={948}
              height={1152}
              priority
              fetchPriority="high"
              sizes="(max-width: 639px) 86vw, (max-width: 1023px) 440px, 570px"
              className="h-auto w-full object-contain object-bottom"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent"
            />
          </div>

          <div className="relative z-20 grid grid-cols-1 gap-8 pb-10 pt-2 md:grid-cols-12 md:items-end md:gap-6 md:pb-12 lg:pb-12 lg:pt-[200px]">
            <div className="relative md:col-span-7 lg:col-span-4">
              {/* Scrim guarantees WCAG AA text contrast where copy nears the portrait edge. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 -z-10 hidden bg-gradient-to-r from-[#0a0a0a]/95 via-[#0a0a0a]/80 to-transparent lg:block"
              />
              <p className="font-editorial-italic text-2xl text-[#f4f2ee] sm:text-3xl">
                {UI_COPY.hero.greeting[locale]}
              </p>
              <h1
                id="hero-name"
                className="font-display mt-1 text-[clamp(3.2rem,7vw,5.3rem)] uppercase leading-[0.95] text-[#f4f2ee]"
              >
                {PROFILE.firstLineName}
                <br />
                {PROFILE.secondLineName}
              </h1>
              <p className="mt-3 text-sm font-bold uppercase tracking-[0.14em] text-[#ef4444]">
                {UI_COPY.hero.subtitle[locale]}
              </p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#b0aca6]">
                {UI_COPY.hero.bio[locale]}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/projects"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#b91c1c] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#dc2626] active:bg-[#991b1b]"
                >
                  <span>{UI_COPY.hero.primaryCta[locale]}</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center border border-[#6b6863] bg-[#0a0a0a]/90 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#f4f2ee] transition-colors hover:border-[#ef4444] hover:bg-[#1a1a1a] active:bg-[#262626]"
                >
                  {UI_COPY.hero.secondaryCta[locale]}
                </a>
              </div>

              <p className="mt-6 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b0aca6]">
                <PinIcon className="h-3.5 w-3.5 shrink-0 text-[#ef4444]" />
                <span>{UI_COPY.hero.locationBadge[locale]}</span>
              </p>
            </div>

            <div className="relative flex flex-col justify-between gap-7 md:col-span-5 lg:col-span-3 lg:col-start-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 -z-10 hidden bg-gradient-to-l from-[#0a0a0a]/95 via-[#0a0a0a]/80 to-transparent lg:block"
              />
              <div className="flex items-start gap-3 border-l-2 border-[#ef4444] pl-3.5">
                <p className="text-sm font-medium leading-snug text-[#f4f2ee]">
                  {UI_COPY.hero.craftNote[locale]}
                </p>
              </div>

              <dl className="grid grid-cols-3 gap-2 border-t border-[#262626] pt-5 sm:gap-4 md:grid-cols-1 md:gap-0 md:divide-y md:divide-[#262626] md:border-t-0 md:pt-0">
                {PROFILE.stats.map((stat) => (
                  <div
                    key={stat.value + stat.label.en}
                    className="flex min-w-0 flex-col gap-1 md:flex-row md:items-center md:gap-4 md:py-4 md:first:pt-0 md:last:pb-0"
                  >
                    <dt className="order-2 break-words text-[10px] font-semibold uppercase leading-tight tracking-[0.08em] text-[#b0aca6] sm:text-[11px] sm:tracking-[0.1em] md:max-w-[120px]">
                      {stat.label[locale]}
                    </dt>
                    <dd className="font-display order-1 text-3xl leading-none text-[#ef4444] sm:text-5xl md:min-w-[74px]">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
