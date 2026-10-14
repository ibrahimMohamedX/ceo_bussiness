# Validation Report — SEO Implementation

Date: 2026-10-13 · All "verified" items below were tested in this session against a local **production build** (`next build` + `next start`), not the dev server. Live deployment re-check happens when this branch is deployed.

## Commands run and outcomes

| Check | Command | Result |
|---|---|---|
| Type check | `npx tsc --noEmit` | ✅ PASS (no output) |
| Build | `npm run build` (×2, after fixes) | ✅ PASS — exit 0, all routes compiled |
| Lint (SEO-touched files) | `npx eslint src\lib\seo.ts components\SeoJsonLd.tsx app\sitemap.ts app\robots.ts app\[locale]\... ` | ✅ My files clean. ⚠️ Repo baseline has 85 pre-existing errors/98 warnings (admin forms, hooks rules) — **not introduced by this work**; documented in technical-audit.md |
| Messages JSON validity | `JSON.parse` on en.json + ar.json | ✅ PASS |
| Sitemap build output | parse `.next/server/app/sitemap.xml.body` | ✅ **32 URLs** = 16 static (8 routes × 2 locales) + 16 case studies (8 × 2 locales); blog correctly contributes 0 (no published posts); no fake `lastmod`/`changefreq`/`priority` |

## Rendered-output verification (production server, curl)

| Test | Expected | Result |
|---|---|---|
| `/en` (Host = production) | Unique Archai title, canonical, hreflang en/ar/x-default, OG, JSON-LD, **no** noindex | ✅ all present |
| `/ar` (Host = production) | Arabic title `Archai Solutions \| تطوير البرمجيات...`, canonical `/ar`, hreflang cluster, no noindex | ✅ all present (UTF-8 verified) |
| `/en` with localhost Host (preview-guard branch) | `noindex, nofollow` | ✅ PASS — previews/localhost can't compete with production |
| `/` root | **308** permanent → `/en` (was 307) | ✅ `status=308 location=/en` |
| `/en/portfolio/wep-pos-order-management` | Brand-suffixed title, canonical, reciprocal hreflang, no noindex | ✅ all present |
| `/en/blog` | Unique title "Engineering Notes on Software... \| Archai Solutions", no noindex | ✅ |
| `/admin/login` | `noindex, nofollow` | ✅ |
| `/en/does-not-exist-seo-test` | Real HTTP 404 | ✅ `status=404` |
| `/sitemap.xml`, `/robots.txt` | 200; robots disallows `/api/` + `/admin`, names sitemap | ✅ |
| Mojibake | `â€¢` gone from homepage; `•` renders; `WHY PROJEX` gone | ✅ |
| Live baseline (pre-change) | crawl of production site | ✅ completed — see `live-crawl-baseline.md` |

## Implemented AND tested (this session)

- `src/lib/seo.ts` — single `SITE_URL` source (overridable via `NEXT_PUBLIC_SITE_URL`), `pageMetadata()`, `localizedAlternates()` (canonical + reciprocal en/ar/x-default).
- `[locale]/layout.tsx` — `metadataBase`, Archai title/description, JSON-LD (Organization + WebSite from real Firestore settings), verified-host preview noindex guard.
- 8 static routes × 2 locales — unique titles/descriptions/OG per §5 drafts (`messages/{en,ar}.json` `metadata` namespace).
- `portfolio/[slug]` + `blog/[slug]` — canonical + hreflang + brand-suffixed absolute titles.
- `app/sitemap.ts` — 32-URL canonical sitemap (static + Firestore published records, trustworthy lastmod only).
- `app/robots.ts` — production sitemap URL; disallows `/api/` and `/admin`.
- `src/middleware.ts` — root `/` → `/en` as **308 permanent** (runs before next-intl's 307); admin-locale guard preserved.
- `app/page.tsx` — `permanentRedirect('/en')` fallback.
- Admin tree — meta `noindex, nofollow` site-wide for `/admin`.
- Brand cleanup — NODAL/PROJEX/نودال/بروجِكس removed from all visible strings (navbar, footer, about, blog, section eyebrows) in both locales.
- Encoding — 9 visible mojibake artifacts fixed (`•`, `←`) across public + admin surfaces.

## Implemented but NOT externally verified (needs deploy / owner access)

- Production deployment behavior of the preview-host guard (verified locally via Host-header simulation; confirm on Vercel: production must show no robots meta, a preview URL must show noindex).
- Re-crawl of the live site after deploy (canonical/hreflang live confirmation).
- Google re-indexing, GSC "URL Inspection" on key pages, sitemap resubmission in GSC — **requires owner's GSC access** (manual steps: submit `https://archai-website-navy.vercel.app/sitemap.xml` in Indexing → Sitemaps).
- Rich Results Test / Schema.org Validator on the deployed JSON-LD (run after deploy).
- Lighthouse/PageSpeed on deployed pages (performance was not modified in this pass beyond correctness; no CWV regressions expected from metadata work).

## Blocked / requiring owner input

1. **Custom production domain** — if one exists, set `NEXT_PUBLIC_SITE_URL` and redeploy; canonicals/sitemap/JSON-LD will follow automatically (single source). Until then the current Vercel host stays canonical (plan §2.3 — no guesswork).
2. **Nazamly ERP Arabic content** — Arabic title/summary missing in Firestore → English fallback on `/ar` page (content, not code).
3. **Blog thin-archive decision** — keep-in-sitemap recorded as the strategy; owner should confirm (content-plan.md).
4. **GSC/GA4 wiring** — verification token already in layout; account-side setup is owner-side.
5. **Pre-existing lint debt** — 85 errors unrelated to SEO; fixing them is a separate task (react-hooks rules, admin link components, `any` types).

## Rollback

Single commit-sized change set: `git diff` shows ~24 files (see technical-audit.md). All changes are additive metadata/guard work plus message-string edits; `git checkout -- <file>` per file restores the exact previous state. No data, config, or environment files were modified.
