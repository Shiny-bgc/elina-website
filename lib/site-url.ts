const defaultProductionUrl = "https://elina-website-1kzj.vercel.app";

function originFrom(value: string | undefined): string | undefined {
  if (!value?.trim()) return undefined;
  try {
    const normalized = value.trim();
    const url = new URL(/^https?:\/\//i.test(normalized) ? normalized : `https://${normalized}`);
    if (url.protocol !== "https:" && url.protocol !== "http:") return undefined;
    return url.origin;
  } catch {
    return undefined;
  }
}

// Prefer an explicitly configured custom domain, then Vercel's production
// domain, and finally the current production alias so generated URLs are never empty.
export function siteUrl(): string {
  return originFrom(process.env.SITE_URL)
    ?? originFrom(process.env.VERCEL_PROJECT_PRODUCTION_URL)
    ?? defaultProductionUrl;
}
