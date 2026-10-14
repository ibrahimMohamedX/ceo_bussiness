# Archai Solutions — SEO Master Plan & Agent Implementation Brief

**Version:** 1.1 (reviewed safety revision)  
**Prepared:** 2026-10-13  
**Review date:** 2026-10-13  
**Website currently supplied:** `https://archai-website-navy.vercel.app/`  
**Primary target:** Improve sustainable organic visibility, qualified project inquiries, and indexability across English and Arabic pages.  
**Audience:** A coding/SEO agent that can inspect and edit the complete website repository.

---

## 1. Mission and definition of success

Act as a senior technical SEO engineer, international SEO specialist, content strategist, and Next.js engineer. Audit the complete website before changing it, then implement and verify a production-quality SEO system for **Archai Solutions**.

### 1.1 Non-negotiable safety gates

This brief is not permission to make broad, irreversible SEO changes without evidence. Before editing:

- Inspect the existing Git status and preserve unrelated user changes. Do not overwrite work in progress, secrets, environment files, or deployment configuration unnecessarily. Keep a clear diff and a rollback path.
- Create a baseline of current routes, status codes, canonical URLs, robots directives, sitemap host, locale behavior, metadata, and redirects. Record the before-state before changing any of them.
- Never add a site-wide `noindex`, block the whole production site in `robots.txt`, or set production-wide noindex defaults as a shortcut. Preview-only noindex must be guarded by a verified preview environment/hostname condition and explicitly tested to confirm the real production deployment remains indexable.
- Never change the canonical host, sitemap host, locale routing, middleware, or redirect rules based only on a guess. If the official production domain or a route's intended destination is uncertain, preserve the current behavior, document the evidence and risk, and mark the decision for owner approval rather than shipping a speculative change.
- Do not bulk-delete URLs, remove them from navigation, add broad 301 rules, or apply `noindex` just because a page is weak. For each proposed removal/consolidation, record the affected URL, current traffic/backlinks if available, reason, equivalent destination (if any), and test plan. Preserve a valid 404/410 where no equivalent replacement exists.
- Do not create or publish new SEO landing pages, testimonials, ratings, business facts, language variants, or schema fields unless the page and facts are real and verified. Draft content may be prepared for owner review, but must not be silently published as fact.
- Run the site's available build, lint, typecheck, tests, and route checks before deployment. If a check cannot run, report it as unverified; do not work around a failure by disabling the check or weakening project settings.

The objective is to make every legitimate public page easy for search engines to crawl, understand, index, and match to an appropriate search intent; make the search snippet accurate and compelling; and make the website useful enough to earn qualified inquiries. Do not promise or imply guaranteed first-place rankings. Rankings depend on competition, search intent, site reputation, links, content quality, and many external factors outside this codebase.

### Required end state

1. A verified inventory of **every URL in the live XML sitemap**, plus all public canonical routes discovered in the source code but missing from the sitemap.
2. One clear canonical URL and one search intent per indexable page.
3. Unique, language-appropriate title tags, meta descriptions, H1s, Open Graph metadata, and useful page content.
4. Correct English/Arabic language alternates and canonical relationships.
5. Valid `robots.txt`, XML sitemap(s), redirects, status codes, structured data, and internal links.
6. Helpful service pages and evidence-based portfolio case studies, not generic keyword pages.
7. Strong accessibility, mobile usability, page performance, and JavaScript-rendering behavior.
8. Google Search Console (GSC) readiness and a documented validation/monitoring procedure.
9. A clear report separating **implemented and tested**, **implemented but not externally verified**, and **blocked / requiring company input** items.

**Do not stop after writing a report.** Inspect the entire repository, edit the real source files, run the available checks, crawl the deployed website if tools/network are available, and fix discovered issues. Do not claim a fix is verified unless a test actually confirms it.

---

## 2. Brand, facts, and content integrity — fix these first

### 2.1 One official brand identity

Earlier public-site audit observations reported that the navigation/footer identified the business as **Archai Solutions**, while some page content or search snippets exposed names such as **NODAL**, **PROJEX**, and **Engineering Design Foundation**. Re-check the current production pages and source before changing anything. If these are accidental template/demo remnants, remove them from titles, metadata, body copy, image alt text, JSON-LD, footer links, article bylines, and social previews; keep legitimate product/brand names when verified. The company identity should be consistent with the owner's approved brand.

Earlier crawl notes also reported placeholder wording, including an FAQ note that described itself as sample content, a generic lowercase question about contacting the company, and an engineering-notes/blog page with no published notes but text suggesting articles were forthcoming. Re-check the currently deployed version and repository. Correct or remove actual placeholders; do not publish empty SEO pages merely to increase URL count.

Earlier observations also noted garbled characters such as `â‡` in a project-page back control and a potentially malformed language label/translation. Re-test the current page source and response encoding before changing it, use UTF-8 consistently, and validate Arabic and English separately.

### 2.2 No invented company claims

Do not fabricate any of the following to target more keywords:

- Years in business, number of employees, number of clients, project counts, testimonials, ratings, certifications, partnerships, offices, addresses, service areas, or revenue/results.
- FDA compliance, safety-critical certification, aerospace/defense experience, 24/7 support, uptime guarantees, or production metrics unless the company can substantiate each claim.
- Technologies, services, project features, or measured client outcomes not supported by the repository, a real project, or approved company content.

The current site describes software engineering, embedded systems, and AI, while its showcased projects include a POS/order management system, project/team management, idea discovery, task management, NFC/dynamic QR cards, campaign scheduling, affiliate tracking, and an ERP-style workspace. Use those as initial topic clues, then verify the implementation and business positioning in source files and with real project evidence.

Earlier public-page observations indicated that the About page displayed `archai.solution@gmail.com` and a phone number with Egypt's `+20` country code. Verify the currently deployed contact details in source/config before reusing or changing them. Do not invent a street address, city office, or local service claim. Local/Egypt-targeted SEO should be used only if the company confirms it serves that market and the wording reflects reality.

### 2.3 Verify the actual production domain

The supplied URL is a Vercel-hosted domain. Inspect repository configuration, `metadataBase`, deployment configuration, environment files, and any confirmed custom domain before setting canonicals.

- Use a single configurable `SITE_URL`/production URL source, never scattered hard-coded hostnames.
- If a verified company-owned production domain exists, use it consistently in canonical URLs, hreflang, sitemap, Open Graph URLs, JSON-LD, and internal absolute references. Redirect an alternate hostname only when the target domain is confirmed and the redirect is intentional.
- If the official production domain cannot be verified, do **not** automatically replace the existing canonical/sitemap host with the supplied Vercel hostname. Preserve current production behavior during the audit and mark the host decision for owner approval. The supplied Vercel URL may be used as canonical only if the owner or deployment configuration confirms it is the intended production host.
- Prevent Vercel preview URLs from becoming competing indexable copies. Apply preview-only noindex protection only through a verified preview environment/hostname condition; test both preview and production so the real production website never inherits the preview noindex rule. Never ship preview-domain URLs in the production sitemap.

---

## 3. Mandatory audit workflow: discover every page before editing

### Step A — Build the complete URL inventory

1. Fetch and parse `https://archai-website-navy.vercel.app/sitemap.xml` from the actual runtime or source repository. If a browsing tool rejects XML or network access fails, fetch it from the project runtime/terminal when available or inspect the repository's sitemap generator. Never infer a complete route list from search snippets or the preliminary list below; if the live source cannot be reached, mark live crawl validation as blocked.
2. Follow sitemap indexes recursively if present. Capture each URL, `<lastmod>`, locale, route type, HTTP response status, canonical target, robots/noindex state, title, meta description, H1, and whether meaningful main content is rendered.
3. Inspect `robots.txt`, all sitemap-generating code, Next.js route files, dynamic route data, middleware/redirect rules, navigation links, footer links, and any CMS/database content source. Identify public pages that are missing from the XML sitemap and sitemap URLs that should not be there.
4. Crawl every discovered URL at least once. Check final response after redirects, response content type, canonical, language, indexability, broken links, and whether the page's useful content is present in the server-rendered HTML / rendered DOM.
5. Create a CSV or Markdown audit table in the repository (for example `docs/seo/url-inventory.csv` and `docs/seo/audit-report.md`). Preserve the exact URL found before proposing a change.
6. Separate routes into: (a) indexable public landing pages, (b) portfolio/case-study pages, (c) editorial/blog pages, (d) legal/help pages, (e) utility/auth/private/API routes, (f) duplicate, obsolete, malformed, or redirect-only URLs.
7. Do not assume every link shown in a navigation menu is its own page. Determine whether it is a real route or an in-page anchor, then optimize the actual destination.

### Step B — Route inventory already observed from the public site

This is a **preliminary list of publicly discoverable routes**, not a declaration that it exhausts the XML sitemap. The live sitemap and source code must determine the final complete inventory.

| Page type | English URL observed | Initial intent / action |
|---|---|---|
| Home | `/en` (the root currently redirects to `/en`) | Position the company and route visitors to the right discipline |
| Services | `/en/services` | Explain the real engineering services and who they help |
| About | `/en/about` | Establish company identity, approach, trust and verifiable facts |
| Portfolio index | `/en/portfolio` | Help visitors compare relevant delivered work |
| Blog / Engineering Notes | `/en/blog` | Publish useful technical articles; do not index an empty/thin archive as a content destination if there is no useful content |
| WEP POS & Order Management | `/en/portfolio/wep-pos-order-management` | POS, orders, sales and customer operations case study |
| Archai Hub — Project & Team Management | `/en/portfolio/archai-hub-project-management` | Project/team/task management case study |
| Archai Idea Discovery Platform | `/en/portfolio/archai-idea-discovery-platform` | Guided idea discovery / software project definition case study |
| Archai Tasks Center | `/en/portfolio/archai-tasks-center` | Task organization and productivity case study |
| MyCard NFC — Digital Cards & Dynamic QR | `/en/portfolio/mycard-nfc-digital-cards` | NFC/digital business identity case study |
| CampaignFlow — Content Scheduler | `/en/portfolio/campaignflow-content-scheduler` | Campaign/content calendar case study |
| Affiliate Tracking Platform | `/en/portfolio/affiliate-tracking-platform` | Affiliate/referral tracking case study |
| Nazamly ERP — Unified Business Workspace | `/en/portfolio/nazamly-erp` | ERP/business-operations workspace case study |

Also investigate Arabic versions of each page, legal pages, contact routes, actual service/discipline detail routes, industries/process/technology/FAQ/testimonials pages, article detail routes, and any additional entries found in the live sitemap or source. These routes must be discovered and verified, not guessed. If a page is only an anchor on the homepage, do not create a duplicate URL just to match a menu label.

### Step C — Record a baseline before changing SEO

For every URL, record current state and any measurable baseline available: status code, indexability, canonical target, title, description, H1, page language, word/content quality, structured-data errors, internal inbound links, and PageSpeed/Lighthouse results. If GSC/Analytics credentials are unavailable, state that baseline performance data is unavailable instead of inventing it.

---

## 4. Keyword and search-intent strategy

### 4.1 Focus on relevant business outcomes, not keyword volume alone

Start with these topic clusters, then validate and refine them using Search Console data, customer language, competitor SERPs, and genuine service capabilities. These are **candidate topics**, not claims of measured search volume or guaranteed ranking opportunities.

| Cluster | Candidate English terms | Candidate Arabic terms | Best landing page |
|---|---|---|---|
| Company / core | custom software development company; software engineering; technology solutions | شركة تطوير برمجيات؛ شركة برمجيات؛ حلول تقنية للشركات | Home / About, with supporting service pages |
| Custom business software | custom business software; web application development; business process automation | برمجة أنظمة مخصصة؛ تطوير تطبيقات ويب؛ أتمتة عمليات الشركات | Software Engineering service page |
| Management platforms | project management software development; task management system; team collaboration platform | تطوير نظام إدارة المشاريع؛ نظام إدارة المهام؛ نظام إدارة فرق العمل | Relevant service page plus Archai Hub / Tasks case studies |
| ERP / operations | custom ERP development; business management system; operations software | تطوير نظام ERP؛ نظام إدارة الشركات؛ أنظمة إدارة العمليات | Verified ERP service/landing page plus Nazamly case study |
| POS / orders | POS software development; point of sale system; order management software | نظام نقاط البيع؛ برنامج POS؛ نظام إدارة الطلبات والمبيعات | Verified POS/service landing page plus WEP POS case study |
| AI | AI solutions for businesses; AI application development; machine learning; computer vision; LLM integration | حلول الذكاء الاصطناعي للشركات؛ تطوير تطبيقات الذكاء الاصطناعي؛ الرؤية الحاسوبية | Artificial Intelligence service page |
| Embedded / firmware | embedded systems development; firmware development; microcontroller software; edge computing | تطوير الأنظمة المدمجة؛ برمجة Firmware؛ برمجة المتحكمات الدقيقة | Embedded Systems service page |
| IoT / connectivity | IoT development; connected devices; industrial IoT integration | تطوير إنترنت الأشياء؛ حلول IoT؛ ربط الأجهزة والأنظمة | Only a separate landing page if the business truly offers this service |
| Digital identity | NFC business cards; digital business cards; dynamic QR profiles | كروت NFC؛ كروت رقمية؛ بطاقات أعمال رقمية وQR | MyCard case study; a separate product/service page only if commercially offered |
| Content operations | social media content calendar; campaign scheduling software; content scheduling tool | جدولة محتوى السوشيال ميديا؛ نظام إدارة الحملات والمحتوى | CampaignFlow case study, not a general service page by itself |
| Affiliate operations | affiliate tracking software; referral tracking platform | نظام تتبع المسوقين بالعمولة؛ برنامج تتبع الإحالات | Affiliate case study and a separate service page only if supported |
| Geographic intent | software development company in Egypt; custom software development Egypt | شركة برمجة في مصر؛ شركة تطوير برمجيات في مصر | Use only if the company confirms this geographic market and has real service relevance |

### 4.2 Keyword assignment rules

- Assign one primary intent/topic to each indexable URL, with a short list of natural secondary variants. Keep the mapping in `docs/seo/keyword-map.md`.
- Avoid optimizing the home page and every service page for the same broad phrase. The homepage should establish the overall engineering brand; each service page should own a distinct intent; each case study should describe one project and its real problem/solution.
- Arabic and English need independently written titles, descriptions, headings, and body copy. Do not merely translate English keyword order word-for-word if that is unnatural in Arabic.
- Use search language naturally in the title, H1, opening paragraph, meaningful subheadings, relevant links, and image descriptions where appropriate. Do not force exact-match phrases into every paragraph.
- Never create dozens of near-identical city pages or AI-generated service pages to target keyword permutations. Publish a new URL only if it serves a distinct user need and contains substantial, first-hand, accurate information.
- Validate terminology with real search-query data once GSC is accessible. Do not invent keyword search volumes, difficulty scores, or ranking forecasts.

---

## 5. Page-level SEO specifications and recommended metadata

The titles/descriptions below are **starter drafts** based on the publicly visible content. Refine them after reviewing the actual implemented features and chosen canonical domain. Keep each one unique, accurate, useful, and aligned to the page's actual primary language. Descriptions are snippets to test, not a guarantee that Google will display them.

### 5.1 Home

**Suggested English title**  
`Archai Solutions | Software, Embedded Systems & AI`

**Suggested English description**  
`Archai Solutions engineers custom software, embedded systems, and AI-powered products. Explore our engineering services and project case studies.`

**Suggested Arabic title**  
`Archai Solutions | تطوير البرمجيات والأنظمة المدمجة والذكاء الاصطناعي`

**Suggested Arabic description**  
`تقدم Archai Solutions حلولًا هندسية في تطوير البرمجيات والأنظمة المدمجة والذكاء الاصطناعي. تعرّف على خدماتنا ومشروعاتنا وابدأ مناقشة مشروعك.`

Requirements:
- Explain in the first screen what the company builds, for whom, and what the visitor should do next.
- Ensure the main H1 describes the business value and is not split into multiple competing H1s or replaced by decorative text.
- Use clear navigation to the real service pages, portfolio, about, and project contact/brief form.
- Remove conflicting NODAL/PROJEX placeholder identity and unverified sector/certification promises.
- The featured-project introduction must reflect the real featured case studies. Do not imply the listed projects were deployed in aerospace, healthcare, or energy unless each case study substantiates it.

### 5.2 Services index

**Suggested English title**  
`Software, Embedded Systems & AI Services | Archai Solutions`

**Suggested English description**  
`Explore Archai Solutions' software engineering, embedded firmware, and AI services—from requirements and architecture through implementation and validation.`

**Suggested Arabic title**  
`خدمات Archai Solutions | البرمجيات والأنظمة المدمجة والذكاء الاصطناعي`

**Suggested Arabic description**  
`اكتشف خدمات Archai Solutions في هندسة البرمجيات والأنظمة المدمجة والذكاء الاصطناعي، من تحديد المتطلبات وتصميم الحل إلى التنفيذ والتحقق.`

Requirements:
- Make this a useful overview, not the same content repeated three times.
- Link to distinct software engineering, embedded systems, and AI pages if those are real supported routes; otherwise link to the relevant homepage sections without manufacturing duplicate pages.
- For each service, explain intended customer/problem, scope/deliverables, approach, suitable use cases, limits/dependencies, and a relevant case study.
- Add a clear CTA to discuss a project, without blocking core service information behind JavaScript interaction.

### 5.3 About

**Suggested English title**  
`About Archai Solutions | Engineering Approach & Team`

**Suggested English description**  
`Learn how Archai Solutions approaches software engineering, embedded systems, and AI through clear requirements, thoughtful architecture, implementation, and validation.`

**Suggested Arabic title**  
`عن Archai Solutions | منهجيتنا في الهندسة والتطوير`

**Suggested Arabic description**  
`تعرّف على منهجية Archai Solutions في تطوير البرمجيات والأنظمة المدمجة والذكاء الاصطناعي، من فهم المشكلة إلى بناء الحل والتحقق منه.`

Requirements:
- Use the official brand throughout. Replace NODAL/PROJEX identity remnants.
- Explain the company and its expertise using verifiable facts. Add real founder/team details or credentials only when approved and accurate.
- Ensure contact details, country/market claims, company name, logo, and social profiles are consistent site-wide.

### 5.4 Portfolio index

**Suggested English title**  
`Software Project Portfolio & Case Studies | Archai Solutions`

**Suggested English description**  
`Explore software and technology case studies covering POS and order management, team productivity, ERP workflows, NFC digital identity, campaign scheduling, and tracking platforms.`

**Suggested Arabic title**  
`أعمال ومشروعات برمجية | Archai Solutions`

**Suggested Arabic description**  
`استعرض نماذج من مشروعات Archai Solutions في أنظمة نقاط البيع وإدارة المهام وERP والبطاقات الرقمية وجدولة المحتوى ومنصات التتبع.`

Requirements:
- Each project card must have a descriptive title, concise accurate summary, meaningful image alt text, and a crawlable ordinary anchor to its detail page.
- Keep category filters usable without hiding all links or requiring search engines to submit forms.
- Fix misleading duplicate section language such as “Three representative systems” if the grid contains more items.
- No project image, logo, or result should imply a customer relationship or endorsement that has not been approved.

### 5.5 Case-study page template

Each portfolio URL must receive individualized metadata and substantive project-specific content. Do **not** give every case study the same title, description, or body copy.

Suggested metadata patterns (confirm the precise product scope before using):

| Page | Suggested title | Description direction |
|---|---|---|
| WEP POS | `WEP POS & Order Management System Case Study | Archai Solutions` | Explain the verified management of orders, sales, customers, departments, and POS workflows. |
| Archai Hub | `Archai Hub Project & Team Management Case Study | Archai Solutions` | Explain project organization, task assignment, team coordination, and progress tracking that the real product supports. |
| Idea Discovery | `Archai Idea Discovery Platform Case Study | Archai Solutions` | Explain how the product guides users from an initial idea toward a structured software concept, as verified in the app. |
| Tasks Center | `Archai Tasks Center Case Study | Archai Solutions` | Describe the actual task organization, prioritization, and progress features. |
| MyCard NFC | `MyCard NFC & Dynamic QR Digital Cards Case Study | Archai Solutions` | Explain verified NFC, digital profile, QR, and access/security features. Do not overclaim hardware protection. |
| CampaignFlow | `CampaignFlow Content Scheduling Case Study | Archai Solutions` | Explain campaign planning, content calendars, post/story scheduling, and recurring sequences only when actually implemented. |
| Affiliate Tracking | `Affiliate Tracking Platform Case Study | Archai Solutions` | Describe verified referral/affiliate tracking workflows, reports, and attribution features. |
| Nazamly ERP | `Nazamly ERP Business Workspace Case Study | Archai Solutions` | Describe only verified modules and business processes. Do not list a complete ERP scope unless implemented. |

Arabic title starting points for translated case studies (rewrite descriptions from the verified Arabic page content; do not publish machine-translated or feature-inventing copy):

| Project | Suggested Arabic title |
|---|---|
| WEP POS | `نظام WEP POS لإدارة نقاط البيع والطلبات | Archai Solutions` |
| Archai Hub | `Archai Hub لإدارة المشاريع والفرق | Archai Solutions` |
| Idea Discovery | `منصة Archai لاكتشاف الأفكار وتحديد المشاريع البرمجية | Archai Solutions` |
| Tasks Center | `Archai Tasks Center لإدارة المهام | Archai Solutions` |
| MyCard NFC | `MyCard NFC للبطاقات الرقمية وQR الديناميكي | Archai Solutions` |
| CampaignFlow | `CampaignFlow لجدولة وإدارة المحتوى | Archai Solutions` |
| Affiliate Tracking | `منصة تتبع التسويق بالعمولة والإحالات | Archai Solutions` |
| Nazamly ERP | `Nazamly ERP لإدارة أعمال الشركات | Archai Solutions` |

For each case study include the following where known:
1. **Project summary:** what it is and who it serves.
2. **Problem / context:** the user or operational problem (without disclosing confidential client data).
3. **Goals and constraints:** actual requirements; do not invent stakeholder interviews or metrics.
4. **Solution / scope:** verified implemented features and important exclusions.
5. **Technical approach:** confirmed stack, architecture, integrations, and key decisions; do not expose secrets.
6. **Workflow or feature detail:** screenshots, diagrams, and captions that demonstrate the work.
7. **Results:** only measured, approved outcomes. If no numerical outcome exists, explain the delivered capability without fake percentages.
8. **Lessons or trade-offs:** demonstrate actual engineering judgement when available.
9. **Related work and CTA:** link to adjacent services/case studies and a relevant project inquiry action.

A page with only a title and a two-sentence generic description is not an excellent case study. If project information is limited, improve it with verified screenshots, feature explanations, architecture notes, constraints, and context. If meaningful unique content cannot be produced yet, do not pad it with generic copy: consider keeping it out of the sitemap/noindex until it is useful, or consolidate it where appropriate.

### 5.6 Engineering Notes / Blog

**Suggested English title**  
`Engineering Notes on Software, Embedded Systems & AI | Archai Solutions`

**Suggested English description**  
`Practical engineering articles from Archai Solutions on software architecture, embedded firmware, applied AI, and building reliable digital products.`

Arabic metadata should reflect the real Arabic articles available. Do not promise an active bilingual publication unless it is maintained in both languages.

Requirements:
- Do not index an empty or thin archive solely because `/en/blog` exists. If there are no useful articles, keep the archive discoverable through navigation only if appropriate, or use a deliberate indexation strategy. Do not hide content with `noindex` merely to conceal bugs; fix the page state and make the strategic choice explicit.
- Publish original articles with a clear reader benefit, genuine technical depth, visible publish/update dates when meaningful, an author or responsible team, references when technical claims require them, descriptive internal links, and a logical next step.
- Add article detail routes only when the content is ready. Each article needs unique metadata, a readable slug, canonical URL, article image, author/date data where genuine, and `BlogPosting`/`Article` JSON-LD when appropriate.

Initial content roadmap — treat these as editorial ideas, not pages to auto-generate in bulk:
1. **Business software:** How to define requirements before commissioning a custom business application.
2. **POS:** What to evaluate in a point-of-sale and order-management system.
3. **ERP:** ERP vs. a collection of separate business tools: the trade-offs and decision criteria.
4. **Project management:** Designing task workflows for small teams: ownership, status, permissions, and reporting.
5. **AI for operations:** Where AI automation helps a business workflow—and where conventional software is better.
6. **Applied AI:** A practical guide to evaluating an AI feature before adding it to a product.
7. **Embedded systems:** Firmware development lifecycle: requirements, testability, hardware constraints, and validation.
8. **Edge vs. cloud:** How latency, connectivity, cost, and privacy affect where inference should run.
9. **IoT connectivity:** Choosing a device communication protocol based on actual system requirements (only where team expertise is confirmed).
10. **NFC and QR:** NFC vs. dynamic QR for digital identity and access workflows.
11. **Campaign operations:** Building a content calendar that reduces scheduling mistakes.
12. **Affiliate tracking:** Core concepts in referral attribution and tracking reliability.

Prioritize the topics with clear business intent and evidence from real project work. Avoid thin articles that merely rephrase competitor posts. Arabic versions need a genuinely adapted article, not a machine-translated clone with no editorial review.

### 5.7 Other public routes

For every real contact, FAQ, process, industries, technologies, testimonials, service-detail, privacy-policy, terms, and article-detail route discovered in the sitemap/source:
- Write metadata specific to its actual purpose.
- Make the H1 match that purpose and visible content.
- Link to it contextually from relevant pages.
- Do not create false testimonials/ratings or mark up invented reviews.
- Legal pages should be clear and current; they need not be aggressively keyword-targeted.
- FAQ answers must be real, specific, maintained, and visible on the page. Do not promise an FAQ rich result; structured data does not guarantee a special search appearance.
- If a page has no independent search value and duplicates another route, choose a deliberate canonical/consolidation/redirect/noindex treatment rather than leaving duplicate indexable copies.

---

## 6. Technical SEO implementation (Next.js)

Inspect the installed Next.js version and app structure first. Respect the architecture actually present; do not migrate frameworks or rewrite unrelated UI just for SEO.

### 6.1 Metadata on every route

- First identify whether the project uses the App Router (`app/`) or Pages Router (`pages/`). For the App Router, use the supported Next.js Metadata API (`metadata` / `generateMetadata`) in the appropriate server layout/page; for the Pages Router, use its supported head mechanism. Do not mix incompatible APIs, add metadata exports to Client Components, or migrate routers solely for SEO.
- Every indexable route must render its unique `<title>` and meta description in the initial HTML response where practical. Do not rely on a client-side effect to replace generic metadata after rendering.
- Set one shared, correct `metadataBase` / production URL configuration.
- Keep titles concise, descriptive, distinct, language-matched, and truthful. Avoid repeated keyword strings or the same suffix duplicated multiple times.
- Include canonical URLs using absolute URLs and a consistent trailing-slash policy. Canonical must point to the final preferred URL, not to a redirect, preview hostname, query URL, or different-language page.
- Add appropriate Open Graph title/description/type/image/url and Twitter/X card data. Use a relevant real image with accessible dimensions and no misleading text.
- Ensure `lang="en"` or `lang="ar"` on each document. Arabic pages must set correct RTL direction without breaking language alternatives.
- Make favicon, logo, and social-sharing assets accessible by stable URLs.

### 6.2 Canonicals, duplicate routes, and redirects

- Inventory URL variants caused by trailing slashes, uppercase/lowercase paths, percent-encoded characters, query strings, old route names, root redirects, Vercel previews, and duplicate locale routes.
- Choose one preferred version per page and consolidate duplicate versions with a server-side permanent redirect only when the duplication and destination are confirmed. Use `rel="canonical"` as a signal, not as a replacement for sound internal links and redirects. Avoid broad middleware/regex rules that could capture valid localized routes.
- A prior audit noted a suspicious encoded `/%26/portfolio/...` URL alongside a regular `/en/portfolio/...` route. Treat this as an investigation lead, not a proven route mapping: test the exact URL, inspect access/search evidence if available, and do not redirect it unless a genuine equivalent destination is confirmed. Otherwise return the correct 404/410 behavior. Do not add a malformed route to the sitemap.
- Do not redirect all missing pages to the homepage. Real removed URLs should return a relevant 301 to a genuinely equivalent replacement or a proper 404/410.
- Ensure navigation and sitemap URLs lead directly to the canonical final URL.

### 6.3 English/Arabic international SEO

- Map the exact English URL to its genuine Arabic equivalent for every translated page.
- Add reciprocal `hreflang="en"` and `hreflang="ar"` alternate links, including self-references, on both versions. Add `x-default` only when there is a meaningful language selector/default destination.
- Keep the hreflang cluster identical and reciprocal across its members. Do not point an English page's Arabic alternate to the Arabic homepage unless it is genuinely the equivalent page.
- If a route has not been translated and there is no equivalent, do not invent a translation URL or a false hreflang entry. Make the current-language experience clear and decide whether to translate the full content, keep that route single-language, or consolidate it.
- Use language-matched canonical URLs: `/en/...` self-canonicalizes to the English page and `/ar/...` self-canonicalizes to its Arabic counterpart when both are distinct translated URLs.
- Translate page titles, meta descriptions, primary headings, body copy, image alt text, CTA labels, and breadcrumb labels naturally. Avoid serving mostly-English main content behind an Arabic URL.
- Do not automatically redirect users/search bots solely by IP or browser language in a way that prevents access to alternate language versions. Prefer explicit, crawlable language switcher links.

### 6.4 XML sitemap and robots.txt

- Generate the XML sitemap from real canonical, indexable public routes (including eligible Arabic and English versions, case studies, and published articles).
- Exclude redirects, 4xx/5xx pages, `noindex` pages, duplicate canonical URLs, auth/private/dashboard/API routes, query-string variants, preview deployments, and empty/thin or unpublished article pages.
- Ensure every sitemap URL is absolute, canonical, returns a successful final status, and is intended to be indexed.
- Use `<lastmod>` only when the content's actual modification timestamp is available and trustworthy. Do not regenerate fake timestamps on every request. `changefreq` and `priority` are not ranking levers; avoid adding them as if they improve rankings.
- Confirm the sitemap returns valid XML with the correct XML content type, UTF-8 encoding, no HTML error wrapper, and no malformed/encoded route entries. If using a sitemap index, each child sitemap must be valid.
- Include a `Sitemap: https://<confirmed-production-host>/sitemap.xml` directive in `robots.txt` using the verified host. Keep CSS/JS/image resources needed for rendering crawlable. Robots rules are not a substitute for `noindex`.
- Automate consistency checks in CI or a script so new public route content cannot silently be omitted from sitemap, while private routes cannot accidentally enter it.

### 6.5 Status codes, rendering, indexability, and crawl paths

- Important public pages must return HTTP 200 and include useful, indexable content.
- Invalid routes must return real 404/410 responses rather than rendering a normal-looking page with status 200 (soft 404).
- Keep public page content readable without requiring a click, login, or form submission. Interactions may enhance the page, but the page title, main copy, and project summaries must be in crawlable HTML.
- Use normal `<a href="...">` elements for navigation links. Ensure cards and menu items are not only click handlers on non-semantic elements.
- Add breadcrumbs on deep routes where useful, with visible UI and matching structured data.
- Inspect middleware for accidentally blocking Googlebot or making all paths redirect to a generic locale or homepage.
- Ensure each important indexable page can be reached via internal links, preferably within a small number of clicks from the homepage.

### 6.6 Performance and Core Web Vitals

Measure first; fix observed bottlenecks. Avoid trading away content, accessibility, or page stability for decorative animation.

- Run Lighthouse/PageSpeed Insights on mobile and desktop for the homepage, services, portfolio, and at least two case-study pages in each available locale.
- Target good Core Web Vitals where field data exists: LCP ≤ 2.5 seconds, INP ≤ 200 milliseconds, CLS ≤ 0.1 at the 75th percentile. Treat these as measurement targets, not guarantees.
- Optimize largest/hero images, use responsive dimensions and modern formats where supported, avoid loading huge images for small cards, and specify intrinsic dimensions or aspect ratios to prevent layout shift.
- Do not lazy-load the actual above-the-fold LCP image; lazy-load offscreen images. Set suitable priority/loading behavior based on measurement.
- Reduce unnecessary JavaScript, animation-driven main-thread work, oversized bundles, blocking fonts, third-party scripts, and layout thrashing. Respect `prefers-reduced-motion`.
- Use font-display/font subsets sensibly for English and Arabic. Check Arabic font loading and layout shifts. Preload only genuinely critical assets.
- Check for client hydration errors, failed requests, console errors, duplicate requests, broken images, and animations that keep the browser busy.
- Use a CDN/image optimizer where it fits the current stack, but do not add expensive infrastructure without a clear need.

### 6.7 Image SEO and accessibility

- Use descriptive file names for original assets where practical; do not rename existing assets in a way that breaks references.
- Write concise alt text that describes the meaningful image content and purpose. Use empty alt text for purely decorative imagery. Never cram keywords into alt attributes.
- Use real product screenshots/diagrams that support the associated case study. Add captions when details are not self-evident.
- Make SVGs accessible; provide meaningful accessible names for informative icons and hide decorative icons from assistive technology.
- Ensure color contrast, keyboard navigation, form labels, focus indicators, semantic headings, and clear links. Accessibility improves usability and often makes content easier to interpret; do not claim it guarantees rankings.

---

## 7. Structured data (JSON-LD)

Add only schema types that accurately represent visible page content. Structured data is not a ranking shortcut and rich results are never guaranteed.

### Recommended types where appropriate

- **Organization:** on homepage or About page, with verified `name`, `url`, `logo`, official `sameAs` social profiles, and real contact information where appropriate. Add address only if an official address is verified and intended to be public. Use `alternateName` only for a genuine alternate brand name, not to preserve old template names.
- **WebSite:** site identity, using the confirmed site name and URL. Google discontinued the sitelinks search box in November 2024, so do not add `SearchAction` expecting a Google search-box rich result. Include site-search markup only if it accurately describes real functionality and has a separate, justified purpose.
- **WebPage:** optional general page entity if useful to a consistent `@graph`.
- **BreadcrumbList:** on inner pages when matching visible breadcrumbs exist.
- **Service:** for real service pages if the schema meaningfully represents the actual service. Do not imply that `Service` markup guarantees a special Google result.
- **`Article` / `BlogPosting`:** for real editorial article detail pages with accurate headline, image, author, date published, and date modified values when available.
- **SoftwareApplication:** only when a portfolio entry genuinely represents an identifiable software application and all markup complies with the applicable Google/schema requirements. Do not fabricate a price, rating, review, or app store listing; if required fields for a Google feature are unavailable, do not try to force eligibility.

### JSON-LD implementation checks

- Prefer one consistent JSON-LD graph with stable IDs where suitable, without duplicate/conflicting Organization entities on every component.
- Escape all content safely. Do not put untrusted user-supplied content into raw script markup.
- Ensure schema properties match visible page text and actual business facts. Do not include hidden content or fake star ratings/reviews.
- Validate with Schema.org Validator and Google Rich Results Test where applicable. Record which tests were run and their outcome.

---

## 8. Internal linking and site architecture

Create an understandable hierarchy:

- **Home → Services overview → individual service detail** (only if real pages exist).
- **Home / service detail → relevant case studies**.
- **Portfolio index → all public case-study detail routes**.
- **Engineering Notes archive → article pages → relevant services/case studies**.
- **About / Contact → real project inquiry path**.

Rules:
- Use descriptive, human-readable anchor text instead of repeated “Learn More” when context would otherwise be ambiguous. A visible CTA may still say “Learn more” if its accessible name/context identifies its target.
- Add related case studies and genuinely related services to case-study pages.
- Avoid isolated important pages, footer-only discovery for high-priority services, excessive global footer links, and linking to external project/admin/login pages as if they were this site's SEO landing pages.
- Ensure all portfolio cards link to their correct locale-specific project URL and do not accidentally reuse the same slug.
- If a project's actual product lives on another domain, the Archai case study should still provide unique context and a clear link; do not canonicalize the case study to an unrelated application URL.

---

## 9. Content quality and E-E-A-T signals

For a services/engineering business, build trust through clear evidence rather than decorative claims.

- State who the service is for, what problem it solves, what is delivered, how the engagement works, and how the prospective customer starts.
- Show real project examples, genuine technical details, screenshots, trade-offs, lessons learned, and approved client information.
- Add a real author/reviewer/team identity to editorial content where possible. Explain credentials only where verifiable.
- Keep contact details and company identity consistent. Add appropriate privacy/terms pages and working contact forms.
- Make form submissions accessible and reliable, with success/error feedback and spam protection that does not block legitimate users or bots from reading the page.
- Keep claims precise. Prefer “supports X workflow” over “guarantees Y business result” unless the guarantee is real and documented.
- Use first-hand knowledge. Do not mass-generate broad, repetitive articles to cover every combination of “AI + industry + city.”

---

## 10. Google Search Console and measurement plan

### 10.1 Setup and initial verification

1. Verify ownership in Google Search Console for the confirmed production domain/property. Do not assume the agent has access to the owner's GSC account.
2. Submit the verified production sitemap in **Indexing → Sitemaps** and record the submission date and reported status.
3. Use URL Inspection on the homepage, each key service page, portfolio index, every important case study, and representative Arabic/English pairs. Check both indexed status and live test results.
4. Review the Page indexing report for discovered-but-not-indexed URLs, crawl anomalies, duplicate/canonical conflicts, redirects, soft 404s, noindex issues, and 5xx errors.
5. Review Core Web Vitals, HTTPS, manual actions, and security issues in GSC. Evaluate responsive/mobile usability separately with Lighthouse and real-device checks; do not depend on a standalone Mobile Usability report in GSC.
6. Connect GA4 only if the business has a real property/measurement consent setup. Ensure analytics events do not record sensitive form fields or personal data.

### 10.2 Track outcomes

Set a documented baseline and review at regular intervals. Prioritize:

- Search impressions, clicks, click-through rate, and average position by page/query/country/device.
- Organic entrances to the home, services, portfolio, case studies, and articles.
- Qualified project inquiries, contact form completion, click-to-email/phone/WhatsApp events where genuinely used, and inquiry quality.
- Indexable URLs submitted vs. indexed, sitemap errors, duplicate canonical issues, and crawl anomalies.
- Core Web Vitals and field performance when enough data exists.
- Queries where the page gets impressions but few clicks (improve truthful title/description and intent match), and pages with clicks but poor inquiry conversion (improve relevance/CTA/landing experience).

Do not use average position as the only success metric. Do not claim SEO success immediately after deployment; search engines need time to recrawl and users need a meaningful measurement period.

### 10.3 Reporting cadence

Create a lightweight monthly SEO report template containing: work shipped, URLs changed, tests and results, GSC trends, qualified organic leads, newly indexed URLs, unresolved issues, next priorities, and any required company decisions. Separate changes in observed data from causal claims.

---

## 11. Acceptance checklist — do not mark complete until checked

### Crawl, routes, and sitemap
- [ ] Live sitemap parsed; every sitemap entry inventoried.
- [ ] Public indexable routes discovered in source code compared against sitemap.
- [ ] Every sitemap URL returns a successful final canonical URL (or a documented intentional exception).
- [ ] No redirects, invalid URLs, private pages, noindex pages, or preview hostnames in the production sitemap.
- [ ] Production HTML/headers do not contain accidental `noindex`; preview-only noindex behavior is separately tested.
- [ ] Production canonical/sitemap hostname is confirmed, not guessed from the deployment URL.
- [ ] XML syntax, encoding, content type, and sitemap hierarchy validated.
- [ ] `robots.txt` is valid and names the confirmed sitemap.
- [ ] 404/410 routes and redirects behave correctly; no accidental soft 404s.

### On-page and international
- [ ] Every indexable URL has a unique, descriptive, language-matched title, meta description, and a clear H1.
- [ ] No NODAL/PROJEX/template placeholders remain unless explicitly approved as genuine brand references.
- [ ] English/Arabic content, `lang`, `dir`, canonicals, and reciprocal hreflang have been checked for every matching pair.
- [ ] Internal links point to correct canonical, locale-matched destinations.
- [ ] Each indexable service/case study has genuinely useful unique content.
- [ ] Empty/thin archive and duplicate pages have a documented indexation decision.

### Structured data and sharing
- [ ] JSON-LD facts match visible content and the official brand.
- [ ] No fake reviews/ratings/certifications, prices, locations, or outcomes appear in markup.
- [ ] Rich Results Test/Schema Validator run where appropriate and results documented.
- [ ] Open Graph/Twitter metadata and preview images are route-specific and valid.

### Accessibility, rendering, and speed
- [ ] Important text and links are crawlable in the rendered HTML/DOM.
- [ ] No console errors, broken primary links, garbled encoding, or missing key imagery on audited routes.
- [ ] Mobile layout and forms are usable; key actions work with keyboard and screen readers.
- [ ] Lighthouse/PageSpeed results recorded for homepage, services, portfolio, and representative case studies.
- [ ] Image dimensions, font loading, animations, and layout shifts inspected.

### Verification and handoff
- [ ] Production build, lint, typecheck, tests, and route-specific checks run where available.
- [ ] Deployed pages re-crawled after changes when network access permits.
- [ ] GSC submission / indexing requests performed only if authorized access exists; otherwise exact manual steps documented.
- [ ] Final report separates verified results, unverified changes, and blocked external tasks.
- [ ] No unrelated UI/product refactor or destructive redirect was introduced without need.

---

## 12. Final output required from the agent

Deliver the actual code changes plus these project documents:

1. `docs/seo/url-inventory.csv` — all discovered sitemap and public routes with status, locale, canonical, indexability, title, description, H1, page type, and notes.
2. `docs/seo/keyword-map.md` — one primary topic/intention per indexable page, secondary phrases, locale, and internal-link plan.
3. `docs/seo/technical-audit.md` — before/after issues with severity, affected URLs/files, fix, and test evidence.
4. `docs/seo/content-plan.md` — approved page improvements and editorial roadmap; clearly label unverified business facts that require approval.
5. `docs/seo/validation-report.md` — commands run, build/lint/test outcomes, crawl and structured-data results, performance test URLs/scores if available, and unresolved blockers.

Use `P0` for issues that block crawling/indexing or expose major identity/canonical failures; `P1` for widespread metadata, locale, content, sitemap, and internal-link defects; `P2` for content expansion and refinements. Fix P0 first, then P1, and only then add new content.

A task is **not complete** because metadata code exists. It is complete only when the live route produces the intended metadata and the relevant checks pass. Do not claim that Google has indexed a page unless GSC verifies it.

---

## 13. Official reference documentation

Use these as the implementation authority and re-check them if Google/Next.js guidance changes:

- Google Search Essentials: https://developers.google.com/search/docs/essentials
- Google announcement on the retired sitelinks search box: https://developers.google.com/search/blog/2024/10/sitelinks-search-box
- Google technical requirements: https://developers.google.com/search/docs/essentials/technical
- Google title links: https://developers.google.com/search/docs/appearance/title-link
- JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Build and submit a sitemap: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Localized versions / hreflang: https://developers.google.com/search/docs/specialty/international/localized-versions
- Organization structured data: https://developers.google.com/search/docs/appearance/structured-data/organization
- Breadcrumb structured data: https://developers.google.com/search/docs/appearance/structured-data/breadcrumb
- Article structured data: https://developers.google.com/search/docs/appearance/structured-data/article
- SoftwareApplication structured data: https://developers.google.com/search/docs/appearance/structured-data/software-app
- Search Console guide: https://developers.google.com/search/docs/monitor-debug/search-console-start
- Search Console + Analytics for SEO: https://developers.google.com/search/docs/monitor-debug/google-analytics-search-console
- Google spam policies (including scaled content abuse): https://developers.google.com/search/docs/essentials/spam-policies

---

## 14. Final instruction to the agent

Start by reading the entire repository and the actual live sitemap. Do not modify files until you have mapped the routing, branding, locale system, metadata generation, content source, sitemap generation, and redirects. Then make a prioritized, evidence-based implementation of this plan across **all** eligible sitemap URLs—not just the homepage. Preserve the existing stack and design unless a change is required to make pages crawlable, accessible, fast, accurate, or coherent. Re-test the real output after editing. If a company fact, production domain, service capability, or external account permission cannot be verified, clearly mark it for owner approval instead of guessing.
