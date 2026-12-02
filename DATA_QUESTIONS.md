# Data questions

Conflicts between thesis inputs, Sayari and the build prompt. Nothing is fixed silently: each item stays open until the author decides.

## Q001 — Conflict-of-interest pairing: 32.2% or 26.8%? (2026-12-02)
- Build prompt rule 7: "The 42.8% conflict-of-interest share always appears with the 32.2% figure that excludes Yıldız."
- `inputs/thesis/results.json` → `h4_coi`: `value` 0.428, `without_yildiz` 0.322, **and** `cc_bottlers_own` 0.268.
- The thesis site (Draft-8 update, 30 Nov 2026) pairs 42.8% with 26.8% (Coca-Cola bottlers graded on own conduct) and keeps 32.2% only in a caveat.
- **Current handling:** follow the build prompt (42.8% with 32.2%); the check in `pipeline/check.py` will assert both numbers exist in the inputs. Author to confirm whether 26.8% should also appear, or replace 32.2%.
