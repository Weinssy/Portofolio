"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRightIcon,
  CloseIcon,
  GithubIcon,
  SearchIcon,
} from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { PROJECTS, type ProjectCategory } from "@/data/projects";
import { UI_COPY } from "@/lib/i18n";
import {
  filterProjects,
  type ProjectCategoryFilter,
} from "@/lib/project-filter";

const CATEGORIES: readonly ProjectCategoryFilter[] = [
  "all",
  "web-app",
  "information-systems",
  "android",
  "tools-ai",
];

function countByCategory(category: ProjectCategoryFilter): number {
  if (category === "all") return PROJECTS.length;
  return PROJECTS.filter((project) => project.category === category).length;
}

function getCategoryLabel(
  category: ProjectCategoryFilter,
  locale: "en" | "id"
): string {
  return UI_COPY.archive.categories[category as ProjectCategory | "all"][locale];
}

export function ProjectsArchive() {
  const { locale } = useLanguage();
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategoryFilter>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () => filterProjects(PROJECTS, activeCategory, query, locale),
    [activeCategory, query, locale]
  );

  const hasActiveFilters = activeCategory !== "all" || query.trim().length > 0;

  function handleReset() {
    setActiveCategory("all");
    setQuery("");
  }

  return (
    <section className="bg-[#0a0a0a]">
      <div className="mx-auto max-w-[1380px] px-4 py-12 sm:px-6 md:py-16 lg:px-10">
        <div className="border-b border-[#262626] pb-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#ef4444]">
            {UI_COPY.archive.eyebrow[locale]}
          </p>
          <div className="mt-2 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h1 className="font-display text-[clamp(3rem,8vw,5.5rem)] uppercase leading-[0.92] text-[#f4f2ee]">
              {UI_COPY.archive.heading[locale]}
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-[#b0aca6]">
              {UI_COPY.archive.intro[locale]}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-5 border-b border-[#262626] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div
            role="group"
            aria-label={UI_COPY.archive.heading[locale]}
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              const count = countByCategory(category);
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex min-h-[44px] items-center gap-2 border px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] transition-colors ${
                    selected
                      ? "border-[#b91c1c] bg-[#b91c1c] text-white active:bg-[#991b1b]"
                      : "border-[#6b6863] bg-[#121212] text-[#f4f2ee] hover:border-[#ef4444] hover:bg-[#1a1a1a] active:bg-[#262626]"
                  }`}
                >
                  <span>{getCategoryLabel(category, locale)}</span>
                  <span
                    className={`text-[11px] ${
                      selected ? "text-white/90" : "text-[#b0aca6]"
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="w-full lg:max-w-sm">
            <label
              htmlFor="project-search"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-[#f4f2ee]"
            >
              {UI_COPY.archive.searchLabel[locale]}
            </label>
            <div className="relative flex items-center">
              <SearchIcon className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#b0aca6]" />
              <input
                id="project-search"
                type="text"
                inputMode="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={UI_COPY.archive.searchPlaceholder[locale]}
                className="min-h-[44px] w-full border border-[#6b6863] bg-[#121212] py-2 pl-10 pr-12 text-sm text-[#f4f2ee] placeholder:text-[#8c8882] focus:border-[#ef4444]"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  aria-label={UI_COPY.archive.clearSearch[locale]}
                  onClick={() => setQuery("")}
                  className="absolute right-0 inline-flex h-11 w-11 items-center justify-center text-[#b0aca6] transition-colors hover:text-[#f4f2ee] active:bg-[#1a1a1a]"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div
          aria-live="polite"
          className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#b0aca6]"
        >
          <p>
            {UI_COPY.archive.resultsSummary[locale]}{" "}
            <span className="font-bold text-[#f4f2ee]">{filtered.length}</span>{" "}
            {UI_COPY.archive.ofTotal[locale]} {PROJECTS.length}{" "}
            {UI_COPY.archive.projectsUnit[locale]}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[44px] items-center px-2 text-xs font-bold uppercase tracking-[0.1em] text-[#ef4444] transition-colors hover:text-[#f4f2ee] active:opacity-80"
            >
              {UI_COPY.archive.resetFilters[locale]}
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-8 border border-[#262626] bg-[#121212] p-8 text-center sm:p-12">
            <h2 className="font-display text-3xl uppercase text-[#f4f2ee]">
              {UI_COPY.archive.emptyTitle[locale]}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-[#b0aca6]">
              {query.trim()
                ? `${UI_COPY.archive.emptyReasonPrefix[locale]} "${query.trim()}" (${getCategoryLabel(activeCategory, locale)}).`
                : UI_COPY.archive.emptyCategoryOnly[locale]}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center bg-[#b91c1c] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#dc2626] active:bg-[#991b1b]"
            >
              {UI_COPY.archive.resetFilters[locale]}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2">
            {filtered.map((project, idx) => (
              <article
                key={project.slug}
                className={`group flex flex-col border border-[#262626] bg-[#121212] transition-colors hover:border-[#ef4444] ${
                  idx === 0 && activeCategory === "all" && !query.trim()
                    ? "md:col-span-2 lg:grid lg:grid-cols-12"
                    : ""
                }`}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className={`relative block aspect-[16/10] w-full overflow-hidden border-b border-[#262626] bg-[#0a0a0a] ${
                    idx === 0 && activeCategory === "all" && !query.trim()
                      ? "lg:col-span-7 lg:aspect-auto lg:min-h-[340px] lg:border-b-0 lg:border-r"
                      : ""
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={project.imageAlt[locale]}
                    width={1440}
                    height={900}
                    priority={idx === 0}
                    fetchPriority={idx === 0 ? "high" : undefined}
                    sizes={
                      idx === 0 && activeCategory === "all" && !query.trim()
                        ? "(max-width: 1023px) 100vw, 760px"
                        : "(max-width: 767px) 100vw, 640px"
                    }
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </Link>

                <div
                  className={`flex flex-1 flex-col justify-between p-5 sm:p-6 ${
                    idx === 0 && activeCategory === "all" && !query.trim()
                      ? "lg:col-span-5 lg:p-7"
                      : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-baseline gap-3">
                        <span className="font-display text-2xl leading-none text-[#ef4444]">
                          {project.index}
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#b0aca6]">
                          {project.domainLabel[locale]}
                        </span>
                      </div>

                      <span className="border border-[#6b6863] bg-[#0a0a0a] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#f4f2ee]">
                        {project.liveUrl
                          ? UI_COPY.archive.liveBadge[locale]
                          : UI_COPY.archive.repoOnlyBadge[locale]}
                      </span>
                    </div>

                    <h2 className="mt-3 text-xl font-bold uppercase tracking-[0.02em] text-[#f4f2ee] sm:text-2xl">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#ef4444] active:opacity-80"
                      >
                        {project.title}
                      </Link>
                    </h2>

                    <p className="mt-1.5 text-sm leading-relaxed text-[#b0aca6]">
                      {project.tagline[locale]}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 5).map((tech) => (
                        <li
                          key={tech}
                          className="rounded-[2px] border border-[#3a3a3a] bg-[#0a0a0a] px-2.5 py-1 text-[11px] font-medium text-[#f4f2ee]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#262626] pt-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#f4f2ee] transition-colors hover:text-[#ef4444] active:opacity-80"
                    >
                      <span>{UI_COPY.selectedProjects.readCaseStudy[locale]}</span>
                      <ArrowRightIcon className="h-3.5 w-3.5 text-[#ef4444]" />
                    </Link>

                    <div className="flex items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center px-1 text-xs font-bold uppercase tracking-[0.1em] text-[#ef4444] transition-colors hover:text-[#f4f2ee] active:opacity-80"
                        >
                          {UI_COPY.caseStudy.openLive[locale]}
                        </a>
                      )}
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} ${UI_COPY.archive.repoAriaSuffix[locale]}`}
                        className="inline-flex h-11 w-11 items-center justify-center border border-[#6b6863] bg-[#0a0a0a] text-[#f4f2ee] transition-colors hover:border-[#ef4444] hover:text-[#ef4444] active:bg-[#1a1a1a]"
                      >
                        <GithubIcon className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
