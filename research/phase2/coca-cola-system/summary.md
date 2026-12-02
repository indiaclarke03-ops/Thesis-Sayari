# Phase 2 — Coca-Cola system (CCI / AG Anadolu, MCS, Tonicorp)

Run 2026-12-02. 8 Sayari calls, 10 Tavily calls (call_log.csv). Sayari IDs only in `research/private/ids/coca-cola-system.csv`.

## Now grade A (upgrades.csv)
- CCI shareholders 40.12% Anadolu Efes / 20.09% TCCEC / 10.14% Efpa / 29.65% float, and the control chain CCI → Anadolu Efes → AG Anadolu Grubu Holding (CCI 2024 IAR; CCI Q1 2025 FS).
- Anadolu Efes 43.05% AG Anadolu Grubu Holding, 24.00% AB InBev Harmony (KAP filing, 31 Mar 2026).
- CCBPL: CCI holds 99.34% **through CCI International Holland B.V. (NLD)** after buying 49.67% from TCCC's Atlantic Industries, completed Nov 2023 (Anadolu Efes 2024 IAR). So at the 2016 and 2022 IFC deals CCI and TCCC each held about half. The CCBPL path has an NLD holding hop.
- MCS Coca-Cola owned by MCS Holding, "fully Mongolian-owned" (EBRD 2015 release); FMO also lent (USD 18.40m).
- Tonicorp: Arca + TCCC majority, equal partners, 15 Apr 2014 (Arca release) — after IFC-31439 (2012).
- BIESS (Ecuador's state social-security bank) holds Tonicorp shares worth USD 34.16m at end-2025 (BIESS 2025 report). % not found.
- Caretaker Finance Minister office dates, Syed Babar Ali, 23 Jul–19 Oct 1993 (Cabinet Division record). His CCBPL directorship remains grade B.

## M2 atlas (atlas_entities.csv)
- CCI subtree: 22 controlled legal entities (high/medium) in 13 countries: TUR 4, IRQ 3, UZB 3, TKM 2, NLD 2, KGZ, AZE, JOR, BGD, PAK, KAZ, TJK, SYR 1 each (Syria = 50% JV). Sayari tags KAP nodes TUR; countries taken from entity names.
- AG Anadolu Grubu Holding: first 50 downstream rows only (more available); mostly automotive, energy, retail, stationery, plus Anadolu Efes beer entities (RUS, UKR, IRQ, NLD) reached through possibly_same_as (low).
- Counts are legal entities, not market share; duplicates of one company can appear as separate nodes.

## Brands
Neither CCI node owns a trademark in Sayari's IP sources; CCI bottles TCCC's franchised brands. Damla, Cappy, Toni: not found in the sources searched.

## Data-question check
Sayari's CCBPL `subsidiary_of` TCCC edge (no %, no date) is consistent with the pre-Nov-2023 50/50 position, not an error. See data_questions.md.
