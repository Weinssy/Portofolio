"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { FEATURED_PROJECTS } from "@/data/projects";
import { UI_COPY } from "@/lib/i18n";

export function SelectedProjects() {
  const { locale } = useLanguage();

  return (
    <section
      aria-labelledby="selected-projects-heading"
      className="border-b border-[#262626] bg-[#0a0a0a]"
    >
      <div className="mx-auto max-w-[1380px] px-4 py-12 sm:px-6 md:py-16 lg:px-10 lg:py-18">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#262626] pb-4">
          <h2
            id="selected-projects-heading"
            className="font-display text-3xl uppercase tracking-[0.03em] text-[#f4f2ee] sm:text-4xl"
          >
            {UI_COPY.selectedProjects.heading[locale]}
          </h2>

          <Link
            href="/projects"
            className="group inline-flex min-h-[44px] items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#f4f2ee] transition-colors hover:text-[#ef4444] active:opacity-80"
          >
            <span>{UI_COPY.selectedProjects.viewAll[locale]}</span>
            <ArrowRightIcon className="h-4 w-4 text-[#ef4444] transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {FEATURED_PROJECTS.map((project, idx) => (
            <Reveal
              key={project.slug}
              delayMs={idx * 70}
              className={idx === 0 ? "md:col-span-2 lg:col-span-1" : ""}
            >
              <article className="group flex h-full flex-col">
                <Link
                  href={`/projects/${project.slug}`}
                  className="flex h-full flex-col border border-[#262626] bg-[#121212] transition-colors hover:border-[#ef4444] active:bg-[#1a1a1a]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#262626] bg-[#0a0a0a]">
                    <Image
                      src={project.image}
                      alt={project.imageAlt[locale]}
                      width={1440}
                      height={900}
                      priority={idx === 0}
                      fetchPriority={idx === 0 ? "high" : undefined}
                      sizes={
                        idx === 0
                          ? "(max-width: 767px) 100vw, (max-width: 1023px) 100vw, 430px"
                          : "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 430px"
                      }
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="flex flex-1 items-center justify-between gap-4 p-4 sm:p-5">
                    <div className="flex min-w-0 items-baseline gap-3.5">
                      <span className="font-display shrink-0 text-3xl leading-none text-[#ef4444]">
                        {project.index}
                      </span>
                      <div className="min-w-0">
                        <h3 className="truncate text-base font-bold uppercase tracking-[0.04em] text-[#f4f2ee] transition-colors group-hover:text-[#ef4444]">
                          {project.title}
                        </h3>
                        <p className="mt-0.5 truncate text-xs font-medium uppercase tracking-[0.08em] text-[#b0aca6]">
                          {project.domainLabel[locale]}
                        </p>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#6b6863] text-[#f4f2ee] transition-all group-hover:border-[#ef4444] group-hover:text-[#ef4444]"
                    >
                      <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
