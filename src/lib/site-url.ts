/**
 * Resolves the canonical public base URL without hardcoding localhost.
 * Works automatically on Vercel (production & preview deployments) and
 * accepts NEXT_PUBLIC_SITE_URL for custom domains.
 */
export function getSiteUrl(): URL | undefined {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined,
  ];

  for (const raw of candidates) {
    if (!raw) continue;
    try {
      return new URL(raw);
    } catch {
      continue;
    }
  }
  return undefined;
}
