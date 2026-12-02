# Data questions — M10/M9 channels

1. **Schema gap: outstanding balances.** Almarai's SIDF and ADF figures are balances outstanding at 31 Dec 2024, not commitments. They are recorded as `loan_commitment`, with the price_basis saying so. Should there be an `amount_type` called `loan_outstanding`?
2. **Fixed SWF year.** The brief fixed the year at 31 Dec 2024. NBIM's full-year 2025 file is already published. Ülker Bisküvi is absent at end-2024 but held at end-2025 (0.10%, USD 0.96m). Nestlé falls from 2.76% to 2.20% and CCI rises from 0.82% to 1.53%. Should the site switch to 2025?
3. **Bauducco BNDES.** `bauducco/channel_records.csv` row C2 says BNDES financing was "not found". The BNDES open-data CSV has 5 Pandurata contracts. Please update C2 or mark it superseded by M10 rows.
4. **TAM bands.** About 150 TAM rows carry only a band (for example EUR 2–5m). They are left with a blank `amount`. The site should show them as bands and never use their midpoints.
5. **Non-food arms.** PRAN-RFL's DEG, BII and EU rows are for RFL building-materials and electronics companies. Lantmännen TAM rows include Maskin (machinery), Agroetanol and Biorefineries. These are flagged in notes. Decide whether group-level counts include them.
6. **Pet food and medical nutrition.** These Nestlé rows are not human UPF: Purina (USASpending, TAM), Nestlé Health Science, and the Region Östergötland nutrition-pump contract. They are kept but flagged.
7. **Possible overlap with thesis amounts.** The China Co-Financing Fund USD 25m to CMI (2020) is administered by IDB Invest. It may sit inside or beside the thesis's IDB Invest 2020 figure (US$59.5m). This needs checking against IDB Invest 12167-03.
8. **Post-window thesis-lender deals spotted.** IFC lent EUR 100m to Doğuş Çay (announced 30 Sep 2026). EBRD financed Uludağ's Malatya plant (2026). These are outside the 2010–2025 thesis window and are not recorded as "other DFI".
9. **Vonpar Refrescos** (Coca-Cola bottler, bought by KOF in 2016) had BNDES loans in 2005–2011. The thesis treats "Vonpar Alimentos" as a separate Tier B parent, so these were not recorded. Confirm the scope.
10. **CCEP** (Coca-Cola Europacific Partners) has many TAM tax-relief rows and NBIM holdings. It was excluded because it is not one of the thesis's Coca-Cola system borrowers. Include it if the system is meant to cover all bottlers.
11. **Knjaz Miloš** got Serbian state subsidies for a major investment (Development Agency of Serbia page). This apparently happened after Danube Foods/MidEuropa sold it (2019), so it is not attributed to Danube Foods.
12. **TCCC has two US UEIs** (CZ23ENGH4MF4, LKTZWE6LNEB6), recorded separately. The second has about 63k transactions. Check before combining.
