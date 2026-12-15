# AGENTS.md — SecretPDF root policy

**Phase 1 = complete illustrated PDF generation only.** Do not touch
Shopify, SEO, royalty, trading, or publishing code unless the task
explicitly enables that phase.

## Non-negotiable rules

- Never lower a quality threshold.
- Never bypass a gate.
- Never hand-edit a QC score, verdict, or scorecard row.
- Never call a defect "fixed", "done", or "permanent" without a regression
  test that fails before the change and passes after.
- Repair the defect **class**, never one book row.
- Missing dependencies are not quality failures. Technical asset failures
  never become a score of 0.
- Retry replaces artifact versions; it never appends a duplicate page.
- Preserve P0 evidence — do not delete failed records or overwrite assets.
- Before completion: clean install, typecheck, unit tests, build must all pass.
- Closing a permanent-fix task requires three consecutive fresh books
  reaching `final_pdf_ready` with 0 manual DB edits, 0 threshold
  reductions, 0 gate bypasses.

**Canonical skill: `secretpdf-production-suite`** — consolidated policy +
deterministic scripts (`validate_release_manifest.py`,
`validate_page_manifest.py`, `audit_repo.py`) + references covering
architecture-orchestrator, qc-contracts, pdf-integrity, regression-evals,
observability-p0, illustrated-continuity, cover-thumbnail, sales-page-copy,
release-gates, known-regressions. For every book-generation, PDF, QC,
illustrated-continuity, regression, observability, or storefront-copy task,
load this suite first and follow the reference for the matching sub-workflow.

## Skill routing → `secretpdf-production-suite`

| Symptom / task | Load |
|---|---|
| Architecture, duplicate orchestrators, canonical tables, state machine, retries | `references/architecture-orchestrator.md` |
| QC gate contracts, n/a fields, threshold audits, repair loops | `references/qc-contracts.md` |
| PDF bytes, duplicates, page order, metadata drift, blank cover | `references/pdf-integrity.md` + `scripts/validate_page_manifest.py` |
| Regression fixtures, release manifest, fresh-book proof | `references/regression-evals.md` + `scripts/validate_release_manifest.py` |
| Illustrated continuity, character lock, scene contract, cover/interior match | `references/illustrated-continuity.md` |
| Covers, A4 cover pages, thumbnails, mockup realism | `references/cover-thumbnail.md` |
| Sales page, storefront copy, leak of internal notes | `references/sales-page-copy.md` |
| Stuck jobs, concurrency, P0 incident triage | `references/observability-p0.md` |
| Release language ("fixed" gating), acceptance | `references/release-gates.md` |
| Recurring failure look-up | `references/known-regressions.md` |

The earlier per-skill packages (`secretpdf-repo-architect`,
`-pipeline-orchestrator`, `-qc-contract-auditor`, `-pdf-integrity-engineer`,
`-regression-eval-harness`, `-illustrated-continuity-director`,
`-image-artifact-guard`, `-observability-p0-responder`,
`-release-guardian`) remain installed for back-compat but the suite is now
canonical — do not author duplicates. Scoped AGENTS.md files live under
`supabase/functions/` and `src/`.

## Deferred (do NOT author until 3-consecutive-fresh-books proof passes)
- `sales-page-conversion-guardian`
- `shopify-publisher`
- `royalty-ledger-auditor`
- `seo-merchandising`

## Google Rulebook — every website change and all content (owner 2026-12-15, every site)
Source: Ignite-roi/marketing-hub-creator `docs/claude-ops/google-rulebook.md` (Growth OS hard rule 14). It replaces the earlier "Content quality" rules and follows Google Search Central docs (https://developers.google.com/search/docs); when Google updates its docs, the rulebook is updated the same day and binds this repo too. Every blog writer, autopilot, task, admin editor and person adding or rewriting pages here follows it:
- Read https://developers.google.com/search/updates first; follow Search Essentials, the spam policies and Google's people-first content guidance. Where this summary and Google's current docs disagree, Google wins.
- A page exists only for a real audience need (Search Console queries, Business Profile searches, customer questions) that no page here already owns; otherwise improve the owning page. No near-duplicates, no series that only swap a name, city, business type or platform (scaled content / doorway abuse).
- Every new or rewritten page adds something only this business has: a real photo of its work, a real price or size from this repo's data, a real step it performs, a real (anonymised) customer question, or its own numbers. None → do not publish.
- Answer the query in the first 1–2 sentences; descriptive, non-exaggerated title; no filler, stock phrases, emoji headings or padding. Verified facts only. AI may help draft, but every section, title, meta description, structured data and alt text is fact-checked and reviewed; no one-shot AI posts.
- Real bylines (a real person or the brand's editorial team); say how content was made where readers would wonder; change "updated" dates only for substantial changes.
- Never: keyword stuffing, hidden text/links, cloaking, sneaky redirects, link schemes (paid/partner links get `sponsored`/`nofollow`), scraping, thin affiliate pages, hosting third-party content to borrow rank, the Google Indexing API for normal pages.
- At most 2 new posts/pages per rolling 7 days (all languages and writers together); 0 during a traffic drop, a 21-day review window, a site freeze or a core-update rollout. Generated or imported pages stay noindex until real unique content is added.
- Quarterly and after any drop: posts with ~0 impressions in 90 days or duplicating an owner page are improved, merged into the owner (redirect + unpublish, backup first) or noindexed.
- **Website changes too (owner 2026-12-15 09:35: "ใช้กฏนี้ ในการปรับเว็ปด้วย ไม่ใช่แค่บทความนะ"):** every change to this site (home, service, product, location and landing pages, templates, layout, CRO, speed, technical SEO, structured data, redirects) follows the rulebook's section 6: pages return 200 with indexable HTML (removed pages 404/410 or a permanent redirect, never a soft 404); one self-canonical URL per page, sitemap lists only canonical 200 URLs, no redirect chains; good Core Web Vitals, HTTPS, mobile, no intrusive interstitials; unique honest title/meta per page; structured data only for visible, true content (no fake ratings/reviews); no city/business-type doorway pages; no deceptive CRO (fake urgency, scarcity, counters, hidden costs, back-button hijacking); paid/affiliate links `sponsored`/`nofollow`.
- These rules add to, and never loosen, this repo's own templates, facts files, locked layouts and tests.
