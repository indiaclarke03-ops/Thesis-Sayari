# M2: industry atlas (corporate trees and brands), all 22 Tier A groups

## What was done
- `find_downstream_entities` was run from each group's top entity, plus registry and annual-report checks. Results are in `research/all_atlas_entities.csv` (565 rows) and `all_atlas_links.csv` (404).
- Brands were matched to the legal owner of the trademark where Sayari holds an IP registry (Mexico IMPI MARCIA, US, UK, China, India). Results are in `all_brands.csv` (138 rows).
- **These are counts of legal entities, not market share.**

## Atlas size (high and medium confidence matches)
| Group | Entities | Countries | Manufacturing entities |
|---|---|---|---|
| Yıldız / pladis | 72 | 11 | 12 |
| Müller | 59 | 13 | 30 |
| Coca-Cola system (CCI subtree, plus CCHBC and Tonicorp nodes) | 45 | 13 | 18 |
| FrieslandCampina | 40 | 18 | 15 |
| Maspex | 38 | 6 | 14 |
| Atlantic Grupa | 33 | 14 | 16 |
| Almarai | 21 | 7 | 11 |
| Kervan | 20 | 12 | – |
| Barilla | 18 | 9 | 8 |
| Bauducco, CMI | 17 each | 3 / 7 | 4 / 4 |
| Grupo Siro | 14 | 6 | 9 |
| Nestlé | 12 | 5 | Restricted to thesis deal countries and the top regulation countries |
| Others | Fewer than 10 each | | Thin registries |

## Findings
1. **The brands people buy are often held by a different legal entity from the funded firm.**
   - The Ülker, Biskrem, Alpella and Cola Turka trademarks are held by Yıldız Holding, not the borrower Ülker Bisküvi.
   - CMI's Pollo Campero, INA and about 100 other marks are held by CMI IP Holding in Luxembourg.
   - 19 Naturasol trademarks are held personally by one shareholder (counted, not named).
   - PRAN's FROOTO trademark in the US is registered to a US distributor.
   - McVitie's is held by United Biscuits UK, which carries a Sayari `regulatory_action` flag.
2. **Brands outlive their funded owners.** Danube Foods' Bambi has been owned by Coca-Cola HBC since 2019. Knjaz Miloš moved to a joint venture with PepsiCo.
3. **Some funded groups reach well beyond their deal country.** Kervan (Türkiye) owns 67% of ZPC Otmuchów (listed in Warsaw) and 74.8% of PWC Odra, through a Swedish holding company. It also owns a plant in Egypt and sales companies in the US, UK and Russia.

## Coverage
- Atlas size tracks registry depth (M0) as much as group size. Turkish, Brazilian and Guatemalan unlisted companies show no shareholders.
- PRAN shows only 8 entities because Sayari has no Bangladeshi registry.
- Trademark registries exist only in 5 countries.
