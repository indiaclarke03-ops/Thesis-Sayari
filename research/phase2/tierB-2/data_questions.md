# Data questions: Tier B batch 2

These are notes for the record only. No thesis figure was changed.

1. **Kilcoy country (IFC-35839).** The thesis codes the deal CHN, and IFC lists China. The borrower is a Cayman company whose main operating asset is Australian (Kilcoy Pastoral, Queensland). Should the site show the jurisdiction of incorporation (CYM), the country of operations (AUS/CHN) and the thesis label side by side? IFC's SII is also inconsistent on the equity amount: the text says US$15m and the table says US$10m.
2. **Afropa (IFC-48425).** The project is mainly bottled-water capacity (mineral water, plus one CSD line in Liberia). The UPF classification depends on the CSD line. The US$10m IDA20 PSW co-loan is a separate channel and is not in the thesis amount, which is correct for the thesis scope.
3. **Kadat / Kings Beverage (IFC-44796).** Like Afropa, its products are water, juice and CSD. The thesis reason says "products not described: confirm".
4. **Healthy Bars (EBRD-N0655).** The EBRD's own release describes an *unfunded risk participation* (a guarantee of up to €5m) on a UniCredit Bulbank loan of €14.8m. The thesis treats it as a commitment of 8.1. Please check which amount and instrument type the thesis intended.
5. **Don Don Debt (EBRD-N0243/N0244).**
   - The thesis parent is "Don Don Debt", which reads like a project title. The legal group is Don Don (Slovenia), and Grupo Bimbo has owned it since 2025.
   - Proposed display: keep the thesis label, and add "now part of Grupo Bimbo (2025)" as a post-funding ownership note.
   - For any M5 count, this needs a rule. The funding predates the ownership by about 10 years. Should a link like this count as "belongs to a group that received public development finance"? We suggest recording it in a separate category, "funded firm later acquired by a litigant".
6. **Froneri (EBRD-N0312).** Froneri is a Nestlé/PAI Partners joint venture. The thesis has Froneri as its own parent, separate from Nestlé (Tier A). Should the deal also show under Nestlé as a co-owner?
7. **Parag IFC-33134.** Business Standard (2014) reports a US$15m IFC loan at the end of 2013. The thesis amount is 19.9 (2024 US$), which looks consistent with price indexing. No action needed.
8. **Creta Farm (EIB-20150735).** eKathimerini reports EIB funding of €15m under EFSI. The thesis borrower string is "AGRO FOOD INDUSTRY RDI (MGF)", which is consistent with an RDI/MGF window. The borrower later went through a 64.12% debt haircut, so the EIB loan may have been partly written off. Not verified.
9. **Top-30 flag.** The thesis H1 top-30 list is not in `inputs/`. `on_global_top30` is set to N everywhere, except Froneri, which is coded "Y (Nestlé co-owner)" on the assumption that Nestlé is on the list. Please confirm.
10. **Unresolved.** Tolkun (TKM) and Amiri (TJK) could not be matched to any registry entity. For Amiri, it is still open whether the Dushanbe lender "DCF.TJ" is a public (municipal) fund.
