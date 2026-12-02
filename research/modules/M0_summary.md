# M0 — Coverage scan (pilot: 5 countries)

**Done:** `lookup_data_sources(country=[…])` for TUR, BGD, POL, HRV, MEX on 2026-12-02 (5 calls). Outputs: `research/coverage_sources.csv` (country × source type, counts, whether registries carry shareholders/directors) and `research/coverage_source_list.csv` (one row per source, with notes).

| Country | Sources | Registry with shareholders | PEP sources | Trade data window | Notes |
|---|---|---|---|---|---|
| Mexico | 22 | Yes (PSM, Public Registries of Commerce) | 4 incl. DeclaraNet asset declarations | Jan 2022 →, land/sea/air | Also IMPI MARCIA trademarks, SAT Art. 69/69-B, federal contractors, sanctioned providers |
| Türkiye | 14 | Yes (KAP for listed cos; Trade Registry Gazette) | 1 (current MPs only) | Jan 2019 – Sep 2024 | Gazette is announcements, so % is often missing between filings |
| Poland | 9 | Yes (KRS via Rejestr.io; CEIDG/KRS; WSE) | 2 (current Sejm, Senate) | Jan 2023 →, **sea only** | KRS shows active entities only |
| Croatia | 4 | Partial: court-registry announcements list **founders**, not current shareholders | 2 (Sabor; public-officials registry) | Feb 2023 →, **waterborne only** | No Zagreb Stock Exchange source |
| Bangladesh | **1** | **No** | **None** | Jan 2023 → | Only trade data: no company registry, no PEP source |

**Top findings for the pilot**
1. Registry depth varies by an order of magnitude: Mexico has 22 country-specific sources and Bangladesh has one. Any cross-country comparison must show this table next to it.
2. For PRAN-RFL (Bangladesh, US$382.3m Tier 1), Sayari has no Bangladeshi ownership or PEP source. Ownership can only come from foreign-registered affiliates, trade-record counterparties or secondary sources (grade B at best).
3. PEP coverage is mostly current legislators, with no historic office-holders except Mexican governors and DeclaraNet. Revolving-door tests (M4) will under-detect past office-holders outside Mexico and Croatia.
4. Trade windows are short (2022/23 onward, except Türkiye 2019–Sep 2024) and mode-limited (Poland sea only, Croatia waterborne only). Most thesis deals (2010–2025) predate trade coverage, so M6/M7 describe recent flows, not the flows at the time of funding.

**Caveats**
- A country filter returns only country-specific sources. Sayari's multi-country datasets (global sanctions, adverse media, risk intelligence, other countries' trade data that record these firms as counterparties) also cover these firms and are not counted here.
- The full M0 (all thesis deal countries plus Tier A home countries) is Phase 2 work.
