import { describe, expect, it } from "vitest";
import { PROJECTS } from "@/data/projects";
import {
  generateMetadata,
  generateStaticParams,
} from "@/app/projects/[slug]/page";

describe("dynamic case study route static generation and metadata", () => {
  it("pre-renders all 10 curated project slugs", async () => {
    const params = await generateStaticParams();
    expect(params).toHaveLength(10);
    expect(params.map((item) => item.slug)).toEqual(PROJECTS.map((p) => p.slug));
  });

  it("generates project-specific SEO metadata for a valid slug", async () => {
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: "warteg-pak-sanam" }),
    });
    expect(String(meta.title)).toContain("Warteg Pak Sanam Systems");
    expect(String(meta.description)).toContain("Warteg Pak Sanam");
  });

  it("returns clean fallback metadata when slug is unknown", async () => {
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: "does-not-exist" }),
    });
    expect(String(meta.title)).toContain("Not Found");
  });
});
