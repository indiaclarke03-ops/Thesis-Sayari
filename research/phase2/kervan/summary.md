# Kervan (TUR): Phase 2 summary (M1, M2, M3, M4, M6, M7, M8; M5 check)

Thesis Tier 1 money: 3 EBRD deals, US$77.6m (2024 US$): EBRD-N0358 "DFF - Kervan" 2018 (9.3), EBRD-N0575 "Kervan Capex Loan" 2023 (24.4), EBRD-N0687 "Project Confecto" 2025 (44.0).

## What was done
10 Sayari calls (one lookup_risk_factors shared across the four groups), 5 Tavily calls. Matched (high): Kervan Gıda Sanayi ve Ticaret A.Ş. (tax ID, MERSIS, LEI; ticker KRVGD), Kervan International AB (SWE), ErTi Food Handels GmbH (DEU).

## Coverage
Listed company. KAP data in Sayari sits on a separate ticker node with no shareholder links, so shareholders and subsidiaries come from KAP itself (company page = grade A; demerger notice read via a mirror = B). TUR trade Jan 2019 - Sep 2024. Trademarks are in USPTO, IMPI MARCIA, IP Australia and CIPO via Sayari.

## Strongest new findings
1. **A Turkish EBRD client that owns a Polish listed confectioner through a Swedish holding.** [A, high] KAP lists 18 subsidiaries. They include Kervan International AB (Sweden, "foreign holding", 100%), which sits above Tornellon Investments (Poland, 100%), ZPC Otmuchów S.A. (67%, listed on the Warsaw exchange) and PWC Odra S.A. (74.8%). They also include a 75% confectionery plant in Egypt and sales companies in the USA, UK, France, Germany (55%), Australia and Russia (Kervan RS Ltd). The thesis saw a single Turkish borrower. The EBRD-funded firm is a multinational with 3 manufacturing subsidiaries abroad (2 in Poland, 1 in Egypt). Poland has binding measures in regulation.json (SSB tax 2021, school marketing law 2015).
2. **No parent above the borrower.** [B, high] Seven individuals hold about 8-9% each (about 60% together, all private and not named), other A-shares 11.6%, free float about 25-28%. No corporate, state or offshore layer sits above the borrower. Offshore-type layers are below it (SWE -> POL), not above it.
3. **Brands to owner.** [B, high] BEBETO, DEXTERS (the UK Chewits/Fruit Factory owner, bought Dec 2016), KERVAN, TAPZ, BONY VITA, KOOSBY/KOOZBY, COSBY and LE CAFE are registered to the borrower itself. In Mexico (IMPI) these are BEBETO (2 registrations) and DEXTERS.
4. **Exports into regulated markets.** [B, medium] Trade records show shipments to Walmart's former Brazilian entity (BRA front-of-pack warnings), an Ecuadorian importer (traffic-light label), Ukraine's ATB-Market, BIM Maroc and its own UK/US/Egypt subsidiaries, Jan 2019 - Sep 2024. Countries are taken from buyer names.
5. **Upstream.** [B, medium] Gelatin from Pakistan and Brazil; sugar from Wilmar Sugar (flagged by Sayari for ILAB child and forced labour goods); glucose/starch from China; Matco Foods (PAK, ILAB child-labour flag). These are supplier-level flags.

## Module notes
- M3: no state, sovereign or public-pension holder of 5% or more (KAP).
- M4: no PEP. Watchlist paths are all 2-hop trade counterparties (sanctioned Russian entities via shared suppliers) and are not attributed.
- M5: no plaintiff match.
- M8: **the borrower carries a Sayari `regulatory_action` flag** ("listed as subject to enforcement action by regulatory authorities..."). The listing body and date could not be retrieved (C; do not publish until sourced). A separate Acuris node "Kervan Gida ... Limited Şirketi" is flagged for financial/organized crime in adverse media. It is low-confidence (different legal form; another "Yeni Kervan Gıda Ltd" exists) and is NOT attributed.

## Sayari calls by module
M1 5, M2 2, M6 1, M7 1, M8 1 (+1 facet). Strong: M2 (KAP + IP). Weak: Sayari KAP node lacks shareholder links; regulatory_action source opaque.
