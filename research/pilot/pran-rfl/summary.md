# PRAN-RFL Group — pilot summary (slug `pran-rfl`)

Run 2026-12-02. Modules M1, M3, M4, M5, M6, M7, M8. **Sayari calls: 40** (M0/coverage 3, M1 13, M3 1, M6 6, M7 10, M8/M4 7). Tavily calls: 7. All calls are in `call_log.csv`. Raw transcriptions are in `research/private/pilot/pran-rfl/raw.md`.

## Coverage: what Sayari can and cannot see for Bangladesh
- `lookup_data_sources(BGD)` returns one source: "Bangladesh Imports & Exports (Jan 2023 – Present)" (bills of lading). Sayari has no Bangladesh corporate registry (RJSC), no BGD PEP source and no BGD enforcement source. `get_investigation_guidance` has no Bangladesh-specific entries.
- So every PRAN borrower node is a trade-derived company node, with a TIN/BIN and plant address but no shareholder, director or % edges. `find_beneficial_owners` returned 0. Ownership can only come from the lender's own disclosure.
- The only registry-backed PRAN node is PRAN Beverages (India) Pvt Ltd (India MCA: 6 directors, counted). It has no shareholder edge.
- Trade coverage is strong: BGD bills of lading plus importing-country customs data (MYS, GBR, AUS, USA, IND and others), 2015–2026.

## M1 — re-trace (5 thesis deals)
- **The "four companies" in IFC-47376** (IFC SII/ESRS): Pran Dairy Ltd and Habiganj Agro Ltd are the borrowers; Pran Agro Ltd and Mymensingh Agro Ltd are corporate guarantors. Use of proceeds: imported flour, sugar, milk powder, vegetable fat, resin and packaging. [B, high]
- **IFC 40929 text:** "There is no formal holding company structure at PRAN." The sponsors and shareholders are the founder's family members: 3 people in 2011 and 2020, 2 people in 2024 and 2026 (counted, not named). [B, high]
- All borrowers are operating companies. There is no offshore hop. Retraced parent = thesis parent (5/5). PRAN is not on the global top-30.
- **New compared with the thesis:**
  - Habiganj Agro Ltd is a borrower.
  - The 31829 borrower is probably Natore Agro Ltd.
  - The main 40929 capex borrower is PRAN Agro Business Ltd.

  See data_questions Q2–Q4.

## M3 — state
No state body was found as a shareholder of any borrower in the sources searched. `soe_adjacent` (PAL, PDL) and `export_to_soe` (PDL) are trade adjacencies, not equity. Upstream, palm-oil supplier Delima Oil Products is flagged `owned_by_soe`.

## M4 — PEPs
None found in the sources searched:
- `check_watchlist` found zero PEPs for PAL, MAL and HAL (depth 2) and PDL (depth 1).
- Tavily found no political office held by any family member.
- Sayari holds no BGD PEP data, so this is weak negative evidence.

The late founder was a retired army Major General (service dates not retrieved). He is not named; the lead should decide.

## M5 — litigants
`lawsuits.json` has no PRAN/RFL plaintiff and no Bangladesh case. Confirmed.

## M6 — upstream (BGD bills of lading; receiver matched by fuzzy name "Pran", group-level)
- **Palm oil (1511):** 59 suppliers. All top 10 are Malaysian refiners, and all are flagged by Sayari for `exports_eudr_shipment_palm_oil`, `exports_ilab_child_labor` and `exports_ilab_forced_labor`.
  - They include FGV IFFCO, Cargill Palm Products, KL Kepong Edible Oils, Unitata, Delima (SOE-owned) and Palmtop (also a direct PDL supplier).
  - Latest shipments: 2025–2026. [B, high]
- **Sugar (1701):** 66 suppliers, led by Indian refiners (Shri Dutt 134, Shree Renuka 133, Parry 74 shipments), flagged for `exports_ilab_child_labor` (some also for forced labour). [B, high]
- **Milk powder (0402):** 102 suppliers (DK, MYS, POL, LTU, UKR, DEU). No dairy-specific labour flag.
- **Soybean oil (1507) and wheat flour (1101):** searched, not found in the sources searched.

## M7 — downstream (the strongest module)
IFC's own pages say PRAN "exports to 134 countries" (2020) and "to 145 countries" (2024). Trade records show:

| Entity | Export shipments, top arrival countries | Share to countries with a Binding measure in regulation.json |
|---|---|---|
| Pran Agro | 22,191 (2019-10 to 2026-10), top 25 countries | 88% |
| Mymensingh Agro | 4,549 (2015-09 to 2026-10), top 25 countries | 84% |
| Pran Dairy | 14,662, top 14 countries | 84% |
| Habiganj Agro | 20,105 (upper bound, fuzzy match), top 30 countries | 90% |

- The products are UPF-type: sugary/flavoured drinks (2202), juice drinks (2009), biscuits and wafers (1905), confectionery (1704), noodles (1902), cereals and snacks (1904, 2008).
- The top arrival countries are IND, SAU, GBR, MYS, AUS, USA, PHL, OMN and ARE. Most have a sugary-drink tax in regulation.json.
- The largest consignees are UAE free-zone entities: Overseas Trading FZC (about 36k shipments) and Emerging World FZC. Their affiliation to PRAN is not established in Sayari. The next largest is the Indian affiliate PRAN Beverages (India).
- The IFC-47376 disclosure itself expects the loan to "increase exports". [B, high]

## M8 — integrity
- Pran Dairy Ltd carries a Sayari `regulatory_action` flag. The source is not exposed, so it is grade B and not usable as a headline. A possible match is a New Age headline about a fine over an unauthorised electrolyte drink (grade C).
- No World Bank, EBRD or IDB debarment flag on any borrower node.
- 130 sanctioned-party hits, all 2 hops away through shared suppliers. None are attributable to PRAN.

## Strongest findings
1. The IFC-43681 amount may be overstated about 9×: the disclosure text gives a US$25m A loan, the product-line table gives Loan 225.1, and the thesis has 269.2 (data_questions Q1). [B, high — verify]
2. Over 84% of the export shipments that trade records show from the four IFC-financed companies go to countries with Binding UPF measures. IFC frames this lending as supporting exports. [B, high]
3. Palm-oil inputs come from Malaysian refiners, all flagged by Sayari for EUDR palm risk and ILAB child and forced labour. This is relevant to the 47376 use of proceeds ("vegetable fat"). [B, high]
4. There is no holding company: ownership is direct family control, visible only in the lender disclosure and invisible to Sayari. [B, high]
5. Pran Dairy Ltd has a Sayari regulatory_action flag with no source. [B, medium]

**Strong modules:** M7 and M6.
**Weak modules:** M1 (ownership from the lender disclosure only), M3, M4 and M8 (no BGD registry, PEP or enforcement data).
**Null:** M5.

## Caveats
- Trade hops cannot reach grade A: `get_record` rejects shipment IDs, and trade edges expose no record_id.
- Group-level receiver matching in M6 does not split purchases by plant.
- The Habiganj Agro counts include fuzzy-match noise.
- The shipment counts are facet buckets for each shipper (all HS codes combined), not values.
- "N" for binding regulation means no Binding row for that country in regulation.json.
