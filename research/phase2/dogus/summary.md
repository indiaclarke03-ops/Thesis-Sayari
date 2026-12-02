# Dogus (TUR): Phase 2 summary (M1, M2, M3, M4, M6, M7, M8; M5 check)

Thesis Tier 1 money: 1 EBRD deal, US$71.5m (2024 US$): EBRD-N0242 "Dogus Cay Snacks and Drinks", 2015.

## What was done
14 Sayari calls (one find_shortest_path timed out), 4 Tavily calls. Matched (high): Doğuş Çay ve Gıda Maddeleri Üretim Pazarlama İthalat İhracat A.Ş. (tax ID, MERSIS, LEI), Karakan Yatırım Holding A.Ş. (tax ID), Doğuş Yiyecek ve İçecek Üretim San. Tic. A.Ş. (tax ID, LEI; medium as group member).

## Coverage
TUR Trade Registry Gazette / Istanbul Chamber of Commerce give officers and branches, **not shareholders** (the company is unlisted, so no KAP). Ownership comes from the IFC disclosure (grade A). Trade data Jan 2019 - Sep 2024.

## Strongest new findings
1. **The funded "Dogus" is not the Doğuş conglomerate.** [A, high] The borrower is Doğuş Çay, a tea, chips, tomato-paste and sugar producer. IFC's 2026 disclosure says its majority owner is Karakan Yatırım Holding A.Ş., "privately owned by [one] Family". EBRD's PSD calls it "family-owned". The name only matches Doğuş Holding (the Şahenk group). No link to Doğuş Holding was found; the path test timed out.
2. **The state sold three sugar factories to the same group after EBRD's loan.** [B, medium] In the 2018 privatisation of Türkşeker, the group's sister company Doğuş Yiyecek ve İçecek was the top bidder for the Bor (TL336m), Yozgat (TL275m) and Afyon (TL725m) factories (Bloomberg HT, Reuters). This came three years after EBRD-N0242 (2015). Türkiye is an EBRD shareholder. These are sale prices, not public money to the firm, and are not added to anything.
3. **A larger DFI loan followed, outside the thesis window.** [A, high] IFC 51743: an A-loan of up to EUR250m (US$287.55m) to Doğuş Çay for chips, tomato paste and distribution. Approved 7 Aug 2026, signed 23 Sep 2026, invested 2 Nov 2026. This is after 2025, so it is not in deals.json; it is recorded here only.
4. **Upstream.** [B, medium] Trade records show tea from Kenyan and Malawian exporters flagged by Sayari for US DOL ILAB child-labour goods, and from PT Perkebunan Nusantara XII, an Indonesian state-owned plantation company (flag state_owned). Sugar came from Thai Sugar Trading Corp (ILAB flag). These are supplier-level flags, not findings about these shipments. Period Jan 2019 - Sep 2024; per-supplier dates were not returned.

## Module notes
- M2: 3 group entities. Doğuş Çay has 8 factory branches in Sayari; IFC says 15 facilities. Brands (Doğuş, Patos, Çipso, Doğuş Şeker): no Turkish IP registry in Sayari, so owners are unconfirmed (C).
- M4: check_watchlist 0. Facets show 3 political_exposure hits among 42 name matches; unresolved, not attributed.
- M5: no plaintiff match.
- M7: exports to Georgia (incl. Carrefour Georgia), Oman, Romania (Orkla), Bulgaria/Balkans, German and Austrian ethnic wholesalers, the USA; likely tomato paste to Italian and German processors (C).
- M8: soe_adjacent (1 hop from an SOE; likely the Indonesian supplier). No regulatory or sanctions flags.

## Sayari calls by module
M1 9, M2 2, M4/M8 1, M6 1, M7 1. Strong: M1 via IFC disclosure. Weak: TUR shareholder data for unlisted firms.
