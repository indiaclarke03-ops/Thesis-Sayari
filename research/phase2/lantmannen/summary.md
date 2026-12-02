# Lantmännen: Phase 2 summary (M1, M2, M3, M4, M6, M7, M8)

Thesis Tier 1 money: 2 EBRD deals, US$101.8m (2024 US$):
- N0577 Lantmännen Romania, 2023, US$99.7m
- N0449 DFF Lantmännen Ukraine, 2020, US$2.0m

## What was done
- 12 Sayari calls and 2 Tavily calls.
- High-confidence matches: Lantmännen Unibake Romania S.A. (CUI 35898037), PrJSC Lantmännen Axa (EDRPOU 00378537) and Lantmännen ek. för. (org. no. 7696052856).
- No grade-A primary document was retrieved. The EBRD PSD for the Romania loan was not found via Tavily.

## Coverage
- **Romania (MFP, Termene.ro):** shareholders with percentages.
- **Ukraine (significant shareholders of securities issuers):** the shareholder entity, but no percentage.
- **Sweden (Bolagsverket):** board and officers, plus procurement links.
- **Trade:** Ukrainian export data for Axa. None for the Romanian plant (trade_count 0).

## Strongest findings
1. **The ultimate parent is a farmers' cooperative, and there is no offshore layer.** **[B, high]** Both funded plants trace to Lantmännen ek. för., a Swedish economic association owned by about 18,000 farmer-members.
   - Romania: Lantmännen Unibake Holding AB (Sweden) holds 99.9997%.
   - Ukraine: Axa is held through Lantmännen Vårgårda Kvarn AB (Sweden).
   - The parent matches the thesis label. Every holding hop is Swedish.
   - No state body was found in the ownership chain (searched, not found in the sources searched).
2. **The Swedish government is a customer, not an owner (M9).** **[B, medium]** Sayari links the cooperative to 16 contracting authorities and 34 contracts with Swedish public bodies. Examples: Greppa Näringen advisory contracts for seven county administrative boards (Länsstyrelser), municipalities, and feed for a public agricultural school. Amounts are not shown.
3. **One PEP on the board.** **[B, high]** One current board member of the cooperative is flagged PEP by Acuris. No public office appears in the record, so the person is counted, not named. The likely basis is board seats at state-linked companies; Sayari flags state_owned on an SSAB node. The office is not food-policy relevant, and this is not a revolving-door case.
4. **Exports and scale.** **[C/B]**
   - Trade records (name match, C) show breakfast cereals (HS 1904) shipped from Ukraine to Uzbekistan (69 rows), Türkiye (12) and Côte d'Ivoire (2), March 2019 to July 2026. Axa's profile shows 2,955 shipments sent in total.
   - Press (B) describes the EBRD-funded Romanian bakery as a regional hub for central and south-east Europe. It exports to 19 markets and makes McDonald's buns in Romania.
   - Romania has binding sugary-drink and UPF taxes (R0065, R0152; 2024).

## Caveats
- Sayari shows a Russian entity, OOO Lantmännen Unibake, under a Danish holding. Its current status is unverified (C). See data_questions.
- The watchlist hits for Axa are two-hop trade adjacencies. They are not attributed.

## Sayari calls by module
M1 7, M2 1, M4/M8 3, M7 1. Total 12.
