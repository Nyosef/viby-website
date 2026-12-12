# Viby SEO runs

See the [SEO documentation index](../README.md) for the full history, current repository state, and related plans.

Keep dated, immutable audit inputs and run results here so future reviews can compare like with like. The two original audit texts below were copied byte-for-byte from the Codex attachments; their originals remain in attachment storage. The production technical report is the command output from a read-only run.

| Date | Record | What it is |
|---|---|---|
| 2026-10-19 | [Full SEO and AI Search audit](./2026-10-19-full-seo-ai-audit.txt) | Original supplied audit; recommendations are historical, not automatically current. |
| 2026-10-22 | [Brand and keyword audit](./2026-10-22-brand-keyword-audit.txt) | Original supplied Phase 1, Part 2 audit, including a 20 Sep–19 Oct Search Console window. |
| 2026-10-25 | [Measurement baseline](./2026-10-25-measurement-baseline.md) | Scorecard and comparison rules; includes earlier saved observations. |
| 2026-10-25 | [Production technical SEO report](./2026-10-25-production-technical-seo-report.txt) | `npm run seo:report:production` from commit `8269a2f`; exit code 0; 14 canonical routes passed. |
| 2026-10-26 | [Industry PR 2 prelaunch baseline](./2026-10-26-industry-pr2-prelaunch-baseline.md) | Search and local technical snapshot before bakery and salon release. |
| 2026-10-27 | [Business FAQ prelaunch evidence](./2026-10-27-business-faq-prelaunch-evidence.md) | Search intent and local validation before FAQ publication. |
| 2026-10-30 | [Homepage Release A baseline](./2026-10-30-homepage-release-a-baseline.md) | Homepage and café page observations before Release A/B edits. |
| 2026-11-01 | [SEO R1 prelaunch baseline](./2026-11-01-seo-r1-prelaunch-baseline.md) | Selected FAQ and free-query filters returned no rows. |

Start comparisons with the [measurement baseline](./2026-10-25-measurement-baseline.md). For each subsequent review, copy the [run template](./RUN_TEMPLATE.md) to a dated file such as `YYYY-MM-DD-monthly-review.md`. Keep reviewed summaries and technical report output in Git. Store raw Search Console and GA4 exports under `docs/seo/runs/raw/`, which Git ignores, and record their filenames and filters in the dated summary. Do not overwrite a prior run; add a correction note if a recorded figure was wrong.

The [existing operating runbook](../plans/hebrew-seo-indexing-measurement-runbook.md) remains the source for Search Console inspection and GA4 event definitions. A successful technical report confirms crawl-facing implementation checks; it does not establish Google indexing, ranking, traffic, or leads.
