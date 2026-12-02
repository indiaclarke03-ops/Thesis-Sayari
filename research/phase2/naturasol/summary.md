# Naturasol: Phase 2 summary (M1, M2, M3, M4, M5 input check, M6, M7, M8, M9)

Thesis Tier 1 money: 4 deals, US$98.5m (2024 US$): IDB Invest 69.3 (13117-01 19.3; 13882-01 0.0, amount null; 14926-01 50.0) and IFC 29.2 (48923, 2025). These are lender commitments, not added to anything below.

## What was done
- 13 Sayari calls and 1 Tavily extract.
- Mexico coverage is good: the Public Registries of Commerce (SIGER), IMPI MARCIA trademarks, DENUE and trade data.

## Strongest findings
1. **The brand is not owned by the borrower.** **[B, medium-high]**
   - IMPI MARCIA records (via Sayari) show 19 trademark records owned by **one natural person** (PRIVATE_PERSON_2) rather than by Naturasol S.A. de C.V.
   - The records cover NATURASOL (from 2001), NATURASOL DESDE 1977, NAT-CHITOS, KEKIS, FLAUTIS, SELMA FARMS potato marks, a snack mix and truffle chips, plus a USPTO filing.
   - That person is a registered shareholder of the company.
   - The public development lenders financed the company; the brand IP sits with an individual. Any licence is not visible.
2. **The ownership is flat and domestic.** **[B, high]**
   - The registry lists 2 natural-person shareholders, without %. There is no holding company and no offshore layer.
   - Mielmex S.A. de C.V., the co-borrower, has only establishment records: Tepotzotlán, and Tekax in Yucatán.
   - The IDB Invest disclosure (A) describes the borrowers as "the largest exporter of honey in the country".
   - In 2024 the facility was up to US$70m: A/B loan US$45m (US$25m IDB Invest, US$20m B-lenders) plus a US$25m revolving facility.
3. **One funded firm supplied another funded group.** **[B, high]**
   - Colombian import records show 8 shipments of natural honey (HS 0409) from Naturasol S.A. de C.V. to **Nestlé de Colombia S.A.** between 17 March 2014 and 22 December 2015.
   - Declared value was about US$333k and weight about 87 t. Both ends are entity-ID matched.
   - Nestlé is a thesis Tier A funded group. Honey is not UPF, but Nestlé's alias list includes a honey-wheat product line.
4. **One Xinjiang-geolocated supplier (supplier-level flag).** **[B, low-medium]**
   - Trade records show HS 0712 (dried vegetables) and 4819 from XinJiang Tianjiao Hong An Pigmen Co. on 30 July 2026, one record.
   - That record drives the company-level flag `forced_labor_xinjiang_origin_direct` (definition quoted in flags.csv).
   - Cashew suppliers in Vietnam carry `exports_ilab_child_labor` (US DOL list).
   - These are supplier flags, not findings about Naturasol's products.
5. **A US arm since 2025.** Naturasol USA LLC was registered in Texas on 6 March 2025. Its managers are two former legal representatives of Naturasol, and it has received 35 shipments from Naturasol.

## Module notes
- **M3:** No state shareholder was found.
- **M4:** No PEP flags. No DeclaraNet or declaration record mentions Naturasol (facets: political_exposure 0; no declaration source type in 61 hits). Searched, not found in the sources searched.
- **M5:** No plaintiff in lawsuits.json.
- **M8:** No regulatory_action, sanctions or debarment flags. No SAT Art. 69 or 69-B node for RFC NAT0104253X3 was found. The check_watchlist hits were all 4-hop paths via notaries public and were discarded.
- **M9:** No Mexico Federal Contractor Representative record for Naturasol was found in the entity search. Searched, not found in the sources searched.
- **M6:** No sugar, palm oil or soybean oil rows in the tier-1 top 100. Inputs are peanuts (USA, Brazil), cashews (Vietnam), almonds and walnuts (USA) and potatoes (USA).
- **M7:** Honey goes to Germany (Schütte), Denmark (Jakobsens), the USA (Costco, Maya Honey Traders) and Colombia.

## Coverage gaps
- No % shareholdings.
- 11 older NATURASOL marks have owners that were not retrieved.
- The IFC 48923 disclosure page returned 404.

## Calls by module
M1 4, M2 3, M4/M8 3, M6 2, M7 2 (Sayari, 13 in total, plus 1 shared lookup_risk_factors logged under CMI).
