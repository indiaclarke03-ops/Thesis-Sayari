# Tier B batch 3 — summary (20 groups, M1/M3/M4/M8)

Scope: 21 Tier 1 deals (Zito has two). Sayari calls: 73 (one dropped connection included). Tavily calls: 36. No git run. Sayari IDs are kept only in `research/private/ids/tierB-3.csv`.

## Per-group one-liners
- **Vonpar Alimentos (IFC-31479, BRA):** the borrower is now Neugebauer Alimentos S/A (same CNPJ). The Brazilian registry lists no shareholders for the SA. Secondary sources tie it to Grupo Vonpar, which was a Coca-Cola franchisee at the time. B/medium.
- **New Greenfield Bakery Plant (EIB-20170447, POL):** the EIB does not name the promoter ("unknown private company", signed 26 Jun 2018, EUR 40m). The project text matches Lantmännen Unibake's Nowa Sól plant. This is unconfirmed (C/low), but if true the deal belongs to a Tier A group.
- **Nabati (IFC-40460, IDN):** IFC says the firm is "wholly owned by the Founders' family". The Indonesian beneficial-owner (UBO) register lists 2 family beneficial owners. A/high.
- **Fazer (EBRD-N0060, RUS):** the borrower is OAO Fazer (fka Khlebny Dom, St Petersburg), held through Fazer Bakeries B.V. (NLD). The Russian business was sold to the Kolomenskiy holding in 2022 (FAS approved 100%). B/high.
- **Nuvibev (IFC-48698, AGO):** IFC lent to a Portuguese holding for Angolan operator Refriango. A Malta company holds 100% of the parent Nuvigroup (see findings). B/high.
- **SEE Bakery / Mlinar (EBRD-N0686, HRV):** the EBRD equity went into SEE Bakery International S.à r.l. (LUX, a former Mid Europa shelf company). Above it sit SEE Bakery Topco (LUX), then BOSQAR (controlling, ZSE-listed), plus a Guernsey vehicle linked to the MidEuropa minority stake. A/high for control; B for the LUX/GGY layers.
- **Papadopoulos (EIB-20210299, GRC):** matched to E.J. Papadopoulos S.A. through the Oinofyta plant (medium). The Greek registry in Sayari shows no owners.
- **Patisen (IFC-30929, SEN):** owned by its founder (IFC SPI, A). It was later designated by South Korea (see findings).
- **Chipita (IFC-32940, TUR):** Chipita Gıda Üretim A.S. had Chipita executives on its board (all now former). Mondelez bought Chipita in 2022, but the Turkish borrower is absent from Mondelez's FY2023 Exhibit 21. Its status is not established (C).
- **Ulduz (EBRD-N0279, AZE):** Ulduz Chocolate Factory belongs to the Veyseloglu Group (B, secondary). Azerbaijan registry depth is thin, so there are no shareholder records.
- **Cris-Tim (EBRD-N0671, ROU):** the founders hold 65.49% through Rangeglow Limited (CYP), according to the issuer's IPO results (A). The EBRD also bought 5.01% in the Oct 2025 IPO (A).
- **AGROCI (IFC-36031, CIV):** three family shareholders in equal shares, with Groupe Kirène (SEN) know-how (A, IFC).
- **Dodla Dairy (IFC-44940, IND):** controlled by the promoter family. Minority holders include a TPG vehicle in Singapore and SBI mutual funds. Sayari also lists IFC itself as a shareholder (B).
- **Incom (EBRD-N0623, SVN):** a family-owned ice-cream maker. The EBRD holds EUR 5m of a EUR 27m bond (PSD 55922). Its pep_adjacent flag comes only from membership of the Employers' Association of Slovenia.
- **Imkon Plus (EBRD-N0317, UZB):** matched to OOO Imkon Plyus, a Tashkent-region ice-cream and dairy maker (medium), with 1 private shareholder.
- **Demerara Bakery (IDBI-12481-01, GUY):** not in Sayari. The IDB Invest page shows the project as *Inactive*, with approval and signing "N/A" (see data_questions).
- **Somabis (IFC-46236, MLI):** IFC discloses the shareholdings as 30/20/20/30: family 70%, family friend 30% (A). Part of the loan comes from IDA PSW blended finance.
- **Berk Snacks (EBRD-N0459, TKM):** unresolved. Not found in Sayari or Tavily.
- **Zito Capex / Working Capital (EBRD-N0554/N0555, MKD):** these are EBRD risk-sharing loans through Sparkasse Bank Makedonija, and the sub-borrower is unnamed. Zito Luks AD Skopje is a candidate only (low).

## Notable findings
1. **An IFC borrower later sanctioned by South Korea (Patisen, SEN).** On 1 Nov 2024 the ROK listed "Patisen S.A." as suspected of involvement in North Korea's dispatch of workers overseas. RUSI data record a Sept 2016 contract with Mansudae Overseas Project Group in Senegal, and VOA (2019) saw North Korean workers at a Patisen factory. IFC lent to Patisen in 2011, partly to "build a new factory". This is not a World Bank debarment. Grade B (Sayari sanctions list record plus Yonhap; the MOFA primary release was not retrieved). Match high (name, country, 1981 founding, Dakar addresses).
2. **A Malta layer that the lender's disclosure leaves out (Nuvibev, 2025).** IFC says Nuvibev SGPS's parent Nuvigroup is owned by two individuals. The Portuguese registry, via Sayari, shows Fontefreixo Holding Ltd (Malta, C-100799) holding 100% of Nuvigroup, and the same two people own Fontefreixo. The money path runs IFC → PRT holding → PRT holding → MLT holding → individuals, for an Angolan soft-drink maker. B/high (IFC hop A).
3. **Three more offshore holding hops sit above funded operators:** Luxembourg ×2 plus Guernsey above Mlinar (EBRD equity went straight into the LUX holding), Cyprus above Cris-Tim (Rangeglow, 65.49%, with TCSP-control and mass-address flags), and the Netherlands above Fazer Russia. A/B, high.
4. **The lender is also the shareholder.** The EBRD made a loan to Cris-Tim and took 5.01% equity in its IPO in the same year (2025). IFC appears as a Dodla Dairy shareholder alongside its loan. The EBRD's own Mlinar deal is equity. These are recorded as separate channels (equity_investment vs loan) and their amounts are never added together. A/B.
5. **Possible re-attribution to a Tier A group.** The EIB's unnamed Polish bun plant (US$57.9m t1) matches Lantmännen Unibake's Nowa Sól greenfield. This is unconfirmed, C/low, and not for headlines without the EIB finance contract or a press release.

## M3 / M4 / M8 coverage
- **M3:** no national state body was found holding equity in any borrower or parent. The only public holders are the multilaterals (EBRD, IFC) and SBI mutual-fund schemes (state-adjacent, low). A Moscow city property department appears only as a shareholder of a pre-merger predecessor of the Fazer borrower (C). On the two-hands test, no lender-shareholder government body was found holding equity in these firms in the sources searched.
- **M4:** check_watchlist with the PEP filter returned no individual PEP linked to any borrower or parent. Incom's flag comes from a business-association link. Private individuals are counted only (17 counted in ownership_paths/flags).
- **M8:** no regulatory_action, reputational_risk_* or World Bank/EBRD/IDB debarment flag appeared on any matched entity. The one sanctions hit is Patisen (ROK list). The shell indicators are TCSP, mass-registration and mass-address flags on the CYP/MLT/NLD/PRT holdings. Watchlist hits for Nabati and Veyseloglu were all 2-hop trade adjacency through shared suppliers and buyers, and are not attributed.

## Coverage caveats
Sayari has no or thin registries for GUY, MLI, SEN, AZE, TKM, MKD and CIV, and Brazilian and Greek SA registries list no shareholders. "Not found in the sources searched" does not mean "none".
