# Atlantic Grupa: pilot summary (M1, M3, M4, M5, M6, M7, M8)

Thesis Tier 1 money: 7 deals, US$293.1m (2024 US$; IFC 87.5, EBRD 205.6). These are lender commitments. They are not added to any of the ownership or trade figures below.

## What was done
- 39 Sayari calls and 6 Tavily calls (see call_log.csv). Matches were resolved for Atlantic Grupa d.d., Myberg d.o.o., Atlantic Trade d.o.o., Atlantic Droga Kolinska d.o.o. (ADK), Atlantic Štark d.o.o. and Atlantic Cedevita d.o.o. All are high-confidence matches on OIB, MBS, LEI, PIB or MB.
- **get_record could not be used.** No tool output in this MCP exposes a `record_id`. When get_record was given a shipment_id it was rejected ("record IDs contain a slash, source/hash"). So nothing in this pilot is grade A. Sayari-derived links are grade B.

## Coverage
- **Croatia (Court Registry Announcements):** shows founders and members of the d.o.o.s, plus officers and boards. It does **not** show shareholders or percentages for the listed d.d. To fill that gap I used the shareholder register on the Zagreb exchange (ZSE) and Atlantic Grupa's annual reports for 2010, 2011, 2012, 2016 and 2022. These are grade B secondary sources.
- **Serbia (Business Registers Agency and UBO registry):** shows the shareholder with its % and the beneficial owner with a %. This was the best registry in this pilot.
- **Slovenia:** gave the ADK registry fragment and the companies it holds shares in. No shareholder % for ADK.
- **Trade data:** good for exports into Russia, Ukraine, Vietnam and Uzbekistan, and for Turkish exports to Serbia. **There is no import data for HRV, SVN or SRB plants**, so the upstream picture is thin.

## Strongest findings
1. **The lender was also the owner.** **[B, high]** EBRD bought 8.53% of Atlantic Grupa d.d. in the July 2010 capital increase (EUR 27.5m). In the same package it lent EUR 30m of mezzanine debt (thesis deals N0003 and N0002) to fund the Droga Kolinska acquisition. It sold down to 5.98% on 11 March 2015 and to 2% in 2016. A full exit was not found in the sources searched. Atlantic Grupa's 2016 annual report treats EBRD as a related party because it held more than 5% and had a presence on the supervisory board. Project Kaptol (N0451, 2020) is EBRD's HRK 20.62m subscription to a HRK 300m, 5-year bond issued by Atlantic Grupa d.d.
2. **Ownership chain.** **[B, high]** Myberg d.o.o. (HRV) holds 50.20% of Atlantic Grupa d.d. One private individual, the founder, holds 100% of Myberg. Before 2022 that individual held the 50.20% directly.
   - Croatian mandatory pension funds hold 35.1% (2022). By name they are Raiffeisen 10.85%, AZ 8.61%, Erste Plavi 7.41% and PBZ CO 2.13% (ZSE, current). All are category-B mandatory pension funds run by private pension companies. They are **not** state bodies.
   - A second private individual holds 5.79%.
   - The Serbian UBO registry separately lists the same individual as beneficial owner of Atlantic Štark at 50.2%.
   - There are no offshore hops. Every holding layer is Croatian.
3. **Two hands test.** **[B, high]** No Croatian, Serbian or Slovenian state body appears among the top shareholders in 2010–2012, 2022 or now (searched, not found in the sources searched). One weak exception is Croatia osiguranje at 0.2% in 2012 (C, low). However, **DEG**, the German state-owned development finance institution in the KfW group, held 8.49% alongside EBRD from 2006 to at least 2012. Sayari flags DEG `state_owned`. DEG also had a supervisory board seat until 14 December 2011, and Germany is an EBRD shareholder.
4. **PEPs and revolving door.** **[B, high]** Acuris (via Sayari) flags three people as PEPs.
   - PEP_1 is the current vice-chair of Atlantic Grupa's supervisory board and a former member of Croatia's Council for the Protection of Market Competition, the competition authority. The 2011 annual report describes that role as past, so the office came first. This is a revolving-door case, but the office is an economy/competition regulator rather than a food regulator.
   - The other two PEPs show only seats on the boards of state-owned companies (INA, Croatia Airlines). No public office is in the record for them.
   - Names are withheld because the record gives no dates for the offices.
5. **Exports to Russia after 2022.** **[B, medium–high]**
   - Trade records show 86 shipments from Atlantic Štark to Russia between 7 February 2022 and 7 November 2024. Most are chocolate (HS 1806.32, 61 rows), with some biscuits (1905) and cereal snacks (1904).
   - ADK made 1,553 shipments (mineral water, meat spreads, infant food) to a Russian group distributor, most recently on 28 March 2025.
   - Russia's binding measure in regulation.json is a sugary-drink tax from 2023 (R0069). It does not cover chocolate.
   - Separately, trade records show cocoa butter shipped from Altınmarka (Turkey) to Atlantic Štark between October 2020 and July 2021 (8 shipments). Sayari flags Altınmarka for `exports_ilab_child_labor` (US DOL list). That is a flag at supplier level, not a finding about these shipments.

## Module notes
- **M5:** lawsuits.json has no Atlantic plaintiff. I checked plaintiff and parent strings for "tlantic", and firms.json lists n_lawsuits as 0. No find_shortest_path was needed.
- **M8:** Sayari shows no regulatory_action, reputational risk, sanctions or World Bank/EBRD/IDB debarment flags on any group entity (searched, not found in the sources searched).
- **New compared with the thesis:**
  - The Myberg layer above Atlantic Grupa d.d.
  - EBRD as both lender and shareholder.
  - DEG as a state co-shareholder.
  - PEP_1 as a revolving-door case.
  - ADK holds shares in Združenje delodajalcev Slovenije, the Slovenian employers' association. The thesis has trade_assoc "No evidence found".
  - Exports to Russia in 2022–2025.

## Sayari calls by module
M1 13, M3 1, M4 5, M6 9, M7 9, M8 2. M5 used 0 calls (input check only).

## Strong and weak modules
- **Strong:** M1 via Serbia and the annual reports, M3, M4, M7 (Russia).
- **Weak:**
  - M6: no EU import data, and no sugar or palm-oil rows.
  - Grade A: get_record was unusable.
  - Trade search name filters are unreliable (C16 and C19 failed), and OR syntax is not supported.
