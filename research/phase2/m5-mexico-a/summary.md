# M5 litigants, Mexico part A: company plaintiffs A–E (Phase 2, 2026-12-02)

**Scope.** All `lawsuits.json` rows with country = Mexico, plaintiff_type = Company and a plaintiff string starting A–E, excluding parent = "Coca-Cola system". That is **43 lawsuit rows**. Multi-company strings were split into **46 distinct plaintiff companies**. Every company named in a qualifying row is included, even when its own name starts with another letter (e.g. Panificación Bimbo, Tradición en Pastelerías, Productos Pesqueros de Guaymas). Individual plaintiffs were not researched. Private people found in registries are counted, never named.

**Funded universe tested.** `firms.json` (82 parents) and every deal in `deals.json` (Tier 1 and non-Tier-1). Mexican borrowers in deals.json are Naturasol (IDB Invest/IFC), Sigma Alimentos (Alfa), Comercializadora PepsiCo (IFC 48820), Mazazul, Grupo Kowi and Prolade.

## Link rate

| | Companies (of 46) | Lawsuit rows (of 43) |
|---|---|---|
| Equity link to a **Tier-1** thesis deal (IFC 48820, PepsiCo Mexico) | **5** | **5** |
| … of which the litigant is the borrower or under common control with it | 3 | 3 |
| … of which the link is a minority stake (20%) or historic and unconfirmed at filing | 2 | 2 |
| Equity link to **non-Tier-1** DFI deals only (Danone: EBRD Danone CIS 2010, IFC Al Safi Danone Iraq 2014) | 2 | 4 |
| **Any DFI-funded affiliate in deals.json** | **7** | **9** |
| shared_minority_shareholder | 0 | 0 |
| franchise_label_only | 0 | 0 |
| none_found (in the sources searched) | 39 | 34 |

Headline form (draft): "**3 of 46** Mexican companies in this set that went to court against food regulation are the borrower, or sister subsidiaries of the borrower, in IFC project 48820 (PepsiCo Mexico, signed 2024). Counting a 20% PepsiCo stake and a historic PepsiCo bottler, the figure is 5 of 46." The money figure needs care. The thesis gives IFC 48820 **t1 = 0.0** and counts it as a supply-chain measure (US$75.0m `sc_t1`, 2024 US$m). IFC's GTSF programme finances PepsiCo Mexico's *suppliers*, not PepsiCo itself. The headline must not state a Tier-1 dollar amount for PepsiCo.

**Timing.** Every PepsiCo-linked suit (filed 2011, 2014 and 2020) came **before** the 2024 IFC deal. Every Danone suit (filed 2020 and 2021) came **after** Danone's non-Tier-1 DFI deals (2010, 2014).

## Strongest findings

1. **The plaintiff is the borrower itself.** Comercializadora PepsiCo México, S. de R.L. de C.V. filed AI 1072/2020 against the labelling rules in 2020. It is the project company of IFC 48820. IFC's disclosure names "Comercializadora PepsiCo Mexico S. de RL de CV and other Mexican subsidiaries of PepsiCo". The deal was signed on 8 Aug 2024. PepsiCo's FY2025 10-K Exhibit 21 lists the entity. The Sayari match uses company RFC and RNIE. **Grade A, high.** In Sayari the entity has no corporate owner edge, only one private-person shareholder (counted). Its Sayari path to PepsiCo Inc. runs only through trade edges. The parent link therefore rests on the SEC filing.
2. **Confitería Alegro, S. de R.L. de C.V.** (AI 1081/2020). The thesis records no parent, but the company is a PepsiCo subsidiary. Exhibit 21 lists it, and in Sayari it is `subsidiary_of` PepsiCo Inc. (1 hop). Its tax registration has the same incorporation date as the funded borrower's, and its RNIE number is the next one in sequence. **Grade A, high.** Thesis-data note in data_questions.
3. **Corporativo Internacional Mexicano (Gamesa)** (AI 1121/2020). It is a PepsiCo subsidiary (Exhibit 21; Sayari `subsidiary_of` PepsiCo Inc., 1 hop) and is registered at the funded borrower's head-office address. **Grade A, high.**
4. **Two Danone plaintiffs.** Danone de México (×2) and **Envasadora La Suprema** (×2; the thesis records no parent) are 100% Danone subsidiaries according to Danone's 2023 subsidiary list. Envasadora La Suprema is shown as "in liquidation". Danone's DFI money in deals.json is all non-Tier-1, so these do not count toward the thesis Tier-1 link. Grade A; confidence high for Danone de México and medium for La Suprema, because Sayari holds two registry nodes with that name.
5. **Grupo GEPP (Pepsi bottler).** PepsiCo holds 20% (Cultiba annual reports: 51/29/20 in 2012, 40/40/20 since 2017). It is a minority stake, not common control. The link from the plaintiff Embotelladora y Distribuidora GEPP to Grupo GEPP is inferred from the name (B, medium). Garci-Crespo (filed 2011) appears in Sayari as a subsidiary of The Pepsi Bottling Group (historic CorpWatch/Exhibit 21 data; PepsiCo acquired PBG in 2010). Garci Crespo is now a GEPP brand. Who controlled it in 2011 is not confirmed.

## What the thesis did not see

- The thesis lists PepsiCo as a lawsuit parent, but PepsiCo is **not** among the 82 funded parents because its only deal has t1 = 0. At entity level, the litigant and the funded company are the same legal entity.
- Three plaintiffs with a null thesis parent belong to DFI-linked multinationals: Confitería Alegro and (historically) Garci-Crespo to PepsiCo, and Envasadora La Suprema to Danone.
- Other domestic groups behind plaintiffs, none of which is in deals.json:
  - Grupo Bimbo: Bimbo, Barcel, Corporativo Bimbo, Ricolino.
  - Grupo Lala: Comercializadora de Lácteos y Derivados.
  - Grupo Herdez and Grupo Nutrisa: Alimentos Benefits.
  - Xignux: Botanas y Derivados.
  - Grupo Jumex: Comercializadora Eloro.
  - Organización Rica: Embotelladora Las Margaritas.

## Multinationals named as lawsuit parents: any DFI-funded affiliate in deals.json?

| Group | DFI affiliate in deals.json |
|---|---|
| PepsiCo | Yes: IFC-48820, 2024, Tier 1, t1 0.0, sc_t1 75.0 |
| Danone | Yes, non-Tier-1 only: EBRD-N0018/19/20/21 Danone CIS (BLR, KAZ, RUS, UKR), 2010; IFC-34376 Al Safi Danone Iraq, 2014 |
| Grupo Bimbo | None |
| Mars / Effem | None |
| Mondelez (bought Ricolino in 2022) | None |

## Coverage and caveats

- Mexican registry data are fragmented. One company can appear as dozens of DENUE establishment nodes. The workable nodes were PSM/SIGER, RFC-bearing nodes, RNIE and CorpWatch (SEC Exhibit 21-derived).
- Shareholders appear in Sayari for only about 15 of the 43 resolved companies, and many of those show only private persons. Multinational subsidiaries mostly show **no** corporate owner edge in Sayari, so their parent hops come from SEC or company filings.
- Unresolved:
  - Not found in Sayari: Bebiendo, Combo Mercado de Congelados.
  - Only Bolivian namesakes found: CIASA.
  - Not searched: Panificación Bimbo.
  - Generic name, match unconfirmed: Empacados.
  - Not resolved in Sayari: Mars Inc.
- Five `find_shortest_path` tests: two timed out (HTTP 408), two found no path, and one confirmed Confitería Alegro → PepsiCo Inc. in 1 hop. Path tests from small domestic plaintiffs to Naturasol and Sigma could not be completed. None_found means "not found in the sources searched", not "none".
- The network flag on Comercial Dos Costas was not interpreted, because its definition was not looked up.
- A link is not wrongdoing. Minority equity is not control. Supplier finance (GTSF) is not a loan to PepsiCo.

## Calls

**75 Sayari calls** (about 40 search, 26 find_beneficial_owners, 1 downstream, 6 shortest_path, 1 profile, 1 facets) and **10 Tavily calls**. No `get_record`: no record IDs were exposed (S003). Grade A rests on IFC, SEC, Danone and Cultiba documents retrieved from their publishers.
