# Content Plan — Archai Solutions

Editorial + case-study decisions per §5 of the SEO master plan. Items marked **[OWNER]** need company input/approval before publishing; nothing below should be published as fact without it.

## Case studies (8, all live and in sitemap)

Current state: each project detail page renders real Firestore data (title, summary, description, gallery, technologies, industries) and **already has unique metadata** (page titles were unique in the baseline crawl; now with canonical/hreflang added).

Per §5.5, the next content-quality step for each case study is to ensure the body covers: project summary, problem/context, goals & constraints, verified solution scope, technical approach, workflow/features, results (measured only), and trade-offs. Draft only with the team's real knowledge; do not invent metrics, stakeholders, or outcomes.

| Case study | Content gap found | Action |
|---|---|---|
| Nazamly ERP | **Arabic title/summary fall back to English** on `/ar/portfolio/nazamly-erp` | **[OWNER]** Supply real Arabic title + summary in Firestore |
| All 8 | Results sections limited to delivered capability (no fake percentages used — correct) | **[OWNER]** Add real screenshots/outcome details as available |
| MyCard NFC | Plan warns against overclaiming hardware protection | Keep claims capability-based (already compliant) |

## Engineering Notes / blog

Current state: **zero published articles**; archive pages are thin but kept indexable as a deliberate, documented decision (§5.6: don't hide with noindex; make the strategy explicit). The archive has proper unique metadata now.

Decision recorded: keep `/en/blog` + `/ar/blog` in the sitemap while empty (they're real archive routes linked from navigation), revisit if they stay empty beyond ~2 months — then consider removing from sitemap until first articles ship. **[OWNER]** confirm or veto.

Editorial roadmap (adapted from plan §5.6, business-intent topics first — write only with first-hand knowledge, one at a time, no bulk generation):

1. How to define requirements before commissioning a custom business application (services/software support)
2. What to evaluate in a POS + order-management system (WEP POS support)
3. ERP vs. separate tools: decision criteria (Nazamly support)
4. Designing task workflows for small teams (Hub/Tasks support)
5. Where AI helps a business workflow — and where conventional software wins (services/ai support)
6. NFC vs. dynamic QR for digital identity (MyCard support)

Arabic versions must be genuinely written, not machine-translated clones.

## Facts requiring owner confirmation (do not publish until confirmed)

- **Custom production domain** — currently the Vercel host is the verified canonical host; if a company domain exists, set `NEXT_PUBLIC_SITE_URL` and redeploy (§2.3).
- **Physical address / local SEO** — About shows `archai.solution@gmail.com` + Egypt phone (from real Firestore settings, not invented). No address claims added anywhere. Geographic "Egypt" keyword pages are deliberately **not** created (§4.1 geographic row unused).
- **Social profiles for `sameAs`** — JSON-LD emits only what exists in Firestore settings; add/verify profiles there if desired.
- **Client attributions** — no client names/logos/testimonial claims were added to any case study or schema.
- Testimonials/FAQ content is Firestore-managed and published-only (verified in code); no fake ratings/reviews markup was created (§7).
