"""Build the public data for the site.

Reads ONLY inputs/thesis/*.json and research/*.csv / research/cases/*.md / research/FINDINGS.md
(never research/private/) and writes public/data/*.json.

Publication rules enforced here (checked again by pipeline/check.py):
- Only evidence grade A/B and match confidence high/medium reach public files.
- Free-text research `notes` are never published; only curated fields.
- While PUBLISH_SAYARI_DETAIL is false (src/config.ts), Sayari entity/record IDs, graph URLs and
  source-document names are replaced by a generic label: "Sayari, <source type>, <country>, <year>".
- Private individuals are never named: they appear as counts ("3 private individuals").
  PEPs are named only when the record carries the office AND its dates (rule 6).
- Amounts keep their own amount_type; nothing is summed across types.
"""
from __future__ import annotations

import csv
import json
import re
import sys
from collections import Counter, defaultdict
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RES = ROOT / "research"
INP = ROOT / "inputs" / "thesis"
OUT = ROOT / "public" / "data"
csv.field_size_limit(sys.maxsize)

_CFG = (ROOT / "src" / "config.ts").read_text()
PUBLISH_SAYARI_DETAIL = "PUBLISH_SAYARI_DETAIL = true" in _CFG
SITE_TITLE = re.search(r"SITE_TITLE = '([^']+)'", _CFG).group(1)
SITE_SUBTITLE = re.search(r"SITE_SUBTITLE = '([^']+)'", _CFG).group(1)
DATA_VERSION = f"EPH research {date.today().isoformat()} (thesis data: frozen 18 Nov 2026)"

# ---------------------------------------------------------------- helpers
def rows(name: str) -> list[dict]:
    p = RES / f"{name}.csv"
    if not p.exists():
        return []
    with open(p, encoding="utf-8", newline="") as fh:
        return [{(k or "").strip(): (v or "").strip() for k, v in r.items()} for r in csv.DictReader(fh)]


def col(r: dict, prefix: str) -> str:
    for k, v in r.items():
        if k.startswith(prefix):
            if v:
                return v
    return ""


def grade(r: dict) -> str:
    g = col(r, "evidence_grade").upper()
    return g[:1] if g[:1] in "ABC" and g else ""


def conf(r: dict, default: str = "") -> str:
    c = (col(r, "match_confidence") or col(r, "confidence") or default).lower()
    for k in ("high", "medium", "low"):
        if c.startswith(k):
            return k
    return default


def publishable(r: dict, default_conf: str = "") -> bool:
    return grade(r) in ("A", "B") and conf(r, default_conf) in ("high", "medium")


CLEAN_RE = [(re.compile(r"\[sayari-id\]|\[private\]"), ""), (re.compile(r"\s*\n\s*"), " "), (re.compile(r"\s{2,}"), " ")]


def clean_md(s: str) -> str:
    """Markdown keeps its line structure; only private markers and placeholders are replaced."""
    s = re.sub(r"\[sayari-id\]|\[private\]", "", s or "")
    s = re.sub(r"PRIVATE_PERSON_\d+(\.\.\d+)?", "Private individual", s)
    return s


def clean(s: str) -> str:
    s = s or ""
    for rx, rep in CLEAN_RE:
        s = rx.sub(rep, s)
    return s.strip(" ;,|")


SAYARI_TYPES = [("kap", "stock-exchange disclosure"), ("krs", "corporate registry"), ("registry", "corporate registry"),
                ("bo_register", "beneficial-ownership register"), ("trade", "trade records"), ("pep", "PEP data"),
                ("watchlist", "risk screening"), ("sanction", "sanctions data")]


def source(r: dict, country: str = "", kind: str = "") -> dict:
    """Return {label, url, type} for a research row, honouring PUBLISH_SAYARI_DETAIL."""
    url = col(r, "source_url")
    st = (col(r, "source_type") or kind or "").lower()
    yr = (col(r, "as_of_date") or col(r, "period_to") or col(r, "date") or col(r, "retrieved_date"))[:4]
    is_sayari = (not url.startswith("http")) or "sayari.com" in url
    if is_sayari:
        t = next((lab for key, lab in SAYARI_TYPES if key in st), kind or "knowledge graph")
        parts = ["Sayari", t]
        if country:
            parts.append(country)
        if yr and yr.isdigit():
            parts.append(yr)
        return {"label": ", ".join(parts), "url": None, "type": "sayari"}
    host = re.sub(r"^https?://(www\.)?([^/]+).*", r"\2", url)
    return {"label": host, "url": url, "type": "primary" if grade(r) == "A" else "secondary"}


def prov(r: dict, country: str = "", kind: str = "", default_conf: str = "") -> dict:
    return {"grade": grade(r), "confidence": conf(r, default_conf), "source": source(r, country, kind),
            "retrieved": col(r, "retrieved_date") or None}


def num(s: str):
    try:
        return float(str(s).replace(",", "").replace("%", "").strip())
    except ValueError:
        return None


PERSON_KEY = re.compile(r"PRIVATE_PERSON|PRIVATE_INDIVIDUAL|FAMILY|PEP_P\d|^PERSON", re.I)


def private_label(key: str) -> str:
    m = re.search(r"(\d+)\.\.(\d+)", key)
    if m:
        return f"{m.group(2)} private individuals"
    if "FAMILY" in key.upper():
        return "Founding family (private individuals, counted)"
    return "Private individual"


def slugify(s: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", s.lower().replace("ı", "i").replace("ü", "u").replace("ö", "o").replace("ş", "s").replace("ç", "c").replace("ğ", "g"))
    return s.strip("-")


# ---------------------------------------------------------------- thesis inputs
firms = json.load(open(INP / "firms.json"))
deals = json.load(open(INP / "deals.json"))
results = json.load(open(INP / "results.json"))
lawsuits = json.load(open(INP / "lawsuits.json"))
regulation = json.load(open(INP / "regulation.json"))
countries = json.load(open(INP / "countries.json"))
tmeta = json.load(open(INP / "meta.json"))
iso_name = {c["iso3"]: c["name"] for c in countries}

FOLDER_GROUP = {  # research folder -> thesis parent label
    "coca-cola-system": "Coca-Cola system", "coca-cola-system-m5m6m7": "Coca-Cola system", "yildiz": "Yildiz Holding (Ulker/pladis)",
    "pran-rfl": "PRAN-RFL Group", "atlantic-grupa": "Atlantic Grupa", "maspex": "Maspex", "danube-foods": "Danube Foods",
    "cmi": "CMI (Corporacion Multi Inversiones)", "almarai": "Almarai", "muller": "Muller Group", "frieslandcampina": "FrieslandCampina",
    "grupo-siro": "Grupo Siro", "bauducco": "Pandurata (Bauducco)", "uludag": "Uludag", "lantmannen": "Lantmannen", "rg-brands": "RG Brands",
    "naturasol": "Naturasol", "barilla": "Barilla", "kervan": "Kervan", "dogus": "Dogus", "wow-nutrition": "Wow Nutrition Industria E Comercio",
    "nestle": "Nestle", "pns-colombia": "PNS de Colombia"}
PARENTS = {f["parent"] for f in firms}
norm = lambda s: re.sub(r"[^a-z]", "", (s or "").lower())
PARENT_BY_NORM = {norm(p): p for p in PARENTS}


def group_of(r: dict) -> str | None:
    g = r.get("group", "")
    if g and norm(g) in PARENT_BY_NORM:
        return PARENT_BY_NORM[norm(g)]
    if g:
        for k, p in PARENT_BY_NORM.items():
            if len(norm(g)) > 4 and (k.startswith(norm(g)) or norm(g).startswith(k)):
                return p
    folder = r.get("source_folder", "").split("/")[-1]
    return FOLDER_GROUP.get(folder) or FOLDER_GROUP.get(slugify(g)) if (folder or g) else None


GROUP_SLUG = {f["parent"]: f["slug"] for f in firms}

# entity names by (folder, key) and key
ENT_NAME, ENT_COUNTRY = {}, {}
for r in rows("all_entities") + rows("all_atlas_entities"):
    k, n = r.get("entity_key", ""), r.get("name", "")
    if not k or not n or PERSON_KEY.search(k) or "private individual" in n.lower():
        continue
    ENT_NAME[(r["source_folder"], k)] = clean(n)
    ENT_NAME.setdefault(("", k), clean(n))
    ENT_COUNTRY.setdefault(k, r.get("country_iso3", ""))


def ent(folder: str, key: str) -> str:
    if PERSON_KEY.search(key or ""):
        return private_label(key)
    return ENT_NAME.get((folder, key)) or ENT_NAME.get(("", key)) or clean(key.replace("_", " ").title())


# ---------------------------------------------------------------- PEP allowlist
peps, pep_counts = [], Counter()
PEP_NAMES = set()
for r in rows("all_pep_links"):
    name = clean(r.get("pep_name_if_public_office", ""))
    g = group_of(r)
    if name and r.get("office") and r.get("office_dates") and publishable(r) and not re.search(r"none|n/a", name, re.I):
        PEP_NAMES.add(name)
        peps.append({"name": name, "group": g, "group_slug": GROUP_SLUG.get(g), "entity": ent(r["source_folder"], r.get("entity_key", "").split(";")[0]),
                     "office": clean(r["office"]), "office_dates": clean(r["office_dates"]), "role_at_firm": clean(r.get("role_at_firm", "")),
                     "role_dates": clean(r.get("role_dates", "")), "which_first": clean(r.get("which_first", "")),
                     "food_policy_relevant": col(r, "food_policy_relevant")[:1], "revolving_door": col(r, "revolving_door")[:1], **prov(r)})
    elif g:
        pep_counts[g] += 1

# ---------------------------------------------------------------- deals + M1 retrace
retrace = {}
for r in rows("all_disclosure_retrace"):
    k = r.get("deal_id", "")
    if k and (k not in retrace or r["source_folder"].startswith("phase2")):
        retrace[k] = r
LISTED = {"NLD", "LUX", "CYP", "MUS", "MLT", "IRL", "CHE", "VGB", "CYM", "JEY", "GGY", "SGP", "ARE"}
HQ_ONLY = {"EBRD-N0610", "EBRD-N0586", "EBRD-N0196"}  # parent's own HQ in CHE, not a layer (FINDINGS #9)
YILDIZ_JEY = {d["id"] for d in deals if d["parent"] == "Yildiz Holding (Ulker/pladis)" and d["tier1"]}
out_deals = []
for d in deals:
    if not d["tier1"]:
        continue
    r = retrace.get(d["id"])
    rec = {k: d[k] for k in ("id", "lender", "project_id", "year", "iso3", "country", "company", "parent", "t1", "sc_t1", "measure", "source_url")}
    rec["group_slug"] = GROUP_SLUG.get(d["parent"])
    rec["amount_type"] = "dfi_commitment_thesis"
    if r and publishable(r, conf(r)):
        hop = col(r, "offshore_hop").upper().startswith("Y")
        jur = sorted(set(re.findall(r"\b[A-Z]{3}\b", r.get("offshore_jurisdictions", ""))) & LISTED) if hop else []
        if d["id"] in YILDIZ_JEY and r.get("confidence", "") in ("high", "medium"):
            jur = sorted(set(jur) | {"JEY", "NLD"})
        rec["retrace"] = {
            "controlling_parent": clean(re.sub(r"PRIVATE_PERSON_\S*|\d+ private individuals?", "private individuals", r.get("retraced_ultimate_parent", "")))[:160],
            "borrower_type": col(r, "borrower_type") or "unknown",
            "same_as_thesis": col(r, "same_as_thesis"),
            "offshore_layer": bool(jur) and d["id"] not in HQ_ONLY,
            "offshore_jurisdictions": jur, "parent_hq_offshore_only": d["id"] in HQ_ONLY, **prov(r, d["iso3"] or "", "corporate registry")}
    out_deals.append(rec)

# ---------------------------------------------------------------- ownership edges
edges = []
for r in rows("all_ownership_paths"):
    if not publishable(r):
        continue
    f = r["source_folder"]
    pt = r.get("parent_type", "")
    parent_key = r.get("parent_key", "")
    child, parent = ent(f, r.get("child_key", "")), ent(f, parent_key)
    if pt.startswith("person_pep"):
        parent = parent if parent in PEP_NAMES else "Individual (PEP-flagged, not named)"
    elif pt.startswith("person"):
        parent = private_label(parent_key)
    edges.append({"deal_id": r.get("deal_id") or None, "group": group_of(r), "hop": num(r.get("hop", "")), "child": child, "parent": parent,
                  "parent_type": "person_private" if pt.startswith("person") and parent not in PEP_NAMES else (pt or "unknown"),
                  "pct": num(r.get("pct", "")), "as_of": r.get("as_of_date") or None, "jurisdiction": (r.get("jurisdiction_of_parent", "")[:3] or None),
                  "offshore": col(r, "offshore_holding_jurisdiction").upper().startswith("Y"),
                  **prov(r, r.get("jurisdiction_of_parent", "")[:3], "corporate registry")})

# ---------------------------------------------------------------- state links
state = []
DFI_RX = re.compile(r"\b(EBRD|IFC|EIB|IDB|DEG|FMO|Proparco)\b")
for r in rows("all_state_links"):
    rel = r.get("relation(owns/owned_by/soe_flag)", "")
    note = (r.get("two_hands_test_note", "") + " " + r.get("notes", "")).lower()
    if rel != "owns" or not publishable(r) or re.search(r"not found|searched,|no state|none found|no \w+ state equity|put nothing|nothing in|applied to", note) \
            or "none" in r.get("public_body", "").lower():
        continue
    body = clean(r.get("public_body", ""))
    state.append({"public_body": body, "body_country": r.get("public_body_country", "")[:3], "body_type": col(r, "body_type"),
                  "lender_as_shareholder": bool(DFI_RX.search(body)), "target": ent(r["source_folder"], r.get("target_key", "")),
                  "group": group_of(r), "pct": num(r.get("pct", "")), "pct_text": clean(r.get("pct", "")) or None,
                  "as_of": r.get("as_of_date") or None, "amount_type": "ownership_pct_only", **prov(r, r.get("public_body_country", "")[:3])})

# ---------------------------------------------------------------- flags (M8)
flags = []
for r in rows("all_flags"):
    if grade(r) not in ("A", "B"):
        continue
    if PERSON_KEY.search(r.get("entity_key", "")):
        continue
    flags.append({"entity": ent(r["source_folder"], r.get("entity_key", "")), "group": group_of(r), "flag": r.get("flag_id_sayari") or r.get("flag_category"),
                  "category": clean(r.get("flag_category", "")), "definition": clean(r.get("flag_definition_quoted", ""))[:600],
                  "date": r.get("flag_date") or None, "group_level": col(r, "group_level").upper().startswith("Y"),
                  "grade": grade(r), "confidence": "medium", "source": source(r, "", "risk screening")})

# ---------------------------------------------------------------- trade (M6/M7)
trade = []
for kind, name, cp_key, cty_key in (("upstream", "all_upstream", "supplier_name_or_key", "supplier_country"),
                                    ("downstream", "all_downstream", "buyer_name_or_key", "arrival_country")):
    for r in rows(name):
        if not publishable(r, "medium" if grade(r) in ("A", "B") else "low"):
            continue
        f = r["source_folder"]
        cp = r.get(cp_key, "")
        searched_none = bool(re.fullmatch(r"\(?(none found|none returned|not found|n/a)\)?", cp.strip(), re.I))
        if re.fullmatch(r"\(?(not run|all (buyers|suppliers).*|buyers not broken down)\)?", cp.strip(), re.I):
            continue
        firm_key = r.get("buyer_entity_key" if kind == "upstream" else "shipper_entity_key", "")
        trade.append({"direction": kind, "result": "searched_none" if searched_none else "record", "group": group_of(r), "firm": ent(f, firm_key),
                      "counterparty": None if searched_none else clean(ent(f, cp)),
                      "counterparty_country": r.get(cty_key, "")[:3] or None, "hs_code": r.get("hs_code") or None, "product": clean(r.get("product", "")),
                      "period_from": r.get("period_from") or None, "period_to": r.get("period_to") or None, "shipments": num(r.get("shipment_count", "")),
                      "supplier_flags": clean(r.get("supplier_risk_flags", "")) or None,
                      "arrival_binding_upf_reg": col(r, "arrival_country_has_binding")[:1] or None,
                      "coverage_note": clean(r.get("coverage_note", ""))[:200] or None, **prov(r, r.get(cty_key, "")[:3], "trade records", "medium")})

# ---------------------------------------------------------------- atlas + brands (M2)
atlas, atlas_counts = [], defaultdict(Counter)
for r in rows("all_atlas_entities"):
    if not publishable(r) or PERSON_KEY.search(r.get("entity_key", "")):
        continue
    g = group_of(r)
    kind = col(r, "entity_kind") or "unknown"
    atlas.append({"group": g, "name": clean(r.get("name", "")), "country": r.get("country_iso3", "")[:3], "kind": kind,
                  "relation": col(r, "relation_to_group"), "pct": num(r.get("pct", "")), "as_of": r.get("as_of_date") or None, **prov(r, r.get("country_iso3", "")[:3])})
    atlas_counts[g][r.get("country_iso3", "")[:3]] += 1
brands = []
for r in rows("all_brands"):
    if not publishable(r):
        continue
    owner = r.get("trademark_owner_name", "")
    if PERSON_KEY.search(owner) or "natural person" in owner.lower():
        owner = "A private individual (shareholder; not named)"
    brands.append({"group": group_of(r), "brand": clean(r.get("brand", "")), "owner": clean(owner), "owner_country": r.get("owner_country", "")[:3],
                   "registry": clean(r.get("registry", "")), "year": r.get("filing_or_reg_year") or None,
                   "owner_in_group": (col(r, "owner_in_group") or "unclear")[:7], **prov(r, r.get("owner_country", "")[:3], "trademark registry")})

# ---------------------------------------------------------------- channels (M9/M10) + matrix
channels = []
for r in rows("all_channel_records"):
    if not publishable(r, "medium"):
        continue
    channels.append({"group": group_of(r), "recipient": clean(r.get("recipient_entity", "")), "public_body": clean(r.get("public_body", "")),
                     "body_country": r.get("public_body_country", "")[:3], "channel": r.get("channel"), "amount": num(r.get("amount", "")),
                     "amount_text": None if num(r.get("amount", "")) is not None else (clean(r.get("amount", "")) or None),
                     "currency": r.get("currency") or None, "amount_type": r.get("amount_type") or "no_amount_disclosed",
                     "price_basis": r.get("price_basis") or None, "date": r.get("date") or None, **prov(r, r.get("public_body_country", "")[:3])})
matrix = rows("channel_matrix")
for m in matrix:
    m["channel_count"] = int(m["channel_count"])

# ---------------------------------------------------------------- litigation (M5)
law_by_id = {str(x["id"]): x for x in lawsuits}
m5 = {r["lawsuit_id"]: r for r in rows("m5_litigant_links_all")}
lit = []
for lid, L in law_by_id.items():
    r = m5.get(lid, {})
    cls = r.get("m5_class") or ("not_researched" if L["plaintiff_type"] == "Company" else "not_in_scope")
    plaintiff = L["plaintiff"] if L["plaintiff_type"] != "Individuals" else "Individual plaintiff(s) (not named)"
    if plaintiff and plaintiff.strip().lower() == "unknown":
        cls = "plaintiff_unknown" if cls in ("none_found", "not_researched") else cls
    item = {"id": int(lid), "country": L["country"], "plaintiff": clean(plaintiff), "plaintiff_type": L["plaintiff_type"],
            "defendant": L["defendant"], "case": L["case"], "court": L["court"], "filed": L["filed"], "resolved": L["resolved"], "law": L["law"],
            "thesis_parent": L["parent"], "m5_class": cls}
    if r and cls not in ("none_found", "plaintiff_unknown", "not_researched") and publishable(r):
        item.update({"litigant_parent": clean(re.sub(r"\(listed.*?\)", "", r.get("litigant_ultimate_parent", "")))[:120],
                     "funded_entity": clean(r.get("funded_entity_key", "")).replace("_", " ")[:120],
                     "path": clean(r.get("path_summary", ""))[:300], "funding_years": clean(r.get("funding_years", "")),
                     "funding_before_lawsuit": col(r, "funding_before_lawsuit"), **prov(r, "", "corporate registry")})
    elif r and cls not in ("none_found", "plaintiff_unknown", "not_researched"):
        item["m5_class"] = cls + "_below_publication_threshold"
    lit.append(item)
PARENT_DISPLAY = [("pepsico", "PepsiCo"), ("tccc", "The Coca-Cola Company"), ("coca-cola company", "The Coca-Cola Company"),
                  ("sigma", "Sigma Alimentos (Alfa)"), ("nestl", "Nestlé"), ("arca", "Arca Continental"), ("danone", "Danone"),
                  ("femsa", "Coca-Cola FEMSA"), ("kof", "Coca-Cola FEMSA"), ("gepp", "Grupo GEPP"), ("jugos del valle", "Jugos del Valle"),
                  ("herdez", "Grupo Herdez"), ("mondelez", "Mondelez")]


def parent_display(s: str) -> str:
    low = (s or "").lower()
    return next((lab for k, lab in PARENT_DISPLAY if k in low), clean(re.split(r"[,(]", s or "?")[0]))


for x in lit:
    if x.get("litigant_parent"):
        x["litigant_parent_display"] = parent_display(x["litigant_parent"])
named_company = [x for x in lit if x["plaintiff_type"] == "Company" and x["m5_class"] != "plaintiff_unknown"]
c1 = [x for x in lit if x["m5_class"] == "C1_common_control"]
m5_summary = {"lawsuits_total": len(lit), "company_plaintiff_rows": sum(1 for x in lit if x["plaintiff_type"] == "Company"),
              "named_company_rows": len(named_company), "unknown_plaintiff_rows": sum(1 for x in lit if x["m5_class"] == "plaintiff_unknown"),
              "c1_common_control": len(c1), "by_class": dict(Counter(x["m5_class"] for x in lit)),
              "c1_by_parent": dict(Counter(parent_display(x.get("litigant_parent", "")) for x in c1)),
              "c1_timing": dict(Counter(x.get("funding_before_lawsuit", "") for x in c1)),
              "c1_grade": dict(Counter(x.get("grade", "") for x in c1))}

# ---------------------------------------------------------------- courtroom view model (M5 signature view)
# Curated parent -> funded-deal relations, taken from the M5 research rows (S008) and the M1 upgrades.
# relation: control (100% or controlling), joint (50/50 joint control), minority (stake without control).
FUNDED_LINKS = {
    "PepsiCo": [("IFC-48820", "control", "100% PepsiCo subsidiary; IFC supplier-finance project company")],
    "Sigma Alimentos (Alfa)": [("IDBI-12886-01", "control", "The borrower itself (Sigma Alimentos, S.A. de C.V.)")],
    "Nestlé": [("EBRD-N0196", "control", "100% Nestlé S.A."), ("EBRD-N0586", "control", "100% Nestlé S.A. (LLC Volynholding)")],
    "The Coca-Cola Company": [("IFC-36550", "joint", "Equal partner with Arca Continental since April 2014"),
                              ("IFC-47931", "minority", "The Coca-Cola Export Corporation holds 20.09% of CCI"),
                              ("EBRD-N0520", "minority", "The Coca-Cola Export Corporation holds 20.09% of CCI"),
                              ("EBRD-N0610", "minority", "About 21% of Coca-Cola HBC AG")],
    "Arca Continental": [("IFC-36550", "joint", "Equal partner with The Coca-Cola Company since April 2014")],
}
WEAKER_TARGET = {"Coca-Cola FEMSA": ("The Coca-Cola Company", "TCCC holds about 27.8%; FEMSA controls"),
                 "Jugos del Valle": ("The Coca-Cola Company", "TCCC holds 50% alongside its bottlers"),
                 "Grupo GEPP": ("PepsiCo", "PepsiCo holds 20%; Cultiba and Polmex 40% each"),
                 "Grupo Herdez": ("Barilla", "Joint-venture partner of Barilla in Mexico (50%)")}
deal_by_id = {d["id"]: d for d in out_deals}
DISPLAY = {"IFC-48820": "Comercializadora PepsiCo México", "IDBI-12886-01": "Sigma Alimentos", "EBRD-N0196": "Nestlé Egypt",
           "EBRD-N0586": "LLC Volynholding (Nestlé, Ukraine)", "IFC-36550": "Holding Tonicorp (Ecuador)", "IFC-47931": "Coca-Cola İçecek",
           "EBRD-N0520": "Coca-Cola İçecek (Eurobond)", "EBRD-N0610": "Coca-Cola HBC Egypt"}


def lawsuit_card(x):
    return {"id": x["id"], "plaintiff": x["plaintiff"], "filed": x["filed"], "law": x["law"], "country": x["country"], "case": x["case"],
            "court": x["court"], "grade": x.get("grade"), "confidence": x.get("confidence"), "source": x.get("source"), "path": x.get("path")}


court_groups = []
for parent, links in FUNDED_LINKS.items():
    suits = sorted([x for x in lit if x["m5_class"] == "C1_common_control" and x.get("litigant_parent_display") == parent], key=lambda x: (x["filed"] or 0, x["id"]))
    funded = []
    for did, rel, note in links:
        d = deal_by_id[did]
        funded.append({"deal_id": did, "company": d["company"], "company_display": DISPLAY.get(did, d["company"]), "lender": d["lender"], "year": d["year"], "country": d["country"], "iso3": d["iso3"],
                       "usd_m": round(d["t1"] or d["sc_t1"], 1), "measure": "supply-chain Tier 1" if d["sc_t1"] and not d["t1"] else "core Tier 1",
                       "relation": rel, "relation_note": note, "source_url": d["source_url"], "thesis_parent": d["parent"]})
    court_groups.append({"parent": parent, "lawsuits": [lawsuit_card(x) for x in suits], "funded": funded,
                         "first_filed": min((x["filed"] for x in suits if x["filed"]), default=None),
                         "funding_years": sorted({f["year"] for f in funded if f["relation"] != "minority"})})
weaker = []
for cls in ("C2_shared_minority", "C3_jv_partner"):
    by = defaultdict(list)
    for x in lit:
        if x["m5_class"] == cls:
            low = (x.get("litigant_parent", "") + " " + x.get("plaintiff", "")).lower()
            own = next((lab for k, lab in (("gepp", "Grupo GEPP"), ("jugos del valle", "Jugos del Valle"), ("santa clara", "Jugos del Valle"),
                                           ("femsa", "Coca-Cola FEMSA"), ("kof", "Coca-Cola FEMSA"), ("yoli", "Coca-Cola FEMSA"),
                                           ("propimex", "Coca-Cola FEMSA"), ("herdez", "Grupo Herdez")) if k in low), x.get("litigant_parent_display") or "?")
            by[own].append(x)
    for parent, xs in by.items():
        tgt, why = WEAKER_TARGET.get(parent, (None, ""))
        weaker.append({"parent": parent, "class": cls, "target": tgt, "why": why, "lawsuits": [lawsuit_card(x) for x in sorted(xs, key=lambda x: x["filed"] or 0)]})
label_only = [lawsuit_card(x) for x in lit if x["m5_class"] == "label_only"]
courtroom = {"headline": {"c1": len(c1), "named_company_rows": len(named_company), "unknown": m5_summary["unknown_plaintiff_rows"],
                          "groups": len(court_groups), "grade_a": sum(1 for x in c1 if x.get("grade") == "A"),
                          "high": sum(1 for x in c1 if x.get("confidence") == "high"), "lawsuits_total": len(lit)},
             "groups": court_groups, "weaker": weaker, "label_only": label_only,
             "classes": {"C1_common_control": "The litigant's parent controls, or jointly controls, a Tier 1 borrower",
                         "C2_shared_minority": "A shared minority shareholder only (no common control)",
                         "C3_jv_partner": "Joint-venture partner of a funded group",
                         "label_only": "Shares only the Coca-Cola franchise label"}}

# ---------------------------------------------------------------- coverage (M0)
coverage = {"countries": rows("m0_country_scores"),
            "by_source_type": [{("coverage_note" if k == "notes" else k): v for k, v in r.items()} for r in rows("coverage_sources")]}
for c in coverage["countries"]:
    c["name"] = iso_name.get(c["country_iso3"], c["country_iso3"])
    c["n_sources"] = int(num(c["n_sources"]) or 0)

# ---------------------------------------------------------------- groups
matrix_by = {m["group"]: m for m in matrix}
cases = {"coca-cola-system": "01_coca-cola-system", "atlantic-grupa": "02_atlantic-grupa", "podravka": "04_podravka", "pran-rfl": "05_pran-rfl",
         "edita-food-industries": "06_edita"}
TIER_A = set(FOLDER_GROUP.values())
groups = []
for f in sorted(firms, key=lambda x: -x["t1"]):
    p = f["parent"]
    gd = [d for d in out_deals if d["parent"] == p]
    m = matrix_by.get(p)
    groups.append({"parent": p, "slug": f["slug"], "tier": "A" if p in TIER_A else "B", "t1": f["t1"], "n_t1": f["n_t1"], "iso3s": f["iso3s"],
                   "lenders": f["lenders"], "coi_grade": f["grade"], "coi": f["coi"], "n_lawsuits_thesis": f["n_lawsuits"],
                   "channel_count": m["channel_count"] if m else None,
                   "channels": {k: m[k] for k in m if k not in ("group", "slug", "channel_count") and not k.endswith("_units")} if m else None,
                   "channel_units": {k[:-6]: m[k] for k in m if k.endswith("_units") and m[k]} if m else None,
                   "offshore_deals": sum(1 for d in gd if d.get("retrace", {}).get("offshore_layer")),
                   "retraced_deals": sum(1 for d in gd if d.get("retrace")),
                   "atlas_entities": sum(atlas_counts[p].values()), "atlas_countries": len(atlas_counts[p]),
                   "peps_named": sum(1 for x in peps if x["group"] == p), "peps_counted_not_named": pep_counts[p],
                   "flags": sum(1 for x in flags if x["group"] == p), "state_links": sum(1 for x in state if x["group"] == p),
                   "case_file": cases.get(f["slug"])})

# ---------------------------------------------------------------- findings + case files (markdown, rendered by the site)
case_files = []
for p in sorted((RES / "cases").glob("0*.md")):
    case_files.append({"slug": p.stem[3:], "file": p.stem, "markdown": clean_md(p.read_text(encoding="utf-8"))})
findings = []
txt = (RES / "FINDINGS.md").read_text(encoding="utf-8")
for m in re.finditer(r"^## (\d+)\. (.+?)\n(.*?)(?=^## |\Z)", txt, re.S | re.M):
    body = m.group(3).strip()
    gm = re.search(r"\*\*Grade[^*]*\*\*\s*([^\n]+)", body)
    findings.append({"n": int(m.group(1)), "title": m.group(2).strip(), "markdown": clean_md(body), "grade_line": gm.group(1).strip() if gm else None})
adds = re.search(r"## What this adds to the thesis.*", txt, re.S)

# ---------------------------------------------------------------- meta
ht = results["headline_t1"]
fm = {f["parent"]: f["t1"] for f in firms}
meta = {"data_version": DATA_VERSION, "build_date": date.today().isoformat(), "publish_sayari_detail": PUBLISH_SAYARI_DETAIL,
        "title": SITE_TITLE, "subtitle": SITE_SUBTITLE, "site_url": "https://indiaclarke03-ops.github.io/Thesis-Sayari/",
        "thesis": {"title": tmeta["title"], "site": "https://indiaclarke03-ops.github.io/UPFThesis/", "citation": tmeta["citation"],
                   "data_version": tmeta["data_version"]},
        "anchors": {"core_t1_usd_m_2024": ht["value"], "core_t1_label": ht["label"], "t1_deals": results["computed"]["t1_deals"],
                    "parent_groups": len(firms), "coca_cola_system": fm["Coca-Cola system"], "yildiz": fm["Yildiz Holding (Ulker/pladis)"],
                    "pran_rfl": fm["PRAN-RFL Group"], "coi_share": results["h4_coi"]["value"], "coi_share_cc_bottlers_own": results["h4_coi"]["cc_bottlers_own"],
                    "coi_share_without_yildiz_caveat": results["h4_coi"]["without_yildiz"]},
        "m5": m5_summary,
        "counts": {"deals_retraced_public": sum(1 for d in out_deals if d.get("retrace")),
                   "deals_offshore_layer": sum(1 for d in out_deals if d.get("retrace", {}).get("offshore_layer")),
                   "lender_as_shareholder_groups": len({x["group"] for x in state if x["lender_as_shareholder"] and x["group"]}),
                   "ownership_edges": len(edges), "peps_named": len(peps), "flags": len(flags), "trade_rows": len(trade),
                   "atlas_entities": len(atlas), "brands": len(brands), "channel_records": len(channels), "countries_scanned": len(coverage["countries"])},
        "rules": ["A link is not wrongdoing.", "Thesis money is a lower bound (at least US$6.43bn).", "Amounts of different types are never added.",
                  "Not found in the sources searched is not the same as none.", "Private individuals are counted, never named."],
        "what_this_adds_draft": clean_md(adds.group(0)) if adds else None,
        "citation": f"Clarke, India. 2026. “{SITE_TITLE}: {SITE_SUBTITLE}.” Data version {DATA_VERSION}. https://indiaclarke03-ops.github.io/Thesis-Sayari/."}

# ---------------------------------------------------------------- public bodies, countries, records, network (explorer)
BODY_CANON = [(r"\bEBRD\b|European Bank for Reconstruction", "EBRD"), (r"\bIFC\b|International Finance Corporation|IDA20", "IFC"),
              (r"\bEIB\b|European Investment Bank", "EIB"), (r"IDB Invest|Inter-American Investment", "IDB Invest"),
              (r"NBIM|Norges Bank|Government Pension Fund Global", "Norges Bank Investment Management (NBIM)"), (r"\bBNDES", "BNDES (Brazil)"),
              (r"\bDEG\b", "DEG (Germany)"), (r"Public Investment Fund|\bPIF\b", "Public Investment Fund (Saudi Arabia)"),
              (r"SALIC|Saudi Agricultural and Livestock", "SALIC (Saudi Arabia)"), (r"BIESS", "BIESS (Ecuador)"),
              (r"Republic of Croatia|DUUDI|CERP|HZMO", "Republic of Croatia"), (r"Development Bank of Kazakhstan|\bDBK\b|Baiterek", "Development Bank of Kazakhstan"),
              (r"\bFMO\b", "FMO (Netherlands)"), (r"Proparco", "Proparco (France)"), (r"\bADB\b|Asian Development Bank", "Asian Development Bank"),
              (r"APG", "APG (Netherlands)"), (r"US federal government|USASpending|Defense Commissary", "US federal government")]


def body_canon(name: str) -> str:
    for rx, lab in BODY_CANON:
        if re.search(rx, name or ""):
            return lab
    return clean(re.sub(r"\s*\(.*?\)\s*", " ", name or "")).strip() or "Unknown body"


LENDER_NAMES = {"IFC", "EBRD", "EIB", "IDB Invest"}
bodies = defaultdict(lambda: {"name": "", "slug": "", "kinds": set(), "countries": set(), "links": []})


def add_body(name, kind, group, unit, amount, currency, date_, prov_):
    n = body_canon(name)
    b = bodies[n]; b["name"] = n; b["slug"] = slugify(n); b["kinds"].add(kind)
    b["links"].append({"group": group, "group_slug": GROUP_SLUG.get(group), "channel": kind, "amount": amount, "currency": currency,
                       "amount_type": unit, "date": date_, **prov_})


for d in out_deals:
    add_body(d["lender"], "thesis_dfi", d["parent"], "dfi_commitment_thesis", round(d["t1"] or d["sc_t1"], 1), "USD m (2024)", str(d["year"]),
             {"grade": "A", "confidence": "high", "source": {"label": f"Thesis data ({d['id']})", "url": d["source_url"], "type": "primary"}, "retrieved": None})
for x in state:
    add_body(x["public_body"], "dfi_as_shareholder" if x["lender_as_shareholder"] else ("sovereign_or_public_pension_fund"
             if re.search(r"fund|pension|PIF|SALIC|NBIM|APG|GOSI|insurance", x["public_body"], re.I) else "state_equity"),
             x["group"], "ownership_pct_only", x["pct"], "%" if x["pct"] is not None else None, x["as_of"],
             {k: x[k] for k in ("grade", "confidence", "source", "retrieved")})
CH_KIND = {"dfi_other": "other_dfi_or_eca", "eca": "other_dfi_or_eca", "sovereign_fund": "sovereign_or_public_pension_fund", "public_pension": "sovereign_or_public_pension_fund",
           "subsidy": "subsidy_or_tax_incentive", "tax_incentive": "subsidy_or_tax_incentive", "procurement": "procurement", "state_equity": "state_equity"}
for x in channels:
    add_body(x["public_body"], CH_KIND.get(x["channel"], x["channel"]), x["group"], x["amount_type"], x["amount"], x["currency"], x["date"],
             {k: x[k] for k in ("grade", "confidence", "source", "retrieved")})
for x in state + channels:
    bodies[body_canon(x["public_body"])]["countries"].add(x.get("body_country") or "")
bodies_out = []
for b in bodies.values():
    groups_reached = sorted({l["group"] for l in b["links"] if l["group"]})
    by_unit = defaultdict(lambda: defaultdict(float))  # per group and amount_type only; never across types
    for l in b["links"]:
        if l["amount"] is not None and l["group"] and l["amount_type"] not in ("ownership_pct_only",):
            by_unit[l["group"]][f'{l["amount_type"]}|{l["currency"]}'] += l["amount"]
    bodies_out.append({"name": b["name"], "slug": b["slug"], "is_thesis_lender": b["name"] in LENDER_NAMES, "kinds": sorted(b["kinds"]),
                       "countries": sorted(c for c in b["countries"] if c), "n_groups": len(groups_reached), "groups": groups_reached,
                       "per_group_by_unit": {g: {k: round(v, 2) for k, v in u.items()} for g, u in by_unit.items()},
                       "links": b["links"]})
bodies_out.sort(key=lambda b: (-b["is_thesis_lender"], -b["n_groups"], b["name"]))

COUNTRY_ISO = {"Mexico": "MEX", "Colombia": "COL", "Brazil": "BRA", "USA": "USA", "India": "IND", "UK": "GBR"}
cov_by = {c["country_iso3"]: c for c in coverage["countries"]}
countries_out = {}
for iso in sorted({d["iso3"] for d in out_deals if d["iso3"]} | set(cov_by) | set(COUNTRY_ISO.values())):
    ds = [d for d in out_deals if d["iso3"] == iso]
    countries_out[iso] = {"iso3": iso, "name": iso_name.get(iso, iso), "coverage": cov_by.get(iso),
                          "deals": [{"id": d["id"], "lender": d["lender"], "year": d["year"], "company": d["company"], "parent": d["parent"], "usd_m": round(d["t1"] or d["sc_t1"], 1)} for d in ds],
                          "groups": sorted({d["parent"] for d in ds if d["parent"]}),
                          "regulation": [r for r in OUTPUTS_REG if r["iso3"] == iso] if False else [{k: r[k] for k in ("domain", "strength", "year", "end")} for r in regulation if r["iso3"] == iso],
                          "lawsuits": [{k: x[k] for k in ("id", "filed", "plaintiff", "law", "m5_class")} for x in lit if COUNTRY_ISO.get(x["country"]) == iso],
                          "state_bodies": sorted({body_canon(x["public_body"]) for x in state + channels if x.get("body_country") == iso}),
                          "trade_rows": sum(1 for t in trade if t["counterparty_country"] == iso)}

# unified records table (one row = one sourced link or amount; amounts keep their own amount_type)
records = []
def rec(kind, group, subject, relation, obj, amount, amount_type, currency, date_, country, r):
    records.append({"kind": kind, "group": group, "subject": subject, "relation": relation, "object": obj, "amount": amount, "amount_type": amount_type,
                    "currency": currency, "date": date_, "country": country, "grade": r.get("grade"), "confidence": r.get("confidence"),
                    "source": (r.get("source") or {}).get("label"), "source_url": (r.get("source") or {}).get("url")})
for d in out_deals:
    rec("thesis_dfi", d["parent"], d["lender"], "lends to", d["company"], round(d["t1"] or d["sc_t1"], 1), "dfi_commitment_thesis", "USD m (2024)", str(d["year"]), d["iso3"],
        {"grade": "A", "confidence": "high", "source": {"label": f"Thesis data ({d['id']})", "url": d["source_url"]}})
for e in edges:
    rec("ownership", e["group"], e["parent"], "owns", e["child"], e["pct"], "ownership_pct_only" if e["pct"] is not None else None, "%" if e["pct"] is not None else None, e["as_of"], e["jurisdiction"], e)
for x in state:
    rec("state_or_dfi_equity", x["group"], x["public_body"], "holds equity in", x["target"], x["pct"], "ownership_pct_only", "%" if x["pct"] is not None else None, x["as_of"], x["body_country"], x)
for x in channels:
    rec(CH_KIND.get(x["channel"], x["channel"]), x["group"], x["public_body"], {"procurement": "contracts with", "subsidy": "subsidises", "tax_incentive": "subsidises",
        "sovereign_fund": "holds", "public_pension": "holds", "dfi_other": "lends to", "state_equity": "holds equity in"}.get(x["channel"], "reaches"), x["recipient"],
        x["amount"], x["amount_type"], x["currency"], x["date"], x["body_country"], x)
for x in peps:
    rec("official", x["group"], f'{x["name"]} ({x["office"]}, {x["office_dates"]})', "officer of", x["entity"], None, None, None, x["role_dates"], None, x)
for x in flags:
    rec("flag", x["group"], x["entity"], "flagged for", x["category"] or x["flag"], None, None, None, x["date"], None, x)
for x in lit:
    if x["m5_class"] in ("C1_common_control", "C2_shared_minority", "C3_jv_partner", "C4_non_tier1_or_historic", "label_only") and x.get("grade"):
        rec("litigation", x.get("litigant_parent_display"), x["plaintiff"], f'sued ({x["m5_class"]})', x["defendant"], None, None, None, str(x["filed"] or ""), COUNTRY_ISO.get(x["country"]), x)
for t in trade:
    if t["result"] == "record":
        rec("trade_" + t["direction"], t["group"], t["counterparty"] if t["direction"] == "upstream" else t["firm"], "supplies" if t["direction"] == "upstream" else "ships to",
            t["firm"] if t["direction"] == "upstream" else (t["counterparty"] or t["counterparty_country"]), t["shipments"], "shipment_count" if t["shipments"] is not None else None, None,
            t["period_to"], t["counterparty_country"], t)
for b in brands:
    rec("brand", b["group"], b["owner"], "holds trademark", b["brand"], None, None, None, b["year"], b["owner_country"], b)

# typed network (nodes: groups, public bodies, lenders, litigant parents, countries, named PEPs)
nodes, links = {}, []
def node(nid, label, ntype, **kw):
    nodes.setdefault(nid, {"id": nid, "label": label, "type": ntype, **kw})
for g in groups:
    node("g:" + g["slug"], g["parent"], "group", tier=g["tier"], t1=g["t1"], slug=g["slug"])
def link(src, dst, etype, r, **kw):
    links.append({"source": src, "target": dst, "type": etype, "grade": r.get("grade"), "confidence": r.get("confidence"),
                  "source_label": (r.get("source") or {}).get("label"), **kw})
lend = defaultdict(float)
for d in out_deals:
    if GROUP_SLUG.get(d["parent"]):
        lend[(d["lender"], GROUP_SLUG[d["parent"]])] += d["t1"] or d["sc_t1"]
for (ln, gs), v in lend.items():
    node("b:" + slugify(ln), ln, "lender", slug=slugify(ln)); link("b:" + slugify(ln), "g:" + gs, "lends", {"grade": "A", "confidence": "high", "source": {"label": "Thesis data"}}, usd_m=round(v, 1))
ETYPE = {"dfi_as_shareholder": "owns", "state_equity": "owns", "sovereign_or_public_pension_fund": "holds", "subsidy_or_tax_incentive": "subsidises",
         "procurement": "contracts with", "other_dfi_or_eca": "lends"}
seen = set()
for b in bodies_out:
    for l in b["links"]:
        if l["channel"] == "thesis_dfi" or not l["group_slug"]:
            continue
        key = (b["slug"], l["group_slug"], l["channel"])
        if key in seen:
            continue
        seen.add(key)
        node("b:" + b["slug"], b["name"], "lender" if b["is_thesis_lender"] else "body", slug=b["slug"])
        link("b:" + b["slug"], "g:" + l["group_slug"], ETYPE.get(l["channel"], "reaches"), l, channel=l["channel"])
for cg in court_groups:
    pid = "p:" + slugify(cg["parent"])
    gslug = GROUP_SLUG.get({"PepsiCo": "PepsiCo", "Sigma Alimentos (Alfa)": "Sigma Alimentos (Alfa)", "Nestlé": "Nestle", "The Coca-Cola Company": "Coca-Cola system"}.get(cg["parent"], ""), None)
    node(pid if not gslug else "g:" + gslug, cg["parent"], "group" if gslug else "litigant_parent")
    src = "g:" + gslug if gslug else pid
    for f in cg["funded"]:
        fs = GROUP_SLUG.get(f["thesis_parent"])
        if fs and "g:" + fs != src:
            link(src, "g:" + fs, "owns", {"grade": "A", "confidence": "high", "source": {"label": "M5 research (S008)"}}, relation=f["relation"])
    for iso in sorted({COUNTRY_ISO.get(s_["country"]) for s_ in cg["lawsuits"]} - {None}):
        node("c:" + iso, iso_name.get(iso, iso), "country", iso3=iso)
        n = sum(1 for s_ in cg["lawsuits"] if COUNTRY_ISO.get(s_["country"]) == iso)
        link(src, "c:" + iso, "sued", cg["lawsuits"][0], n=n)
for x in peps:
    pid = "o:" + slugify(x["name"])
    node(pid, x["name"], "official", office=x["office"], office_dates=x["office_dates"])
    if x["group_slug"]:
        link(pid, "g:" + x["group_slug"], "officer of", x)
tr = defaultdict(lambda: [0, None])
for t in trade:
    if t["result"] == "record" and t["counterparty_country"] and GROUP_SLUG.get(t["group"] or ""):
        k = (GROUP_SLUG[t["group"]], t["counterparty_country"], "buys from" if t["direction"] == "upstream" else "ships to")
        tr[k][0] += 1; tr[k][1] = t
for (gs, iso, et), (n, t) in tr.items():
    node("c:" + iso, iso_name.get(iso, iso), "country", iso3=iso)
    link("g:" + gs, "c:" + iso, et, t, rows=n)
used = {l["source"] for l in links} | {l["target"] for l in links}
network = {"nodes": [n for n in nodes.values() if n["id"] in used], "links": links,
           "edge_types": ["lends", "owns", "holds", "subsidises", "contracts with", "officer of", "sued", "buys from", "ships to"]}

OUTPUTS = {"meta": meta, "groups": groups, "deals": out_deals, "ownership": edges, "state": state, "people": peps, "flags": flags, "trade": trade,
           "atlas": atlas, "brands": brands, "channels": {"records": channels, "matrix": matrix}, "litigation": lit, "coverage": coverage,
           "findings": findings, "cases": case_files, "courtroom": courtroom, "bodies": bodies_out, "countries": countries_out,
           "records": records, "network": network, "regulation": [{k: r[k] for k in ("iso3", "country", "domain", "strength", "year", "end")} for r in regulation]}


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, obj in OUTPUTS.items():
        (OUT / f"{name}.json").write_text(json.dumps(obj, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    keys = ["kind", "group", "subject", "relation", "object", "amount", "amount_type", "currency", "date", "country", "grade", "confidence", "source", "source_url"]
    with open(OUT / "records.csv", "w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=keys); w.writeheader(); w.writerows(records)
    print(f"public/data: {len(OUTPUTS)} files | deals {len(out_deals)} | edges {len(edges)} | state {len(state)} | PEPs named {len(peps)} | "
          f"flags {len(flags)} | trade {len(trade)} | atlas {len(atlas)} | brands {len(brands)} | channels {len(channels)} | "
          f"M5 C1 {m5_summary['c1_common_control']}/{m5_summary['named_company_rows']}")


if __name__ == "__main__":
    main()
