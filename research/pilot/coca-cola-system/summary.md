# Pilot summary: Coca-Cola system (M1, M3, M4, M8)

Run on 2 Dec 2026. 44 Sayari calls and 9 Tavily calls. M5, M6 and M7 belong to another agent, so upstream.csv and downstream.csv are header-only.

## What was done
- M1: resolved all 9 borrower legal entities behind the 16 Tier 1 deals; traced ownership with Sayari profiles, beneficial-owner and downstream traversals and a shortest-path check; filled gaps from company or lender disclosures found with Tavily; one disclosure_retrace row per deal.
- M3: searched for state shareholders and SOE flags; ran a "two hands" check.
- M4: ran PEP-filtered check_watchlist on 6 borrowers; confirmed one PEP's office and dates from public sources.
- M8: read risk flags on every matched entity with quoted definitions; confirmed which debarment IDs exist in Sayari's catalogue.

## Coverage
- Turkey KAP: shareholders with % (CCI, CCBPL, Turkmen and Tajik bottlers).
- Pakistan SECP: directors only, no shareholders.
- Ecuador registry (Tonicorp): 100 shareholder / 901 beneficial-owner edges; tiny % for individuals, none for the main holders.
- Spain BORME (ECBC): officers only.
- Cedar Rose / LEI (CCHBC Egypt): parent edge, no %.
- MCS Coca-Cola: trade and IP data only; no Mongolian registry.
- No MCP response exposed a record_id, so get_record could not be called. Nothing is grade A; best is grade B.

## New compared with the thesis
- "Coca-Cola system" covers at least four separately controlled groups: AG Anadolu Grubu Holding (Türkiye, 8 deals); Coca-Cola HBC AG (Switzerland, 1); Cobega (Spain, 1); MCS Holding (Mongolia, 4).
- Tonicorp: Ecuadorian-controlled before 2014; Arca Continental with TCCC after.
- TCCC is a minority holder in CCI (20.09%), CCHBC (21.47%), ECBC (about 30%) and Tonicorp (equal partner with Arca); it controls none of these borrowers.
- Offshore hops on the list: Egypt only (CHE parent; largest holder Kar-Tess, LUX). CCI International Holland B.V. (NL, 100%) exists in KAP data but was not shown above any funded borrower; KAP effective % may hide intermediate layers. CCI's prospectus also lists a UAE free-zone company and a BVI company, neither above a thesis borrower.

## Strongest findings
1. Turkey KAP data show CCI owned by Anadolu Efes 40.12%, Efpa 10.14% and TCCEC 20.09%, and CCI holding 99.34% of CCBPL, 59.5% of Turkmenistan CC Bottlers and 100% of CC Beverages Tajikistan. Anadolu Efes is 43.05% owned by AGH (AGH reports). Covers 8 deals. Grade B, high.
2. MCS Coca-Cola is wholly owned by MCS Holding, a private Mongolian group (EBRD 2015 disclosure). 4 EBRD deals (US$148.5m) probably have the wrong parent. Grade B, high.
3. Ecuador registry lists BIESS (state social-security bank, Sayari flag state_owned) as a shareholder of Holding Tonicorp; IFC financed Tonicorp in 2012 and 2015 and Ecuador is an IFC shareholder. Candidate "two hands" link; date and % not confirmed. Grade B, high match.
4. Pakistan SECP data show Syed Babar Ali, caretaker Federal Minister for Finance 23 Jul - 19 Oct 1993, as a current CCBPL director. The office came first (CCBPL registered 1996). Sayari pep flag is false, which is a coverage gap. Grade B, high. A link is not wrongdoing.
5. No World Bank, EBRD or IDB debarment flag (current or former) on any matched entity: not found in the sources searched. TCCC's regulatory_action and law_enforcement_action flags are group-level, on a Sayari node merged with other companies; not attributable to any borrower. Grade B.

## Caveats
- Watchlist hits for CCI (23) and MCS (10) are sanctioned firms two hops away through trade links, not borrower findings.
- Tonicorp's 4 PEP hits are BIESS officers, not Tonicorp's; counted, not named.
- Holders of the remaining 40.5% of Turkmenistan CC Bottlers: not found in the sources searched.
- Private individuals are counted, not named (CCI: 20 directors and 48 officers; CCBPL: 6 directors; Tonicorp: 22 directors and 100 shareholder edges).

## Sayari calls by module
M1: 34 (2 shared with M3). M4: 6. M8: 3. Guidance: 1.
Strong: M1 (Turkey KAP was excellent). Weak: M3 and M4 (missing dates and %, thin Pakistan PEP coverage). M8: usable, but the TCCC node is merged with other companies.
See data_questions.md for 9 items.
