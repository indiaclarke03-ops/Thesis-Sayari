# CMI (Corporación Multi Inversiones): Phase 2 summary (M1, M2, M3, M4, M5 input check, M6, M7, M8, M9)

Thesis Tier 1 money: 4 IDB Invest deals, US$260.4m (2024 US$): IDBI-12167-01 (2018) 85.8, IDBI-12167-03 (2020) 59.5, IDBI-14030-01 (2022) 63.8, IDBI-14509-01 (2023) 51.2. These are lender commitments. No ownership or trade figure below is added to them.

## What was done
- 25 Sayari calls and 8 Tavily calls (see call_log.csv). Sayari IDs are in `research/private/ids/cmi.csv` only.
- Guatemala coverage is very thin. Sayari has only two Guatemalan sources: the state-supplier registry (RGAE) and the list of Congress deputies. There is **no Guatemalan company registry with shareholders**, so the ownership trail runs through Spain (BORME), Luxembourg (RCS and the beneficial-owner register) and Ecuador (Supercias shareholder records).
- Two Mexican companies called "CMI Alimentos" are not part of the group. One is in Guadalajara and has three Mexican individual shareholders. Both are excluded, at low confidence.

## Strongest findings
1. **Part of the first IDB Invest loan was earmarked to buy half of Ecuador's largest food company.** **[A, high]**
   - The IDB Invest page for 12167-01 (thesis: Guatemala, 2018) describes a syndicated loan of up to US$350m, of which US$100m came from the IDB Group.
   - It was to finance fixed investments of 16 CMI Alimentos companies in Guatemala, El Salvador, Honduras, Costa Rica and the Dominican Republic, up to US$210m.
   - It was also "to finance the purchase of 50% of the shares of Procesadora Nacional de Alimentos CA (Pronaca) in Ecuador, for an amount of up to US$140 million".
   - Pronaca makes processed meats and sausages (Plumrose, Fritz, Mr. Pollo, Gustadina). Ecuador has had a binding front-of-pack label since 2014 (R0002).
   - The same page also shows an "updated scope": a US$50m senior loan for restaurants in Guatemala and cattle in El Salvador and Honduras. Whether the Pronaca tranche was disbursed is **not confirmed**.
   - Ecuadorian shareholder records (via Sayari, B) show Pronaca held by Spanish SLs of the CMI holding chain: Industria Pecuaria Andina Holding SL and La Estancia Investment Holding SL.
   - BORME (A) records that CMI Alimentos Global SL, the borrower of IDBI-14030-01 and 14509-01, absorbed its wholly-owned Industria Pecuaria Andina Holding SL in 2022.
2. **The borrower is a Madrid holding company whose recorded sole shareholder was a "Private Foundation".** **[A for the hop, medium for jurisdiction]**
   - BORME-A-2011-22-28 records that Operaciones Pecuarias DIP Holding SL (H M 512246, constituted 13 October 2010) had as socio único "PRIVATE FOUNDATION ISA".
   - Its administrator was Corporación Multi-Inversiones Hispania SL. The company was later renamed CMI Alimentos Global SL.
   - A foundation of that name is registered in Curaçao (Sayari: Curaçao Business Registry; also datocapital "Stichting"). That match is by name only.
   - Sister Madrid vehicles of the same date were held by other "private foundations" (BORME-A-2011-35-28).
   - Any later change of sole shareholder was not found in the sources searched. The thesis names the parent as "CMI (Corporación Multi Inversiones)". The legal chain is GTM operations, then a Spanish holding SL, then a private foundation that is possibly in Curaçao.
3. **CMI's consumer brands are legally owned by a Luxembourg IP company.** **[B, high]**
   - Mexico's IMPI (MARCIA), USPTO and CIPO records in Sayari show CMI IP Holding (Luxembourg RCS B191600; also a Spanish SL) as owner of 109 IP records.
   - These include POLLO CAMPERO, CAMPERO, INA / PASTA INA, DEL COMAL, CAN CAN, REY, HARIQUICK, FROSTY BLANCA NIEVE, TOLEDO and ESCOLAR MOLINOS MODERNOS.
   - The Luxembourg beneficial-owner register lists **7 private individuals** from the founding families. They are counted, not named, and none is PEP-flagged.
4. **A group company sits in Guatemala's state-supplier registry.** **[B, high]**
   - CMI Alimentos, S.A. (formerly Los Dorados S.A.; NIT 698827K; CMI headquarters address) appears in the RGAE.
   - That is a registration, not a contract. No award or amount was found (M9, `no_amount_disclosed`).
5. **New Spanish vehicle in November 2026.** **[A]** BORME of 30 November 2026 records CMI Alimentos Global SL as the new sole shareholder of "IREKS CMI SL". Its purpose is not checked.

## Module notes
- **M3:**
  - No state shareholder was found. Guatemala has no shareholder registry, and the Spanish chain ends in a private foundation.
  - IFC equity in CMI's food business was not found in the sources searched.
  - IDB Invest is lender only, so there is no two-hands case.
- **M4:**
  - None of the 7 beneficial owners of CMI IP Holding is PEP-flagged (check_watchlist, depth 2).
  - Guatemalan PEP data in Sayari covers only Congress deputies, added in September 2026. The group's chair-level figures are private individuals in the records.
- **M5:** No plaintiff in lawsuits.json belongs to CMI. Guatemala and Ecuador plaintiff strings were checked. Not found.
- **M6 (weak):**
  - Guatemalan imports are not covered, and no wheat, sugar or palm-oil rows were found.
  - Seasonings (Griffith Foods) and enzymes (Stern) appear.
  - Yeast was shipped by Sinotrans Changjiang, a Chinese SOE logistics shipper with supplier-level ILAB flags.
- **M7:**
  - Molinos Modernos ships to Mexico (binding front-of-pack label 2020; sugary-drink and HFSS tax 2014), Bimbo de Panamá, PepsiCo, US and Puerto Rico distributors, Nicaragua and the French Antilles.
  - HS codes were not pulled for these rows.
- **M8:**
  - No direct flags were found on the group entities.
  - Sanctioned Russian and Cuban entities appear only two hops away, through shared machinery suppliers. These were discarded.
  - The Curaçao foundation node carries mass_address_usage (C, because the match is name-only).

## Coverage gaps
- No Guatemalan shareholders or %. The shareholding % of the CMI side in Pronaca is not given in Sayari.
- Disbursement of the Pronaca tranche is unknown.
- The beneficiaries of Private Foundation ISA are unknown.

## Calls by module
M0 1, M1 10, M2 8, M4 1, M6 1, M7 1, M8 2, M9 1 (Sayari, 25 in total).
