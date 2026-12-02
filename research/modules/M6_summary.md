# M6: upstream inputs (pilot)

> **Phase 2 update (2 Dec 2026):** this module now covers all 22 Tier A groups (plus all 60 Tier B groups for M1, M3, M4 and M8, and all company litigants for M5). The combined data are in `research/all_*.csv` (M5: `research/m5_litigant_links_all.csv`). The ranked results are in `research/FINDINGS.md`. The pilot text below is kept for the record. Per S007, thesis figures are no longer recomputed.

**Coverage is the main constraint:**
- Bangladesh trade data runs from 2023; Poland's is sea-only; Croatia's is waterborne-only; Türkiye's runs 2019 to Sep 2024.
- There is no attributable trade data for Mongolia, Turkmenistan or Tajikistan.
- Shipper and receiver name filters are unreliable (S005).

**Findings (trade records show…; grade B unless stated):**
- **PRAN-RFL:**
  - All top 10 of its 59 palm-oil suppliers are Malaysian refiners. Sayari flags every one for EUDR palm-oil risk and for US Department of Labor (ILAB) child and forced labour.
  - Indian sugar suppliers carry ILAB flags.
  - IFC-47376 finances imported vegetable fat and sugar. This is the strongest M6 case (high confidence).
- **Ülker:** 2 of its 18 direct suppliers, Ecom Agrotrade and Arasco Food, are flagged for EUDR cocoa (Arasco also for palm oil) and for ILAB.
  - Ülker itself carries an ILAB child-labour flag.
  - The funded Kazakhstan unit is flagged for direct trade with a Xinjiang-based entity (medium confidence).
- **Coca-Cola bottlers:**
  - CCBPL: closures from Bericap (flagged ILAB at network level); sugars (HS 1702.90) from China.
  - CCI: preforms (HS 3923) from Scholle, Can-Pack and Affaba & Ferrari; glucose from ADM Razgard.
  - No direct forced-labour-origin flag was found on an input shipment.
- **Maspex:** tomato paste from Portugal, with no China-origin paste found; coffee extract from ILAB-flagged suppliers (grade B/C).
- **Atlantic Grupa:** only one cocoa-butter row (Altınmarka, 2020–21; supplier flagged ILAB).

**Rule:** a supplier flag describes the supplier's wider trade, not the funded firm's inputs. Every flag definition is quoted in `flags.csv`.
