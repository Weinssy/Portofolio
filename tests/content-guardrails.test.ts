import { describe, expect, it } from "vitest";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { UI_COPY } from "@/lib/i18n";

const BANNED_BUZZWORDS = [
  "seamless",
  "powerful",
  "cutting-edge",
  "cutting edge",
  "revolutionary",
  "next-generation",
  "next generation",
  "effortless",
  "unlock",
  "elevate",
  "ai powered",
  "ai-powered",
];

function collectStrings(value: unknown, path = "root"): Array<{ path: string; text: string }> {
  if (typeof value === "string") {
    return [{ path, text: value }];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => collectStrings(item, `${path}[${index}]`));
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, val]) =>
      collectStrings(val, `${path}.${key}`)
    );
  }
  return [];
}

describe("antislop content guardrails", () => {
  const allEntries = [
    ...collectStrings(UI_COPY, "UI_COPY"),
    ...collectStrings(PROFILE, "PROFILE"),
    ...collectStrings(PROJECTS, "PROJECTS"),
  ];

  it("contains zero em dashes, double-hyphen dashes, or raw markdown backticks in all EN and ID copy", () => {
    const violations = allEntries.filter(
      ({ text }) =>
        text.includes("\u2014") || text.includes(" -- ") || text.includes("`")
    );
    expect(violations).toEqual([]);
  });

  it("contains zero banned R-16 marketing buzzwords", () => {
    const violations: Array<{ path: string; word: string }> = [];
    for (const entry of allEntries) {
      const lower = entry.text.toLowerCase();
      for (const word of BANNED_BUZZWORDS) {
        if (lower.includes(word)) {
          violations.push({ path: entry.path, word });
        }
      }
    }
    expect(violations).toEqual([]);
  });

  it("defines exactly 10 curated projects with 3 featured top picks", () => {
    expect(PROJECTS).toHaveLength(10);
    const featuredSlugs = PROJECTS.filter((project) => project.featured).map(
      (project) => project.slug
    );
    expect(featuredSlugs).toEqual(["hongo-study", "warteg-pak-sanam", "bio-smart"]);
  });

  it("ensures every project has valid GitHub links and honest liveUrl presence", () => {
    for (const project of PROJECTS) {
      expect(project.repoUrl.startsWith("https://github.com/Weinssy/")).toBe(true);
      expect(project.tagline.en.trim().length).toBeGreaterThan(0);
      expect(project.tagline.id.trim().length).toBeGreaterThan(0);
      expect(project.summary.en.trim().length).toBeGreaterThan(0);
      expect(project.summary.id.trim().length).toBeGreaterThan(0);
      expect(project.capabilities.en.length).toBeGreaterThanOrEqual(3);
      expect(project.capabilities.id.length).toBe(project.capabilities.en.length);
    }

    const nonLiveSlugs = PROJECTS.filter((p) => !p.liveUrl).map((p) => p.slug);
    expect(nonLiveSlugs.sort()).toEqual([
      "duesoon",
      "fast-track",
      "short-video-agent-kit",
    ]);
  });
});
