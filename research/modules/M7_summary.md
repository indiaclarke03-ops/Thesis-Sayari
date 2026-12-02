# M7: where funded production goes (pilot)

> **Phase 2 update (2 Dec 2026):** this module now covers all 22 Tier A groups (plus all 60 Tier B groups for M1, M3, M4 and M8, and all company litigants for M5). The combined data are in `research/all_*.csv` (M5: `research/m5_litigant_links_all.csv`). The ranked results are in `research/FINDINGS.md`. The pilot text below is kept for the record. Per S007, thesis figures are no longer recomputed.

**Findings (trade records show…)**
- **PRAN-RFL (grade B, high confidence):**
  - 84–90% of export shipments from 4 funded PRAN entities (2023 onward) went to countries with a binding UPF measure in regulation.json.
  - Products: sugary drinks (2202), juice drinks (2009), biscuits (1905), confectionery (1704), noodles (1902).
  - Destinations: India, Saudi Arabia, UK, Malaysia, Australia, USA, Philippines.
  - IFC's own 47376 disclosure says the loan helps the borrowers "increase exports". This is the strongest test of "food security" financing versus export capacity.
- **Atlantic Grupa (grade B, medium–high):**
  - Atlantic Štark made 86 shipments to Russia, Feb 2022 to Nov 2024, mostly chocolate (HS 1806).
  - Atlantic Droga Kolinska made 1,553 shipments to a Russian group distributor, the latest in Mar 2025.
- **CCI (grade B):** HS 2202 shipments to its own bottlers in Kazakhstan (22) and Turkmenistan (12). The Turkmenistan bottler is itself EBRD-funded, so one funded plant supplies another.
- **Ülker (grade C):** about 74% of biscuit rows and 75% of chocolate rows among the top 20 destinations went to countries with binding regulation; for HS 1704, 23%. The shipper filter was not tied to the borrower, so this is grade C.
- **Maspex (grade B, medium):** HS 2202/2009 to Ukraine, Russia, the UK, Moldova and the US. Post-2022 rows to Russia were shipped by a Lithuanian third-party trader.

**Caveat:** "binding" means any `strength == "Binding"` row in regulation.json for that country. Phase 2 should restrict this to UPF-relevant domains and to measures in force at the shipment date.
