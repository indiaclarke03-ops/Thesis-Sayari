# Summary — Coca-Cola system, modules M5 / M6 / M7 (pilot, 2026-12-02)

Scope: the 13 `lawsuits.json` rows where `parent == "Coca-Cola system"`, all in Mexico, filed 2014–2024; the thesis's DFI-funded Coca-Cola system borrowers; and trade data for the CCI, CCBPL, Tonicorp and MCS plants. M1, M3, M4 and M8 are done by the sister agent (`coca-cola-system/`). Here `disclosure_retrace.csv`, `state_links.csv` and `pep_links.csv` are header-only, and `ownership_paths.csv` holds only the hops this module's M5 links rely on.

Thesis money is always "at least US$6.43bn". The Coca-Cola system group total in the thesis is 1,027.7 (2024 US$m, Tier 1 loan commitments).

## M5 — litigant link rate

**5 of 13 Coca-Cola system lawsuits have an equity path to a DFI-funded borrower. 8 of 13 share only the "Coca-Cola system" franchise label.**

- **Direct equity, 3 of 13 (L42, L44, L134).** The plaintiffs are The Coca-Cola Company and/or The Coca-Cola Export Corporation. The litigant itself holds minority equity in three funded borrowers:
  - Coca-Cola HBC AG: the Sayari record shows a `beneficial_owner_of` edge from TCCC (1 hop). Grade B, high confidence.
  - Coca-Cola İçecek: TCCEC holds 20.09% (KAP filing, secondary). Sayari shows only a trade edge. Grade B, medium–high confidence.
  - Holding Tonicorp: TCCC is an equal partner with Arca Continental in an 87% acquisition, 2013–14 (Arca press release). The Sayari path timed out. Grade B, medium confidence.
  - Timing is "both". Tonicorp funding (2012, 2015) came before the filings. CCI (2022, 2024) and CCHBC Egypt (2024) came in the filing year or after.
- **Shared minority shareholder only, 2 of 13 (L13 Yoli de Acapulco, L55 Propimex/EMBR).** These litigants sit in Coca-Cola FEMSA. For Propimex, the Sayari ownership path runs through `possibly_same_as` hops. Coca-Cola FEMSA is controlled by FEMSA (47.2%); TCCC holds 27.8%. TCCC is also a minority holder of the funded borrowers. This is **not common control**, and it is counted as equity only with that caveat. Grade B, medium confidence.
- **Franchise label only, 8 of 13.** The plaintiffs are Corporación/Compañía Embotelladora del Fuerte (×4), Embotelladora del Nayar (Grupo Álica) (×2, one shared with Promotora de Marcas Nacionales and JDV Marko), and Bepensa (×2). No equity path to any funded borrower was found in the sources searched. These bottlers co-own industry joint ventures with Arca, KOF and Coca-Cola México, such as PetStar (secondary). That is co-investment, not common ownership.

In headline form: "5 of 13 Coca-Cola system lawsuits against Mexican food regulation were brought by companies with an equity link to borrowers that received public development finance. In 3, the litigant itself (The Coca-Cola Company/Export Corp.) holds minority stakes in the funded borrowers." **No link is grade A.** Sayari exposed no record IDs on these edges, so get_record was not possible.

## M6 — upstream (trade records show…)

- **CCBPL, Pakistan:**
  - 3923 closures from HAS Plastik (39 shipments, to 2022-05) and Bericap Kapak (13, to 2022-06). Bericap is flagged by Sayari (US DOL ILAB list) for exporting goods with child-labour risk.
  - 1702.90 sugars/caramel from Sethness Roquette, Lianyungang, China (7). This is Jiangsu, not Xinjiang.
  - No 1701 sugar imports were found; sugar is likely bought domestically, which trade data does not cover.
- **CCI, Türkiye:**
  - 3923 from Scholle IPN (104), Can-Pack Romania (102) and Affaba & Ferrari (82).
  - 1702 glucose from ADM Razgard, Bulgaria (18).
  - Concentrate-type 1702 from Monster Energy Ltd and European Refreshments.
  - 7612 can suppliers (Crown Bevcan Türkiye 739, Pakistan Aluminium Beverage Cans 769, Qazalpack 746) came back under a fuzzy receiver filter. The receiving entity is not confirmed, so these are grade C.
- **Tonicorp, Ecuador:** the holding company barely trades. The operator, Industrias Lácteas Toni, imports 1702 from Sucroal (Colombia), Danisco USA, Tate & Lyle and Döhler (1–3 shipments each).
- **MCS, Mongolia:** none found.
- **Flags.** Most supplier flags are tier-2/3 network flags (UFLPA/Xinjiang subtier, ILAB). They describe the supplier's whole trade network, not these inputs. **No direct forced-labour-origin flag on a sugar or packaging shipment to a funded plant was found.**

## M7 — downstream (HS 2202)

- **CCI** shipped 2202 to its own subsidiaries:
  - JV Coca-Cola Almaty Bottlers, Kazakhstan: 22 shipments (Monster cans, Jan 2023).
  - Coca-Cola Bottlers Turkmenistan: 12 shipments. This bottler is itself EBRD-funded, so one publicly financed plant supplies another.
  - The other buyers are bottlers with no country on record, plus 8 natural persons (74 shipments, counted, not named).
  - Arrival countries with binding UPF regulation in `regulation.json`: GBR, IRL and NLD (sugary-drink tax) appear among buyer countries, but at buyer-count level only (grade C). KAZ and TKM have none.
- **CCBPL** → Coca-Cola Bangladesh Beverages: 1 shipment, 2026-04. Bangladesh has a binding sugary-drink tax (2012).
- **Tonicorp and MCS:** no 2202 exports found in the sources searched.
- Export volumes are small. The funded capacity looks domestic or regional within the CCI group.

## Coverage

Turkish, Pakistani and Kazakh customs data are well covered. Ecuador is present but sits under the operating company's name. Mongolia shows no attributable records. Mexican registry data are heavily fragmented: many DENUE establishment nodes, and shareholders are absent for most bottlers.

## Calls

56 Sayari calls (M5 33, M6 14, M7 8, plus 1 accidental no-op search whose output was discarded) and 5 Tavily calls. 3 `find_shortest_path` calls timed out (HTTP 408).

## Caveats

A link is not wrongdoing. Minority equity is not control. Trade-data name filters are fuzzy. Facet counts are counts of buyers or suppliers, not shipments. "Not found in the sources searched" does not mean none.
