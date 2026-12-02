# Data questions — Coca-Cola system, M5/M6/M7 pilot (2026-12-02)

Neither the thesis input nor Sayari has been changed. Items for the author to decide.

1. **Tonicorp 2012 deal predates Coca-Cola system ownership.** `deals.json` IFC-31439 (Holding Tonicorp, 2012, t1 40.38) is assigned to parent "Coca-Cola system". Secondary sources (Arca Continental press release; El Telégrafo; Ecuavisa 22 Aug 2013) say Arca Continental and The Coca-Cola Company bought 87% of Tonicorp in 2013–14. At the 2012 commitment, Tonicorp seems to have been an independent Ecuadorian dairy group. Sayari's Holding Tonicorp node lists only private individuals as owners, with no corporate parent. Should the 2012 deal stay in the group total?
2. **Missing iso3 in deals.json.** IFC-47931 (Coca-Cola Icecek, 2024, 250.0) and IFC-46396 (Equatorial Coca Cola Bottling Co SL, 2022, 57.356) have `iso3 = None`.
3. **CCBPL ownership.** Sayari has a `subsidiary_of` THE COCA-COLA COMPANY edge on CCBPL, with no date or percentage. Secondary sources (doviz.com, citing CCI disclosures) say CCI bought 49.67% in 2022 and now holds 99.34%. The Sayari edge may be historical. Thesis parent "Coca-Cola system" is unaffected, but the actual equity owner of the 2022/2023 IFC borrower is CCI, and through it Anadolu Group.
4. **TCCC stake in CCI is missing from the Sayari graph.** KAP lists The Coca-Cola Export Corporation at 20.09%, but `find_beneficial_owners` on CCI returns only Anadolu Efes, and the TCCC→CCI shortest path is a trade edge (`ships_to`). The equity link therefore rests on secondary evidence (grade B).
5. **Borrower name vs Sayari node.** EBRD-N0610 names "Coca-Cola HBC Egypt". The pilot used the parent Coca-Cola HBC AG node, because the Egyptian entity was not resolved within budget.
6. **Lawsuit row 9 plaintiff spelling.** It reads "S.R.L. de C.V."; rows 11 and 210 read "S. de R.L. de C.V." for what looks like the same entity. This is a cosmetic difference.
