# Viby SEO documentation

This is the single entry point for SEO decisions, operating instructions, and dated evidence. Last repository review: **23 November 2026**. Dated files preserve what was known at the time; they are not live Search Console or production status reports.

For prioritized work that is ready now, see the [current SEO plan](../../plans/current-ongoing/seo.md).

## At a glance

| Area | Repository state | Evidence and limit |
|---|---|---|
| Technical foundation | Canonical host, metadata, structured data, robots, sitemap, redirects, internal links, and an automated SEO report are implemented. The current report enumerates **23 canonical routes**. | [SEO report](../../scripts/seo-report.mjs), [sitemap](../../src/app/sitemap.ts), [robots](../../src/app/robots.ts), [product SEO configuration](../../src/lib/seo.ts). This is a code inventory, not a fresh production audit. |
| Content | Six product pages, an About page, customer-retention guide, four Hebrew industry pages, an English café page, a business FAQ hub with two answers, and recent editorial/seasonal pages are in the repository. | [App routes](../../src/app/), [editorial data](../../src/lib/editorial.ts). The historical roadmap predates several of these additions. |
| Measurement | Search Console and consent-aware GA4 setup and definitions are documented. The last saved property-level observation here is **452 impressions and 32 clicks** for 28 September–25 October; the last saved query-specific prelaunch snapshot is dated **1 November** and returned no rows for its filters. | [27 October FAQ evidence](runs/2026-10-27-business-faq-prelaunch-evidence.md), [1 November R1 baseline](runs/2026-11-01-seo-r1-prelaunch-baseline.md). These windows cannot establish current performance. |
| Recent changes | Homepage and FAQ updates, a Black Friday page, customer-retention and editorial guides, and new images were added through **19 November**. | [Change log](../../CHANGELOG.md) and current source. There is no matching saved post-change Search Console review in this folder. |

**Current unknowns:** The repository does not establish which of the current 23 URLs Google has indexed, their Google-selected canonicals, current query rankings, or post-November organic leads. The older 4-of-9 indexing count was an August snapshot. Publication and recrawl dates are blank in some release records. Refresh these from authenticated Search Console and GA4 before using the historical numbers as a decision baseline.

## Where to start

| Need | Document |
|---|---|
| Next SEO work and earlier decisions | [90-day discoverability roadmap](plans/seo-discoverability-90-day-plan.md). Created in September; treat unchecked tasks and “planned” wording as historical until revalidated against current code and data. |
| Search Console, GA4, indexing, and release procedure | [Indexing and measurement runbook](plans/hebrew-seo-indexing-measurement-runbook.md). Verify route counts and dates against current source before a new run. |
| Measurement definitions and comparison rules | [25 October measurement baseline](runs/2026-10-25-measurement-baseline.md), then [run template](runs/RUN_TEMPLATE.md). |
| Dated results and original audit inputs | [Runs index](runs/README.md). Keep new reviews in `docs/seo/runs/`; keep private raw exports in ignored `docs/seo/runs/raw/`. |
| Homepage title/H1 safeguard | [Release B record](plans/release-b-homepage-title-h1.md) and [30 October baseline](runs/2026-10-30-homepage-release-a-baseline.md). |

## Plans and decision records

| Document | Role and date |
|---|---|
| [Hebrew SEO problems](plans/hebrew-seo-main-problems.md) | August audit and delivery tracker, last updated 6 September. Its “current” claims describe that period. |
| [17 August baseline](plans/hebrew-seo-baseline-2026-08-17.md) | Early indexing, sitemap, analytics and performance configuration record, with 30 August findings. |
| [Indexing and measurement runbook](plans/hebrew-seo-indexing-measurement-runbook.md) | Operating procedure for Search Console, GA4, reviews and troubleshooting. |
| [90-day discoverability roadmap](plans/seo-discoverability-90-day-plan.md) | September plan, with later October industry additions. Several planned pages now exist in source. |
| [Phase 1 Part 2 baseline](plans/viby-seo-phase-1-part-2-baseline-2026-10-22.md) | Brand identity, query ownership and cross-domain investigation record. |
| [Industry PR 2 release review](plans/seo-industry-pr2-release-review-2026-10-26.md) | Bakery, salon and English café release decision and local verification. |
| [Release B homepage title/H1](plans/release-b-homepage-title-h1.md) | Homepage title and H1 monitoring, rollback and R1 publication notes. |

## Dated evidence

| Document | What it preserves |
|---|---|
| [19 October full SEO and AI audit](runs/2026-10-19-full-seo-ai-audit.txt) | Original supplied audit text, copied byte-for-byte. Historical recommendations. |
| [22 October brand and keyword audit](runs/2026-10-22-brand-keyword-audit.txt) | Original supplied audit text, copied byte-for-byte; includes a 20 September–19 October Search Console window. |
| [25 October measurement baseline](runs/2026-10-25-measurement-baseline.md) | Comparison rules and older observed figures; not a fresh 25 October export. |
| [25 October production technical report](runs/2026-10-25-production-technical-seo-report.txt) | Archived passing output for 14 routes at that time. |
| [26 October industry prelaunch baseline](runs/2026-10-26-industry-pr2-prelaunch-baseline.md) | Search and local technical snapshot before bakery and salon release. |
| [27 October business FAQ evidence](runs/2026-10-27-business-faq-prelaunch-evidence.md) | Search intent and local validation before FAQ publication. |
| [30 October homepage baseline](runs/2026-10-30-homepage-release-a-baseline.md) | Homepage and café page totals before Release A/B edits. |
| [1 November R1 baseline](runs/2026-11-01-seo-r1-prelaunch-baseline.md) | No returned rows for selected FAQ and free-query filters before R1 edits. |

## Implementation map

- [Product SEO configuration](../../src/lib/seo.ts): product intents, metadata and product `lastModified` dates.
- [Sitemap](../../src/app/sitemap.ts), [robots](../../src/app/robots.ts), [site origin](../../src/lib/site.ts), and [request proxy](../../src/proxy.ts): crawl and canonical controls.
- [SEO report](../../scripts/seo-report.mjs): local and read-only production verification via `npm run seo:report` and `npm run seo:report:production`.
- [Analytics implementation](../../src/lib/analytics.ts) and [analytics refresh notes](../analytics-refresh.md): consent-aware events and related test commands.
- [About copy decision](../PR3_About_Approved_Copy_Codex_Addendum.md) and [Viby UP implementation notes](../../plans/viby-up-implementation-notes.md): broader feature records with SEO details. They remain with their primary project documentation.

## Maintaining this folder

Add new SEO plans and decisions to `plans/`. Add immutable, dated audit and measurement records to `runs/`, using the [run template](runs/RUN_TEMPLATE.md). Link each new record here, note its observation window and source, and keep a missing query row distinct from a measured zero. Update this overview when implementation or evidence changes. Legacy paths mentioned in historical change lists describe where files lived at the time; the linked copies in this folder are the maintained locations.
