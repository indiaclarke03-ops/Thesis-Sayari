# Research log

Judgement calls, numbered S001, S002… Same style as the thesis decision log: what was decided, why, and what it affects.

## S001 — How raw Sayari responses are stored (2026-12-02)
The agent receives Sayari MCP responses in conversation, not as files. "Raw" responses are therefore saved to `research/private/` as faithful transcriptions of the fields used (IDs, names, relationships, %, dates, record IDs, flags), one file per module/group. Nothing under `research/private/` is committed (git-ignored before the first commit).

## S002 — Workspace (2026-12-02)
Repo cloned to `~/Desktop/Thesis-Sayari/` per the build prompt. The prompt file itself lives at `~/Thesis-Sayari/` (inside the home-directory git repo); it is read from there and not copied into this public repo.

## S003 — Grade A is not reachable through Sayari MCP as connected (2026-12-02)
`get_record` requires a record ID of the form `source/hash`. No tool output seen in the pilot (search, profile, summary, traversal in `full` mode, trade tools) exposes record IDs. All six pilot agents and the lead hit this. Consequence: every Sayari-derived finding is at most grade B. **Decision needed from the author** (see DATA_QUESTIONS Q002). Interim rule: Sayari links are graded B; a fact is graded A only if the primary document itself was retrieved from the official publisher (registry, stock-exchange disclosure, lender disclosure page) and its URL and retrieval date are recorded.

## S004 — "System" label vs equity (2026-12-02)
Following build prompt §4: each Coca-Cola deal keeps the thesis label "Coca-Cola system" and also records its controlling-equity parent. Controlling parent means the largest holder with control: AG Anadolu for CCI and its subsidiaries; MCS Holding; CCHBC AG; Cobega; Arca + TCCC jointly. All money comparisons show both views.

## S005 — Trade-search name filters are unreliable (2026-12-02)
In several pilot groups, `shipper_name`/`receiver_name` filters were loosely applied or ignored, and OR syntax returned nothing. M6/M7 rows are graded B only where the counterparty entity was matched by entity ID; free-text matches are C. In Phase 2, prefer `traverse_network` with ships_to/receives_from from the matched entity ID.

## S006 — Pilot run as parallel agents (2026-12-02)
The pilot was split into 6 research agents (Coca-Cola as two), sharing `research/pilot/AGENT_BRIEF.md`. Each logged its own calls, and the logs were merged to `research/pilot/pilot_call_log_merged.csv`. Agents could not write `.md` files in some cases; the lead saved those from their reports.

## S007 — Author decisions after the pilot (2026-12-02)
1. **Purpose:** the thesis is finished. This project shows what Sayari adds that the thesis could not see; it does not recompute or correct thesis figures. Thesis amounts are used exactly as given, including IFC-43681. Possible thesis-data issues are logged in DATA_QUESTIONS for the record only.
2. **Grade A:** a primary document retrieved from its official publisher (KAP, KRS, Companies House, lender disclosure, annual report, court record), found directly or via Tavily, makes a finding grade A. Record `source_url` and `retrieved_date`.
3. **COI pairing:** 42.8% with 26.8%.
4. **Publishing:** pushing to GitHub is allowed. The lead judges where a name or ID goes too far. Working rule: private individuals are never named anywhere in the repo. Sayari entity and record IDs live only in `research/private/ids/` (git-ignored). Company registry numbers may appear in research files.

## S008 — One M5 classification across all litigant files (2026-12-02)
`pipeline/merge_m5.py` merges every `litigant_links.csv` into one row per lawsuit and assigns one class to each:
- **C1_common_control:** the litigant's controlling parent also controls, or jointly controls, a thesis Tier 1 borrower. Tier 1 here includes the thesis's two supply-chain Tier 1 deals, IFC-48820 (PepsiCo) and IDBI-12886-01 (Sigma).
- **C2:** shared or minority shareholder only.
- **C3:** joint-venture partner.
- **C4:** non-Tier-1 DFI deal or historic link only.
- **C5:** unconfirmed.
- **label_only:** shares only a franchise label.

Only C1 counts in the headline. The denominator is lawsuits with a named company plaintiff (140 = 188 company rows − 48 "Unknown").

## S009 — Firm × channel matrix overrides (2026-12-02)
`pipeline/channel_matrix.py` derives channels from `all_channel_records.csv`, `all_state_links.csv` and the M5 C1 links. Seven cells are hand-corrected where free-text rows misclassify; the reason for each is in the script's `OVERRIDES` table. The matrix shows channel counts only, never a dollar sum.

## S010 — ID-guard false positive repaired (2026-12-02)
`strip_ids.py` redacted the 22-character filename of the Cultiba FY21 fact sheet inside a source URL, which looks like a Sayari ID. The URL was recovered through Tavily and restored. The guard now skips any token inside an `http(s)://` URL.

## S011 — Public data build conventions (2026-12-02)
`pipeline/build_public_data.py`:
- Publishes only rows with grade A/B and confidence high/medium.
- Never publishes free-text research `notes`; curated fields only.
- Trade rows have no match-confidence column. Grade B rows count as medium, because S005 means they were matched by entity ID. Grade C rows are dropped.
- "Searched, none found" trade rows are kept with `result: "searched_none"`, so the site can show "searched-none" honestly.
- While `PUBLISH_SAYARI_DETAIL` is false, Sayari-sourced rows carry a generic label ("Sayari, <source type>, <country>, <year>"), never IDs, URLs or document names.
- Private individuals become counts.
- PEPs are named only when the record has both the office and its dates.

`pipeline/check.py` runs the six section-6 checks:
- The people check uses a deny-list built from `research/private/` and writes a name-shape review file there for manual review. The first review (2026-12-02) found no private individuals.
- `pipeline/test_check.py` plants one violation per check (15 cases) and confirms each one fails.

## S012 — Phase 4 design decisions (2026-12-02)
- **Channel palette.** Each channel has one hue, used the same way on every page. The palette was validated with the dataviz validator against paper (#F7F5F1, light) and navy (#0B1426, dark); all hard checks pass in both modes.
  - Order: copper (thesis DFI money, reserved), blue (litigation), teal (sovereign or public pension fund), violet (state equity), ochre (subsidy or tax incentive), magenta (procurement), green (other DFI or ECA), sky (DFI as shareholder).
  - Ink is used for ownership and control paths; oxblood for risk flags only.
  - Light-mode ochre and sky fall below 3:1 on paper, so each view carries direct labels and a table view.
- **Bank-to-courtroom view.** Built from `public/data/courtroom.json`. The parent → funded-deal relations are curated in `FUNDED_LINKS` in `build_public_data.py`, from S008 and the M1 upgrades: control, joint control or minority.
  - Only class C1 is counted.
  - C2, C3 and label-only links appear behind a toggle, are labelled "not counted", and are drawn dashed and muted.
  - IFC-31439 (Tonicorp 2012) is excluded from the TCCC/Arca link, because it predates their April 2014 purchase.
