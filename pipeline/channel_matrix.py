"""Firm x channel matrix for Tier A (channel COUNTS only; never a dollar sum across amount types)."""
import csv, json, sys, re, pathlib
from collections import defaultdict
csv.field_size_limit(sys.maxsize)
ROOT = pathlib.Path(__file__).resolve().parents[1]
TIER_A = {"coca-cola-system": "Coca-Cola system", "yildiz": "Yildiz Holding (Ulker/pladis)", "pran-rfl": "PRAN-RFL Group",
          "atlantic-grupa": "Atlantic Grupa", "maspex": "Maspex", "danube-foods": "Danube Foods", "cmi": "CMI (Corporacion Multi Inversiones)",
          "almarai": "Almarai", "muller": "Muller Group", "frieslandcampina": "FrieslandCampina", "grupo-siro": "Grupo Siro",
          "bauducco": "Pandurata (Bauducco)", "uludag": "Uludag", "lantmannen": "Lantmannen", "rg-brands": "RG Brands", "naturasol": "Naturasol",
          "barilla": "Barilla", "kervan": "Kervan", "dogus": "Dogus", "wow-nutrition": "Wow Nutrition Industria E Comercio", "nestle": "Nestle",
          "pns-colombia": "PNS de Colombia"}
norm = lambda s: re.sub(r"[^a-z]", "", (s or "").lower())
KEY = {}
for slug, name in TIER_A.items():
    KEY[norm(slug)] = slug; KEY[norm(name)] = slug
KEY.update({norm("Pandurata"): "bauducco", norm("Yildiz"): "yildiz", norm("Ulker"): "yildiz", norm("Coca-Cola"): "coca-cola-system",
            norm("Wow Nutrition"): "wow-nutrition", norm("CMI"): "cmi", norm("Muller"): "muller", norm("PNS"): "pns-colombia"})
def slug_of(group, folder):
    g = norm(group)
    for k, v in KEY.items():
        if k and (g == k or (len(k) > 4 and g.startswith(k))):
            return v
    f = folder.split("/")[-1]
    return f if f in TIER_A else None

CHANNELS = ["thesis_dfi", "dfi_as_shareholder", "other_dfi_or_eca", "state_equity", "sovereign_or_public_pension_fund", "subsidy_or_tax_incentive", "procurement", "litigation_link"]
found = defaultdict(set); searched = defaultdict(set); units = defaultdict(lambda: defaultdict(set))
for slug in TIER_A:
    found[slug].add("thesis_dfi"); units[slug]["thesis_dfi"].add("loan_commitment/equity (thesis, US$m 2024)")
MAP = {"dfi_other": "other_dfi_or_eca", "eca": "other_dfi_or_eca", "sovereign_fund": "sovereign_or_public_pension_fund", "public_pension": "sovereign_or_public_pension_fund",
       "subsidy": "subsidy_or_tax_incentive", "tax_incentive": "subsidy_or_tax_incentive", "procurement": "procurement", "state_equity": "state_equity"}
for r in csv.DictReader(open(ROOT / "research/all_channel_records.csv", encoding="utf-8")):
    s = slug_of(r.get("group"), r["source_folder"]); ch = MAP.get(r.get("channel", "").strip())
    if not s or not ch:
        continue
    if r.get("evidence_grade", "")[:1] in ("A", "B") and r.get("match_confidence", "") in ("high", "medium", ""):
        found[s].add(ch); units[s][ch].add(r.get("amount_type", ""))
for r in csv.DictReader(open(ROOT / "research/all_state_links.csv", encoding="utf-8")):
    s = slug_of(r.get("group"), r["source_folder"])
    if not s or r.get("relation(owns/owned_by/soe_flag)", "") != "owns" or r.get("evidence_grade", "")[:1] not in ("A", "B"):
        continue
    body = (r.get("public_body", "") + " " + r.get("body_type(ministry/sovereign_fund/state_holding/public_pension/soe/municipal/other)", "")).lower()
    note = (r.get("two_hands_test_note", "") + " " + r.get("notes", "")).lower()
    if "none" in body or not body.strip() or re.search(r"not found|searched,|no state|none found|no .*equity .*found", note):
        continue
    if any(x in body for x in ["ebrd", "ifc", "eib", "idb"]):
        found[s].add("dfi_as_shareholder"); units[s]["dfi_as_shareholder"].add("ownership_pct_only/equity_investment")
    elif any(x in body for x in ["sovereign", "pif", "nbim", "pension", "salic"]):
        found[s].add("sovereign_or_public_pension_fund"); units[s]["sovereign_or_public_pension_fund"].add("ownership_pct_only")
    else:
        found[s].add("state_equity"); units[s]["state_equity"].add("ownership_pct_only")
m5 = list(csv.DictReader(open(ROOT / "research/m5_litigant_links_all.csv", encoding="utf-8")))
for r in m5:
    if r["m5_class"] == "C1_common_control":
        p = norm(r["litigant_ultimate_parent"])
        if "nestl" in p: found["nestle"].add("litigation_link")
        if any(x in p for x in ["tccc", "cocacola", "arca"]): found["coca-cola-system"].add("litigation_link")
    if r["m5_class"] == "C3_jv_partner":
        found["barilla"].add("litigation_link")
# Hand-checked overrides (S009): free-text rows the rules cannot classify reliably
OVERRIDES = {
    ("coca-cola-system", "state_equity"): ("found", "ownership_pct_only (BIESS holds Holding Tonicorp shares; BIESS 2025 report, A)"),
    ("danube-foods", "dfi_as_shareholder"): ("found", "equity_investment (EBRD EUR20m equity, A)"),
    ("grupo-siro", "state_equity"): ("searched_none", "SEPI rescue fund applied for, nothing invested"),
    ("pran-rfl", "state_equity"): ("searched_none", "Bangladesh Bank fund is public lending, counted under other_dfi_or_eca"),
    ("pran-rfl", "other_dfi_or_eca"): ("found", None),
    ("wow-nutrition", "state_equity"): ("searched_none", "IFC equity is dfi_as_shareholder, not state equity"),
    ("wow-nutrition", "dfi_as_shareholder"): ("found", "equity_investment (IFC US$25m)"),
}
for (s_, ch), (val, unit) in OVERRIDES.items():
    if val == "found":
        found[s_].add(ch)
        if unit: units[s_][ch] = {unit}
    else:
        found[s_].discard(ch); units[s_][ch] = set()
# M10 summary marks which channels were searched for every Tier A group (agent brief); M3/M5 searched for all
for s in TIER_A:
    for ch in CHANNELS:
        searched[s].add(ch)
rows = []
for s, name in TIER_A.items():
    row = {"group": name, "slug": s}
    for ch in CHANNELS:
        row[ch] = "found" if ch in found[s] else "searched_none"
        row[ch + "_units"] = "; ".join(sorted(u for u in units[s][ch] if u))
    row["channel_count"] = sum(1 for ch in CHANNELS if ch in found[s])
    rows.append(row)
rows.sort(key=lambda r: -r["channel_count"])
keys = ["group", "slug", "channel_count"] + CHANNELS + [c + "_units" for c in CHANNELS]
with open(ROOT / "research/channel_matrix.csv", "w", newline="", encoding="utf-8") as fh:
    w = csv.DictWriter(fh, fieldnames=keys); w.writeheader(); w.writerows(rows)
for r in rows:
    print(f'{r["channel_count"]}  {r["group"][:30]:30} ' + " ".join(ch[:6] if r[ch] == "found" else "." * 6 for ch in CHANNELS))
