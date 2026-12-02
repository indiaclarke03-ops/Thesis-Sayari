# M5: the litigants (pilot: Coca-Cola system lawsuits only)

> **Phase 2 update (2 Dec 2026):** this module now covers all 22 Tier A groups (plus all 60 Tier B groups for M1, M3, M4 and M8, and all company litigants for M5). The combined data are in `research/all_*.csv` (M5: `research/m5_litigant_links_all.csv`). The ranked results are in `research/FINDINGS.md`. The pilot text below is kept for the record. Per S007, thesis figures are no longer recomputed.

**Done:** resolved all 13 lawsuits.json rows with parent "Coca-Cola system" and tested paths to the funded borrowers with `find_shortest_path` (3 calls timed out). File: `research/pilot/coca-cola-system-m5m6m7/litigant_links.csv`.
Yıldız, PRAN-RFL, Atlantic Grupa and Maspex have **0** plaintiffs in lawsuits.json; this was confirmed by name search.

**Result: 5 of 13 lawsuits have an equity path to a DFI-funded borrower.**
- **3 direct (grade B):** the plaintiffs are The Coca-Cola Company or The Coca-Cola Export Corporation. These hold equity in funded borrowers:
  - CCHBC (high confidence): 1 hop in Sayari, `beneficial_owner_of`.
  - CCI (medium–high): 20.09%, from KAP.
  - Tonicorp (medium): 50/50 with Arca Continental, from a press release.
- **2 through a shared minority shareholder only** (Yoli and Propimex, both part of Coca-Cola FEMSA; TCCC holds 27.8% and FEMSA controls): grade B, medium confidence. This is not common control.
- **8 share only the "Coca-Cola system" label:** Grupo del Fuerte ×4, Nayar/Grupo Álica ×2, Bepensa ×2. These do not count as links.
- **Timing:** both orders occur. Tonicorp funding (2012, 2015) came before the lawsuits; CCI and CCHBC Egypt funding (2022–24) came after.

**Suggested headline wording:** "3 of 13 Coca-Cola-system lawsuits against food regulation were brought by The Coca-Cola Company or its export arm, which holds equity in bottlers that received public development finance." It must be checked against the definition of the "Y" denominator in Phase 2.
