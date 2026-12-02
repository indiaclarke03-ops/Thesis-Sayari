# Both Hands

**Live site: https://indiaclarke03-ops.github.io/Thesis-Sayari/**

*How public money, public owners and public courts meet the ultra-processed food industry.* (Working title; earlier working title "Every Public Hand". The title is set in `src/config.ts`.)

An industry-wide Sayari investigation building on the thesis *Public Money, Corporate Power, and the Ultra-Processed Food Transition*.
- Thesis site: https://indiaclarke03-ops.github.io/UPFThesis/
- This is a separate project. It does not change or recompute the thesis; it asks what corporate-registry, trade and public-record data add to it.

**Status:** Phases 2–4 complete (research, data pipeline and checks, design shell and the bank-to-courtroom view). Phase 5 (story, explorer, case files) in progress. The site deploys to GitHub Pages on every push to `main` (`.github/workflows/pages.yml`); CI re-runs every section 6 check before building.

## Where things are
| Path | What |
|---|---|
| `research/FINDINGS.md` | The 15 most defensible new findings, with grade and confidence |
| `research/cases/` | Six M11 case files and the rule that selected them |
| `research/modules/M*_summary.md` | One summary per module (M0–M10) |
| `research/all_*.csv` | Combined research tables, built by `pipeline/consolidate_research.py` |
| `research/m5_litigant_links_all.csv` | One row per lawsuit, one classification (`pipeline/merge_m5.py`) |
| `research/channel_matrix.csv` | Firm × channel matrix: channel counts only, never dollar sums (`pipeline/channel_matrix.py`) |
| `research/m0_country_scores.csv`, `coverage_*.csv` | What Sayari can and cannot see, by country |
| `research/pilot/`, `research/phase2/` | Per-group working files from each research agent |
| `research/RESEARCH_LOG.md` | Judgement calls (S001…) |
| `DATA_QUESTIONS.md` | Conflicts and open questions; nothing fixed silently |
| `research/sayari_call_log.csv`, `research/web_call_log.csv` | Every Sayari and web call |
| `inputs/thesis/` | The thesis's sanitised public JSON (see `inputs/README.md`) |

## Rules this repo keeps
- **Raw Sayari material** stays in `research/private/` (git-ignored). Sayari entity and record IDs stay in `research/private/ids/`.
- **ID guard:** `pipeline/strip_ids.py` and the pre-commit hook (`git config core.hooksPath .githooks`) block IDs and private files from commits.
- **People:** private individuals are never named. PEPs are named only together with their office and dates.
- **Amounts:** amounts of different kinds are never added together.

## Building the public data
```
npm install
npm run data            # pipeline/build_public_data.py → public/data/*.json, then pipeline/check.py (fails the build on any violation)
npm run test:pipeline   # negative tests: each check must catch a planted violation
npm test                # Vitest: aggregations (anchors, M5 link rate, channel counts)
npm run build           # data + checks, then the site (dist/)
```
`public/data/` is built only from `inputs/thesis/` and `research/*.csv`, never from `research/private/`.

## Where every number comes from
| Number | Source |
|---|---|
| Thesis money and deals | `inputs/thesis/*.json`, carried unchanged and asserted by `check.py` |
| Controlling owners and offshore layers | `research/all_disclosure_retrace.csv`, `all_ownership_paths.csv` → `public/data/deals.json`, `ownership.json` |
| M5 link rate | `research/m5_litigant_links_all.csv` (`pipeline/merge_m5.py`) → `public/data/litigation.json`, `meta.json.m5` |
| Channels | `research/all_channel_records.csv`, `channel_matrix.csv` → `public/data/channels.json` |
| Coverage | `research/m0_country_scores.csv` → `public/data/coverage.json` |

Every public row carries `grade`, `confidence`, `source` (`label`, `url`) and `retrieved`.

## Re-running
```
PY=/Library/Developer/CommandLineTools/usr/bin/python3   # or any python3
$PY pipeline/consolidate_research.py   # rebuild research/all_*.csv from the per-group folders
$PY pipeline/merge_m5.py               # rebuild the M5 litigant table and link rate
$PY pipeline/channel_matrix.py         # rebuild the firm × channel matrix
$PY pipeline/strip_ids.py              # move any Sayari IDs out of committed files
```
Each module is re-run by repeating the Sayari and Tavily calls in its folder's `call_log.csv`, following `research/phase2/AGENT_BRIEF_v2.md`.
