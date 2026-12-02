# M8: integrity screen (pilot)

> **Phase 2 update (2 Dec 2026):** this module now covers all 22 Tier A groups (plus all 60 Tier B groups for M1, M3, M4 and M8, and all company litigants for M5). The combined data are in `research/all_*.csv` (M5: `research/m5_litigant_links_all.csv`). The ranked results are in `research/FINDINGS.md`. The pilot text below is kept for the record. Per S007, thesis figures are no longer recomputed.

**Not found in the sources searched:** any current or former World Bank, EBRD or IDB debarment flag on any matched entity in the 5 groups.

**Flags found (definitions quoted in each group's `flags.csv`):**
- **Maspex Olympos Kft. (Hungary, subsidiary):** `regulatory_action`. The Hungarian competition authority (GVH) fined it HUF 335.95m on 5 Jun 2026 for resale price maintenance, in a settlement. Grade B, high confidence. This is a subsidiary-level flag, not attributed to the group.
  - Sayari's "financial crime" label on the same entity probably mislabels this administrative fine (grade C).
- **United Biscuits (UK):** `regulatory_action`. The action itself was not retrieved; to follow up.
- **Pran Dairy:** `regulatory_action`, with no visible source (medium confidence).
- **TCCC:** `regulatory_action` flags sit on a node that Sayari has merged with other companies, so they are not attributed to any borrower.
- **Country context:** `basel_aml` and `cpi_score` appear on every entity and are country-level, not firm-level.
