"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  GithubIcon,
} from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import type { ProjectItem } from "@/data/projects";
import { UI_COPY } from "@/lib/i18n";

interface ProjectCaseStudyProps {
  project: ProjectItem;
  prev: ProjectItem;
  next: ProjectItem;
}

export function ProjectCaseStudy({
  project,
  prev,
  next,
}: ProjectCaseStudyProps) {
  const { locale } = useLanguage();

  return (
    <article className="bg-[#0a0a0a]">
      <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 md:py-14 lg:px-10">
        <nav
          aria-label={UI_COPY.caseStudy.breadcrumbAria[locale]}
          className="mb-8 flex items-center gap-3 text-xs"
        >
          <Link
            href="/projects"
            className="inline-flex min-h-[44px] items-center gap-2 font-bold uppercase tracking-[0.12em] text-[#f4f2ee] transition-colors hover:text-[#ef4444] active:opacity-80"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5 text-[#ef4444]" />
            <span>{UI_COPY.caseStudy.backToArchive[locale]}</span>
          </Link>
          <span aria-hidden="true" className="text-[#6b6863]">
            /
          </span>
          <span className="font-bold tracking-[0.1em] text-[#b0aca6]">
            {project.index}
          </span>
        </nav>

        <header className="border-b border-[#262626] pb-8">
          <div className="flex flex-wrap items-baseline gap-4">
            <span className="font-display text-4xl leading-none text-[#ef4444] sm:text-5xl">
              {project.index}
            </span>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#b0aca6]">
              {project.domainLabel[locale]}
            </p>
          </div>

          <h1 className="font-display mt-3 text-[clamp(2.8rem,7vw,5.4rem)] uppercase leading-[0.94] text-[#f4f2ee]">
            {project.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#f4f2ee] sm:text-lg">
            {project.summary[locale]}
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-4 border-y border-[#262626] py-5 sm:grid-cols-3">
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#ef4444]">
                {UI_COPY.caseStudy.yearLabel[locale]}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#f4f2ee]">
                {project.year}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#ef4444]">
                {UI_COPY.caseStudy.categoryLabel[locale]}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#f4f2ee]">
                {UI_COPY.archive.categories[project.category][locale]}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#ef4444]">
                {UI_COPY.caseStudy.roleLabel[locale]}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#f4f2ee]">
                {project.role[locale]}
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#b91c1c] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#dc2626] active:bg-[#991b1b]"
              >
                <span>{UI_COPY.caseStudy.openLive[locale]}</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </a>
            )}

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] transition-colors ${
                project.liveUrl
                  ? "border border-[#6b6863] bg-[#121212] text-[#f4f2ee] hover:border-[#ef4444] hover:bg-[#1a1a1a] active:bg-[#262626]"
                  : "bg-[#b91c1c] text-white hover:bg-[#dc2626] active:bg-[#991b1b]"
              }`}
            >
              <GithubIcon className="h-4 w-4" />
              <span>{UI_COPY.caseStudy.viewSource[locale]}</span>
            </a>

            {project.secondaryLiveUrl && (
              <a
                href={project.secondaryLiveUrl.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#6b6863] bg-[#121212] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#f4f2ee] transition-colors hover:border-[#ef4444] hover:bg-[#1a1a1a] active:bg-[#262626]"
              >
                <span>{project.secondaryLiveUrl.label[locale]}</span>
                <ArrowRightIcon className="h-3.5 w-3.5 text-[#ef4444]" />
              </a>
            )}

            {project.secondaryRepoUrl && (
              <a
                href={project.secondaryRepoUrl.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#6b6863] bg-[#121212] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#f4f2ee] transition-colors hover:border-[#ef4444] hover:bg-[#1a1a1a] active:bg-[#262626]"
              >
                <GithubIcon className="h-4 w-4" />
                <span>{project.secondaryRepoUrl.label[locale]}</span>
              </a>
            )}
          </div>
        </header>

        <div className="mt-8 overflow-hidden border border-[#262626] bg-[#121212]">
          <Image
            src={project.image}
            alt={project.imageAlt[locale]}
            width={1440}
            height={900}
            priority
            fetchPriority="high"
            sizes="(max-width: 1380px) 100vw, 1300px"
            className="h-auto w-full object-cover"
          />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-10 lg:col-span-8">
            <section aria-labelledby="problem-heading">
              <h2
                id="problem-heading"
                className="font-display text-2xl uppercase tracking-[0.04em] text-[#f4f2ee] sm:text-3xl"
              >
                {UI_COPY.caseStudy.problemHeading[locale]}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#b0aca6] sm:text-base">
                {project.problem[locale]}
              </p>
            </section>

            <section
              aria-labelledby="approach-heading"
              className="border-t border-[#262626] pt-8"
            >
              <h2
                id="approach-heading"
                className="font-display text-2xl uppercase tracking-[0.04em] text-[#f4f2ee] sm:text-3xl"
              >
                {UI_COPY.caseStudy.approachHeading[locale]}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#b0aca6] sm:text-base">
                {project.approach[locale]}
              </p>
            </section>

            <section
              aria-labelledby="capabilities-heading"
              className="border-t border-[#262626] pt-8"
            >
              <h2
                id="capabilities-heading"
                className="font-display text-2xl uppercase tracking-[0.04em] text-[#f4f2ee] sm:text-3xl"
              >
                {UI_COPY.caseStudy.capabilitiesHeading[locale]}
              </h2>
              <ol className="mt-5 divide-y divide-[#262626] border-y border-[#262626]">
                {project.capabilities[locale].map((item, idx) => (
                  <li key={item} className="flex items-start gap-4 py-4">
                    <span className="font-display w-7 shrink-0 text-lg leading-snug text-[#ef4444]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm leading-relaxed text-[#f4f2ee]">
                      {item}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <aside className="space-y-8 lg:col-span-4">
            <div className="border border-[#262626] bg-[#121212] p-6">
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#ef4444]">
                {UI_COPY.caseStudy.highlightsHeading[locale]}
              </h2>
              <ul className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#f4f2ee]">
                {project.highlights[locale].map((fact) => (
                  <li
                    key={fact}
                    className="border-b border-[#262626] pb-3.5 last:border-b-0 last:pb-0"
                  >
                    {fact}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#262626] bg-[#121212] p-6">
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#ef4444]">
                {UI_COPY.caseStudy.stackHeading[locale]}
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-[2px] border border-[#3a3a3a] bg-[#0a0a0a] px-3 py-1.5 text-xs font-semibold text-[#f4f2ee]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <nav
          aria-label={UI_COPY.caseStudy.paginationAria[locale]}
          className="mt-14 grid grid-cols-1 gap-4 border-t border-[#262626] pt-8 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prev.slug}`}
            className="group flex flex-col justify-between border border-[#262626] bg-[#121212] p-5 transition-colors hover:border-[#ef4444] active:bg-[#1a1a1a]"
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#b0aca6]">
              <ArrowLeftIcon className="h-3.5 w-3.5 text-[#ef4444] transition-transform group-hover:-translate-x-1" />
              <span>{UI_COPY.caseStudy.prevProject[locale]}</span>
            </span>
            <div className="mt-3 flex items-baseline gap-3">
              <span className="font-display text-2xl text-[#ef4444]">
                {prev.index}
              </span>
              <span className="text-base font-bold uppercase text-[#f4f2ee] transition-colors group-hover:text-[#ef4444]">
                {prev.title}
              </span>
            </div>
          </Link>

          <Link
            href={`/projects/${next.slug}`}
            className="group flex flex-col justify-between border border-[#262626] bg-[#121212] p-5 text-left transition-colors hover:border-[#ef4444] active:bg-[#1a1a1a] sm:text-right"
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#b0aca6] sm:justify-end">
              <span>{UI_COPY.caseStudy.nextProject[locale]}</span>
              <ArrowRightIcon className="h-3.5 w-3.5 text-[#ef4444] transition-transform group-hover:translate-x-1" />
            </span>
            <div className="mt-3 flex items-baseline gap-3 sm:justify-end">
              <span className="text-base font-bold uppercase text-[#f4f2ee] transition-colors group-hover:text-[#ef4444]">
                {next.title}
              </span>
              <span className="font-display text-2xl text-[#ef4444]">
                {next.index}
              </span>
            </div>
          </Link>
        </nav>
      </div>
    </article>
  );
}
