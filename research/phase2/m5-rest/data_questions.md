# Data questions: M5 part B (for the record only; no thesis figures changed)

1. **Row 138 parent label.** The thesis labels the row "Sigma Alimentos (Alfa)". The co-plaintiff Qualtia Alimentos Operaciones, however, is a Xignux company (Sayari: subsidiary_of Xignux; Xignux press releases), not Sigma. Row 176 (Qualtia alone) has a blank parent.
2. **Tier-1 deals with t1 = 0 and parents absent from firms.json.** IDBI-12886-01 (Sigma, sc_t1 60.3) and IFC-48820 (Comercializadora PepsiCo, sc_t1 75.0) are `tier1: true` on the supply-chain measure. Sigma and PepsiCo are not among the 82 parents in `firms.json`. Whether these count as "groups that received public development finance" for the M5 headline depends on the measure. Both are reported here, with the measure stated.
3. **Coca-Cola-system entities with a blank parent.**
   - Row 189 (Nacional de Alimentos y Helados = Bokados) is 99.99% owned by Arca Continental (AR2016).
   - Rows 37 and 92 (Jugos del Valle / JDV Kolact) and rows 7 and 121 (Santa Clara, owned through JDV since 2012) are Coca-Cola system joint ventures.

   All five have `parent: null`, and the pilot (parent == "Coca-Cola system") therefore missed them. With these rows the Coca-Cola system lawsuit count would be 13 + 5.
4. **IFC-30372 (McCormick & Company Incorporated, 2019, World Region).** The recorded amount is US$1,206.3m, which is unusually large for an IFC food deal. The IFC disclosure URL returned 404 on 2026-12-02. Thesis amount used as given.
5. **Rows 40 and 54 "PepsiCola".** These were mapped to Pepsi-Cola Mexicana, S. de R.L. de C.V. by name (medium confidence).
6. **Row 5 "Gasesosas Colombianas".** This is a spelling variant of Gaseosas Colombianas S.A.S. (NIT 860005265). Row 6 "Mccormik" = McCormick.
7. **PNS de Colombia.** The only Sayari node has NIT 901095420 (a post-2017 registration), whereas the IFC borrower dates from 2010. The 2010 deal may have gone to a predecessor entity.
8. **Wow Nutrition (IFC-37070, 2016).** In Sayari (CNPJ 02.338.823/0001-57), the company name carries "em recuperação judicial", i.e. it is in judicial recovery.
9. **Chipita (IFC-32940, 2013).** The thesis parent label is "Chipita". Chipita Global has belonged to Mondelez since Jan 2022, after the funding. The label is correct as of the funding date; this is noted for any "current group" view.
10. **Unknown plaintiffs.** 48 in-scope Mexico company rows record the plaintiff as "Unknown", so they cannot be linked. This caps any Mexico link rate.
11. **USA.** There are no `plaintiff_type == "Company"` rows. Row 16 (Illinois Retail Merchants Association plus individual grocers such as Berkot Ltd) is typed "Industry Association" although it names companies.
12. **Row 45** lists both "Grupo Bimbo, S.A.B. de C.V." and "Grupo Bimbo, S.A. de C.V.", most likely the same company before and after the SAB conversion. It is counted once.
13. **Naturasol.** The only Sayari node named "NATURASOL, S.A. DE C.V." owns pet-food trademarks (American Dog, Goodog and others). It may not be the IDB/IFC-funded snack and honey firm, so a Naturasol linkage test was not possible.
