# Data questions

Conflicts between thesis inputs, Sayari and the build prompt. Nothing is fixed silently: each item stays open until the author decides.

## Q001 — Conflict-of-interest pairing: 32.2% or 26.8%? (2026-12-02)
- Build prompt rule 7: "The 42.8% conflict-of-interest share always appears with the 32.2% figure that excludes Yıldız."
- `inputs/thesis/results.json` → `h4_coi`: `value` 0.428, `without_yildiz` 0.322, **and** `cc_bottlers_own` 0.268.
- The thesis site (Draft-8 update, 30 Nov 2026) pairs 42.8% with 26.8% (Coca-Cola bottlers graded on own conduct) and keeps 32.2% only in a caveat.
- **RESOLVED 2026-12-02 (author):** pair 42.8% with **26.8%** (Coca-Cola bottlers graded on own conduct), as on the thesis site. 32.2% (without Yıldız) may appear only as a caveat.

## Q002 — Evidence grade A without get_record (2026-12-02)
The build prompt defines grade A as a primary record "retrieved with `get_record`". The connected Sayari MCP never exposes record IDs, so no Sayari link can be grade A (S003). Options: (a) keep the definition, and all Sayari findings stay B; (b) also count as A a primary document fetched directly from its official publisher (KAP filing, KRS extract, lender disclosure, annual report), with URL and retrieval date; (c) ask Sayari support how to surface record IDs through MCP. **RESOLVED 2026-12-02 (author):** option (b). A primary document retrieved from its official publisher (or located via Tavily and read in full) raises a finding to grade A; record its URL and retrieval date.

## Q003 — IFC-43681 (Mymensingh Agro, PRAN) amount may be overstated ~9× (2026-12-02) — HIGH PRIORITY
- Thesis `deals.json`: amount 269.2, t1 269.24 (US$m 2024), source disclosures.ifc.org SII/43681.
- IFC disclosure text (via Tavily, pilot agent; the page itself renders client-side and could not be re-read directly): "IFC proposes to provide debt financing comprising of an A Loan of US$25 million to MAL"; ESRS: "senior loan of up to US$25 million"; **total project cost ~US$56.8m**. The same page's product table reads Loan 225.10 / Equity 1.10.
- A US$225m loan cannot fit inside a US$56.8m project, so the table figure looks like a typo; 269.2 ≈ 226.2 deflated to 2024.
- **RESOLVED 2026-12-02 (author): leave as in the thesis.** The thesis is a finished project; this project uses its figures as given and does not recompute them.
- (For the record) If US$25m is right: PRAN-RFL Tier 1 ≈ 143 (not 382.3), PRAN drops out of the top 5, and core Tier 1 falls by ≈ 240 (6,432.6 → ≈ 6,193). **Not changed here.** The check anchors still assert the thesis values.

## Q004 — The global top-30 UPF list is not among the sanitised inputs (2026-12-02)
**RESOLVED 2026-12-02 (author):** no thesis recomputation. M1 reports what re-tracing shows (controlling owners, offshore layers, operator vs holding) and does not recompute the 22% or 6.95 figures.
Needed to recompute the H1 disclosure gap (M1). Is the list of 30 company **names** (no shares or sales) publishable, and where is it in a public form? If it is Euromonitor-derived, only the names may be used.

## Q005 — Parent assignment of Coca-Cola system deals (2026-12-02)
- MCS Coca-Cola (EBRD ×4, US$148.5m) is 100% owned by MCS Holding (Mongolia), per EBRD's 2015 disclosure; there is no Coca-Cola equity. It is a franchisee.
- IFC-31439 (2012, US$40.4m) predates Arca Continental and TCCC acquiring Tonicorp (April 2014).
- Equatorial Coca-Cola Bottling Co: Cobega ~70%.
- Thesis keeps all of these under "Coca-Cola system", which is valid as a franchise label. This project reports both the label and the equity (S004).

## Q006 — Missing or mis-assigned deals noted in the pilot
- **PRAN:** IFC-51813 (US$35m, disclosed Apr 2026), IFC-27005, ADB PRAN projects (out of thesis lender scope), and FMO/Proparco to MAL (2016, out of scope; candidate for M10).
- **Maspex:** the EIB says there were 3 agreements before 2024 totalling €211m; deals.json has 2 (€151m). Some EIB Maspex money went to Romania and Bulgaria, but the thesis books it to Poland.
- **No iso3:** IFC-32454 (Atlantic Trade d.o.o., borrower is Croatian), IFC-47931 (CCI), IFC-46396.
- **Borrower names:** for 31829 (Natore Agro) and 40929 (PRAN Agro Business), the IFC disclosure names a different borrower from the thesis.

## Q007 — People rule edge cases
- PRAN founder (deceased 2015): a retired army Major General, service dates unknown. Military rank is not by itself a public office under rule 6, so he is not named.
- Atlantic Grupa vice-chair: a former member of the competition council, but the office dates are not in the record, so he is not named.

## Group-level questions
Each group's own list is in `research/pilot/<group>/data_questions.md`. Notable ones:
- **Yıldız:** the UK registry shows pladis Foods Ltd owned by UMV Global Food Investments Ltd, not directly by Yıldız Holding. The stake is 51% (2017–20) vs 47.23% (later). Ülker Gums and Biskot are unresolved.
- **Coca-Cola:** Sayari shows CCBPL owned by TCCC, but KAP shows CCI with 99.34%. TCCC's stake in CCI is missing from Sayari's graph.
- **Atlantic Grupa:** firms.json `trade_assoc` says "No evidence found", but Sayari shows ADK as a shareholder in the Slovenian employers' association. Open question: does DEG's stake count as a channel?
- **Maspex:** Sayari lists 12 shareholders of GMW Partners; a KRS mirror dated June 2026 lists 8.

## Phase 2 (2026-12-02): group-level data questions
These are listed per folder in `research/{pilot,phase2}/*/data_questions.md`. Per S007 they are recorded only, and no thesis figure is changed. Main items:
- **Coverage of litigant parents (M5).** Several lawsuits.json rows have a blank `parent` where records show a funded-group parent: Bokados → Arca Continental; Jugos del Valle ×2 and Santa Clara → TCCC/bottlers; Confitería Alegro and Gamesa → PepsiCo; Envasadora La Suprema → Danone. These are lawsuits-data labels, not thesis money.
- **Country coding.** IFC-32454, IFC-47931 and IFC-46396 have no iso3. Barilla EIB-20110264 is coded SWE but the EIB page lists Italy, France and Sweden. FrieslandCampina EIB-20210039 is coded DEU. Kilcoy is coded CHN; the borrower is a Cayman company owning an Australian operator. CMI 12167-01 is coded GTM; IDB labels it Regional. Almarai's borrower is the Saudi holding company, but the deal is coded EGY.
- **Deals possibly missing from deals.json.** PRAN IFC-51813 (2026) and IFC-27005; Maspex (the EIB says 3 agreements before 2024); Almarai IFC-46920 'RSE Almarai 3'; RG Brands (an EBRD €25m loan and an equipment loan); two earlier Bauducco IFC loans (FY2007, FY2009; outside the window); Uludağ and Doğuş 2026 loans (outside the window).
- **Deal character.** Wow Nutrition mixes equity and loan, and entered court reorganisation in 2017 while the deal still shows Active. Healthy Bars is an unfunded guarantee. Afropa and Kadat are mostly bottled water. Danube's 2015 Balkan Debt (169.2) is about twice what €60m mezzanine would give. The CMI 2018 loan partly financed an acquisition.
- **Tonicorp 2012 (IFC-31439).** It predates the Arca/TCCC purchase of April 2014, but is labelled Coca-Cola system.
- **Bauducco BNDES.** The group folder says 'not found'; M10 found 5 BNDES loans (2008–2017). M10 supersedes it.
- **NBIM year.** 2024 holdings are used. The 2025 file is out, and Ülker appears in it but not in 2024.
- **People.** Several PEP-flagged officers are counted, not named, because their offices and dates are not in the record. A Podravka-related criminal case involving a former official is excluded from public outputs.
