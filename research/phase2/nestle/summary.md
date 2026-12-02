# Nestlé: Phase 2 summary (M1, M2, M3, M4, M5, M6, M7, M8)

Thesis Tier 1 money: 2 EBRD deals, US$61.3m (2024 US$):
- N0196 Nestlé Egypt, 2014, US$14.7m
- N0586 RLF Volynholding, Ukraine, 2023, US$46.5m

COI grade 3 (litigation). These are lender commitments. They are not added to any figure below.

## What was done
- 22 Sayari calls and 6 Tavily calls.
- Primary documents retrieved:
  - the EBRD project summary (PSD 54570)
  - Nestlé's Financial Statements 2024, list of group companies
- These make the key ownership hops grade A.

## Coverage
- **Ukraine (registry via Sayari):** the shareholder, Société des Produits Nestlé S.A. No percentage.
- **Egypt (Cedar Rose):** the beneficial owner, Nestlé SA.
- **Mexico:** the Sayari node for Nestlé México conflates some foreign identifiers. Its owner is not shown.
- **Nestlé S.A. shareholders:** BlackRock and Capital Group entities in the first 50 rows. No state or public fund in that page. NBIM and other state funds are left to M10.
- **IMPI:** no trademark nodes were linked to Marcas Nestlé through the MCP.
- **Trade:** good for Egyptian imports.

## Strongest findings
1. **EBRD financed the whole Ukrainian project. Three and a half months later, Ukraine's anti-corruption agency listed the group as a "war sponsor".** **[A for the loan and ownership; B for the listing]**
   - EBRD approved a EUR 42m senior secured loan to LLC Volynholding on 19 July 2023. That equals 100% of the stated project cost: a new plant in Smolyhiv, Volyn, which opened in June 2025.
   - EBRD's additionality statement says such financing is "not available in the market from commercial sources on reasonable terms". The borrower is "a fully owned subsidiary of Nestlé S.A." (PSD).
   - Nestlé's FY2024 group list shows Volynholding at 100%. It shows Nestlé Rossiya LLC and Nestlé Kuban LLC (Russia) at 100% too.
   - Sayari flags Nestlé Rossiya under the Ukraine Sanctions List of the National Security and Defense Council (NSDC). The listing date is not shown.
   - On 2 November 2023, Ukraine's NACP added Nestlé to its "international sponsors of war" list (press). That list is not a sanctions list.
   - Per checko.ru (C), Société des Produits Nestlé S.A., the direct registered shareholder of Volynholding, has also been a founder of Nestlé Rossiya since 24 December 2020.
2. **Litigant and borrowers share one parent (M5).** **[A, high]**
   - Nestlé México, S.A. de C.V. was the plaintiff in AR 553/2022 (Mexican Supreme Court; labelling and marketing; filed 2020, resolved 2024).
   - It is 100% owned by Nestlé S.A., as are both EBRD borrowers (FS 2024).
   - Funding came both before the suit (2014, Egypt) and while it was pending (2023, Ukraine).
   - Sayari alone gave only a trade path. The equity path comes from the issuer filing.
3. **Upstream palm oil at the funded Egyptian plant (M6).** **[B, medium]**
   - Trade records show shipments of edible fat/oil mixtures (HS 1517.90) from PT SMART Tbk (Sinar Mas palm group, Indonesia) to Nestlé Egypt, August to September 2026. Nestlé Egypt is matched by entity ID. PT SMART is the top supplier bucket, with 91 rows.
   - Sayari flags PT SMART for `exports_eudr_shipment_palm_oil`.
   - Other suppliers: Altınmarka (Türkiye, cocoa; `exports_ilab_child_labor`) and PT Givaudan Indonesia (palm flag).
   - Infant-grade oil blends came from Lípidos Santiga (Spain), 2023-2025.
   - These flags sit at supplier level. They are not findings about these shipments.
4. **Brands (M2).** **[A for the entity; B for the mapping]** Nestlé's Mexican brands sit with Marcas Nestlé, S.A. de C.V., 100% owned by the group. Mark-by-mark IMPI ownership was not confirmed. Torchyn, the brand of the funded Ukrainian plant, came with Nestlé's 2003 purchase of 100% of Volynholding.

## Caveats
- The Sayari node "Nestlé Venezuela S.A." carries Nestlé S.A.'s LEI and its shareholder list. It is a conflated node and is treated as Nestlé S.A.
- The two-hop watchlist hits are trade adjacency. They are not attributed.
- Flags on Nestlé México and Nestlé España (`regulatory_action`) are group or conflated-node signals (C).
- M7 (downstream) was not run, and neither was upstream for Volynholding (budget).

## Sayari calls by module
M1 8, M2 4, M3 1, M4/M8 3, M5 4, M6 3 (one call counted under M1/M3). Total 22.
