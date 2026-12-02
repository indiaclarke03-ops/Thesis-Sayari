# M5, company litigants part B: summary (2026-12-02)

**Scope.** This part covers 132 `lawsuits.json` rows with `plaintiff_type == "Company"`:
- 125 Mexico rows whose plaintiff string starts F–Z or with a non-letter. Rows with parent "Coca-Cola system" are excluded (they were covered in the pilot).
- 7 rows outside Mexico: Colombia 1, India 4, UK 1, Brazil 1.

USA has no company plaintiffs in `lawsuits.json`; all 6 US rows are industry associations. 48 of the Mexico rows record the plaintiff as "Unknown", so they cannot be researched. That leaves 84 rows with a named plaintiff. Splitting multi-company strings gives **78 distinct companies**. Individual (person) plaintiffs were not researched.

**Method.**
- Sayari: entity resolution by registry ID (RFC, CIN, CNPJ, NIT, UK company number), then `find_beneficial_owners`, then `find_shortest_path` to the most plausible funded borrower.
- Primary documents for the key hop, retrieved via Tavily: SEC Exhibit 21, audited financial statements, BMV filing, 20-F, company releases.
- Funded universe: `deals.json` (Tier 1 and, separately, non-Tier-1) plus `firms.json`.
- Sayari IDs are kept only in `research/private/ids/m5-rest.csv`.

**path_type values used:**
- `equity`
- `jv_coinvestment` (the litigant's group and a funded group co-own a joint venture; **not counted**, following the pilot's PetStar treatment)
- `none_found`

Minority or joint-shareholder links are typed `equity` but flagged in the notes.

## Link rate

| | Distinct companies (of 78) | Named lawsuit rows (of 84; all 132 rows in brackets) |
|---|---|---|
| **Equity link to a Tier-1-funded group (high/medium confidence)** | **13** | **19** (19 of 132) |
| – of which the same parent controls both (common control) | 8 | 14 |
| – of which minority or joint shareholder only | 5 | 5 |
| Equity link to a non-Tier-1 DFI borrower only | 2 | 2 |
| JV co-investment only (not counted) | 3 | 0 extra (same row as a non-T1 link) |
| Unconfirmed (low confidence, not counted) | 2 | 5 |
| None found in the sources searched | 58 | 58 |

**By lawsuit country:**
- Mexico: 19 of 77 named rows linked (13 companies).
- India: 0 of 4. Mondelez India is unconfirmed.
- Colombia: 0 of 1.
- Brazil: 0 of 1.
- UK: 0 of 1.
- USA: no company rows.

All counted links are in Mexico.

**Counted links:**
1. **Sigma Alimentos.** Industrias Alimentarias del Sureste (rows 138 and 184) and Sigma Alimentos Centro (row 138) are 100% subsidiaries of Sigma Alimentos, S.A. de C.V. (Sigma audited FS 2022, grade A). Sigma Alimentos, S.A. de C.V. is **itself the IDB Invest borrower** (IDBI-12886-01, 2019, supply-chain Tier 1, US$60.3m). Funding (2019) came **before** the lawsuits (2020, 2021). High confidence.
2. **PepsiCo.** Sabritas (5 rows), Pepsi-Cola Mexicana (3), Fábrica PepsiCo Mexicali (1) and Stokely-Van Camp (1) share PepsiCo Inc. as parent with the IFC borrower Comercializadora PepsiCo México (IFC-48820, 2024, GTSF supply-chain, US$75m). Source: PepsiCo SEC Ex.21, grade A; Stokely is grade B. Funding came **after** all lawsuits (2020–23). Sayari's shortest path Sabritas→borrower is trade-only.
   - Grupo Gepp and Industria de Refrescos (row 56) are linked only through PepsiCo's **20% minority** stake. Cultiba holds 40% and Polmex 40%.
3. **Nestlé México** (row 35, 2020). Nestlé S.A. holds 100% of it and 100% of the funded Nestlé Egypt (EBRD 2014) and Volynholding (EBRD 2023). Timing: both. Grade B (the copy of the Nestlé annual-report subsidiary list read was a mirror).
4. **Bokados: Nacional de Alimentos y Helados** (row 189, 2020). Arca Continental holds 99.99% of it (Arca AR2016, grade A). Arca co-controls IFC-funded Holding Tonicorp with TCCC (IFC 2012, 2015; pilot). Funding came before the suit. **The thesis leaves this row's parent blank, and Sayari's beneficial-owner search returned nothing.**
5. **Jugos del Valle, JDV Kolact and Santa Clara** (rows 37, 92, 7 and 121; 2020). JDV is owned TCCC 50%, Coca-Cola FEMSA 25.61% (28.2% in 2025), Arca 16.45% (Arca/FEMSA 2012 releases; KOF 20-F). Santa Clara came in through JDV in 2012. These are common **joint** shareholders with funded Tonicorp, CCI and CCHBC, not a single common parent. Medium confidence.

**Non-Tier-1:**
- **McCormick de México** (row 6, 2020). It is 50% owned by McCormick & Company Inc. (75% after the 2025 deal; BMV filing, grade A), and McCormick & Company is itself an IFC borrower (IFC-30372, 2019, Tier 2 ingredient processor).
- **Danone de México** (row 220, 2023). Its parent Danone has non-T1 deals: Danone CIS (EBRD 2010) and Al Safi Danone Iraq (IFC 2014).

**JV co-investment (not counted).** Grupo Herdez (Herdez SA de CV, Alimentos del Fuerte, Nutrisa; row 6) is not funded, but:
- It co-owns **Barilla México 50/50 with Barilla**, a funded parent (EIB 2012) (Herdez FS 2025, grade A).
- It co-owns McCormick de México with McCormick & Co.
- Since 31 Aug 2026 its ice-cream business has been a **50% JV with Froneri** (EBRD-funded 2017; Froneri is 50% Nestlé), after the lawsuit.

**Unconfirmed.** Mondelez México (4 rows) and Mondelez India (1 row) link only through Chipita Gıda (IFC 2013, t1 19.4):
- Mondelez bought Chipita Global in Jan 2022, but the Turkish entity's inclusion in that deal is not shown in Sayari.
- The 2013 funding pre-dates Mondelez ownership.
- Ricolino (row 41, 2022) was Grupo Bimbo's at the time of filing (Sayari). Mondelez acquired it from 1 Nov 2022.

## Multinationals: any DFI-funded affiliate in deals.json (Tier 1 or not)

| Group | Funded affiliate in deals.json |
|---|---|
| PepsiCo | Comercializadora PepsiCo México, IFC-48820, 2024 (T1 supply-chain; not among the 82 parents in `firms.json`) |
| Mondelez | None under its own name. Chipita Gıda (IFC-32940, 2013) has been in the group only since 2022, and that inclusion is unconfirmed |
| Kellogg | None (no Tolaram/Multipro either). UK chain: Kellogg UK Holding → Kellogg Group Sàrl → Kellogg Co (Sayari, Companies House) |
| Unilever | None |
| Ferrero | None (Ferrara Candy: none) |
| Nestlé | T1: Nestlé Egypt 2014, Volynholding 2023, Froneri 2017 (50% JV). Non-T1: Nespresso 2016, 2022 |
| Grupo Herdez | None directly. JV partners funded: Barilla (T1), McCormick (non-T1), Froneri (T1, JV from 2026) |
| Sigma Alimentos | IDBI-12886-01, 2019 (T1 supply-chain; not in `firms.json`) |

## Colombia, Brazil, India (path tests)

- **Gaseosas Colombianas** is Postobón's operating company (Organización Ardila Lülle; sold to CBC/Grupo Mariposa in 2025).
  - No equity link to PNS de Colombia was found.
  - Both Sayari path tests failed (HTTP 408 / error).
- **BFFC do Brasil** sits under Brazil Fast Food Corp (Bob's) and private persons (counted, not named).
  - Paths to Wow Nutrition and Pandurata timed out three times.
  - No owner overlap was seen.
- **India.**
  - Dabur→Parag and Zydus Wellness→Parag: 3-hop **trade-only** paths through common buyers.
  - Triguni→Parag: no path found.
  - Zydus Wellness Products is under Zydus Wellness Ltd.

## Industry associations (listed only; membership links grade B at best)

**Plaintiff associations:**
- Brazil: ABIMAPI, Brazilian Association of Radio and Television Broadcasts, ABIA, ABIR, ABICAB, CNTUR, ANIB, ABRESI, ANR, AFREBRAS ×3, SINDMILHO & SOJA, ABF, Sindileite-GO, ABRASEL.
- USA: American Beverage Association (with state beverage associations, CGA, CHCC, Consumer Brands Association, NCSL and others), and the Illinois Retail Merchants Association with grocers.
- Mexico: ConMéxico, CNA, CONCAMIN ×3, Consejo Estatal Agropecuario de Nuevo León, CNIAA/UNC/UNPCA, and one "Unknown".

**Membership checked cheaply:**
- **ConMéxico.** The member list in an undated (~2019) ConMéxico submission to the FAO FSN Forum includes Nestlé México, PepsiCo Alimentos México, Sigma Alimentos Corporativo, Jugos del Valle and Grupo Gepp, which are funded or linked groups. Grade B; membership at the 2020 filing is not verified.
- **ABIMAPI.** Its current (2026) member page lists Bauducco (Pandurata, IFC 2016–25) and Barilla (a funded parent), plus Mondelez and Kellanova. Grade B; membership at the 2011 filing is not verified.
- Other associations were not checked.

## Coverage and caveats

- **Sayari's Mexican registry data (SIGER/DENUE) is fragmented** and rarely shows corporate shareholders:
  - Every Mexican equity link above rests on company filings, not Sayari.
  - Sayari's BO search for Bokados, JDV, Barilla México, Gepp and Jugomex returned nothing.
  - Sayari did show some useful parents: Leche Bell → Grupo Lala, Qualtia → Xignux, Ricolino → Bimbo, McCormick de México → Grupo Herdez, and the UK Kellogg chain.
- **`find_shortest_path` was unreliable:**
  - 6 of 11 calls timed out or errored.
  - All 4 that found a path returned **trade or officer paths, not equity**.
  - 1 found no path.
- **About 35 small Mexican plaintiffs were not searched** (budget): Regionasano, Tutsi, Sabormex, Pronumex, La Coculense, Verde Valle, Uniprova and others. Their parent is "not resolved", which is **not the same as none**.
- The funded borrower Naturasol could not be tested: its Sayari node holds only pet-food trademarks (low match).
- A link is not wrongdoing. A minority stake is not control. "Not found in the sources searched" ≠ none.

## Calls

- **65 Sayari calls:** search_entities 31, find_beneficial_owners 21, find_shortest_path 11, find_downstream_entities 1, traverse_network 1.
- **24 Tavily calls:** search 19, extract 5.

The full log is in `call_log.csv`. Raw notes are in `research/private/phase2/m5-rest/raw.md`.
