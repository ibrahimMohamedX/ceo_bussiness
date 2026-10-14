# SEO Baseline Crawl — https://archai-website-navy.vercel.app
Crawled live with `web_fetch` (body text) and curl (raw HTML `<head>` for meta tags). No fetch failures occurred.

## 1. Sitemap URLs
`https://archai-website-navy.vercel.app/sitemap.xml` — HTTP 200. All entries share lastmod `2026-10-09T17:43:50.404Z`, changefreq `weekly`.

| URL | Priority |
|---|---|
| /en | 1.0 |
| /en/about, /en/services, /en/portfolio, /en/blog | 0.8 |
| /en/services/software, /en/services/embedded, /en/services/ai | 0.7 |
| /ar (same structure mirrored: /ar, /ar/about, /ar/services, /ar/portfolio, /ar/blog, /ar/services/software|embedded|ai) | 1.0 / 0.8 / 0.7 |

16 URLs total. Portfolio detail pages and blog posts are **not** in the sitemap.

## 2. robots.txt (full content)
```
User-Agent: *
Allow: /
Disallow: /api/

Sitemap: https://archai-website-navy.vercel.app/sitemap.xml
```

## 3. Baseline table
All listed pages: HTTP 200, no redirect (except root `/` → 307 to `/en`, confirmed via curl), no `noindex`, **no canonical tags on any page**, **no hreflang alternate tags on any page**.

| URL | Status | `<title>` | Meta description | H1 | lang/dir | Brand/garble issues |
|---|---|---|---|---|---|---|
| `/` | 307 → `/en` | — (no body) | — | — | — | — |
| `/en`, `/ar` | 200 | Nodal — Engineering Design Foundation | A precise visual language for software engineering, embedded systems, and artificial intelligence. | "Engineering Intelligence Into Reality." / "هندسة الذكاء إلى الواقع." | en/ltr, ar/rtl | Garbled `SOFTWARE â€¢ EMBEDDED â€¢ AI` visible; section heading "WHY PROJEX"; footer link "Why NODAL" → `#why-projex` |
| `/en/about`, `/ar/about` | 200 | Nodal — Engineering Design Foundation | (same shared desc) | "Engineering at the core." / "هندسة في الصميم." | en/ltr, ar/rtl | Body copy: "NODAL is an engineering and technology practice…" (AR: "نودال ممارسة هندسية") |
| `/en/services`, `/ar/services` | 200 | Nodal — Engineering Design Foundation | (same shared desc) | "Engineering disciplines." / "تخصصات هندسية." | en/ltr, ar/rtl | None new |
| `/en/services/software`, `/ar/...` | 200 | Nodal — Engineering Design Foundation | (same shared desc) | "Software that builds what's next." / "برمجيات بنبني بها ما هو قادم." | en/ltr, ar/rtl | None new |
| `/en/services/embedded`, `/ar/...` | 200 | Nodal — Engineering Design Foundation | (same shared desc) | "Precision firmware, hardware-aware." / "برمجيات ثابتة دقيقة، مراعية للعتاد." | en/ltr, ar/rtl | None new |
| `/en/services/ai`, `/ar/...` | 200 | Nodal — Engineering Design Foundation | (same shared desc) | "Intelligence engineered into systems." / "ذكاء مُهندَس داخل الأنظمة." | en/ltr, ar/rtl | None new |
| `/en/portfolio`, `/ar/portfolio` | 200 | Nodal — Engineering Design Foundation | (same shared desc) | "Work we've engineered." / "أنظمة هندسناها." | en/ltr, ar/rtl | AR: "لماذا نودال" footer; card text for Nazamly ERP untranslated (English in AR page) |
| `/en/blog`, `/ar/blog` | 200 | Nodal — Engineering Design Foundation | (same shared desc) | "Technical thinking, written clearly." / "تفكيرٌ تقني، مكتوب بوضوح." | en/ltr, ar/rtl | Body: "...notes from the PROJEX team…" (AR: "فريق بروجِكس") |
| `/en/portfolio/wep-pos-order-management` | 200 | WEP POS & Order Management System | A modern digital system for managing orders, sales, customers, departments, and point-of-sale operations from a centralized dashboard. | WEP POS & Order Management System | en/ltr | Garbled `â† Back to Projects` |
| `/en/portfolio/archai-hub-project-management` | 200 | Archai Hub — Project & Team Management | (page-specific, same pattern) | Archai Hub — Project & Team Management | en/ltr | Garbled `â† Back to Projects` |
| `/en/portfolio/mycard-nfc-digital-cards` | 200 | MyCard NFC — Digital Cards & Dynamic QR | A smart digital identity platform combining NFC cards, digital profiles, dynamic QR codes, and hardware-based card protection. | MyCard NFC — Digital Cards & Dynamic QR | en/ltr | Garbled `â† Back to Projects` |
| `/en/nonexistent-page-test-404` | **404** | (Next.js default error page, no custom title/meta) | — | "404 / This page could not be found." | — | — |

## 4. Found slugs
**Portfolio** (from /en/portfolio index; also linked on home and services pages):
- `wep-pos-order-management`
- `archai-hub-project-management`
- `archai-idea-discovery-platform`
- `archai-tasks-center`
- `mycard-nfc-digital-cards`
- `campaignflow-content-scheduler`
- `affiliate-tracking-platform`
- `nazamly-erp`

**Blog:** no article slugs — index shows "No notes here yet."

## 5. Key SEO issues
1. **Duplicate title/description sitewide**: every index/static page uses title "Nodal — Engineering Design Foundation" (stale brand — site is "Archai Solutions") and one generic description. Only portfolio detail pages have unique titles/descriptions.
2. **No canonical tags anywhere**; **no hreflang alternates** despite full en/ar bilingual structure.
3. **Stale branding in visible text**: "NODAL"/"PROJEX" on home ("WHY PROJEX" heading, "Why NODAL" links), about page ("NODAL is an engineering…"), blog ("PROJEX team"), plus `#why-projex` anchor IDs. Arabic equivalents (نودال, بروجِكس) on /ar pages.
4. **Mojibake in visible text**: `â€¢` bullets on both homepages, `â† Back to Projects` on portfolio detail pages (UTF-8 served as Windows-1252-style garbling in rendered text).
5. Root `/` → 307 to `/en` (temporary redirect; 301 would be preferable for SEO).
6. 404 handling is correct: non-existent URL returns HTTP 404 with Next.js default error page (not a soft 404).
7. Portfolio detail pages missing from sitemap.

## Fetch failures
None. All 20+ requested URLs fetched successfully; no failures to note.
