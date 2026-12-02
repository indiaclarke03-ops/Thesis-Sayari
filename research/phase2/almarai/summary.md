# Almarai: Phase 2 summary (M1, M2, M3, M4, M5, M6, M7, M8)

Thesis Tier 1 money: 3 deals in Egypt, at least US$252.1m in 2024 US$. These are IFC-38323 (2017, 188.1), EBRD-N0368 IDJ Beyti (2018, 3.9) and EBRD-N0417 Project Almarai (2019, 60.0). EBRD-N0418 (Jordan, 6.7) is not Tier 1. Amounts are used as given.

## What was done
- 21 Sayari calls and 6 Tavily calls. See call_log.csv.
- The parent was matched at high confidence on CR 1010084223 and its LEI.

## Coverage
- **Saudi and Egyptian registries via Cedar Rose:** give shareholders and some % figures, but they are patchy and partly conflated. For example, Zain telecom entities appear under Almarai; they were excluded from counts.
- **Saudi Exchange filings in Sayari:** unstructured. Shareholder % therefore come from Almarai's 2024 Annual Report (grade A), IFC SII/ESRS (grade A) and the PIF press release (grade A).
- **No Egyptian or Saudi IP registry.**

## Strongest findings
1. **IFC lent to the Saudi parent, not to the Egyptian operator, to fund a joint venture 48% owned by PepsiCo.** **[A, high]**
   - IFC SII 38323 describes an up-to-US$150m A loan to "ALMARAI COMPANY" (approved 26 Sep, signed 28 Sep, invested 29 Nov 2017).
   - Its purpose was to fund Almarai's contributions to its Egyptian operation. The ESRS says this was "a 52:48 joint venture between Almarai and PepsiCo under the name of Beyti".
   - The JV vehicle, International Dairy and Juice Limited, is recorded in **Bermuda** in Sayari (Cedar Rose, grade B). PepsiCo sold its 48% to Almarai's Bahrain holding company in early 2023.
   - So for all three Tier 1 deals (2017–2019), a global top-30 UPF firm co-owned the funded Egyptian business. The thesis parent label "Almarai" does not show that.
2. **The Saudi state sat inside the borrower while IFC and EBRD lent to it.** **[A for 2021 and 2024; B for the 2017 start]**
   - Saudi Arabia's Public Investment Fund held 16.32% of Almarai "as of 12 Oct" in a bourse statement (Argaam). The year is not printed; the context implies 2017. That date falls between IFC's signing and its disbursement.
   - PIF moved the stake to its wholly owned SALIC on 25 Mar 2021 (PIF press release).
   - Almarai's AR2024 shows SALIC at 16.3% (163,233,480 shares) at both the start and end of 2024. It also shows a further 5.6% held by 27 "governmental and quasi-governmental institutions".
   - Two-hands test: Saudi Arabia is an IFC member. Its sovereign fund co-owned the IFC borrower. The record shows co-ownership, not wrongdoing.
3. **Ownership at the top.** **[A, high]**
   - Largest holder: Sultan Holding Group, 23.7%. It is the founding family's holding company; family members are counted, not named.
   - Savola Group held 36.5% in March 2017 (IFC SII), later 34.52%. It distributed its whole stake to its own shareholders in December 2024 (secondary source). Savola's shareholders include the state pension body GOSI, which Sayari flags state_owned.
   - The board chairman belongs to a cadet branch of the royal family. No public office is in the record, so he is not named. Sayari flags Almarai pep_adjacent, but the PEP is unresolved.
4. **Funded Egyptian capacity is exporting flavoured milk and sweetened fruit drinks.** **[B, entity-ID]**
   - Trade records show 90 export rows from Beyti, Feb 2023 to Dec 2025.
   - Ghana took 78 rows; Ghana has no measure in regulation.json. The rest went to Uzbekistan (4) and Sweden, Belgium and the Netherlands (8).
5. **Brand → owner.** **[B]** The 7DAYS mark, which Almarai sells across the GCC and Egypt, is owned in the Mexican registry by Chipita S.A., not by an Almarai company.

## Other modules
- **M6:** upstream suppliers to Beyti include Havero Hoogwegt (NLD, dairy ingredients) and Arshine Food Additives (CHN). Sayari flags Arshine for `exports_ilab_forced_labor`; that is a supplier-level flag. No HS or date detail was pulled.
- **M8:** Almarai carries `reputational_risk_other_historic`; the underlying event was not retrieved or interpreted. A check_watchlist path to OFAC SDN firms runs through SABIC "linked_to"; it is spurious and not used. No debarment flags were found (searched, not found in the sources searched).
- **M5:** lawsuits.json has no Egypt or Saudi rows.
- **M10 lead:** IFC project 46920 "RSE Almarai 3" exists and is not in deals.json.

## Calls by module
M1 7, M2 6, M3 2, M4 1, M6 1, M7 4. Tavily: M1 2, M3 4.

## Strong and weak modules
- **Strong:** M1 and M3 (all grade A primary documents).
- **Weak:**
  - M2: Cedar Rose conflation.
  - Brands: no local IP registry.
  - M6: Beyti's upstream is thin.
