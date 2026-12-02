# M1: re-tracing borrowers to their real owners (pilot: 5 groups, 42 Tier 1 deals)

> **Phase 2 update (2 Dec 2026):** this module now covers all 22 Tier A groups (plus all 60 Tier B groups for M1, M3, M4 and M8, and all company litigants for M5). The combined data are in `research/all_*.csv` (M5: `research/m5_litigant_links_all.csv`). The ranked results are in `research/FINDINGS.md`. The pilot text below is kept for the record. Per S007, thesis figures are no longer recomputed.


**What was done:** each borrower was matched in Sayari (search, then profile, owners, traversal), checked against lender disclosures and company filings, and its ownership path recorded hop by hop. Files: `research/pilot/<group>/ownership_paths.csv` and `disclosure_retrace.csv`.
**Coverage:** 40 of 42 deals were re-traced at medium or high confidence. Two Yıldız borrowers are unresolved (Ülker Gums, Ülker Biskot). One Tonicorp deal is low confidence.
**Evidence grade:** every link is grade B (S003). No record IDs could be retrieved.

## Before and after, by controlling parent (US$m 2024, thesis Tier 1 amounts unchanged)
| Thesis parent (t1) | Controlling parent found by re-tracing | US$m | Deals |
|---|---|---|---|
| Coca-Cola system (1,027.7) | AG Anadolu Grubu Holding (Türkiye), via CCI | 642.3 | 8 |
| | MCS Holding (Mongolia), 100%; no Coca-Cola equity | 148.5 | 4 |
| | Coca-Cola HBC AG (Switzerland); TCCC is a ~21% minority holder | 87.6 | 1 |
| | Cobega ~70% / TCCC ~30% (Equatorial Coca-Cola Bottling) | 57.4 | 1 |
| | Arca Continental + TCCC, 50/50 (Tonicorp, 2015) | 51.6 | 1 |
| | Tonicorp's pre-acquisition Ecuadorian owners (2012 deal predates Arca/TCCC, April 2014) | 40.4 | 1 |
| Yıldiz (681.5) | Yıldız Holding (unchanged); 67.2 unresolved | 614.3 | 8 |
| PRAN-RFL (382.3) | PRAN-RFL family group (unchanged; no holding company) | 382.3 | 5 |
| Atlantic Grupa (293.1) | Founder's holding company, Myberg d.o.o. (50.20%) | 293.1 | 7 |
| Maspex (272.9) | GMW Partners Sp. z o.o. (12 private individuals) | 272.9 | 4 |

**Key result:** on a controlling-equity basis, at most US$51.6m of the US$1,027.7m booked to the "Coca-Cola system" went to an entity in which a global top-30 company (TCCC) holds joint control. Another US$145.0m went to entities where TCCC holds a minority stake: CCHBC Egypt (87.6) and Equatorial Coca-Cola (57.4). Most of the money (642.3) sits under a Turkish family conglomerate, and 148.5 under a Mongolian group with no Coca-Cola equity at all. "Coca-Cola system" remains valid as a franchise label (S004).

**The full disclosure-gap recompute (22% top-30 share; ratio of 6.95 to 1) is not yet possible:** the global top-30 list is not among the sanitised inputs (Q004).

## Offshore layers
3 of 42 deals have a hop through a holding jurisdiction on the list:
- Coca-Cola HBC AG, Switzerland: Egypt deal.
- Kar-Tess Holding, Luxembourg (23.42% of CCHBC AG): Egypt deal.
- GMW 3S SCSp, Luxembourg: partner in the 2019 Maspex borrower, Feb 2017 to Jun 2020.

Offshore and free-zone vehicles also appear **below** borrowers: a Cayman vehicle and pladis Gulf FZE under Ülker. The pilot finds offshore layering is rare **above** these borrowers. Describe this; don't judge it.

## Borrower vs operator
Operating company: 29 of 42 deals. Holding company: 8 (Atlantic Grupa d.d. ×3, Maspex Holding ×2, Holding Tonicorp ×2, Equatorial Coca-Cola ×1). Unknown: 5.

**Caveats:**
- TCCC's 20.09% stake in CCI is missing from Sayari's graph; it comes from KAP and company reports.
- The Anadolu Efes → AG Anadolu Grubu hop also comes from company reports.
- The UK registry shows pladis Foods Ltd owned by UMV Global Food Investments Ltd, not directly by Yıldız Holding (Q-yildiz).
