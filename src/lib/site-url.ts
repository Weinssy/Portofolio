type SiteEnv = Record<string, string | undefined>;

function normalizeOrigin(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function resolveSiteUrl(env: SiteEnv = process.env): URL {
  const candidate =
    env.NEXT_PUBLIC_SITE_URL ||
    env.VERCEL_PROJECT_PRODUCTION_URL ||
    env.VERCEL_URL;

  if (!candidate || !candidate.trim()) {
    return new URL("http://localhost:3000");
  }

  return new URL(normalizeOrigin(candidate));
}
