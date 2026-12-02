# RG Brands (Kazakhstan): Phase 2 summary (M1, M2, M3, M4, M6, M7, M8)

Thesis Tier 1 money: 5 deals, US$98.9m (2024 US$; IFC 39.0, EBRD 59.9), 2013-2019, KAZ and KGZ. These are lender commitments. They are not added to any figure below.

## What was done
- 17 Sayari calls and 7 Tavily calls (call_log.csv). High-confidence matches: AO RG Brands (BIN 010340003839, KASE ticker RGBR), TOO RG Brands Kazakhstan (BIN 060440002605), RG Brands Holding Limited (DIFC licence 5226, LEI), RG Brands South (UZB), RG Brands Sever (RUS). RG Brands Kyrgyzstan and Area Plus DMCC are medium.
- Primary documents retrieved: KASE annual reports (AO RG Brands 2023; TOO RG Brands Kazakhstan 2022) and two Development Bank of Kazakhstan (DBK) project pages. These make the key hops grade A.

## Coverage
- **Kazakhstan:** Sayari carries third-party company data, but no shareholders for the JSC or the LLP. Shareholder percentages come from KASE filings.
- **UAE:** the DIFC Public Register and Cedar Rose (via Sayari) show the DIFC holding's shareholder (Area Plus DMCC) and directors. They show no percentage. Area Plus DMCC is an LEI-only node, with no owner.
- **Kyrgyzstan:** the MoJ registry shows the shareholder but no percentage.
- **Trade:** Uzbek import data is very rich (tens of thousands of rows). No Kazakh import data surfaced beyond the partner lists.

## Strongest findings
1. **A state development bank lent to the same plant, partly from the sovereign fund.** **[A, high]** DBK is a subsidiary of the state holding Baiterek. Its own project pages show two credit lines to TOO RG Brands Kazakhstan, the operating subsidiary of the IFC/EBRD borrower:
   - KZT 4.906bn for pre-export purchases of raw materials and packaging, under the Nurly Zhol programme. The funding source is listed as "attracted funds (incl. funds from the National Fund of RK)".
   - KZT 5.3bn, part of a KZT 34.72bn expansion financed through a 2024 syndicate.
   - DBK also lent in 2008 and 2016 (Egemen Qazaqstan, B).
   - Kazakhstan is an EBRD shareholder, so this meets the "two hands" pattern. It is lending, not equity. No Samruk-Kazyna or Baiterek equity was found in the sources searched.
2. **An offshore layer was added after the public loans.** **[A, high]**
   - At deal time (2013-2015) two private individuals held the JSC directly (61.85% and about 26.76%).
   - By 31 December 2022, 98.05% was held by RG Brands Holding Limited, registered in the Dubai International Financial Centre on 16 November 2021 (KASE AR 2023).
   - Sayari shows Area Plus DMCC, a Dubai free-zone company, as RGBH's shareholder. That makes two UAE free-zone layers.
   - The Uzbek and Kyrgyz operating companies were moved under the DIFC holding (sale of 100% of RG Brands South approved on 30 January 2023).
   - DBK and Forbes Kazakhstan name the same private founder (PRIVATE_PERSON_1) as the ultimate controller. The Area Plus DMCC to PP1 hop is inferred and graded B.
3. **Exports.** **[B, high]** Trade records show about 36,800 shipment rows from TOO RG Brands Kazakhstan (matched by entity ID) between January 2019 and September 2026. Of these, 34,968 arrived in Uzbekistan, almost all to the group's own RG Brands South. The main products are sweetened waters (HS 2202.10) and other drinks. DBK's 2024 syndicate included pre-export finance aimed at Uzbekistan. Uzbekistan has no binding measure in regulation.json.
4. **Label versus equity (PepsiCo).** **[B, medium]**
   - RG Brands bottled Pepsi, 7Up, Mirinda and Lipton Ice Tea for Kazakhstan and Kyrgyzstan under franchise, from 1999-2000 to the end of 2025. PepsiCo held no equity in the sources searched.
   - Trade records show Pepsi Cola International (Cork) as a supplier.
   - From 2026 the PepsiCo franchise passed to Carlsberg Kazakhstan.
   - The Kyrgyz franchise period overlaps Kyrgyzstan's binding sugary-drink tax (R0066, 2022).
5. **PEPs.** **[B, high]** check_watchlist (depth 2 or less) found no PEP or sanctioned party within one hop. The controlling founder is not flagged as a PEP in Sayari. Nine private individuals were seen. They are counted, not named.

## Caveats
- The Acuris `regulatory_action` flag sits on a thin "JSC RG Brands" node, matched on name and country only. Its content is not visible (C). It is not used.
- The two-hop watchlist hits are shared trade counterparties (Russian chemical and packaging firms). They are not attributed.
- Upstream rows have no dates or HS codes, because the product filter was ignored. They are graded B only for the link itself.

## Sayari calls by module
M1 10, M3 0 (Tavily only), M4/M8 4, M6 1, M7 2. Total 17.

## Strong and weak modules
- **Strong:** M1 (KASE), M3 (DBK), M7.
- **Weak:** M2 brands (no Kazakh IP source), M6 (no product or date detail), M8 (Acuris content hidden).
