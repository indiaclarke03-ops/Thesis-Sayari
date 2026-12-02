# Data questions: Atlantic Grupa

1. **No record IDs.** Sayari MCP outputs do not expose `record_id`, and get_record rejects shipment_id. Every Sayari link is therefore grade B, and no ownership hop could reach grade A. Is there another route to record IDs (for example a different tool, or response_mode)?
2. **IFC-32454 country.** deals.json has country "Southern Europe Subregion" and iso3 null. The borrower ATLANTIC TRADE d.o.o. is Croatian-registered (OIB and MBS in Sayari). Thesis input left unchanged.
3. **EBRD-N0451 "DFF – Project Kaptol".** EBRD PSD 52599 describes it as a subscription of HRK 20.62m to a HRK 300m, 5-year bond issued by Atlantic Grupa d.d. So the instrument is a bond holding, not a loan. Thesis amount 3.7 left unchanged.
4. **EBRD-N0003 / N0002.** EBRD materials give EUR 27.5m equity plus EUR 30m mezzanine (2010). The thesis gives 51.1 and 55.7 in 2024 US$. These look consistent with deflation and currency conversion, but this was not checked.
5. **Trade association.** firms.json has trade_assoc "No evidence found". Sayari shows Atlantic Droga Kolinska as shareholder of Združenje delodajalcev Slovenije GIZ (employers' association) and GS1 Slovenija (grade B, high). Thesis input left unchanged.
6. **Supervisory board role.** Sayari marks PEP_1's Atlantic Grupa supervisory board role as former. The AG website and the 2021 GSM decision (term from 2021-09-03) show PEP_1 as current Vice Chairman.
7. **Publishing PEP_1's name.** PEP_1 can be named only with office dates. Neither the AG annual report nor the GSM notices give dates for the competition-council membership. A dated source is needed before publishing the name.
8. **Thin d.d. ownership data.** Sayari shows Atlantic Grupa d.d. as subsidiary_of Myberg with no %, and no other shareholders. The Croatian d.d. register (SKDD) does not appear to be in Sayari. All % figures come from the annual reports and ZSE.
9. **Top-30 list.** The global top-30 list is not in inputs/. on_global_top30 was set to N on the assumption that Atlantic, a regional firm, is not on it. Please confirm.
10. **DEG stake.** DEG is not a thesis lender, but it held 8.49% of Atlantic Grupa. Should the M3/M10 channel count include it?
11. **Unconfirmed trade link.** An Atlantic Trade → Podravka USA trade link appeared from a fuzzy name filter. Low confidence, not used.
