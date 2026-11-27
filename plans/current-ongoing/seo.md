# Current SEO priorities

**Reviewed:** 23 November 2026

**State:** Ready to start; no implementation or measurement task is marked Doing.

**Evidence base:** All seven [SEO plans and decisions](../../docs/seo/README.md#plans-and-decision-records), all eight [dated SEO records](../../docs/seo/README.md#dated-evidence), the [Viby UP notes](../viby-up-implementation-notes.md), and current repository source. This is a priority plan, not a new production or Search Console audit.

## Why this order

First establish what is actually live and indexable, because the saved runs predate substantial site changes. Handle the Black Friday cutoff before it passes. Then obtain comparable Search Console and GA4 evidence before changing search targets or adding pages. A new page, redirect, or homepage title change requires its own evidence and review.

The current [SEO checker](../../scripts/seo-report.mjs) lists **23 canonical routes**. The last archived passing production report checked **14 routes on 25 October**. The latest saved Search Console query-filter snapshot was exported **1 November** for a window ending **28 October**, before the later homepage, FAQ, seasonal, and editorial changes. These counts and dates describe different points in time; they are not a performance trend.

## Ranked next steps

| Rank | Priority | Work | Status | Completion evidence |
|---:|---|---|---|---|
| 1 | P0 | Confirm the live release, technical health, and publication dates | Ready | Dated production SEO report and route/date reconciliation |
| 2 | P0, by 29–30 Nov | Verify Black Friday offer expiry and search presentation | Ready | Active/ended behavior and sitemap evidence for both dates |
| 3 | P0 | Inspect indexing and Google-selected canonicals | Waiting on Search Console URL Inspection access | URL-level inspection log for priority routes |
| 4 | P0 | Refresh search and consented-conversion baseline | Ready for Search Console; confirm GA4 access | New dated run with comparable 28-day windows |
| 5 | P1 | Monitor homepage Release A/B, R1, FAQ, and industry outcomes | Waiting on ranks 1, 3, and 4 | Post-crawl query/page review and safeguard decision |
| 6 | P1 | Finish exact Hebrew branded phrase ownership | Ready after rank 1; review with rank 4 data | Visible copy and regression checks for five phrase/page pairs |
| 7 | P1 | Resolve marketing/platform domain and profile consistency | Waiting on platform inventory and external account checks | Written two-domain decision and profile audit |
| 8 | P2 | Gather one approved customer story with real evidence | Waiting on customer facts and permission | Evidence packet ready for publication decision |
| 9 | P2 | Iterate on business-intent content and AI visibility | Waiting on ranks 3–5 | Query-led backlog and repeatable AI/referral observations |

### 1. Confirm what is live and technically sound

- Run `npm run seo:report:production` against the canonical production origin and save its output in a new dated file under [SEO runs](../../docs/seo/runs/README.md). Check the 23 expected routes, HTTP responses, canonicals, metadata, structured data, robots, sitemap, links, redirects, and 404 behavior. Compare the result with the [25 October 14-route report](../../docs/seo/runs/2026-10-25-production-technical-seo-report.txt).
- Reconcile actual production publication dates for the 26–30 October industry, homepage and FAQ releases; the 1 November R1 changes; and the 18–19 November seasonal/editorial changes. The [Release B record](../../docs/seo/plans/release-b-homepage-title-h1.md) still has blank publication and crawl dates. Git merge dates alone do not establish production dates.
- Compare those dates with `lastModified` in [sitemap.ts](../../src/app/sitemap.ts), product SEO data, editorial data, and the SEO report expectations. In particular, the R1 constant is `2026-11-01` even though the related code was merged later. Correct a date only after finding its real publication or substantive-update date.
- Record every unavailable date as **unknown**, then identify the source needed to resolve it. Do not backfill a guessed date.

**Why first:** Every later index and ranking comparison depends on knowing which version Google could have crawled. Sources: [runbook](../../docs/seo/plans/hebrew-seo-indexing-measurement-runbook.md), [industry release review](../../docs/seo/plans/seo-industry-pr2-release-review-2026-10-26.md), [Release B record](../../docs/seo/plans/release-b-homepage-title-h1.md).

### 2. Check the Black Friday cutoff

- Before the **29 November 2026** signup cutoff, verify that the live offer page shows the approved active terms and that its canonical, title, and sitemap entry are correct.
- On **30 November 2026** (Israel time), verify that the page switches to ended copy and title, stops presenting the expired offer as available, and publishes the intended `2026-11-30` sitemap modification date. The [expiry logic](../../src/lib/black-friday.ts) is implemented, but no dated live post-expiry check exists in the SEO runs.
- Run the focused expiry check from [package.json](../../package.json) against a local build when reviewing a change. Record any live discrepancy as a concrete technical issue.

**Why second:** This is the only near-term calendar deadline in the current SEO source, and an expired offer shown as active would mislead visitors.

### 3. Inspect indexing for current URLs

- In `sc-domain:joinviby.co.il`, confirm sitemap processing and Page Indexing, then use **URL Inspection** for priority canonical pages. Record indexed state or exact exclusion, last crawl, referring sitemap, declared canonical, Google-selected canonical, and whether the indexed crawled page has the current content. A connector page row cannot replace URL Inspection.
- Inspect first: `/`, the other five product pages, `/customer-retention`, `/about`, the three business FAQ URLs, the four Hebrew industry URLs, and the English café URL. Then cover the editorial/seasonal pages and remaining public routes. Record the full 23-route inventory in the new run so that no old nine- or 14-route checklist is reused.
- If a live URL test passes and indexing is needed, request indexing **once**, log the request date, and recheck at 7 and 14 days. Do not repeatedly request recrawls or interpret a missing performance row as unindexed.

**Why third:** The August **4 indexed / 9 submitted** figure and October prelaunch gaps are historical. Current Google coverage is unknown. Sources: [August baseline](../../docs/seo/plans/hebrew-seo-baseline-2026-08-17.md), [runbook](../../docs/seo/plans/hebrew-seo-indexing-measurement-runbook.md), [26 October industry snapshot](../../docs/seo/runs/2026-10-26-industry-pr2-prelaunch-baseline.md), [27 October FAQ evidence](../../docs/seo/runs/2026-10-27-business-faq-prelaunch-evidence.md).

### 4. Save a current measurement run

- Use the [run template](../../docs/seo/runs/RUN_TEMPLATE.md): export the latest **complete 28-day** Search Console Web window and the immediately preceding non-overlapping 28 days, with identical property, country, device, and page filters. Save exact dates, export time, filters, and raw filenames. Keep private raw exports in ignored `docs/seo/runs/raw/`.
- Report whole-property totals separately from page rows. Group visible queries into branded, business-intent non-branded, consumer/irrelevant, and ambiguous. Track the intended landing page for each cluster and do not turn absent or anonymized query rows into zero demand.
- Obtain consented GA4 organic landing sessions, `contact_intent`, and successful `generate_lead` separately. Complete the still-unrecorded consent-granted Realtime/DebugView validation; confirm denied consent prevents loading. If the report has only event-page counts, do not calculate a landing-session conversion rate from them.
- Include manual actions, Security Issues, HTTPS, mobile/desktop field Core Web Vitals, and any unavailable data. The [25 October scorecard](../../docs/seo/runs/2026-10-25-measurement-baseline.md) defines the comparison rules; it is not a fresh export.

**Why fourth:** The last saved property-level 28-day observation was **452 impressions and 32 clicks** for 28 September–25 October, while subsequent releases changed the page set. Fresh, matched windows are needed before content decisions. Sources: [measurement baseline](../../docs/seo/runs/2026-10-25-measurement-baseline.md), [27 October FAQ evidence](../../docs/seo/runs/2026-10-27-business-faq-prelaunch-evidence.md), [1 November R1 baseline](../../docs/seo/runs/2026-11-01-seo-r1-prelaunch-baseline.md).

### 5. Protect the homepage and measure released pages

- For `/`, confirm from **indexed-version View crawled page** when Google saw the new H1. Compare the exact protected phrase `כרטיסייה דיגיטלית לעסק` and target `כרטיסיות ניקוב דיגיטליות` by query/page, plus homepage clicks and impressions, against the [30 October baseline](../../docs/seo/runs/2026-10-30-homepage-release-a-baseline.md). Its missing exact-query rows did not prove a ranking.
- Apply the [Release B monitoring and rollback rules](../../docs/seo/plans/release-b-homepage-title-h1.md) only with qualifying evidence. Do not use the earlier “Release B on hold” line in the baseline as current status: its later update says A and B were combined. Do not swap title order merely because a row is missing.
- Review FAQ hub/articles, `/how-it-works`, the four industry pages, the English café page, `/customer-retention`, and new editorial pages against their own publication and crawl dates. Check indexing first, query relevance next, then clicks and qualified contact actions. Keep the English café URL separate from generic Hebrew punch-card intent. Flag any query-to-page competition before changing copy.

**Why fifth:** These releases changed page ownership and internal links after the saved baselines. Sources: [homepage baseline](../../docs/seo/runs/2026-10-30-homepage-release-a-baseline.md), [R1 baseline](../../docs/seo/runs/2026-11-01-seo-r1-prelaunch-baseline.md), [FAQ evidence](../../docs/seo/runs/2026-10-27-business-faq-prelaunch-evidence.md), [industry review](../../docs/seo/plans/seo-industry-pr2-release-review-2026-10-26.md).

### 6. Complete Hebrew branded discovery

- The current site already has visible `וייבי (Viby)` wording, `וייבי` in Organization alternate names, and LinkedIn/Instagram `sameAs` links. The four exact product/club phrases from the old roadmap are **not present as exact strings in `src/`**: `וייבי כרטיסיות`, `וייבי ארנקים`, `וייבי גלגל`, and `וייבי מועדון הטבות`.
- Confirm current query ownership, then map `וייבי` and `וייבי כרטיסיות` to `/`, `וייבי ארנקים` to `/digital-wallet`, `וייבי גלגל` to `/smart-wheel`, and `וייבי מועדון הטבות` to the now-existing `/customer-retention`. Add natural, visible supporting copy and a source-level mapping/regression check without replacing each page's non-branded primary intent.
- Record dated Google and AI search observations after recrawl. A phrase on a page does not guarantee ranking.

**Why sixth:** The roadmap's identity foundation is partly complete, while its exact phrase ownership remains a specific repository gap. Sources: [historical problem tracker](../../docs/seo/plans/hebrew-seo-main-problems.md), [90-day roadmap](../../docs/seo/plans/seo-discoverability-90-day-plan.md), [22 October brand audit](../../docs/seo/runs/2026-10-22-brand-keyword-audit.txt).

### 7. Resolve the two-domain and profile questions

- Compare `joinviby.co.il` and `myviby.co.il` Search Console queries, public-root indexing, Google-selected canonicals, and overlap. Inventory platform-root login, customer entry, navigation, callbacks, and marketing links in the **platform project** before deciding whether its root should stay indexable or redirect.
- Verify LinkedIn and Instagram public profile website fields, Hebrew identity, and official URL consistency. The website's LinkedIn `sameAs`, visible link, and `icon.png` schema logo are already implemented; do not repeat those as open code tasks. Correct external profile fields only from their actual account state.
- Record a decision with the evidence, owner, and effect on platform entry. Preserve all authenticated and customer routes; never apply an unexamined domain-wide redirect or crawler block.

**Why seventh:** The 22 October audit identified overlapping domain roles and profile inconsistencies; repository changes resolved only the website side. Sources: [Phase 1 Part 2 record](../../docs/seo/plans/viby-seo-phase-1-part-2-baseline-2026-10-22.md), [brand audit](../../docs/seo/runs/2026-10-22-brand-keyword-audit.txt), [90-day roadmap](../../docs/seo/plans/seo-discoverability-90-day-plan.md).

### 8. Build evidence for a real customer story

- Ask the business owner to identify one willing customer and assemble permitted identity, product-use facts, images, quote, and dated metrics with definitions. Confirm any named café/car-wash punch-card association before stating it; the industry release review did not verify those claims.
- Draft only after evidence is collected. Publish a story, link it from relevant pages, and seek a voluntary customer mention only with explicit permission. No invented outcomes or automatic case-study page from logos alone.

**Why eighth:** Both the early audit and roadmap identify independent customer proof as a remaining trust gap; it depends on first-party evidence. Sources: [August problem tracker](../../docs/seo/plans/hebrew-seo-main-problems.md), [19 October full audit](../../docs/seo/runs/2026-10-19-full-seo-ai-audit.txt), [industry release review](../../docs/seo/plans/seo-industry-pr2-release-review-2026-10-26.md).

### 9. Iterate only from relevant demand, and track AI citations

- Build a query-to-page backlog from the new run. Check whether `/digital-wallet` still receives consumer payment-wallet queries; the October `ארנק דיגיטלי` observation alone is too old and broad to justify a copy rewrite. Prefer improving an existing page for a proven business question before creating a new guide or industry URL.
- Start a fixed, dated AI-answer sample for the five branded phrases and the three prompts in the [roadmap](../../docs/seo/plans/seo-discoverability-90-day-plan.md#problem-8-ai-discoverability-and-ongoing-reporting). Record product/mode, locale, mention, cited URL, and factual accuracy. Separate AI referrals from Google organic traffic where analytics permits.
- Check crawler access through robots and hosting controls, and keep customer-review examples accurate. The [Viby UP notes](../viby-up-implementation-notes.md) flag a separate platform review-solicitation issue; any platform-flow change belongs in its own project.

**Why ninth:** More pages and copy changes are most useful after indexing and query intent are known. Sources: [19 October full audit](../../docs/seo/runs/2026-10-19-full-seo-ai-audit.txt), [90-day roadmap](../../docs/seo/plans/seo-discoverability-90-day-plan.md), [25 October measurement rules](../../docs/seo/runs/2026-10-25-measurement-baseline.md).

## Reconciliation of every saved SEO source

| Source | Current reading |
|---|---|
| [August baseline](../../docs/seo/plans/hebrew-seo-baseline-2026-08-17.md) and [operating runbook](../../docs/seo/plans/hebrew-seo-indexing-measurement-runbook.md) | Setup was completed; route counts and indexing observations need refresh. Drives ranks 1, 3, 4. |
| [Historical problem tracker](../../docs/seo/plans/hebrew-seo-main-problems.md) and [90-day roadmap](../../docs/seo/plans/seo-discoverability-90-day-plan.md) | Product links, About, category, and industry work now exist. Remaining identity, proof, domain, and reporting tasks drive ranks 6–9. |
| [Phase 1 Part 2 record](../../docs/seo/plans/viby-seo-phase-1-part-2-baseline-2026-10-22.md) | Website profile/schema updates exist; live profile and two-domain verification remain. Drives rank 7. |
| [Industry release review](../../docs/seo/plans/seo-industry-pr2-release-review-2026-10-26.md) | Local release decision is recorded; current production/indexing/claim checks remain. Drives ranks 1, 3, 5, 8. |
| [Homepage Release B record](../../docs/seo/plans/release-b-homepage-title-h1.md) | Combined A/B decision and safeguards exist; publication/crawl dates and post-change outcome remain. Drives ranks 1 and 5. |
| [19 October full audit](../../docs/seo/runs/2026-10-19-full-seo-ai-audit.txt) and [22 October brand audit](../../docs/seo/runs/2026-10-22-brand-keyword-audit.txt) | Original recommendations are historical; implemented links/schema/identity are not reopened, while proof and domain questions remain. Drives ranks 6–9. |
| [25 October measurement baseline](../../docs/seo/runs/2026-10-25-measurement-baseline.md) and [technical report](../../docs/seo/runs/2026-10-25-production-technical-seo-report.txt) | Comparison definitions remain useful; 14-route report is historical. Drives ranks 1 and 4. |
| [26 October industry snapshot](../../docs/seo/runs/2026-10-26-industry-pr2-prelaunch-baseline.md) and [27 October FAQ evidence](../../docs/seo/runs/2026-10-27-business-faq-prelaunch-evidence.md) | Prelaunch snapshots must be compared with current indexing and post-publication windows, not read as current failures. Drives ranks 3 and 5. |
| [30 October homepage baseline](../../docs/seo/runs/2026-10-30-homepage-release-a-baseline.md) and [1 November R1 baseline](../../docs/seo/runs/2026-11-01-seo-r1-prelaunch-baseline.md) | Missing filtered rows are insufficient evidence; the baseline's earlier B hold was superseded by its update. Drives rank 5. |

## Update this plan after each run

Record who performed the work, observation window, source/export, result, and next review date in a dated run. Change a task from Ready/Waiting to Doing only when someone actually starts it; mark Done only with linked evidence. Re-rank after the first current Search Console and GA4 run. The source [SEO documentation index](../../docs/seo/README.md) remains the archive entry point.
