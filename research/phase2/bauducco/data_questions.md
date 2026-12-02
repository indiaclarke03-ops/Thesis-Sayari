# Data questions: Pandurata (Bauducco)

1. **Earlier IFC loans.** The IFC Brazil CPE (FY2004–11) lists IFC projects 25765 "Bauducco I" (FY2007) and 27783 "Bauducco NE" (FY2009) to Pandurata Alimentos. They fall before the 2010 thesis window, so no change is needed. Record them for context only.
2. **firms.json trade_assoc = "No evidence found".** ABIMAPI's website lists Bauducco among its associados (grade B). ABIMAPI is a plaintiff in lawsuits.json (id 2). Thesis input left unchanged.
3. **Related US entities.** Bauducco Foods Inc (FL) is the largest buyer of exports. Sayari has no equity data on it, so "subsidiary" is a name-based inference (medium). Should US-side Florida/Delaware filings be pursued?
4. **Date filters in trade facets.** search_trade_facets ignored `date_from` (same 595 total). The Colombia rows after the Nov 2023 UPF tax therefore cannot be counted separately.
5. **BNDES.** The BNDES transparency portal cannot be read via Tavily. A TRF3 e-journal lists Pandurata Alimentos and BNDES as parties in a federal appeal. Its nature is unverified, and it may be unrelated to financing. Manual check suggested.
6. **Sayari regulatory_action hits.** Facets on "Bauducco" show 2 regulatory_action entities among 644 name hits (Italian, French and Argentine namesakes dominate). They are not linked to the group and are not used.
