# M10 (+ M9) other public channels — 22 Tier A groups

Run 2026-12-02. 357 rows in `channel_records.csv`; 38 Tavily calls, 0 Sayari calls. Most of the rows came straight from the official open-data endpoints: NBIM holdings JSON, the EU State Aid TAM search, the BNDES open data, the TED API v3 and the USASpending API. Rows already in other `phase2/*/channel_records.csv` files were not duplicated.

**Rule:** the matrix counts records. It never adds money across rows, because `amount_type` differs (holding_market_value, loan_commitment, subsidy_award, tax_incentive_value, procurement_obligation). Many TAM rows are bands, not amounts.

Key: **F n** = found, n rows · **S0** = searched, none found · **NS** = not searched · **n/a** = channel cannot apply (for example, the firm is not listed, so it has no SWF equity line).

| Group | Other DFI / ECA / national dev bank | Sovereign & public pension (31 Dec 2024) | Subsidy / tax incentive | Govt as customer (M9) |
|---|---|---|---|---|
| Coca-Cola system | F 2 (BNDES→Spal/KOF Brasil; GEF grant→CCHBC Egypt) | F 10 (NBIM: CCI, Anadolu Efes, AG Anadolu, CCHBC, KOF eq+bond, FEMSA, Arca, TCCC eq+bond) | F 6 (TAM CCHBC ×5; CCI TR incentive certificate, no amount) | F 10 (USASpending TCCC ×2, Arca's CCSWB; TED CCHBC ×7) |
| Yildiz / Ülker | S0 (UKEF, Türk Eximbank) | S0 (Ülker not in NBIM 2024; appears in 2025) | F 3 (Ülker KAP: tax reduction used; 2022 + 2023 state incentives) | NS |
| PRAN-RFL | F 7 (FMO, Proparco, CDC/BII ×2, DEG ×2, EU guarantee; 4 are non-food RFL arms) | n/a (unlisted) | NS | NS |
| Atlantic Grupa | S0 (HBOR) | F 1 (NBIM 0.22%) | F 2 (TAM HR grants, Atlantic Trade) | S0 (TED) |
| Maspex | S0 (BGK, PFR) | n/a | F 3 (TAM HU development-tax allowance, banded) | S0 (TED) |
| Danube Foods | NS | n/a (NBIM holds no Serbian names) | S0 | NS |
| CMI | F 2 (Proparco USD 40m; China Co-Financing Fund USD 25m) | n/a | NS | NS (RGAE registration already in cmi/) |
| Almarai | F 2 (SIDF, ADF outstanding balances) | F 2 (SALIC/PIF 16.3%; govt bodies 5.6%); NBIM S0 | NS | S0 (USASpending) |
| Müller | S0 (UK RGF / Scottish RSA) | n/a (private) | F 45 (TAM: Molkerei Alois Müller ×5, Sachsenmilch ×40) | S0 (TED, USASpending) |
| FrieslandCampina | NS | S0 (no FC bonds in NBIM) | F 22 (TAM ×18 incl. SDE++ EUR 90.1m; GJF ×4) | F 14 (USASpending ×1; TED Romania ×13) |
| Grupo Siro | NS | n/a | S0 (TAM, Junta CyL, incentivos regionales) | NS |
| Bauducco | F 5 (BNDES 2008–2017) | n/a | NS (Prodesin already in bauducco/) | NS |
| Uludağ | S0 | n/a | S0 | NS |
| Lantmännen | F 2 (NIB EUR 75m, 45m) | n/a (coop) | F 76 (TAM; many non-food arms flagged); Industriklivet S0 | F 3 (TED, shared lots, no amount) |
| RG Brands | F 1 (DBK USD 10m, 2009; adds to the 3 rows in rg-brands/) | n/a | S0 | F 1 (Samruk-Kazyna supplier, grade C) |
| Naturasol | S0 (FIRA, NAFIN, Bancomext) | n/a | NS | NS |
| Barilla | NS | n/a | F 46 (TAM ×37, GJF ×9) | S0 (TED, USASpending) |
| Kervan | NS | S0 (listed, not in NBIM 2024) | S0 | NS |
| Doğuş (food) | S0 (only IFC 2026, a thesis lender) | n/a | S0 | NS |
| Wow Nutrition | S0 (BNDES open data) | n/a | S0 | NS |
| Nestlé | F 1 (BNDES Nestlé Brasil 2010); other DFIs S0 | F 5 (NBIM: Nestlé SA eq, 2 bond issuers, Nestlé India, Malaysia) | F 78 (TAM ×66; GJF ×12) | F 8 (USASpending ×5; TED ×3) |
| PNS de Colombia | S0 (Bancóldex, Finagro) | n/a | NS | S0 (PAE) |

## Coca-Cola system by bottler
- **CCI**: NBIM 0.82% (USD 38.7m), plus Anadolu Efes and AG Anadolu Grubu above it. Türkiye investment incentive certificate, Aug 2023 (TL 591m investment). No other DFI found.
- **CCHBC**: NBIM 0.97% (USD 120.7m). TAM: Italy Mezzogiorno tax credit EUR 3.48m, a Hungarian COVID grant and others. TED sole-winner contracts with the state-owned Prague airport (CZK 20.2m), state hospitals and PGE Narodowy. GEF grant in Egypt.
- **Coca-Cola FEMSA**: NBIM equity and bonds, and FEMSA above it. BNDES BRL 183.8m direct FINEM to Spal for the Itabirito plant (2014).
- **Arca Continental**: NBIM 0.39%. US Defense Logistics Agency USD 3.8m via Coca-Cola Southwest Beverages. BIESS/Tonicorp is already in coca-cola-system/.
- **TCCC** (system parent): NBIM USD 3.35bn equity. US federal obligations under two UEIs.

## Most striking records
1. **FrieslandCampina Nederland: EUR 90.06m SDE++ grant** (TAM, 16 Mar 2026). This is roughly 40–45% of the whole EIB amount the thesis records for the group (US$212m, 2024 dollars). The currencies and price bases differ, so this is a comparison, not a sum.
2. **BNDES lent to Bauducco 5 times** (BRL 17.2m 2008, 30.7m 2011 for the Rio Largo plant, 26.6m + 7.9m 2012, 21.6m 2017). The bauducco/ folder had BNDES as "not found". The 2011 Rio Largo loan is the same plant that also has the Alagoas Prodesin tax incentive.
3. **Norway's GPFG holds every listed layer of the thesis's Coca-Cola system at once**: CCI, Anadolu Efes, AG Anadolu, CCHBC, KOF (equity and bonds), FEMSA, Arca, TCCC. The thesis's IFC and EBRD lend to the same bottlers. Norway is an IFC and EBRD shareholder.
4. **Saudi PIF (via SALIC) owns 16.3% of Almarai**, and Almarai owed SIDF SAR 612m and ADF SAR 366m at end-2024. Almarai is also an IFC and EBRD borrower in the thesis.
5. **US Defense Commissary Agency is Nestlé USA's main federal buyer** (USD 293m FY2011–25). Separately, Good Jobs First lists USD 339m of state and local subsidies to Nestlé's US entities. These are two different amount types and must never be summed.

## Gaps
TAM covers only aid above the publication thresholds, mostly from 2016 on, and many awards are published as bands. TED's winner-name search works only for eForms notices (2024 on). The UK after Brexit, Türkiye, Serbia, Kazakhstan, Bangladesh and Latin American national subsidy registries were not systematically searchable. No ECA (US EXIM, UKEF, Türk Eximbank) record was found. NBIM was the only SWF/pension holdings file read in full. Sayari was not used.
