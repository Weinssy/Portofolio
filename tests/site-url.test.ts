import { describe, expect, it } from "vitest";
import { resolveSiteUrl } from "@/lib/site-url";

describe("resolveSiteUrl", () => {
  it("prefers NEXT_PUBLIC_SITE_URL and strips trailing slashes", () => {
    const url = resolveSiteUrl({
      NEXT_PUBLIC_SITE_URL: "https://rifazamzami.dev///",
      VERCEL_PROJECT_PRODUCTION_URL: "portofolio.vercel.app",
    });
    expect(url.origin).toBe("https://rifazamzami.dev");
  });

  it("prefixes VERCEL_PROJECT_PRODUCTION_URL with https", () => {
    const url = resolveSiteUrl({
      VERCEL_PROJECT_PRODUCTION_URL: "rifa-portofolio.vercel.app",
    });
    expect(url.origin).toBe("https://rifa-portofolio.vercel.app");
  });

  it("falls back to VERCEL_URL when production URL is absent", () => {
    const url = resolveSiteUrl({
      VERCEL_URL: "rifa-portofolio-abc123.vercel.app",
    });
    expect(url.origin).toBe("https://rifa-portofolio-abc123.vercel.app");
  });

  it("falls back to http://localhost:3000 when no deployment env is set", () => {
    const url = resolveSiteUrl({});
    expect(url.origin).toBe("http://localhost:3000");
  });
});
