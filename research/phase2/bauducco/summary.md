# Pandurata (Bauducco): Phase 2 summary (M1, M2, M3, M4, M5, M6, M7, M8, M10)

Thesis Tier 1 money: 4 IFC loans to Pandurata Alimentos Ltda., at least US$122.4m in 2024 US$ (IFC-37708 2016, IFC-40796 2018, IFC-44358 2022, IFC-49970 2025). Thesis conflict-of-interest grade 2 (Rede Rotulagem / Anvisa front-of-pack). Amounts are used as given and are not added to anything below.

## What was done
- 19 Sayari calls (one data-source lookup is shared with the other two groups) and 5 Tavily calls. See call_log.csv.
- The borrower was matched at high confidence. Name, CNPJ 70.940.994/0001-01 and the Guarulhos address all match the contact address in IFC's disclosure.

## Coverage
- **Brazil Receita Federal / Equifax:** shows shareholders with % for the Ltda. companies. This is good registry coverage.
- **No Brazilian IP registry in Sayari:** brands were matched through IMPI MARCIA (Mexico), USPTO and CIPO marks instead.
- **Trade data:** strong on exports, which appear in the import records of the US, Colombia, Peru, Paraguay, Bolivia and Ecuador. Brazilian import data is thin, so upstream inputs show mainly Turkish dried fruit and machinery.

## Strongest findings
1. **Ownership is closed, all-Brazilian and family-only, and IFC's own disclosure confirms it.** **[A, high]**
   - Pandurata Participações Ltda. holds 99.99% of the borrower.
   - Three family members hold Pandurata Participações at 34/33/33% (Receita).
   - Bedece Comércio e Participações holds the residual stake and is owned by five family members.
   - IFC SII 40796 (2018) names both holding companies and the same family shareholders.
   - The borrower is the operating manufacturer itself. There are no offshore hops and no state shareholder (searched, not found in the sources searched).
2. **IFC-funded capacity serves export markets that have binding UPF rules.** **[B, high; entity-ID matched]**
   - Trade records show 2,846 export rows from the borrower, Oct 2004 to Nov 2026, mostly HS 1905 (biscuits, wafers, panettone).
   - By destination: USA 1,157 rows (782 to the related-name Bauducco Foods Inc), Colombia 595, Peru 275, Paraguay 252, Bolivia 172, Ecuador 168.
   - Colombia's rows run to 25 Oct 2025, after its 2023 UPF tax and its 2022 front-of-pack label took effect. The post-2023 count could not be separated because the tool ignored the date filter.
   - A Turkish wafer production line arrived in May 2024, between IFC-44358 (2022) and IFC-49970 (2025).
3. **Brand → owner.** **[B, high]** The funded borrower is itself the registered owner of 30 marks in the US, Canada, Mexico and other registries: BAUDUCCO, VISCONTI, CHOCOTTONE, CASA BAUDUCCO, GRAN NATALE and others. A shopper's brand therefore maps directly to the IFC borrower.
4. **The litigant association counts the borrower among its members.** **[B, medium]**
   - ABIMAPI is lawsuits.json id 2: a 2011 suit against ANVISA's marketing restrictions, resolved 2023.
   - ABIMAPI's website lists Bauducco among its associados, and Bauducco's president sat on ABIMAPI's 2026 congress panel.
   - All four IFC loans (2016–2025) came while that suit was pending or after it ended.
   - This is a membership link, not an equity link. The thesis records trade_assoc "No evidence found" for this group.
5. **Other public channels.**
   - The Alagoas state government says the Rio Largo plant (R$98m) uses Prodesin state incentives. No amount is disclosed. **[B]**
   - Two earlier IFC projects with Pandurata (Bauducco I, FY2007; Bauducco NE, FY2009) fall outside the thesis window. **[B]**
   - BNDES financing: searched, not found in the sources searched.

## M6 upstream
- Trade records show raisins from Pagmat (TUR), Apr–Nov 2022, and dried apricots from Kırıcı (TUR), May 2022.
- Sayari flags a Kırıcı node for `exports_ilab_child_labor` (US DOL list). That is a supplier-level flag, not a finding about these shipments.
- No sugar, palm oil, cocoa or flour import rows were identified.

## M4 / M8
- check_watchlist found no PEP or sanctions path. No regulatory, reputational or debarment flags were found on group entities (searched, not found in the sources searched).
- 19 officers and 5 family shareholders were counted, not named.

## Calls by module
M0 1 (shared), M1 3, M2 9, M4 1, M6 2, M7 4. Tavily: M10 4, M5 1.

## Strong and weak modules
- **Strong:** M1 (grade A via IFC SII + Receita), M2 brands, M7.
- **Weak:**
  - M6: no BRA import data.
  - M10: the BNDES portal could not be queried.
  - Foreign-subsidiary equity (US, Peru) is not visible.
