# Data questions: M5 Mexico part A (for the record; thesis figures not changed)

1. **IFC-48820 borrower name.** deals.json has "Comercializadora PepsiCo S. de R.L. de C.V.", which matches IFC's summary header. IFC's sponsor text and PepsiCo's Exhibit 21 use "Comercializadora PepsiCo **Mexico**, S. de R.L. de C.V.". This is treated as the same legal entity.
2. **IFC-48820 amount.** The deal is `tier1 = true` but `t1 = 0.0` (`sc_t1 = 75.0`, supply-chain measure). That is why PepsiCo is not among the 82 parents in firms.json even though it is a lawsuit parent. Any M5 headline must state the measure.
3. **Null thesis parents for multinational subsidiaries.**
   - Lawsuit 114 (Confitería Alegro): PepsiCo subsidiary per Exhibit 21.
   - Lawsuits 113 and 118 (Envasadora La Suprema): Danone subsidiary per Danone's 2023 list.
   - Lawsuit 229 (Embotelladora Garci-Crespo): Pepsi Bottling Group subsidiary in historic SEC-derived data; now a GEPP brand.
   - Lawsuit 203 (Effem México): parent null, though lawsuit 91 lists Effem with Mars.
4. **Lawsuit 12 (Embotelladora y Distribuidora GEPP), parent "PepsiCo".** Grupo GEPP is controlled jointly by Cultiba and Polmex. PepsiCo holds 20%. The label overstates PepsiCo's control.
5. **Lawsuit 195, "Bebidas y Regresco de Nogales".** Probably a typo for Bebidas Refrescantes de Nogales, S.A.P.I. de C.V. (lawsuit 96). Treated as one company.
6. **Lawsuit 196, "Compañía Industria Azucarera (CIASA)".** Not found in Mexican registries in Sayari (only a Bolivian CIASA). The name may be mis-transcribed ("Industrial").
7. **Lawsuit 31/51 Ricolino.** Sold by Grupo Bimbo to Mondelez in 2022. The 2020 filings predate the sale, and lawsuit 31 was resolved in 2025, under Mondelez ownership.
8. **Danone deals.** The four EBRD "Danone CIS" rows (2010) and IFC-34376 (2014) are non-Tier-1 with t1 = 0. They are reported here only as "DFI-funded affiliate in deals.json", never as Tier-1 money.
