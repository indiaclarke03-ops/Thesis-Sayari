# M0 — Coverage scan (all thesis deal countries + home countries)

**Done:** `lookup_data_sources(country=[…])`, one country per call, for 94 thesis deal countries and 6 home countries (GBR, USA, SAU, ARE, LUX, CYP), 2026-12-02. TUR, BGD, POL, HRV and MEX were done in the pilot. The other 95 calls are in `sayari_call_log.csv`. USA returned 147 sources (over 100k characters), so it was read from the saved tool output.

Outputs:
- `research/coverage_source_list.csv`: one row per source (691 rows), with whether it carries shareholders or directors (judged from Sayari's description) and a short note (trade window and mode, PEP period, asset declarations, procurement, IP).
- `research/coverage_sources.csv`: country × source type counts (the 8 core types, plus procurement and litigation rows where they exist).
- `research/m0_country_scores.csv`: one row per country with flags and a depth tier. **deep** = registry with shareholders + PEP source + trade data; **medium** = 2 of the 3; **thin** = 1; **none** = 0.

## Tiers

| Tier | Thesis countries (94) | Home countries (6) |
|---|---|---|
| **Deep** (37 + 4) | ARG AUT BEL BRA CHL CHN COL DEU DNK ESP EST FRA HRV HUN IDN IND IRL ITA KAZ LVA MDA MEX NGA NLD PAK PER POL PRT ROU RUS SVK SVN SWE TUR UKR URY UZB | GBR USA LUX CYP |
| **Medium** (27) | ALB ARM BIH BOL CHE CIV CMR CRI ECU EGY ETH FIN GEO GHA GRC KEN KGZ LKA MNE MNG NIC SRB TJK TZA UGA VNM ZAF | — |
| **Thin** (21 + 2) | AGO AZE BGD BLR BLZ GTM IRQ JOR LBR MAR MKD MOZ MWI NPL PNG RWA SEN SLV TKM TUN YEM | SAU ARE |
| **None** (9) | GAB GUY HTI MLI SLE XKX ZMB (**zero** country-specific sources); GIN JAM (one registry each, no shareholders, PEP or trade) | — |

Source counts per country:

| Range | Countries |
|---|---|
| 0 | GAB GUY HTI MLI SLE XKX ZMB |
| 1 | AGO BGD GIN JAM LBR MOZ MWI RWA TKM |
| 2–5 | most of Africa, Central Asia, the Balkans and Central America |
| 6–11 | most EU members, IND, IDN, PAK, ARE (12) |
| 14–36 | TUR 14, FRA 15, BRA 17, RUS 19, MEX 22, GBR 30, CHN 36 |
| 147 | USA |

## Top findings

1. **Coverage is very uneven.** Seven thesis countries return no country-specific source at all: Gabon, Guyana, Haiti, Mali, Sierra Leone, Kosovo and Zambia. Another nine have exactly one. China has 36. Any cross-country count of "findings" from Sayari partly measures registry depth, not conduct. The tier table should sit next to every comparative chart.
2. **39 of 94 thesis countries have no registry that carries shareholders.** Examples: BGD, VNM, KEN, GHA, TZA, UGA, ETH, RWA, LKA, NPL, MAR, TUN, CIV, SEN, GTM, SLV, NIC, CRI, BOL, PNG, AZE, BLR, MKD. Two of them are in the EU: Finland (PRH notices and Asiakastieto give directors only) and Greece (GEMI gives directors and officers). In these countries, ownership has to come from foreign-registered affiliates, trade counterparties or non-Sayari sources (grade B at best).
3. **Where shareholder data exists, it is often partial.** Many sources are gazette announcements, which record the shareholders at formation or modification but not current holdings: ARG, CHL, ESP, FRA BODACC, CHE SOGC, URY, MOZ, YEM, LUX. Others list founders only (HRV, ARM, MDA, UZB), cover listed companies only (BEL FSMA, SRB depository, IND NSE), or come from third-party resellers (Cedar Rose for EGY, SAU, ARE and YEM; A Data Pro for Central Asia). Some are limited in time or place:
   - Romania's Monitorul Oficial covers 2001–2008 only.
   - Brazil's Equifax data covers 6 states.
   - Colombia's chambers of commerce cover 5 cities.
   - Iraq's registries exclude the Kurdistan governorates.
4. **PEP sources are almost all legislature lists.** 20 countries have no PEP source, including ECU, IRQ, JOR, SAU and ARE, which are home countries for Tier A firms. Only 11 have historic or former office-holders (MEX, ARM, AUT, BRA [5-year window], EST, GRC, IND, NPL, PRT, UKR, GBR). Asset or interest declarations exist in only 6: MEX (DeclaraNet), CHL (InfoProbidad), FRA (HATVP), GEO, MKD and MNE. Revolving-door tests (M4) will under-detect past office-holders almost everywhere.
5. **Trade data is recent, mode-limited, and missing for 41 countries.** The 41 include CHE, ZAF, EGY, SRB, GEO, MAR, the Balkans, most of Central Asia, SAU and ARE.
   - **Windows:** most start in Jan 2022 to Feb 2023. The exceptions are COL (2001→, official DIAN data), PAK (imports 2011–2021 plus 2023→), TUR (2019–Sep 2024), IDN and VNM (2019→).
   - **Mode:** 23 countries are sea or waterborne only. These include every queried EU member except AUT, HUN, SVK and LUX (sea and land), plus CHN, BRA, GBR and USA. GHA and KEN are imports only.
   - **Ended or very short windows:** IND ended Feb 2026, NIC ended Dec 2025, and MDA covers only Jan–May 2023 (5 months, even though MDA scores "deep").
   - **GBR:** the label says "Jan 2023 – Present" but the description says Jan–Dec 2023 only.
   - Most thesis deals (2010–2025) predate the trade window, so M6 and M7 describe recent flows, not flows at the time of funding.
6. **Procurement and IP registries are rare.** Procurement award or contractor data is limited to:
   - CHN (CCGP and MoF announcements, XPCC)
   - RUS (EIS contracts, ClearSpending)
   - DEU (sub-threshold awards, added 2026-10-26)
   - CHL (state-fund recipients)
   - GBR (Find a Tender, Grants Register)
   - USA (USASpending 2009→, SBA DSBS)
   - contractor registries typed as company data: MEX, PER (OSCE, with shareholders) and GTM (RGAE)

   Trademark or IP registries exist only for CHN, IND, MEX, GBR and USA. Litigation data exists only for BRA (federal and state e-journals), KEN (Kenya Law) and ARE (Dubai courts). Procurement-debarment lists are a separate type (BRA, MEX, MDA, USA SAM exclusions).
7. **Surprises.**
   - Switzerland has no trade data.
   - Kenya's only ownership-adjacent source is the Kenya Gazette.
   - Rwanda and Turkmenistan have only a parliament list.
   - Guinea's only source (APIP trade-name register) was added 2026-11-12.
   - Several PEP lists were added 2026-09-29 (OpenSanctions-derived), so PEP coverage in older Sayari snapshots would be thinner still.

## Caveats
- **The country filter returns only country-specific sources.** Sayari's multi-country datasets are not counted here: global sanctions lists, adverse media, risk intelligence, other countries' trade data that record these firms as counterparties, and offshore registries. They still cover firms in "none"-tier countries. A zero here means no domestic registry, not no data.
- Shareholder and director flags are judged from Sayari's one-paragraph source descriptions, not from sampled records. "Partial ownership" is flagged Y.
- Where a PEP description gives no period ("Members of …"), it is treated as current-only. "Current and recent" is not counted as historic. Croatia's public-officials registry is kept at N, pending a record check.
- The depth tier is a blunt 3-flag count. It does not weigh scope (listed-only, founders-only, 5-month trade windows) or third-party provenance. Read the tier together with `coverage_source_list.csv` notes.
- The US count (147) is inflated by state Secretary of State registries, most of which give officers and registered agents, not shareholders. The US "registry with shareholders" flag rests on SEC 13D/13G and Form 3/4, Form ADV, and a few state registries (e.g. Indiana, DC).
