# Maspex: pilot summary

Modules M1 and M3–M8 were run with 41 Sayari calls and 11 Tavily calls.
- Calls by module: M1 14, M2 1, M4/M8 5, M6 9, M7 10, M8 2.
- Saved by the lead from the agent's report, because the agent's harness blocked `.md` writes.

## Coverage
- The Polish court register (KRS) gives shareholders and their percentages up the holding chain.
- For GMW Partners, KRS gives a percentage for only one of its 12 individual shareholders.
- KRS lists active entities only. The partners of the 2019 limited partnership therefore came from Northdata, a mirror of KRS, so that evidence is grade B.
- The Luxembourg node exists in Sayari but has no links.
- No Sayari `record_id`s were exposed, so `get_record` could not be used and no finding is grade A.

## Findings
1. **Who borrowed (grade B, high confidence).**
   - EIB-20170966 (2019) was signed with an operating company, Maspex-GMW Sp. z o.o. Sp. k.
   - EIB-20220322 and EIB-20230784 were signed with the holding company, GMW Holding S.A., since renamed Maspex Holding S.A. (KRS 0000725647).
   - Maspex Holding is 100% owned by GMW Partners Sp. z o.o. (KRS 0000697071), whose shareholders are 12 private individuals (11 Polish, 1 German/Polish). The largest holding shown is 16.47%.
   - The current chain has no offshore hop. The parent found by re-tracing is the same as the thesis parent.
2. **Luxembourg hop in the 2019 deal (grade B, medium confidence).**
   - GMW 3S SCSp, a Luxembourg holding company (RCS B198265), was a partner of the 2019 borrower from 1 Feb 2017.
   - It remained a shareholder of the successor company until 8 Jun 2020, so it held a stake at signing (4 Apr 2019).
   - Source: KRS via Northdata. No Cyprus layer was found in the sources searched.
3. **Regulatory action at one subsidiary (grade B, high confidence).**
   - Maspex Olympos Kft. (Hungary) carries Sayari's `regulatory_action` flag.
   - The Hungarian competition authority (GVH) fined it HUF 335.95m on 5 Jun 2026 for resale price maintenance, in a settlement.
   - Sayari's financial-crime flag on the same entity probably mislabels this administrative fine (grade C). This is a subsidiary-level flag and is not attributed to the group.
4. **Exports (grade B, medium confidence).**
   - Trade records show shipments of HS 2202 and 2009 from Maspex-named shippers to Ukraine, Russia, the UK, Moldova and the US, all of which have binding regulation.
   - Sampled rows to Russia after 2022 were shipped by a Lithuanian third-party trader, not by a Maspex entity.
5. **Upstream (grade B/C).**
   - Trade records show tomato paste from Portugal. No China-origin paste or concentrate was found in the sources searched.
   - Trade records show coffee extract from suppliers flagged under the US Department of Labor child and forced labour (ILAB) lists.
   - Trade records show cocoa from a supplier flagged for EUDR palm oil.
   - A Xinjiang sub-tier flag could not be traced.

## Not found in the sources searched
- **M3:** no state body, state-owned company, PFR, PZU or OFE pension-fund shareholder. Poland is a shareholder of both the EIB and the EBRD but holds no Maspex equity, so the "two hands" test returns nothing.
- **M4:** none of the 21 private individuals in the chain is flagged as a PEP. This is a weak negative, because Polish PEP data covers only current members of the Sejm and Senate.
- **M5:** Maspex is not a plaintiff in lawsuits.json.
- **Other:** no debarment; the EBRD counterparty for EBRD-N0634 was not found.
- **Brands:** Kubuś, Lubella and Łowicz trademarks are held by Grupa Maspex. Kotlin came in through Agros Nova (2015). The 2025 acquisition was Purcari, not Unilever brands.

## Module strength
- **Strong:** M1 and M8.
- **Medium:** M7. The shipper-name filter is fuzzy and picks up third-party traders.
- **Weak:** M6. Poland's trade data is sea-only from 2023, and intra-EU inputs are not visible.
