"""Merge all M5 litigant-link files into research/m5_litigant_links_all.csv with ONE classification (S008)."""
import csv, glob, json, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[1]
P = "path_type(equity/franchise_label_only/none_found)"
CLASS = {}
def put(ids, c):
    for i in ids: CLASS[str(i)] = c
# C1: the litigant's controlling parent also controls or jointly controls a thesis Tier 1 borrower
put([35], "C1_common_control")                                   # Nestle Mexico <- Nestle SA -> Nestle Egypt, Volynholding
put([189], "C1_common_control")                                  # Bokados <- Arca (99.99%) -> Tonicorp (joint control with TCCC)
put([42, 44, 134], "C1_common_control")                          # TCCC / TCCEC: joint control of Tonicorp; minority in CCI, CCHBC
put([138, 184], "C1_common_control")                             # Sigma subsidiaries <- Sigma Alimentos = IDBI-12886-01 borrower (Tier 1 supply-chain)
put([103, 114, 125, 30, 40, 54, 74, 76, 94, 97, 106, 111, 124], "C1_common_control")  # PepsiCo Mexico entities; IFC-48820 (Tier 1 supply-chain)
# C2: shared or minority shareholder only (no common control)
put([13, 55], "C2_shared_minority")                              # Coca-Cola FEMSA: TCCC 27.8%, FEMSA controls
put([7, 37, 92, 121], "C2_shared_minority")                      # Jugos del Valle: TCCC 50% with bottlers
put([12, 56], "C2_shared_minority")                              # Grupo GEPP: PepsiCo 20%
# C3: joint-venture partner of a funded group (does not own the funded entity)
put([6], "C3_jv_partner")                                        # Grupo Herdez: 50% Barilla Mexico (and 50% McCormick de Mexico)
# C4: same group only as a NON-Tier-1 DFI borrower, or historic link
put([34, 112, 113, 118, 220], "C4_non_tier1_or_historic")        # Danone (EBRD Danone CIS 2010, IFC Al Safi Danone 2014: tier1 false)
put([229], "C4_non_tier1_or_historic")                           # Garci-Crespo: historic Pepsi Bottling Group link
# C5: unconfirmed (grade C)
put([18, 47, 50, 90, 178], "C5_unconfirmed")                     # Mondelez <-?-> Chipita Gida (IFC-32940, Tier 1)

def main():
    law = {str(x["id"]): x for x in json.load(open(ROOT / "inputs/thesis/lawsuits.json"))}
    files = [ROOT / "research/pilot/coca-cola-system-m5m6m7/litigant_links.csv"] + sorted((ROOT / "research/phase2").glob("*/litigant_links.csv"))
    best = {}
    rank = {"A": 0, "B": 1, "C": 2}
    for f in files:
        for r in csv.DictReader(open(f, encoding="utf-8")):
            lid = r["lawsuit_id"].strip()
            r["source_file"] = str(f.relative_to(ROOT))
            cur = best.get(lid)
            if cur is None or (r[P] != "none_found" and cur[P] == "none_found") or (
                (r[P] != "none_found") == (cur[P] != "none_found") and rank.get(r["evidence_grade"][:1], 3) < rank.get(cur["evidence_grade"][:1], 3)):
                best[lid] = r
    out = []
    for lid, r in best.items():
        c = CLASS.get(lid)
        if c is None:
            c = "label_only" if r[P] == "franchise_label_only" else "none_found"
        r["m5_class"] = c
        L = law.get(lid, {})
        r["plaintiff_type"] = L.get("plaintiff_type", "")
        r["law"] = L.get("law", "")
        out.append(r)
    keys = ["lawsuit_id", "m5_class", "country", "plaintiff_type", "law", "plaintiff_as_recorded", "litigant_ultimate_parent", "funded_entity_key",
            "path_summary", "lawsuit_filed", "funding_years", "funding_before_lawsuit(Y/N/both)", "match_confidence", "evidence_grade", "source_url", "retrieved_date", "source_file"]
    out.sort(key=lambda r: int(r["lawsuit_id"]) if r["lawsuit_id"].isdigit() else 9999)
    with open(ROOT / "research/m5_litigant_links_all.csv", "w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=keys, extrasaction="ignore"); w.writeheader(); w.writerows(out)
    from collections import Counter
    comp = [x for x in law.values() if x["plaintiff_type"] == "Company"]
    print("lawsuits total", len(law), "| company-plaintiff rows", len(comp), "| researched rows", len(out))
    print(Counter(r["m5_class"] for r in out))
    c1 = [r for r in out if r["m5_class"] == "C1_common_control"]
    print("C1 by parent:", Counter(r["litigant_ultimate_parent"].split("(")[0].split(",")[0].strip()[:22] for r in c1))
    print("C1 grade:", Counter(r["evidence_grade"][:1] for r in c1), "conf:", Counter(r["match_confidence"] for r in c1))
    print("C1 timing (funding before lawsuit):", Counter(r["funding_before_lawsuit(Y/N/both)"] for r in c1))
    unknown = sum(1 for x in comp if (x["plaintiff"] or "").strip().lower() in ("unknown", ""))
    print("company rows with plaintiff 'Unknown':", unknown)

if __name__ == "__main__":
    main()
