# Technical SEO Audit — Before / After

Audit date: 2026-10-13 · Audit-first per ARCHAI_SEO_MASTER_PLAN.md (§3) · Baseline live crawl: `docs/seo/live-crawl-baseline.md`

## Stack facts (verified)

- Next.js **16.3.8**, App Router, `app/[locale]` with next-intl (locales `en`/`ar`, `localePrefix: 'always'`).
- Content (projects, posts, services, settings, testimonials, FAQs) lives in **Firestore**; detail routes are `force-dynamic` and 404 on non-published records.
- Non-localized private trees: `/admin` (session-guarded) and `/api` + `/admin/api`.
- Production host currently served: `https://archai-website-navy.vercel.app` — used as canonical/sitemap host via a **single source** (`src/lib/seo.ts` `SITE_URL`, overridable by `NEXT_PUBLIC_SITE_URL` when a custom domain is confirmed).

## P0 — crawl/indexing blockers & identity (fixed and verified)

| # | Issue (before) | Evidence | Fix (after) | Verified by |
|---|---|---|---|---|
| P0-1 | Stale brand identity in every page's metadata: `<title>Nodal — Engineering Design Foundation</title>` sitewide | Live crawl + `app/[locale]/layout.tsx:52` | Layout metadata rewritten to "Archai Solutions" with per-page unique titles in `messages/{en,ar}.json` `metadata` namespace | Local prod-server curl of `/en`, `/ar`, `/en/blog`, case study |
| P0-2 | No canonical URL on any page | Live crawl: 0 canonical tags | `pageMetadata()` + `localizedAlternates()` in `src/lib/seo.ts` used by all 8 static + 2 dynamic route families | curl: `<link rel="canonical" href="https://archai-website-navy.vercel.app/en"/>` |
| P0-3 | No hreflang for the en/ar pair on any page | Live crawl | Reciprocal `en`/`ar`/`x-default` cluster on every public page (self-referencing, absolute) | curl of `/en` and `/en/portfolio/wep-pos-order-management` |
| P0-4 | No `metadataBase`; OG URLs would not resolve | Source review | `metadataBase: new URL(SITE_URL)` in `[locale]/layout.tsx` | Build + rendered `og:url` |
| P0-5 | Sitemap missing all 16 portfolio case-study URLs; fake `lastmod` on every entry (build timestamp); `changefreq`/`priority` noise | Live sitemap + `app/sitemap.ts` | Sitemap regenerated from real route tree + published Firestore records; `lastModified` only from trustworthy `updatedAt`; dropped `changefreq`/`priority` | Built sitemap: **32 URLs** (16 static + 16 case studies) |
| P0-6 | No structured data at all | Live crawl | `components/SeoJsonLd.tsx`: Organization + WebSite `@graph` from **real Firestore settings only** (name, logo, email, phone, `sameAs` socials) | curl: `<script type="application/ld+json">{"@context":"https://schema.org",...}` |
| P0-7 | Hard-coded host duplicated in `sitemap.ts` + `robots.ts` | Source review | Single `SITE_URL` source in `src/lib/seo.ts`; both consumers refactored | tsc + build |

## P1 — metadata, locale, redirect defects (fixed and verified)

| # | Issue (before) | Fix (after) | Verified by |
|---|---|---|---|
| P1-1 | Root `/` → 307 temporary redirect to `/en` | Explicit 308 permanent redirect in `src/middleware.ts` (`redirectRootPermanently`, runs before next-intl's own 307); `app/page.tsx` also uses `permanentRedirect` as fallback | curl `/`: `status=308 location=/en` |
| P1-2 | Duplicate title/description on all index pages | Unique EN/AR metadata per §5 drafts on home, about, services index, 3 discipline pages, portfolio, blog (8 routes × 2 locales) | curl titles on `/en`, `/ar`, `/en/blog` |
| P1-3 | Preview deployments (any `*.vercel.app` host other than production) fully indexable copies | Verified-host guard in `[locale]/layout.tsx` `generateMetadata`: runtime host ≠ `SITE_URL` host ⇒ `noindex, nofollow` (localhost and previews covered). Production never noindexed because production *is* `SITE_URL` | Both branches tested locally: production Host ⇒ no robots meta; localhost ⇒ `noindex, nofollow` |
| P1-4 | `/admin` private tree not excluded from robots.txt and indexable in principle | `robots.ts` adds `Disallow: /admin`; admin layout emits `noindex, nofollow` | curl `/robots.txt` + `/admin/login` robots meta |
| P1-5 | Mojibake visible to users: `SOFTWARE â€¢ EMBEDDED â€¢ AI` (home, both locales), `â† Back` (portfolio/blog details + 6 admin screens) | Fixed 9 occurrences to real UTF-8 glyphs (`•`, `←`) | curl `/en`: no `â€¢`, clean `•` present; `WHY PROJEX` gone |
| P1-6 | Stale brand in visible copy: navbar "NODAL", footer "Why NODAL"/"Follow NODAL", about-page "NODAL is an engineering practice", blog "PROJEX team" (+ Arabic equivalents نودال/بروجِكس) | All visible strings rebranded to Archai/أرشاي in `messages/{en,ar}.json`; internal i18n keys (`WhyProjex.*`) and `#why-projex` anchors left as-is (non-visible identifiers — renaming would churn every component for zero user/SEO value) | grep: 0 matches for NODAL/نودال/بروج in `messages/` |
| P1-7 | OG locale plain `en`/`ar`, no OG url/siteName | `pageMetadata()` sets `og:locale` (`en_US`/`ar_EG`), `og:url`, `og:siteName` | curl of `/en` |

## Kept as-is (verified correct, no change needed)

- 404 behavior: real HTTP 404 (not soft 404) — live crawl + local curl confirmed.
- `lang`/`dir` correct per locale (`en/ltr`, `ar/rtl`).
- Vercel GSC verification token preserved in layout metadata.
- Sitemap `lastmod` policy: absent when no trustworthy timestamp (static routes), real `updatedAt` for Firestore records.
- No site-wide noindex shortcut shipped anywhere (safety gate §1.1 respected).

## Known issues NOT fixed in this pass (out of scope / owner decision)

1. **Pre-existing lint debt**: `npx eslint app components src` reports 85 errors / 98 warnings that predate this work (admin `no-html-link-for-pages`, `react-hooks/*` rules, `any` in `cloudinary/media.ts`, etc.). None introduced by SEO changes; the SEO-touched files lint clean except one pre-existing `react-hooks/set-state-in-effect` error in `HomepageClient.tsx` (line 122, untouched code).
2. **`next build` emits `metadataBase` warning?** Not observed — build completed clean.
3. Comment-level mojibake (e.g. `â”€` box-drawing in ~120 comments) — invisible to users and crawlers; cosmetic cleanup deferred.
4. Nazamly ERP Arabic page shows English fallback text (Firestore `title.ar`/`summary.ar` empty) — content gap, see content-plan.md.
5. Custom production domain: canonical/sitemap host is the current verified deployment host; switching to a custom domain requires setting `NEXT_PUBLIC_SITE_URL` (owner decision, §2.3).
