import type { MetadataRoute } from "next";
import { getPublishedProjects } from "@/src/lib/public/projects";
import { getPublishedBlogPosts } from "@/src/lib/public/blog";
import { localizedUrl } from "@/src/lib/seo";

/**
 * Canonical indexable public routes (§6.4 of the SEO master plan).
 * Generated from the real route tree + published Firestore content.
 * Excludes admin, API, drafts, and any non-indexable page.
 * No fake lastmod / changefreq / priority: lastModified is emitted only
 * when a trustworthy timestamp exists (Firestore updatedAt).
 */
const STATIC_ROUTES = [
  "",
  "/about",
  "/services",
  "/services/software",
  "/services/embedded",
  "/services/ai",
  "/portfolio",
  "/blog",
  "/contact",
  "/privacy",
  "/terms",
];

const LOCALES = ["en", "ar"] as const;

function safeDate(value: string | undefined): Date | undefined {
  if (!value) return undefined;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    for (const route of STATIC_ROUTES) {
      entries.push({ url: localizedUrl(locale, route) });
    }
  }

  // Published portfolio case studies and blog articles (published only;
  // drafts/archived are excluded by these queries).
  try {
    const [projects, posts] = await Promise.all([
      getPublishedProjects(),
      getPublishedBlogPosts(),
    ]);

    for (const locale of LOCALES) {
      for (const project of projects) {
        entries.push({
          url: localizedUrl(locale, `/portfolio/${project.slug}`),
          lastModified: safeDate(project.updatedAt),
        });
      }
      for (const post of posts) {
        entries.push({
          url: localizedUrl(locale, `/blog/${post.slug}`),
          lastModified: safeDate(post.updatedAt),
        });
      }
    }
  } catch {
    // Firestore unavailable during build is not fatal: ship the static
    // route inventory rather than a broken/empty sitemap.
  }

  return entries;
}
