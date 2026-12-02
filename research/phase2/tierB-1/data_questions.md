# Data questions: Tier B batch 1 (logged only; thesis inputs unchanged)

1. **Makprogres split across three parent labels.**
   - EBRD-N0402 ("Dff - Makprogres"), EBRD-N0651 ("Rsf - Sparkasse - Makprogres") and EBRD-N0707 ("Rsf - Sparkasse - Makprogres Wc") are all the same company, Makprogres DOO Vinica (EMBS 5602092).
   - In firms.json they count as up to 3 of the 82 parent groups.
2. **Turkmen DFF/DLF labels.**
   - The parents "Datly Sherbet", "Dff - Tolkun", "Dff - Berk" and "Dlf - Salkyn Icecream" are deal names, not groups.
   - EBRD describes Datly Sherbet as part of the family-owned Taze Ay holding. Taze Ay's own EBRD deals (N0137, N0180, N0278, N0322) have parent = null and are not Tier 1.
3. **Rupshi Foods parent.**
   - The thesis parent is "Rupshi Foods". IFC names City Group as sponsor and guarantor.
   - IFC-43149 (Rupshi Flour Mills, City Group) has parent = null.
4. **Edita: same issue as Rupshi.** No change, but note that the controlling holder is Quantum Investment B.V. (NLD).
5. **Eti name.**
   - The thesis has "Eti European Confectionary".
   - The Romanian registry and EBRD news name the company "ETI European Food Industries S.A." The thesis company string returns no Sayari hit.
6. **Agrokor/Fortenova label.**
   - The label is correct for 2010.
   - Since 2021 the borrower (Frikom) has belonged to Nomad Foods (BVI parent). Should the site show the current owner as well?
7. **Ozgorkey label.**
   - "Ozgorkey" could be read as Özgörkey Holding, the Coca-Cola İçecek shareholder.
   - Secondary sources indicate the borrower belongs to a separate family branch (Erdoğan Özgörkey). This needs a Turkish registry or KAP check before any link to the Coca-Cola system is drawn.
8. **Podravka deals not in deals.json.**
   - EBRD's 2016 package to Podravka d.d. (up to €123m, EBRD portion up to €21.6m) is not in deals.json.
   - Neither is the €50m EBRD equity in Podravka Agri (2024).
   - The second may be out of scope as agriculture. The first looks like a food-manufacturer deal. Please check whether it was excluded on purpose.
9. **"LEF: Podravka" (EBRD-N0146, 2013).**
   - LEF is usually EBRD's Local Enterprise Facility (an equity/mezzanine facility).
   - If this was equity, EBRD held Podravka shares alongside the Croatian state. Not verified.
10. **GB Foods country.** iso3 is null ("Africa Region"). The borrower is Spanish-registered (NIF A08503005).
11. **Maziwa.** The IFC project is "Pearl Dairy IV". Pearl Dairy Farms' earlier IFC-33405 (2013) has parent = null.
12. **Milk Euro Food / Bradvale.**
   - The name-only match to Scottish LP SL010577 needs the Uzbek registry extract, or the LP's partner filings, to confirm or reject it.
   - Private partner names were seen in the filings. They are kept out of all files.
13. **PEP naming.**
   - Podravka's PEP_P2 (former Deputy PM, Spice case) and 7 further Acuris PEPs are withheld until dated office sources are retrieved.
   - Martina Dalić and Mounir Fakhry Abdel Nour are named, with offices and dates.
