import { PROJECTS, type ProjectCategory, type ProjectItem } from "@/data/projects";
import type { Locale } from "@/lib/i18n";

export type ProjectCategoryFilter = ProjectCategory | "all";

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getAdjacentProjects(
  slug: string
): { prev: ProjectItem; next: ProjectItem } | null {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return null;
  }

  const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  return { prev, next };
}

export function filterProjects(
  projects: readonly ProjectItem[],
  category: ProjectCategoryFilter,
  query: string,
  locale: Locale
): ProjectItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  return projects.filter((project) => {
    if (category !== "all" && project.category !== category) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      project.title,
      project.slug,
      project.domainLabel[locale],
      project.tagline[locale],
      project.summary[locale],
      project.role[locale],
      ...project.stack,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}
