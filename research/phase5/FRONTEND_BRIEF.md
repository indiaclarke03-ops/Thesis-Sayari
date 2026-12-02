# Phase 5 front-end brief (shared by the Phase 5 agents)

You are building part of the site **Both Hands** (Vite + React 19 + TypeScript, `~/Desktop/Thesis-Sayari`). Read first:
1. `/Users/indiaclarke/Thesis-Sayari/Sayari_Extension_Build_Prompt_v2_2026-12-02.md` §5 (website) and §1.6–1.7 (people, language).
2. `research/FINDINGS.md` (the 15 findings: the story's content), `research/cases/*.md`, `research/RESEARCH_LOG.md` S007–S012.
3. Data-viz method (binding): `/private/tmp/claude-501/bundled-skills/2.1.332/f47149b2f5dc361f85d85e8c28effcdb/dataviz/SKILL.md`, plus its `references/marks-and-anatomy.md`, `references/interaction.md` and `references/anti-patterns.md`.
4. Existing code to match: `src/views/Courtroom.tsx` + `courtroom.css` (the finished signature view: quality bar), `src/styles/tokens.css`, `src/styles/app.css`, `src/components/{Shell,Provenance,Markdown,CiteThis}.tsx`, `src/lib/{channels,urlState}.ts`, `src/data/{load,types}.ts`.

## Data (public/data/*.json, loaded with `useData<T>('name')` from src/data/load.ts)
meta, groups (82 funded parent groups with channels/matrix fields), deals (153 thesis Tier 1 deals, each with optional `retrace`), ownership (edges child→parent with pct/as_of/jurisdiction/offshore + provenance), state (state/DFI equity links), people (3 named PEPs, office + dates), flags (risk flags with quoted definitions), trade (upstream/downstream rows; `result: record|searched_none`), atlas (subsidiary entities by group/country), brands (brand → trademark owner), channels ({records, matrix}), litigation (239 lawsuits with m5_class), coverage ({countries: m0 scores, by_source_type}), findings (15, markdown), cases (6, markdown), courtroom, bodies (96 public bodies with links; `per_group_by_unit` = sums ONLY within one amount_type), countries (keyed by iso3), records (1,422 unified rows; also public/data/records.csv), network ({nodes, links, edge_types}), regulation.
Inspect shapes with `node -e` or python before coding. Every record carries `grade`, `confidence`, `source{label,url,type}`, `retrieved`.

## Hard rules
- **Language lint** (build fails): never write "exposes/exposed", "reveals/revealed", "guilty", "complicit", "corrupt*", "uses forced labour" in site copy (src/ text). Write what records show ("trade records show…", "flagged by [source] for [category]", "held 12% through X, 2021 filing"). A link is not wrongdoing; a PEP link is not evidence of wrongdoing; "not found in the sources searched" ≠ "none".
- **Never add amounts of different `amount_type`s** (no cross-type totals anywhere, not even in tooltips). Cross-channel summaries are channel COUNTS.
- Thesis money is "at least US$6.43bn" (lower bound). The 42.8% conflict-of-interest share always appears with 26.8% (Coca-Cola bottlers graded on own conduct).
- **Colours:** use the channel tokens via `src/lib/channels.ts` / CSS vars only. **Copper (`--ch-thesis`) is reserved for thesis DFI money.** Ownership = `--ownership` (ink). Risk flags = `--risk` (oxblood). Sequential magnitude (heatmap) = one hue light→dark (use `color-mix(in oklab, var(--ink) X%, var(--paper))`). Legends for ≥2 series; direct labels; table view for every chart; hover/focus tooltips; `prefers-reduced-motion` respected; WCAG AA; works at 375 / 768 / 1440 px; dark mode via the existing tokens.
- **Provenance ⓘ** (`<Provenance …/>`) on every number and link shown.
- People: only the 3 PEPs in people.json may be named (with office + dates). Never surface any other person's name.
- Filter state in the URL (`useUrlState`). Links between pages: `/firm/:slug` (groups[].slug), `/body/:slug` (bodies[].slug), `/country/:iso3`, `/case/:slug`, `/network`, `/matrix`, `/records`.
- Do NOT edit files outside your ownership list (you may add new files under your own folder, incl. CSS). If you need a shared change, say so in your final reply. Never run git. Never touch `research/`, `pipeline/`, `public/data/`.

## Verify before you finish
- `npx tsc -p tsconfig.app.json --noEmit` (no errors) and `sh scripts/py.sh pipeline/check.py` (all PASS; the language lint scans src/).
- Build into YOUR OWN out dir and preview on YOUR port (others are building in parallel):
  `npx vite build --outDir .dist-<X>` then `npx vite preview --outDir .dist-<X> --port <PORT> --strictPort &` and screenshot with
  `node scripts/shot.mjs "http://localhost:<PORT>/#/<route>" <scratchpad>/<name>.png 1440 900 light` (also 375 wide, and dark). LOOK at the screenshots (Read tool) and fix label collisions, overflow, empty states. Kill your preview server when done.
- Final reply ≤250 words: what you built (routes/files), any shared change you need, known gaps.
