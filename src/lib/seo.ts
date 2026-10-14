import type { Metadata } from "next";

/* ------------------------------------------------------------------ */
/*  Single source of truth for the production site URL (§2.3, §6.1).   */
/*                                                                     */
/*  Precedence:                                                        */
/*   1. NEXT_PUBLIC_SITE_URL  — explicit, owner-controlled config.     */
/*      Set this in Vercel/Wrangler env when a custom domain goes live. */
/*   2. Current verified deployment host (archai-website-navy.vercel.app).
/*                                                                     */
/*  We deliberately do NOT read VERCEL_URL: it changes per preview     */
/*  deployment, which would leak preview hosts into canonicals and     */
/*  the sitemap. The fallback is the currently verified production     */
/*  hostname; change it only by setting NEXT_PUBLIC_SITE_URL.          */
/* ------------------------------------------------------------------ */
const FALLBACK_SITE_URL = "https://archai-website-navy.vercel.app";

function normalizeUrl(url: string): string {
  return url.replace(/\/+$/, "");
}

export const SITE_URL: string = normalizeUrl(
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || FALLBACK_SITE_URL,
);

export const SITE_NAME = "Archai Solutions";

export type AppLocale = "en" | "ar";

export function toAppLocale(locale: string): AppLocale {
  return locale === "ar" ? "ar" : "en";
}

/** Absolute canonical URL for one page in one locale. */
export function localizedUrl(locale: AppLocale, path: string): string {
  return `${SITE_URL}/${locale}${path}`;
}

/**
 * Canonical + reciprocal hreflang cluster for a page existing in both
 * locales (§6.3). Every URL in the cluster is absolute and locale-matched.
 */
export function localizedAlternates(
  locale: AppLocale,
  path: string,
): NonNullable<Metadata["alternates"]> {
  return {
    canonical: localizedUrl(locale, path),
    languages: {
      en: localizedUrl("en", path),
      ar: localizedUrl("ar", path),
      "x-default": localizedUrl("en", path),
    },
  };
}

interface PageMetadataInput {
  locale: string;
  path: string;
  title: string;
  description: string;
}

/**
 * Full per-page metadata: absolute title (no template duplication),
 * description, canonical, hreflang cluster, Open Graph and Twitter card.
 * Titles come from the localized messages files (metadata namespace).
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
}: PageMetadataInput): Metadata {
  const appLocale = toAppLocale(locale);
  const url = localizedUrl(appLocale, path);

  return {
    title: { absolute: title },
    description,
    alternates: localizedAlternates(appLocale, path),
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: appLocale === "ar" ? "ar_EG" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
