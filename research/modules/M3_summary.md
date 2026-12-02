# M3: the state inside the industry (pilot)

> **Phase 2 update (2 Dec 2026):** this module now covers all 22 Tier A groups (plus all 60 Tier B groups for M1, M3, M4 and M8, and all company litigants for M5). The combined data are in `research/all_*.csv` (M5: `research/m5_litigant_links_all.csv`). The ranked results are in `research/FINDINGS.md`. The pilot text below is kept for the record. Per S007, thesis figures are no longer recomputed.

**Done:** looked for state-owned flags, `soe_adjacent` flags, and state, sovereign or public-pension shareholders across all matched entities in the 5 groups (about 10 Sayari calls, part of each group's budget).

**Findings**
1. **EBRD was both lender and shareholder in Atlantic Grupa** (grade B, high confidence). It took 8.53% in the July 2010 capital increase (€27.5m) alongside €30m of mezzanine debt. It reduced the stake to 5.98% (Mar 2015) and 2% (2016); the full exit was not found.
   - DEG, Germany's state-owned development bank (Sayari flag `state_owned`), held 8.49% at the same time and had a supervisory-board seat until 14 Dec 2011.
   - Germany is an EBRD shareholder. This is the pilot's clearest **"two hands" case**.
2. **BIESS, Ecuador's state social-security bank, appears in Ecuador's registry as a shareholder of Holding Tonicorp,** which IFC financed in 2012 and 2015 (grade B, medium confidence). No % or dates were returned, so overlap with the deal years is unconfirmed.
3. **pladis Arabia (a subsidiary of Ülker) carries `soe_adjacent`.** This means it is one hop from a state company; its own shareholders are private. Describe it, don't headline it.
4. **Not found in the sources searched:** state or sovereign shareholders in Maspex, PRAN-RFL, CCI or Yıldız.
   - Croatian mandatory pension funds (35.1% of Atlantic Grupa) are privately managed and are not state bodies.

**Weakness:** the pilot groups are private or family-controlled. Part (b), state-owned UPF manufacturers, needs Tier B and other countries.
