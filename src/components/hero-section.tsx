"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, PinIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { UI_COPY } from "@/lib/i18n";

const HERO_PRIMARY = PROJECTS[0];
const HERO_SECONDARY = PROJECTS[1];
const HERO_ANDROID = PROJECTS[3];

export function HeroSection() {
  const { locale } = useLanguage();

  return (
    <section
      aria-labelledby="hero-name"
      className="relative overflow-x-clip border-b border-[#262626] bg-[#0a0a0a]"
    >
      {/* Single subtle crimson falloff behind hero product stack (R-13 dose cap). */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[22%] h-[420px] w-[420px] -translate-x-1/2 rounded-full opacity-25 blur-3xl sm:h-[520px] sm:w-[520px]"
        style={{
          background:
            "radial-gradient(circle, rgba(185,28,28,0.5) 0%, rgba(10,10,10,0) 70%)",
        }}
      />

      <div className="relative mx-auto max-w-[1380px] px-4 pb-12 pt-4 sm:px-6 md:pb-16 md:pt-6 lg:px-10 lg:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-0 flex w-full justify-center overflow-hidden pt-1 select-none"
        >
          <span className="font-display hero-wordmark block w-full text-center text-[clamp(4.2rem,21vw,18rem)] uppercase leading-[0.84] tracking-[-0.015em]">
            PORTFOLIO
          </span>
        </div>

        <div className="relative z-20 mt-4 grid grid-cols-1 gap-8 md:mt-3 md:grid-cols-12 md:items-start md:gap-7 lg:-mt-[clamp(4rem,6.8vw,6.4rem)] lg:items-center lg:gap-8">
          <div className="md:col-span-7 lg:col-span-4 lg:pt-12">
            <p className="font-editorial-italic text-2xl text-[#f4f2ee] sm:text-3xl">
              {UI_COPY.hero.greeting[locale]}
            </p>
            <h1
              id="hero-name"
              className="font-display mt-1 text-[clamp(3.2rem,6.5vw,5.1rem)] uppercase leading-[0.95] text-[#f4f2ee]"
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

          <div
            aria-label={UI_COPY.hero.showcaseAria[locale]}
            className="md:col-span-12 lg:col-span-5"
          >
            <div className="mx-auto grid max-w-[660px] grid-cols-2 gap-3 lg:max-w-none lg:gap-4">
              <Link
                href={`/projects/${HERO_PRIMARY.slug}`}
                className="group relative z-20 col-span-2 block overflow-hidden border border-[#6b6863] bg-[#121212] shadow-[0_24px_60px_rgba(0,0,0,0.85)] transition-all duration-300 hover:z-40 hover:-translate-y-1 hover:border-[#ef4444] active:bg-[#1a1a1a]"
              >
                <div className="flex min-h-[44px] items-center justify-between gap-3 border-b border-[#262626] bg-[#0a0a0a] px-4 py-2">
                  <span className="flex min-w-0 items-baseline gap-2.5">
                    <span className="font-display shrink-0 text-xl leading-none text-[#ef4444]">
                      {HERO_PRIMARY.index}
                    </span>
                    <span className="truncate text-xs font-bold uppercase tracking-[0.08em] text-[#f4f2ee] transition-colors group-hover:text-[#ef4444]">
                      {HERO_PRIMARY.title}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#b0aca6]">
                    <span className="hidden sm:inline">
                      {UI_COPY.hero.showcaseLiveTag[locale]}
                    </span>
                    <ArrowRightIcon className="h-3.5 w-3.5 text-[#ef4444] transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0a0a]">
                  <Image
                    src={HERO_PRIMARY.image}
                    alt={HERO_PRIMARY.imageAlt[locale]}
                    width={1440}
                    height={900}
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 1023px) 94vw, 540px"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              </Link>

              <Link
                href={`/projects/${HERO_SECONDARY.slug}`}
                className="group relative z-10 col-span-1 flex flex-col overflow-hidden border border-[#6b6863] bg-[#121212] transition-all duration-300 hover:z-30 hover:-translate-y-1 hover:border-[#ef4444] active:bg-[#1a1a1a] lg:-mt-8"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#262626] bg-[#0a0a0a]">
                  <Image
                    src={HERO_SECONDARY.image}
                    alt={HERO_SECONDARY.imageAlt[locale]}
                    width={1440}
                    height={900}
                    sizes="(max-width: 1023px) 46vw, 270px"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex min-h-[44px] items-center justify-between gap-2 px-3 py-2">
                  <span className="flex min-w-0 items-baseline gap-2">
                    <span className="font-display text-lg leading-none text-[#ef4444]">
                      {HERO_SECONDARY.index}
                    </span>
                    <span className="truncate text-[11px] font-bold uppercase tracking-[0.05em] text-[#f4f2ee] group-hover:text-[#ef4444]">
                      {HERO_SECONDARY.title}
                    </span>
                  </span>
                  <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-[#ef4444]" />
                </div>
              </Link>

              <Link
                href={`/projects/${HERO_ANDROID.slug}`}
                className="group relative z-30 col-span-1 flex flex-col overflow-hidden border border-[#6b6863] bg-[#121212] shadow-[0_18px_44px_rgba(0,0,0,0.85)] transition-all duration-300 hover:-translate-y-1 hover:border-[#ef4444] active:bg-[#1a1a1a]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#262626] bg-[#0a0a0a]">
                  <Image
                    src={HERO_ANDROID.image}
                    alt={HERO_ANDROID.imageAlt[locale]}
                    width={1440}
                    height={900}
                    sizes="(max-width: 1023px) 46vw, 270px"
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex min-h-[44px] items-center justify-between gap-2 px-3 py-2">
                  <span className="flex min-w-0 items-baseline gap-2">
                    <span className="font-display text-lg leading-none text-[#ef4444]">
                      {HERO_ANDROID.index}
                    </span>
                    <span className="truncate text-[11px] font-bold uppercase tracking-[0.05em] text-[#f4f2ee] group-hover:text-[#ef4444]">
                      {HERO_ANDROID.title}
                    </span>
                  </span>
                  <span className="hidden shrink-0 text-[10px] font-bold uppercase tracking-[0.08em] text-[#b0aca6] sm:inline">
                    {UI_COPY.hero.showcaseAndroidTag[locale]}
                  </span>
                </div>
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-7 md:col-span-5 md:col-start-8 md:row-start-1 lg:col-span-3 lg:col-start-10 lg:row-start-auto lg:pt-12">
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
    </section>
  );
}
