# Pilot — Yıldız Holding (Ülker/pladis) — slug `yildiz`

Run 2026-12-02. Modules: M1, M3, M4, M5, M6, M7, M8. **42 Sayari calls + 1 Tavily call** (see `call_log.csv`). Raw transcriptions: `research/private/pilot/yildiz/raw.md`.

## What was done
- M1: resolved the six Ülker Bisküvi Sanayi A.Ş. deals (EBRD-N0342, N0483, N0606, N0663, N0719; IFC-48028) to one listed operating company (match is high: TUR tax ID + LEI + ticker XIST:ULKER). I traced ownership through `find_beneficial_owners`, profiles and the UK registry/PSC, then cross-checked against Ülker's own filings (web).
- I resolved EBRD-N0297 "Ulker Kazakhstan" to ТОО «Хамле Компани ЛТД», which trade records label "PLADIS KAZAKHSTAN" (KAZ BIN). Match is medium. I resolved EBRD-N0343 to Ülker Çikolata Sanayi A.Ş. (medium). EBRD-N0341 "Biskot" (low, trade-name nodes only) and EBRD-N0045 "Ulker Gums" (searched, not found in the sources searched) are unresolved.
- M3, M4 and M8: ran `check_watchlist` (default and pep=true) on Ülker Bisküvi and Yıldız Holding, plus a shareholder traverse of pladis Arabia (SAU). I looked up flag definitions with `lookup_risk_factors`.
- M5: searched every `lawsuits.json` plaintiff for Ülker / pladis / Yıldız / Godiva / McVitie's / United Biscuits / Biskot / Şok. **0 matches.** This agrees with the thesis (n_lawsuits = 0). The lawsuits are in MEX, COL, BRA, USA, IND and GBR (Kellogg). Searched, not found in the sources searched.
- M6: ran `get_upstream_supply_chain` with a product filter (1801–1805, 1511, 1513, 1701, 1101). I tried to confirm at shipment level, but the name filters on search_shipments, search_suppliers and search_trade_facets were not applied (results were for other Turkish buyers), so I discarded those results.
- M7: ran `traverse_network` on ships_to, and ran trade facets on keyword "ULKER" for HS 1905, 1806 and 1704 departing TUR, joined to the countries in `regulation.json` with strength == "Binding".

## Coverage
- **Shareholders with %:** Türkiye, from the KAP Public Disclosure Platform in Sayari (pladis Foods Ltd 47.23%). The UK registry has shareholders and PSC (Pladis Foods Ltd, Sabourne, UMV). Sayari has **no shareholders for Yıldız Holding A.Ş.**, which is expected because Türkiye has no public UBO register. Kazakhstan: entity and BIN only, and the ownership link is "possibly_same_as" only.
- **No `record_id` fields are exposed** by any MCP tool output (profiles, traversals full/export, paths). So `get_record` could not be used and **nothing here is grade A**. The best grade is B.
- Trade: TUR, LBN, UZB, KAZ, USA and GBR corridors appear well covered. Shipper and receiver name filters are unreliable, so the export data is brand-level (keyword), not entity-level.

## Strongest findings
1. **Ownership path (grade B, confidence high).** The borrower Ülker Bisküvi Sanayi A.Ş. is a listed **operating** company, not a holding borrower. The KAP record in Sayari shows pladis Foods Limited (UK) holding **47.23%** of it. Ülker's own reports show 51.00% in 2017–2020, falling to 47.23% after the capital increase (2024–25), with 52.77% "Other". The same reports state that pladis Foods Ltd is "a subsidiary of Yıldız Holding A.Ş. with a share of 100%" and that Yıldız is "managed by [founding] family". The thesis parent is confirmed. **No hop through an M1 holding jurisdiction** sits on the borrower→parent path: the hops are TUR→GBR→TUR.
2. **UK registry differs from the company filing (grade B, confidence medium).** UK records show Pladis Foods Ltd (09295357, formerly UMV Developments) held 100% by **UMV Global Food Investments Ltd**. Its PSC is **1 private individual** (a family member), listed with the "right to appoint and remove directors". Sayari has no owner above UMV and no link from UMV to Yıldız Holding. See data_questions.md.
3. **Offshore layers sit below the borrower, not above it (grade B; Ülker ownership: high; Cayman holder: low).** Ülker holds 55% of pladis Arabia (Food Manufacturers Co., Jeddah). Separately, a Cayman vehicle, Seaborn Investments Ltd (flag: eu_high_risk_third), is recorded with 55% of the same company. Ülker also holds 100% of pladis Gulf FZE, a free-zone company. Sayari flags pladis Arabia `soe_adjacent`, defined as "1 hop away from an SOE, all relationship types". That is adjacency, **not** state ownership: its other shareholders are private Saudi parties.
4. **Upstream (grade B, confidence medium; product attribution per supplier not returned).** The product-filtered supply-chain tool returns 18 direct suppliers to Ülker Bisküvi. They include ECOM Agrotrade and Arasco Food B.V., flagged by Sayari for `exports_eudr_shipment_cocoa` and ILAB child/forced labour, and Arasco also for EUDR palm oil. Russian and Ukrainian grain traders also appear. Ülker Bisküvi itself is flagged `exports_ilab_child_labor`, and the funded Kazakhstan subsidiary is flagged `forced_labor_xinjiang_origin_direct` (tier-1 trade, last 730 days).
5. **Exports (grade C, confidence low; brand-level).** Trade records show shipments of "ULKER"-described products departing Türkiye between 2019-01 and 2026-08. In the top 20 arrival buckets, **74% of HS 1905 rows and 75% of HS 1806 rows** went to countries with binding regulation (LBN, GBR, USA, CYP, IRN, KOR, RUS, CAN, CHE, BEL, DEU, ISR…). For HS 1704 it was 23%, because Uzbekistan dominates and has no binding regulation in our list. Sayari also records intra-group sales from the Türkiye plant to the EBRD-funded Kazakhstan subsidiary and to United Biscuits UK/France.

## Negative and empty results (not found in the sources searched)
- M3: no state, sovereign (including Gulf) or public-pension shareholder of Ülker, Yıldız or the pladis entities checked. The 52.77% free float is not itemised. The two-hands test found no EBRD/IFC shareholder-government body holding equity.
- M4: no PEP among the officers or shareholders of Ülker or Yıldız (pep=true, depth 2). Every PEP hit came through third-party suppliers' owners. Private individuals are counted, not named, in pep_links.csv.
- M8: no World Bank, EBRD or IDB debarment flag, and no regulatory_action on the borrower or the parent. A `regulatory_action` flag sits on group subsidiary United Biscuits UK Ltd; the underlying action was **not retrieved**. Default watchlist hits were 2–3 hop trade counterparties (sanctioned Russian entities via suppliers). They are not attributed.

## Calls per module
M1: 19 (incl. 1 Tavily) · M3: 2 · M4: 2 · M5: 0 (local JSON) · M6: 6 · M7: 5 · M8: 4 + 1 risk-factor lookup.

## Module strength
Strong: M1 (KAP and UK PSC). Medium: M8, M3 (negative results). Weak: M6 and M7, because name filters fail and records are not attributed per supplier or per HS; brand-keyword data is not borrower-level. M4: no Turkish PEP hits; the Turkish PEP source was not separately confirmed with lookup_data_sources.

## Caveats
A link is not wrongdoing. Flags are "flagged by Sayari for [category]". Supply-chain rows mean "trade records show". Shareholding counts for the KAP and UK nodes are not merged in Sayari (entity fragmentation). Yıldız is the group excluded in the thesis 32.2% COI figure; always pair it with 42.8%.
