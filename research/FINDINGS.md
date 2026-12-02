# FINDINGS: what Sayari adds to *Public Money, Corporate Power, and the Ultra-Processed Food Transition*

Phase 2 synthesis, 2 Dec 2026.

**How to read this file**
- The thesis is a finished project. Its figures are used exactly as given (US$m, 2024 prices; "at least US$6.43bn" is a lower bound) and are never recomputed here.
- Every finding below is something the thesis could not see.
- **Grades.** A = primary document from its official publisher. B = Sayari relationship or reputable secondary source. C = weak; not used in headlines.
- **Confidence** = whether the Sayari entity is the same legal entity as the one in the thesis data.
- **Language.** A link is not wrongdoing. A PEP link is not evidence of wrongdoing. Supply-chain flags describe suppliers, not the funded firm.
- **Sources.** Each finding lists its source files under `research/`. Each row there carries `source_url` and `retrieved_date`.

Findings are ranked by evidence grade first, then by public interest.

---

## 1. From the bank to the courtroom: 20 lawsuits against food regulation came from groups that also control a DFI-funded borrower
**Claim.** Of the 140 lawsuits in the Lighthouse Reports litigation data (`lawsuits.json`) brought by a named company, 20 (14%) were filed by companies whose parent group controls, or jointly controls, a borrower in the thesis's Tier 1 deals.

| Group | Lawsuits | Funded borrower (thesis deal, year, US$m) |
|---|---|---|
| PepsiCo | 13 (Sabritas, Pepsi-Cola Mexicana, Gamesa, Confitería Alegro, Comercializadora PepsiCo México and others) | Comercializadora PepsiCo México, IFC-48820, 2024, 75.0 (supply-chain Tier 1). The plaintiff in suit 103 *is* the IFC project company. |
| The Coca-Cola Company / Export Corporation | 3 | Holding Tonicorp (Ecuador), jointly controlled with Arca from April 2014, IFC-36550, 2015, 51.6. TCCC is also a minority holder of funded CCI (20.09%) and CCHBC. |
| Sigma Alimentos (Alfa) | 2 | Sigma Alimentos S.A. de C.V. itself, IDBI-12886-01, 2019, 60.3 (supply-chain Tier 1) |
| Nestlé | 1 (Nestlé México, AR 553/2022) | Nestlé Egypt (EBRD 2014, 14.7) and LLC Volynholding, Ukraine (EBRD 2023, 46.5) |
| Arca Continental | 1 (Bokados, 99.99% Arca) | Holding Tonicorp, IFC-36550 (joint control with TCCC) |

**Evidence.** `research/m5_litigant_links_all.csv` (class `C1_common_control`).
- The ownership hops come from SEC 10-K Exhibit 21 subsidiary lists, issuer financial statements, IFC and IDB Invest disclosures and Arca filings.
- Sayari alone rarely showed corporate owners for Mexican subsidiaries.

**Grade and confidence.** 16 of 20 are grade A; 15 are high confidence and 5 medium.

**Timing.**
- 13 lawsuits came before the funding: every PepsiCo case, because the IFC deal is from 2024.
- 3 came after the funding: Sigma ×2 and Bokados.
- 4 have funding both before and after: TCCC ×3 and Nestlé.

**Caveats.**
- 48 Mexican company rows name the plaintiff only as "Unknown" and could not be tested. The rate is therefore a lower bound on a partial denominator.
- 8 further lawsuits link only through a shared minority shareholder (Coca-Cola FEMSA, Jugos del Valle, Grupo GEPP).
- 8 share only the "Coca-Cola system" franchise label.
- Neither of these groups is counted. Each channel keeps its own unit, and no amounts are added across groups.

## 2. Both of the thesis's supply-chain Tier 1 deals went to groups whose Mexican subsidiaries sued over food regulation
**Claim.** The thesis has exactly two supply-chain Tier 1 deals, and both trace to groups whose Mexican subsidiaries sued over Mexico's labelling, tax or marketing rules:
- **IFC-48820 (2024, US$75.0m):** supplier finance around Comercializadora PepsiCo México.
- **IDBI-12886-01 (2019, US$60.3m):** Sigma Alimentos.

**Evidence.** `inputs/thesis/deals.json` (`sc_t1`), plus `m5_litigant_links_all.csv` (lawsuit rows 103, 30, 40, 54, 74, 76, 94, 97, 106, 111, 114, 124, 125, 138, 184).

**Grade and confidence.** A, high.

**Caveat.** IFC-48820 finances PepsiCo's suppliers, not PepsiCo itself.

## 3. Most "Coca-Cola system" money went to bottlers controlled by others
**Claim.** Of the US$1,027.7m the thesis books to the Coca-Cola system:

| Controlling owner | US$m | Deals |
|---|---|---|
| AG Anadolu Grubu Holding (Türkiye), through Coca-Cola İçecek | 642.3 | 8 |
| MCS Holding, a Mongolian group with no Coca-Cola equity | 148.5 | 4 |
| Coca-Cola HBC (TCCC a ~21% minority holder) and Cobega (~70%) | 145.0 | 2 |
| Arca Continental and TCCC, joint control (Tonicorp) | 51.6 | 1 |

The 2012 Tonicorp loan (US$40.4m) predates the Arca/TCCC purchase of April 2014.

**Evidence.**
- CCI annual report and KAP: shareholdings of 40.12% / 20.09% / 10.14%.
- AG Anadolu holds 43.05% of Anadolu Efes.
- CCI holds 99.34% of CCBPL (through CCI International Holland B.V.), after buying 49.67% from a TCCC subsidiary in November 2023.
- EBRD 2015 disclosure (MCS) and Arca's April 2014 release.
- Files: `research/phase2/coca-cola-system/upgrades.csv`, `research/modules/M1_summary.md`.

**Grade and confidence.** A, high.

**Caveat.** "Coca-Cola system" stays a valid franchise label. The site shows both the label view and the equity view.

## 4. The lender was also the owner
**Claim.** In at least 8 funded groups, the thesis lender also held equity in the firm it lent to:

| Lender | Group | Equity held |
|---|---|---|
| EBRD | Atlantic Grupa | 8.53%, July 2010, alongside €30m of mezzanine debt; sold down to 2% by 2016 |
| EBRD | Danube Foods | €20m equity next to €60m mezzanine |
| EBRD | Cris-Tim | 5.01% at the 2025 IPO |
| EBRD | Podravka Agri | €50m, 2024 (not a thesis deal) |
| IFC | PNS de Colombia | Preferred shares 2010; US$20m equity 2018; exited 2019 |
| IFC | Wow Nutrition | US$25m equity plus a US$15m loan, 2016 |
| IFC | Kilcoy Global Foods | US$10m equity plus a US$20m loan, 2015 |
| IFC | Parag Milk Foods | Converted its bonds in September 2025; 4.56% in September 2026 |

Germany's state development bank **DEG** held 8.49% of Atlantic Grupa next to EBRD, with a supervisory-board seat until 14 Dec 2011.

**Evidence.** Zagreb exchange filings, CCHBC 2019 financial statements, IFC SII pages, a BSE filing, and EBRD press releases. Files: `research/all_state_links.csv`, `all_upgrades.csv`, `research/phase2/*/summary.md`.

**Grade and confidence.** A, high, except IFC–Dodla Dairy, which is B and is not counted.

**Caveat.** Holding equity is standard practice for DFIs. Stated as a fact, not a judgement.

## 5. Two hands of the same state
**Claim.** These are cases where a state body owned or financed firms that the same lenders funded:
- **Croatia and Podravka.** The Croatian state held 27.3% of Podravka in 2015 and 25.5% in 2023–24, while EBRD (of which Croatia is a shareholder) lent to Podravka in 2013 and 2014 (US$69.2m).
- **Saudi Arabia and Almarai.** The Saudi Public Investment Fund held 16.32% of Almarai, moved to SALIC in March 2021 (16.3% at end-2024). Meanwhile IFC lent up to US$150m (2017; thesis US$188.1m) for Almarai's share of its Egyptian joint venture with PepsiCo.
- **Kazakhstan and RG Brands.** Kazakhstan's state Development Bank (Baiterek group) lent KZT 4.9bn, partly from National Fund resources, plus KZT 5.3bn in a 2024 syndicate. The borrower was the same RG Brands operating company that IFC and EBRD financed.
- **Ecuador and Tonicorp.** BIESS, Ecuador's social-security bank, holds Tonicorp shares worth US$34.16m (end-2025).

**Evidence.** ZSE filings, Almarai annual report 2024, KASE filings, BIESS 2025 report. Files: `research/all_state_links.csv`, `research/phase2/{almarai,rg-brands}/`.

**Grade.**
- Podravka (2023–24), Almarai (2024), RG Brands and BIESS: A.
- Podravka 2015 and the PIF's 2017 date: B.

**Caveats.**
- State ownership is described, not judged.
- The BIESS percentage and its dates relative to the IFC deals are not established.

## 6. Former ministers at the top of funded firms
**Claim.** At three funded firms, a former minister holds a senior board or executive role. In all three cases the office came first. Sayari's PEP data flagged none of the three people.

- **Podravka (EBRD 2013, 2014).**
  - Since 3 Feb 2021, the President of the Management Board has been **Martina Dalić**.
  - She was Croatia's Minister of Finance (29 Dec 2010 – 23 Dec 2011), and in that period an ex officio member of EBRD's Board of Governors.
  - She was then Deputy Prime Minister and Minister of Economy, Entrepreneurship and Crafts (Oct 2016 – May 2018).
- **Edita Food Industries (IFC 2019, 2023).** **Mounir Fakhry Abdel Nour** has been a board member since at least 2018, so through both IFC approvals. He was Egypt's Minister of Trade and Industry (July 2013 – Sept 2015) and earlier Minister of Tourism (2011–12).
- **Coca-Cola Beverages Pakistan (IFC 2016, 2022, 2023).** A current director, **Syed Babar Ali**, was Pakistan's caretaker Federal Minister for Finance, Economic Affairs and Planning (23 Jul – 19 Oct 1993).

**Evidence.** Podravka press release and board page; Edita leadership page and annual report 2018; Pakistan Cabinet Division record; CCBPL and CCI filings. Files: `research/all_pep_links.csv`.

**Grade and confidence.** High confidence for all three.
- Podravka: appointment and offices A (Podravka's own site); EBRD-governor seat B.
- Edita: A.
- Pakistan: office dates A; directorship B.

**Caveats.**
- A PEP link is not evidence of wrongdoing.
- Each person is named only with office and dates (rule 6).
- Other PEP-flagged officers are counted, not named.

## 7. Funded firms change hands, often to the multinationals
**Claim.** Several firms built with thesis money were later sold to global groups. Among them are Coca-Cola HBC and Grupo Bimbo, a plaintiff in four Mexican lawsuits.
- **Danube Foods (EBRD 2011, 2015; US$264.6m):**
  - Bambi went 100% to Coca-Cola HBC on 18 Jun 2019.
  - Knjaz Miloš went to a joint venture with PepsiCo, Aug 2019.
  - Imlek went to Velatte Bidco.
- **Don Don (EBRD 2015, Serbia and Slovenia; US$14.7m):** bought by Grupo Bimbo in 2025.
- **Frikom (Fortenova; EBRD):** sold in 2021 to Nomad Foods, whose parent is incorporated in the British Virgin Islands.
- **Almarai's Egyptian business (IFC 2017; EBRD 2018, 2019):** PepsiCo co-owned it (48%) until 2023, so a global top-30 firm co-owned it through all three deals.

**Evidence.**
- Bambi: CCHBC 2019 financial statements (A).
- Don Don: Bimbo ownership (A); Sayari 4-hop path through BB Global Investing Holding SL (B).
- Frikom: Nomad Foods SEC 20-F (A).
- Almarai: IFC SII and ESRS pages (A).
- Files: `research/phase2/{danube-foods,tierB-1,tierB-2,almarai}/`.

**Grade and confidence.** A, high, except Knjaz Miloš and Imlek (B, high).

**Caveat.** A later sale says nothing about the lender's decision at the time.

## 8. Development finance for an acquisition
**Claim.** IDB Invest's 2018 loan to CMI (IDBI-12167-01; thesis US$85.8m, Guatemala) was stated to be partly "to finance the purchase of 50% of the shares of ... Pronaca in Ecuador, for an amount of up to US$140 million". Pronaca makes processed meats (Plumrose, Fritz, Mr. Pollo).

**Evidence.** IDB Invest project page. File: `research/phase2/cmi/`.

**Grade and confidence.** A, high.

**Caveat.** The same page shows a revised scope (US$50m for restaurants and cattle). Whether the acquisition money was disbursed is not confirmed.

## 9. Offshore holding layers: a minority of deals, concentrated in a few groups
**Claim.** 34 of the 137 Tier 1 deals re-traced at high or medium confidence pass through at least one listed holding jurisdiction in the current ownership chain: Netherlands, Luxembourg, Cyprus, Malta, Switzerland, Jersey, Guernsey, BVI, Cayman, Singapore or UAE free zones. These deals total US$1,832.9m of US$6,194.6m.
- **Main cases:**
  - Yıldız/Ülker: pladis Foods Ltd ← UMV Global Food Investments (**Jersey**) ← two Dutch holding companies; from Ülker's own 2024 filing.
  - Müller: Luxembourg S.e.c.s. since 2011.
  - Danube Foods: Dutch and Luxembourg holding companies (NL/LUX).
  - Kilcoy: Cayman and Singapore.
  - Nuvibev: a Malta holding company that IFC's disclosure does not mention.
  - Cris-Tim: Cyprus.
  - Mlinar: Luxembourg and Guernsey.
  - RG Brands: Dubai International Financial Centre (DIFC).
- **Most other borrowers trace to a domestic owner with no offshore layer.** This includes all of PRAN-RFL, Atlantic Grupa, Bauducco, Lantmännen and FrieslandCampina.

**Evidence.** `research/all_disclosure_retrace.csv`, `all_ownership_paths.csv`, and the Ülker 2024 KAP attachment.

**Grade.** Mixed: A for Ülker, Müller (legal form) and Cris-Tim; B for the rest.

**Caveats.**
- Three deals are on the list only because the parent itself is headquartered in Switzerland: Nestlé ×2 and CCHBC. Without them, 31 deals.
- RG Brands' DIFC holding company was registered in Nov 2021, after its deals.
- Bermuda (the Almarai joint-venture vehicle) and a Curaçao foundation matched by name only (CMI) are outside the list and are reported separately.
- Described, not judged.

## 10. "Local food security" capacity mainly serves export markets
**Claim.**
- **PRAN-RFL:** trade records show 84–90% of export shipments from four IFC-funded PRAN companies (2023 onward) going to countries with a binding UPF measure in the thesis regulation data. The products are sugary drinks, juice drinks, biscuits, confectionery and noodles, and the destinations include India, Saudi Arabia, the UK, Malaysia, Australia and the US. IFC's own disclosure for 47376 describes the borrowers as exporting to 145 countries.
- **Atlantic Grupa:** trade records show 86 shipments (mostly chocolate) from Atlantic Štark to Russia, Feb 2022 – Nov 2024.
- **Bauducco:** export rows to Colombia continue through October 2025, after Colombia's 2023 UPF tax.

**Evidence.** `research/all_downstream.csv`.

**Grade and confidence.** B, high for PRAN; B, medium–high for Atlantic and Bauducco.

**Caveats.**
- Trade data starts in 2023 for Bangladesh and covers only some corridors.
- "Binding" means any binding measure in `regulation.json`.
- Shipment counts are not volumes.

## 11. Upstream: forced-labour and deforestation flags on the suppliers of funded plants
**Claim.**
- **PRAN-RFL:** trade records show all of its top 10 palm-oil suppliers (59 suppliers in total, all Malaysian refiners) flagged by Sayari for EUDR palm-oil risk and for the US Department of Labor's child and forced labour goods list (ILAB). IFC's 2024 PRAN loan (47376) finances imported vegetable fat and sugar.
- **Ülker:** 2 of its 18 direct suppliers carry EUDR cocoa and ILAB flags.

These are the risks the lenders' own exclusion lists screen for. The lenders do not screen UPF, which is thesis H2.

**Evidence.** `research/all_upstream.csv`, `all_flags.csv`, with flag definitions quoted.

**Grade and confidence.** B, high.

**Caveat.** A supplier flag describes that supplier's wider trade. It is not a finding about the funded firm's own labour practices.

## 12. Integrity and conduct records the thesis did not carry
- **Debarment:** no World Bank, EBRD or IDB debarment flag on any matched entity, current or former, in the sources searched.
- **Patisen (Senegal; IFC 2011, US$21.8m):** "Patisen S.A." appears in South Korea's sanctions designations of 1 Nov 2024, which relate to North Korea's dispatch of workers overseas. Secondary reporting (RUSI, VOA) describes North Korean workers at a Patisen site. **B, high match.** The South Korean government's own release has not yet been retrieved, so this is not a headline.
- **PNS de Colombia (IFC):** IFC's own accountability office (CAO) handled a 2013 complaint about pollution and noise at the Cajicá plant. It ended in a mediated agreement and closed in 2023. **A.**
- **Wow Nutrition (IFC 2016):** entered court-supervised reorganisation (recuperação judicial) in June 2017, nine months after IFC's equity and loan, following tax-debt blocks. **A/B.**
- **Maspex Olympos Kft. (a Maspex subsidiary):** fined HUF 335.95m by Hungary's competition authority (GVH) on 5 Jun 2026 for resale price maintenance, in a settlement. **B.** Subsidiary-level; not attributed to the group.

## 13. Brands people recognise are often held outside the funded company
**Claim.**
- **Ülker:** the Ülker, Biskrem, Alpella and Cola Turka trademarks are held by Yıldız Holding, not by the funded borrower Ülker Bisküvi.
- **CMI:** Pollo Campero, INA and about 100 other marks are held by CMI IP Holding in Luxembourg.
- **Naturasol:** 19 Naturasol trademarks are held personally by one shareholder, counted and not named.

**Evidence.** `research/all_brands.csv`, from the IMPI MARCIA, US and other trademark records available in Sayari.

**Grade and confidence.** B, high.

## 14. What Sayari can and cannot see
**Claim.** Coverage varies enormously:
- 39 of 94 thesis countries have no registry in Sayari that carries shareholders.
- 7 have no country-specific source at all.
- Only 11 countries have historic PEP data, and only 6 have asset declarations.

The three ministers in finding 6 were not flagged by Sayari's PEP data. The cleanest findings in this file came from pairing Sayari's graph with primary documents.

**Evidence.** `research/m0_country_scores.csv`, `modules/M0_summary.md`.

**Grade.** A, as a description of the data.

## 15. Other public channels reach the same groups, each in its own unit
**Claim.** Beyond the thesis's four lenders, public money and public holders reach the Tier A groups through several more channels. The firm × channel matrix (`research/channel_matrix.csv`) counts channels only and never adds dollars. On that count:
- Coca-Cola system: 7 of 8 channels.
- Atlantic Grupa and Nestlé: 6 each.
- Almarai, FrieslandCampina and Lantmännen: 4 each.
- Five groups: only the thesis DFI channel was found.

**Examples (each in its own amount type):**
- **Norway's sovereign fund (NBIM), end-2024:** holds every listed layer of the Coca-Cola system: CCI, Anadolu Efes, AG Anadolu, CCHBC, Coca-Cola FEMSA, FEMSA, Arca and TCCC. Norway is also a shareholder of IFC and EBRD, which lend to the same bottlers. `holding_market_value`, A.
- **BNDES (Brazil's state development bank):** lent to Bauducco five times, 2008–2017, including BRL 30.7m in 2011 for the Rio Largo plant, which also receives an Alagoas state tax incentive. `loan_commitment`, A (BNDES open data).
- **FrieslandCampina Nederland:** a €90.06m Dutch renewable-energy subsidy (SDE++, March 2026). `subsidy_award`, A.
- **Nestlé USA:** USD 293m in federal procurement, mainly from the US Defense Commissary Agency (FY2011–25). `procurement_obligation`, A. Separately, Good Jobs First lists USD 339m of state and local subsidies, a different amount type that is never added to the procurement figure.
- **Almarai:** at end-2024 it owed SAR 612m to SIDF and SAR 366m to ADF, two Saudi state lenders. Outstanding balances, recorded as `loan_commitment` with a note.

**Evidence.** `research/phase2/m10-channels/channel_records.csv`. Sources: NBIM's 2024 holdings file, EU State Aid Transparency (TAM), BNDES open data, TED, the USASpending API and Good Jobs First.

**Caveats.**
- 157 EU state-aid rows are published only as ranges, so their amounts are left blank.
- National subsidy registers were not searchable for the UK, Türkiye, Serbia, Kazakhstan, Bangladesh or Latin America.
- No export-credit-agency record was found.
- "Searched, none" is not "none".

---

## What this adds to the thesis (drafts for the author to rewrite)

*Draft 1.* The thesis showed that four development banks committed at least US$6.43bn to ultra-processed food manufacturers, mostly out of public view. Corporate-registry and trade data take that finding from the deal to the network. The firms behind the money are not a scattered set of local borrowers. In several cases they are the same groups that went to court against food regulation:
- 20 of the 140 lawsuits brought by named companies came from groups that also control a DFI-funded borrower.
- Both of the thesis's supply-chain Tier 1 deals went to such groups.

*Draft 2.* The state appears inside the industry in more than one role. Development lenders were also shareholders in at least eight funded groups. States that own the lenders also owned funded firms: Croatia in Podravka, Saudi Arabia in Almarai. Former finance and trade ministers lead or sit on the boards of firms financed by banks they once helped govern. None of this is evidence of wrongdoing. It shows that "regulating with one hand and financing with the other" is often literal, and sometimes runs through the same institutions and people.

*Draft 3.* The network view also sharpens the thesis's limits. Ownership through offshore holding companies is real but concentrated: about a quarter of re-traced deals, in a handful of groups. Funded firms change hands, often to the multinationals the thesis treats as the core of the industry. And what can be seen depends heavily on where a firm is registered. An empty result in Bangladesh or Kenya means "not visible", not "not there".
