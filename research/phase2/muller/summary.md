# Müller Group (Unternehmensgruppe Theo Müller): Phase 2 summary (M1, M2, M3, M4, M6, M7, M8; M5 check)

Thesis Tier 1 money: 2 EIB deals, US$237.4m (2024 US$): EIB-20170053 (2017, US$127.5m) and EIB-20240746 (2025, US$109.9m). These are loan commitments and are not added to anything below.

## What was done
- 16 Sayari calls and 3 Tavily calls (call_log.csv). Matched: the Luxembourg top company Unternehmensgruppe Theo Müller S.e.c.s. (RCS B163670, LEI), its general partner S.à r.l. (B163375), the German KGaA, the borrower Molkerei Alois Müller GmbH & Co. KG, Sachsenmilch Leppersdorf GmbH and about 60 more group entities.
- Sayari IDs are kept only in research/private/ids/muller.csv.

## Coverage
- Belgian, German and Irish beneficial-ownership registers (through Sayari) carry the BO record for the Luxembourg S.e.c.s., **with a percentage (94%)**. The German Handelsregister and the Validatis shareholder lists show the German partnership structure. The Luxembourg register itself shows the entity but not its partners' shares.
- There is no IP data source in Sayari for DEU/LUX/CHE, so brands could not be matched to trademark owners.
- Trade data covers the importing countries (IND, UKR, IDN, PHL, VNM, PAK, USA...) and not intra-EU flows.

## Strongest findings
1. **The EIB borrower's controlling owner is a Luxembourg limited partnership, and its 94% beneficial owner is recorded at a Swiss address.** **[B, high; Luxembourg legal form and general partner A]** The EIB lent to Molkerei Alois Müller GmbH & Co. KG in Aretsried (named as borrower for EIB-20240746 by the EWS tracker). Sayari places that company under Unternehmensgruppe Theo Müller S.e.c.s. (Luxembourg). The S.e.c.s. was registered on 30 Sep 2011, and the group's own imprint names Unternehmensgruppe Theo Müller S.à r.l. as its personally liable partner. Belgian and German BO registers list one private individual, the founder, as beneficial owner with 94% ("Anteilseigentum"). The German KGaA was marked inactive in June 2011, just before the Luxembourg holding appeared. Offshore layers on the path: LUX (holding), plus a Belgian finance company (UTM Belgium Finance SRL, Arlon) that owns the German general partner, and a Luxembourg S.à r.l. (TM Dairy Finance) shown with 10.1% of the KGaA (direction of that record is ambiguous, grade C). The thesis parent label "Muller Group" holds.
2. **The Luxembourg holding's predecessor held 63.5% of a Cyprus PLC.** **[B, medium]** Theo Müller Group S.e.c.s. (RCS B149104), the predecessor of the current S.e.c.s., is recorded (Infocredit Cyprus shareholder data) as a former 63.49% shareholder of IFR Capital PLC (Cyprus, HE 185534, registered 2006, closed 31 Mar 2016). What IFR Capital did is not established. Describe it; don't interpret it.
3. **The EIB-financed Leppersdorf plant ships lactose to FrieslandCampina's Pakistani subsidiary, linking two EIB-financed groups.** **[B, high]** Trade records show shipments of lactose (HS 1702.11) from Sachsenmilch Leppersdorf GmbH to FrieslandCampina Engro Pakistan Ltd in July and August 2026, and to Nestlé Pakistan. Across 3,283 rows matched to the plant (2013 to Nov 2026), the main products are lactose and other sugars (1702), dairy drinks (2202.99), yoghurt and whey proteins. Buyers include infant-formula makers (Almarai Baby Food, Wyeth Nutritionals Singapore) and FrieslandCampina's PT Frisian Flag Indonesia. Leppersdorf is a named site of EIB-20240746.
4. **The 2025 EIB loan also funds RDI in Poland and in the fish and dressing businesses.** **[A, high]** The EIB project page says the RDI "will concentrate on the dairy value chain but also address the dressing and fish value chains", with RDI investments in Germany and Poland. The group tree includes Homann/Nadler (dressings, fish delicatessen) and the Polish fish processor Graal S.A. (link to Graal as the Polish RDI site not confirmed).

## State, PEPs, integrity
- M3: no state-body shareholder found in the sources searched. Two-hands test: negative.
- M4: check_watchlist (PEP) on the borrower returned 0.
- M8: no sanctions, PEP or debarment paths. The 17 sanctioned entities that check_watchlist reached at depth 3 all come through trade counterparties of counterparties, so none is attributed. The `owner_of_regulatory_action_entity` flag on the S.e.c.s. could not be traced to a specific subsidiary (C).
- M5: no Müller entity among the lawsuits.json plaintiffs.

## Caveats
- The borrower for EIB-20170053 is assumed to be the same as for EIB-20240746, which is not confirmed.
- The founder is counted, never named. The BO record's address appears only in a private file.
- The atlas is the first 100 downstream rows, so it is not exhaustive. The Swiss service AGs are included only by name and address.

## Calls by module
M1 9, M2 3, M4 1, M7 3, M8 1 (Sayari 16 in total). Strong modules: M1 (BO registers with %) and M7. Weak modules: M2 brands (no IP data) and M6 (not run).
