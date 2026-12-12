import { describe, expect, it } from "vitest";
import { PROJECTS } from "@/data/projects";
import {
  filterProjects,
  getAdjacentProjects,
  getProjectBySlug,
} from "@/lib/project-filter";

describe("project catalog lookup and filtering", () => {
  it("returns all 10 projects for category 'all' and empty or whitespace query", () => {
    expect(filterProjects(PROJECTS, "all", "", "en")).toHaveLength(10);
    expect(filterProjects(PROJECTS, "all", "   ", "id")).toHaveLength(10);
  });

  it("filters accurately by category", () => {
    const android = filterProjects(PROJECTS, "android", "", "en");
    expect(android.map((p) => p.slug)).toEqual(["fast-track", "duesoon"]);

    const infoSys = filterProjects(PROJECTS, "information-systems", "", "en");
    expect(infoSys.map((p) => p.slug)).toEqual(["warteg-pak-sanam"]);
  });

  it("matches case-insensitive keywords across titles, stack, and localized text", () => {
    const byStack = filterProjects(PROJECTS, "all", "THREE.JS", "en");
    expect(byStack.map((p) => p.slug)).toEqual(["bio-smart"]);

    const byIndonesian = filterProjects(PROJECTS, "all", "katering", "id");
    expect(byIndonesian.map((p) => p.slug)).toEqual(["warteg-pak-sanam"]);
  });

  it("returns an empty array when combined category and query match nothing", () => {
    expect(filterProjects(PROJECTS, "android", "supabase", "en")).toEqual([]);
  });

  it("returns undefined for unknown slugs and wraps adjacent navigation cleanly", () => {
    expect(getProjectBySlug("nonexistent")).toBeUndefined();
    const adj = getAdjacentProjects("hongo-study");
    expect(adj).not.toBeNull();
    expect(adj?.prev.slug).toBe("split-bill-kelompok");
    expect(adj?.next.slug).toBe("warteg-pak-sanam");
  });
});
