# Tier B, batch 2: summary (M1, M3, M4, M8)

This batch covers 20 groups and 23 Tier 1 deals. Thesis amounts are used as given (US$m 2024). This file adds no amounts together.

The research used **64 Sayari calls and 24 Tavily calls**, about 3 Sayari calls per group. Coverage was thin for most groups, so most needed only a light touch. Private people are counted, not named. Sayari IDs are kept only in `research/private/ids/tierB-2.csv`.

## Method note

`check_watchlist` was not usable on Parag Milk Foods. Both the default call and the PEP-only call returned only 2-hop **trade** counterparties, such as sanctioned Russian buyers of Parag's equipment suppliers. M4 therefore used `traverse_network(pep=true)` over the shareholder, director, officer and beneficial-owner relationships, to depth 2. M8 read each entity's own risk profile and quotes definitions from `lookup_risk_factors`.

## Per-group one-liners

| Group | Thesis t1 | Finding (grade, confidence) |
|---|---|---|
| Parag Milk Foods (IND) | 68.9 | Controlled by the promoter family (individuals, 40.49%, Sep 2026). **IFC is both lender and shareholder.** It took preferential equity plus convertible bonds in 2021 and converted all its bonds into 5,733,713 shares on 29 Sep 2025. It held 4.56% in Sep 2026. **A, high** (BSE filing). Norway's GPFG and APG also appear as shareholders (B, medium; dates not established). No PEPs found. |
| Wings Group (IDN) | 58.2 | PT Sayap Mas Utama. Indonesia's UBO register lists 11 individuals from two families. No corporate parent and no PEP. B, high. |
| Masan Group (VNM) | 56.0 | The borrower is the listed holding company. Masan Corporation holds 31.24% and SK Group's Singapore vehicle 9.40% (~2019 annual report). A, medium. Retail subsidiary WinCommerce is flagged `regulatory_action`; Sayari does not give the details. B. |
| Ariztia (CHL) | 53.1 | Family-owned. The Official Gazette links about 85 records, mostly family members, with no %. No PEP. B, medium. |
| Gaselia Industries Group (MLI) | 42.7 | Not in Sayari, which has no Mali sources. IFC says a single private Malian businessperson is the majority owner (A, high). **Proparco**, the French state development lender, co-lent €11m alongside IFC-40016. |
| Kilcoy Global Foods (CHN label) | 38.7 | **The borrower is a Cayman Islands exempted company**, Kilcoy Global Foods Ltd (formerly Atopco Company Ltd, incorporated 12 Nov 2013). It holds Australia's Kilcoy Pastoral. IFC both lent to it and invested equity in it. See finding 1. A, high. |
| Hlebprom (RUS) | 34.6 | Five private shareholders. Flagged `meu_list_contractors`, meaning it appears in Russian government procurement records. B, high. |
| Heura Foods (ESP) | 22.0 | Foods for Tomorrow S.L. The Spanish register (BORME) shows officers only. Shareholders not resolved. |
| Creta Farm (GRC) | 21.2 | Received the EIB's first Greek EFSI-backed loan (€15m). In 2020 it went through a court-approved restructuring with a 64.12% creditor haircut and was sold to Impala Invest Group (Dutch-Bulgarian). B, medium. |
| Dff - Avrora (AZE) | 17.4 | Avrora LLC. ADB names one private owner. **ADB** also lent US$5.9m alongside the EBRD loan. A, medium. |
| Don Don Debt (SRB, SVN) | 14.7 | **Owned since 2025 by Grupo Bimbo**, a thesis litigant, through BB Global Investing Holding S.L. (Spain). See finding 2. A/B, high. |
| Industrie des Boissons du Sénégal | 11.9 | Majority-owned by the sponsor family through the SIFAKA holding company (IFC). A, high. |
| Afropa Liberia | 10.2 | One private owner holds 100% (IFC). The package added a **US$10m subordinated loan from the IDA20 Private Sector Window**. A, high. |
| Rsf - Unicredit - Healthy Bars (BGR) | 8.1 | Three private shareholders. The EBRD instrument is an **unfunded risk participation**: it guarantees up to €5m of a €14.8m UniCredit Bulbank loan. The company also received a €900k EU Horizon 2020 grant. A, high. |
| Froneri (EGY) | 4.8 | Sayari records Nestlé S.A. and Froneri International plc (UK) as beneficial owners. A Luxembourg top holding, Froneri Lux Topco, sits above them (PSA path). Nestlé is a thesis litigant. B, high/medium. |
| Kadat Foods and Beverages (SLE) | 2.8 | Kings Beverage, Freetown. Founded by two private individuals based in Dubai (IFC). A, medium. |
| Rf - Tolkun Wc (TKM) | 2.3 | **Not resolved.** Sayari has trade-address nodes only. |
| Confectionery Plant Amiri (TJK) | 1.8 | **Not resolved** in Sayari. A Dushanbe fund ("DCF.TJ") lent 10m somoni in 2022. Whether that fund is public was not verified (C). |
| Rsf - Sparkasse - Makprogres (MKD) | 1.1 | Three family shareholders. B, high. |
| Rsf - Rba Yarych (UKR) | 0.7 | **A Cyprus holding company** (Yarych Holdings Ltd, Nicosia) sits between the operator and one private UBO. B, high. |

## Notable findings for the batch

1. **Kilcoy: public money to a Cayman holding company.** [A, high]
   - IFC-35839 (2015) went to Kilcoy Global Foods, Ltd. The company's 2025 SEC F-1 describes it as a Cayman Islands exempted company, incorporated in 2013 as Atopco Company, Ltd. It owns Kilcoy Pastoral (Australia) and plants in the US and China.
   - IFC's disclosure gives a US$20m loan plus US$10m equity. At appraisal the company was 55% owned by New Hope Agriculture and Food Fund II and 45% by New Hope Group.
   - By 2025, Ananta Trust held 45.44% through three holding companies. Those are wholly owned by a Singapore company held by Vistra Trust (Singapore) as trustee. Hosen Capital held 38.95%.
   - The record shows two holding jurisdictions (Cayman Islands, Singapore) between the public lender and the beef plants.
2. **From bank to courtroom: Don Don is now Grupo Bimbo's.** [A for the ownership, high]
   - The EBRD lent to Don Don in Serbia and Slovenia in 2015 (thesis US$14.7m).
   - Grupo Bimbo's own website says: "In 2025, we expanded into Slovenia through the acquisition of Don Don". Sayari links Don Don to Grupo Bimbo, S.A.B. de C.V. in 4 hops through BB Global Investing Holding S.L.
   - Grupo Bimbo is a plaintiff in 4 Mexican cases in lawsuits.json (ids 31, 45, 51, 232; filed 2016–2024).
   - Caveat: the funding came **before** the acquisition by about 10 years. The money did not go to Bimbo. The firm it financed now belongs to a group that litigated against food regulation.
   - Earlier batch m5-mexico-a had recorded no funded link for Bimbo.
3. **The lender became a shareholder.** [A, high]
   - Parag Milk Foods: IFC's 2021 deal was equity plus convertible bonds. IFC converted the bonds in Sep 2025 and held 4.56% in Sep 2026.
   - Kilcoy Global Foods: IFC also invested equity (finding 1).
   - Two-hands overlap: Norway's Government Pension Fund Global and the Dutch APG pool appear as Parag shareholders. Norway and the Netherlands are both IFC shareholders. The dates of their holdings were not established (B, medium).
4. **Other public money beside the thesis lenders.** [A, high, from the lenders' own pages]
   - Proparco: €11m to Gaselia.
   - ADB: US$5.9m to Avrora.
   - IDA20 Private Sector Window: US$10m concessional loan to Afropa.
   - EU Horizon 2020: €900k grant to Healthy Bars.
   - These are separate channels with their own units. They are not added to the thesis amounts.
5. **Offshore layers in small deals.**
   - Yarych (Ukraine) sits under a Cyprus holding company (B).
   - Froneri Egypt's chain reaches a Luxembourg holding (B, medium, via a "possibly same as" link).
   - Creta Farm's post-restructuring owner is described as Dutch-Bulgarian (B, low).

## M8 result

No World Bank, EBRD or IDB debarment flag, `reputational_risk_*` flag or sanctions flag was found on any resolved borrower (searched, not found in the sources searched). The `regulatory_action` flags found were:
- Masan's subsidiary WinCommerce, with no details exposed.
- Group-level `owner_of_regulatory_action_entity` on Grupo Bimbo.
- Three minority shareholders of Parag (PSA only; not attributed to Parag).

## M4 result

No PEP was found on any resolved borrower or its shareholders and officers (searched with `traverse_network pep=true`, depth 2). Four groups could not be screened because the entity is not in Sayari: Gaselia, Creta Farm, Avrora and Amiri.

## Groups not resolved

- Rf - Tolkun Wc (TKM)
- Confectionery Plant Amiri (TJK)
- Heura Foods: entity resolved, but owners are not visible.
- Gaselia, Avrora, IBS, Afropa, Kadat: resolved only through lender disclosures. Sayari has little or no registry data for these countries.
