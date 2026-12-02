# Wow Nutrition: Phase 2 summary (M1, M2, M3, M4, M5, M6, M7, M8)

Thesis Tier 1 money: IFC-37070 (2016), at least US$70.2m in 2024 US$. This is the thesis amount, used as given.

## What was done
- 12 Sayari calls and 5 Tavily calls (one failed extract). See call_log.csv.
- The borrower was matched at high confidence on name and CNPJ 02.338.823/0001-57.

## Coverage
- **Brazil Receita Federal:** shows the subsidiaries of the S.A.s but **not their shareholders**. Brazilian S.A.s do not file shareholder lists with Receita.
- **Ownership source:** the % figures come from IFC's own ESRS (grade A) and from press.
- **Trade data:** very little. 20 rows to Paraguay, matched on a name-only node.

## Strongest findings
1. **IFC invested in a holding company, and was itself a shareholder.** **[A for the investee and owners; B for the equity split]**
   - IFC ESRS 37070 names the investee as BS&C Empreendimentos e Participações S.A. That is the group holding, not the operating S.A. named in deals.json.
   - The ESRS says the holding was jointly controlled by the founding family (60%, private individuals, counted not named) and One Equity Partners (40%).
   - Press (BevNET, Valor) gives the package as US$25m equity plus a US$15m five-year loan, in Sept 2016.
   - At the 2017 court filing, IFC was listed among the shareholders, alongside FIP BFT, OEP, Porto Novo Participações and the family.
2. **The borrower filed for court-supervised reorganisation nine months after IFC came in.** **[A for status; B for detail]**
   - Wow filed for recuperação judicial in June 2017 (VEJA, 21 Jun 2017), seeking to restructure R$392.3m of debt.
   - The filing followed a block on invoice issuance by the São Paulo state tax authority on 1 Jun 2017, over R$89m of declared ICMS debt. That is the state acting as creditor and enforcer.
   - The registry name still carries "EM RECUPERACAO JUDICIAL". A court trustee report from April 2025 shows the plan approved and in its compliance phase. The four co-debtors are Wow, Gold Nutrition, Brasfanta Amazônia and BS&C Empreendimentos.
3. **A possible Dutch layer on the private-equity side.** **[B, medium]**
   - An earlier One Equity Partners vehicle, OEP Brasil Nutrição Participações Ltda. (closed 15 Aug 2015), had two foreign shareholders. One was a Dutch cooperative, OEP BPO Coöperatief U.A., at an Amsterdam address. The other was a Delaware LLC of the JPMorgan group.
   - The vehicle that held the 40% in 2016–17 ("OEP Nutrição Participações") was not found in Sayari. So the Dutch hop is not confirmed for the IFC period.
4. **Brands.** **[B, medium]** The Mexican SUFRESH mark is owned by "WOW INDUSTRIA E COMERCIO LTDA.", an earlier form of the borrower's name. Feel Good and the sweetener brands were not found in the IP data searched.

## Other modules
- **M3:** no state shareholder (searched, not found in the sources searched). IFC was a multilateral shareholder.
- **M4:** no PEP or sanctions path. Officers were counted, not named.
- **M5:** no membership found in ABIR, AFREBRAS or ABIA.
- **M6:** no import rows.
- **M8:** Sayari flags the group `controlled_by_mass_business_registration`. Sayari's own definition says this is not conclusive. The IFC ESRS recorded 83 labour lawsuits by the Public Prosecutor at appraisal.

## Calls by module
M1 8, M2 2, M4 1, M7 1. Tavily: M1 3, M8 1, M5 1.

## Strong and weak modules
- **Strong:** M1 (IFC ESRS), M8 (insolvency).
- **Weak:**
  - Shareholders of the S.A.s are not in the registry.
  - Trade, upstream and IP data are thin.
