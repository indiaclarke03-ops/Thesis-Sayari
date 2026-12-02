"""Section 6 checks. The build fails (exit 1) if any check fails.

1. Thesis anchors match inputs/thesis/ (and public/data/meta.json repeats them exactly).
2. Licence scan: no Euromonitor/ATNi/PitchBook fields, no `notes`/`parent_assign_note`, nothing from research/private/;
   while PUBLISH_SAYARI_DETAIL is false, no Sayari entity/record IDs or graph URLs.
3. Provenance: every public link and amount has a source and grade A/B, and confidence high/medium.
4. No cross-type sums: no total/sum fields; channel matrix carries counts only; each amount keeps one amount_type.
5. People: no private individual's name, address, date of birth, ID or tax number in public/.
6. Language lint on site copy (public/data text + src/ copy), with an allowlist for quoted official titles.
"""
from __future__ import annotations

import csv
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PUB = ROOT / "public"
DATA = PUB / "data"
INP = ROOT / "inputs" / "thesis"
PRIV = ROOT / "research" / "private"
csv.field_size_limit(sys.maxsize)

FAIL: list[str] = []


def check(cond: bool, msg: str):
    if not cond:
        FAIL.append(msg)


def load(name):
    return json.loads((DATA / f"{name}.json").read_text(encoding="utf-8"))


def walk(o, path=""):
    """Yield (path, key, value, parent) for every value in a JSON tree."""
    if isinstance(o, dict):
        for k, v in o.items():
            yield (f"{path}.{k}", k, v, o)
            yield from walk(v, f"{path}.{k}")
    elif isinstance(o, list):
        for i, v in enumerate(o):
            yield (f"{path}[{i}]", None, v, o)
            yield from walk(v, f"{path}[{i}]")


def public_text_files():
    for p in PUB.rglob("*"):
        if p.is_file() and p.suffix in (".json", ".csv", ".html", ".js", ".txt", ".md", ".svg"):
            yield p


def site_copy_files():
    src = ROOT / "src"
    if src.exists():
        for p in src.rglob("*"):
            if p.is_file() and p.suffix in (".ts", ".tsx", ".md", ".html") and "test" not in p.name:
                yield p
    if (ROOT / "index.html").exists():
        yield ROOT / "index.html"


# ------------------------------------------------------------------ 1. anchors
def check_anchors():
    firms = json.load(open(INP / "firms.json"))
    deals = json.load(open(INP / "deals.json"))
    res = json.load(open(INP / "results.json"))
    t1 = {f["parent"]: f["t1"] for f in firms}
    tier1 = [d for d in deals if d["tier1"]]
    exp = {"core_t1_usd_m_2024": 6432.6, "t1_deals": 153, "parent_groups": 82, "coca_cola_system": 1027.7, "yildiz": 681.5,
           "pran_rfl": 382.3, "coi_share": 0.428, "coi_share_cc_bottlers_own": 0.268}
    got = {"core_t1_usd_m_2024": res["headline_t1"]["value"], "t1_deals": len(tier1), "parent_groups": len(firms),
           "coca_cola_system": t1.get("Coca-Cola system"), "yildiz": t1.get("Yildiz Holding (Ulker/pladis)"), "pran_rfl": t1.get("PRAN-RFL Group"),
           "coi_share": res["h4_coi"]["value"], "coi_share_cc_bottlers_own": res["h4_coi"]["cc_bottlers_own"]}
    for k, v in exp.items():
        check(got[k] is not None and abs(float(got[k]) - v) < 1e-6, f"anchor {k}: inputs give {got[k]}, expected {v}")
    check(abs(round(sum(d["t1"] for d in tier1), 1) - 6432.6) < 0.05, "anchor: sum of Tier 1 core t1 in deals.json != 6,432.6")
    check(res["computed"]["t1_deals"] == 153, "anchor: results.computed.t1_deals != 153")
    meta = load("meta")
    for k, v in exp.items():
        check(abs(float(meta["anchors"][k]) - v) < 1e-6, f"public meta anchor {k} = {meta['anchors'][k]}, expected {v}")
    pub = load("deals")
    check(len(pub) == 153 and abs(round(sum(d["t1"] for d in pub), 1) - 6432.6) < 0.05, "public deals.json does not reproduce 153 deals / 6,432.6")
    check(meta["anchors"]["core_t1_label"] == "at least US$6.43bn", "headline label must read 'at least US$6.43bn'")


# ------------------------------------------------------------------ 2. licence + private + Sayari IDs
SAYARI_ID = re.compile(r"(?<![A-Za-z0-9_-])[A-Za-z0-9_-]{22}(?![A-Za-z0-9_-])")


def looks_like_id(t: str) -> bool:
    if not (re.search(r"[A-Z]", t) and re.search(r"[a-z]", t)):
        return False
    if re.fullmatch(r"[A-Za-z]+(_[A-Za-z]+)+", t):
        return False
    return bool(re.search(r"[0-9]", t)) or sum(c.isupper() for c in t[1:]) >= 3


def private_ids() -> set[str]:
    ids = set()
    for p in (PRIV / "ids").rglob("*.csv") if (PRIV / "ids").exists() else []:
        try:
            for r in csv.DictReader(open(p, encoding="utf-8")):
                for k, v in r.items():
                    if k and ("sayari" in k or k in ("record_id",)) and v:
                        for tok in re.split(r"[\s;,|]+", v.strip()):
                            if (len(tok) == 22 and looks_like_id(tok)) or ("/" in tok and len(tok) > 30 and " " not in tok):
                                ids.add(tok)
        except Exception:
            pass
    return ids


def check_licence():
    publish = "PUBLISH_SAYARI_DETAIL = true" in (ROOT / "src" / "config.ts").read_text()
    banned = re.compile(r"euromonitor|\batni\b|pitchbook|em_marketsize|h5_core_upf|parent_assign_note", re.I)
    ids = private_ids()
    priv_bytes = {p.read_bytes() for p in PRIV.rglob("*") if p.is_file() and p.stat().st_size < 5_000_000} if PRIV.exists() else set()
    for p in public_text_files():
        s = p.read_text(encoding="utf-8", errors="ignore")
        rel = p.relative_to(PUB.parent)
        m = banned.search(s)
        check(not m, f"licence: '{m.group(0) if m else ''}' in {rel}")
        check(p.read_bytes() not in priv_bytes, f"private: {rel} is a copy of a research/private file")
        if p.suffix == ".json":
            for path, k, v, _ in walk(json.loads(s)):
                check(k not in ("notes", "parent_assign_note"), f"licence: key '{k}' at {rel}{path}")
        if not publish:
            check("sayari.com/resource" not in s and "graph.sayari.com" not in s, f"sayari: graph URL in {rel}")
            urls = [mm.span() for mm in re.finditer(r"https?://[^\s\"']+", s)]
            hits = [mm.group(0) for mm in SAYARI_ID.finditer(s) if looks_like_id(mm.group(0)) and not any(a <= mm.start() < b for a, b in urls)]
            check(not hits, f"sayari: ID-like tokens in {rel}: {hits[:3]}")
            leaked = [i for i in ids if i in s]
            check(not leaked, f"sayari: {len(leaked)} known Sayari IDs in {rel}")


# ------------------------------------------------------------------ 3. provenance
def need_prov(obj, where):
    g, c, src = obj.get("grade"), obj.get("confidence"), obj.get("source")
    ok = g in ("A", "B") and c in ("high", "medium") and isinstance(src, dict) and src.get("label")
    check(ok, f"provenance: {where} grade={g} confidence={c} source={'ok' if src else None}")


def check_provenance():
    for name in ("ownership", "state", "people", "flags", "trade", "atlas", "brands"):
        for i, r in enumerate(load(name)):
            need_prov(r, f"{name}[{i}]")
    for i, r in enumerate(load("channels")["records"]):
        need_prov(r, f"channels.records[{i}]")
        check(bool(r.get("amount_type")), f"provenance: channels.records[{i}] has no amount_type")
    for i, d in enumerate(load("deals")):
        check(bool(d.get("source_url")) and d.get("amount_type") == "dfi_commitment_thesis", f"provenance: deals[{i}] thesis source/amount_type missing")
        if "retrace" in d:
            need_prov(d["retrace"], f"deals[{i}].retrace")
    for i, L in enumerate(load("litigation")):
        if L["m5_class"] in ("C1_common_control", "C2_shared_minority", "C3_jv_partner", "C4_non_tier1_or_historic", "label_only"):
            need_prov(L, f"litigation[{i}] ({L['m5_class']})")


# ------------------------------------------------------------------ 4. no cross-type sums
def check_sums():
    allowed = {"lawsuits_total"}
    for p in DATA.glob("*.json"):
        for path, k, v, _ in walk(json.loads(p.read_text(encoding="utf-8"))):
            if k and re.search(r"total|sum(?!mary)", k, re.I) and k not in allowed:
                FAIL.append(f"sums: field '{k}' at {p.name}{path}")
    for m in load("channels")["matrix"]:
        for k, v in m.items():
            if k.endswith("_units") or k in ("group", "slug"):
                continue
            check(k == "channel_count" or v in ("found", "searched_none", "not_searched"), f"sums: matrix field {k}={v!r} is not a channel state")
    for r in load("channels")["records"]:
        check(isinstance(r.get("amount_type"), str) and "," not in r["amount_type"] and "+" not in r["amount_type"],
              f"sums: record mixes amount types: {r.get('amount_type')}")


# ------------------------------------------------------------------ 5. people
PERSON_KEY = re.compile(r"PRIVATE_PERSON|PRIVATE_INDIVIDUAL|PEP_P\d|^PERSON|FOUNDER", re.I)
DOB = re.compile(r"\b(born|date of birth|d\.o\.b\.?|fecha de nacimiento|rođen[a]?)\b[^\n\"]{0,20}\d{4}", re.I)
ADDRESS = re.compile(r"\b(calle|ulica|street|avenida|av\.|cad\.|sok\.|sokak|strasse|straße)\s+[\wÀ-ž]+\s+\d+", re.I)
PERSONAL_ID = re.compile(r"\b[A-Z]{4}\d{6}[HM][A-Z]{5}[0-9A-Z]\d\b|\b[A-Z&Ñ]{4}\d{6}[A-Z0-9]{3}\b|\bpassport\b|\bCURP\b|\bPESEL\b|\bTCKN\b", re.I)


def private_names() -> set[str]:
    names = set()
    if not (PRIV / "ids").exists():
        return names
    for p in (PRIV / "ids").rglob("*.csv"):
        try:
            for r in csv.DictReader(open(p, encoding="utf-8")):
                k, n = (r.get("entity_key") or ""), (r.get("name") or "").strip()
                if n and PERSON_KEY.search(k) and len(n) > 5 and " " in n:
                    names.add(n)
        except Exception:
            pass
    return names


def denylist_extra() -> set[str]:
    out = set()
    f = PRIV / "person_names_denylist.txt"
    if f.exists():
        out |= {l.strip() for l in f.read_text(encoding="utf-8").splitlines() if len(l.strip()) > 5 and " " in l.strip()}
    for p in PRIV.rglob("*.md") if PRIV.exists() else []:
        for m in re.finditer(r"PRIVATE_PERSON_\d+\W{1,6}([A-ZÀ-Ž][\wÀ-ž.-]+(?: [A-ZÀ-Ž][\wÀ-ž.-]+){1,3})", p.read_text(encoding="utf-8", errors="ignore")):
            out.add(m.group(1))
    return out


NAME_SHAPE = re.compile(r"\b([A-ZÀ-Ž][a-zà-žğüşıöç]+ (?:[A-ZÀ-Ž]\.? )?[A-ZÀ-Ž][a-zà-žğüşıöç]+(?:[- ][A-ZÀ-Ž][a-zà-žğüşıöç]+)?)\b")
CORP_WORDS = re.compile(r"\b(Group|Grupo|Holding|Foods?|Company|Bank|Fund|Industries|Investment|Capital|Partners|Trust|Foundation|Agro|Dairy|"
                        r"Bottl\w*|Beverages?|Coca|Pepsi|Cola|Nestl|Sigma|Arca|Mondelez|Danone|Kellogg|Bimbo|Herdez|Ministry|Republic|State|"
                        r"Development|Corporation|Limited|International|Global|Trade|Market|Sugar|Bakery|Biscuit|Milk|Chocolate|Board|Office|"
                        r"Council|Commission|Agency|Authority|Court|Fiscal|Federal|National|Supreme|High|District|Secretary|Mexico|México)\b")


def name_shape_warnings(peps: set[str]) -> list[str]:
    fields = {"ownership": ("child", "parent"), "deals": (), "litigation": ("path", "litigant_parent", "funded_entity"), "trade": ("counterparty", "firm"),
              "state": ("public_body", "target"), "brands": ("owner",), "atlas": ("name",)}
    warn = set()
    for name, keys in fields.items():
        data = load(name)
        if name == "deals":
            data = [d.get("retrace", {}) for d in data]; keys = ("controlling_parent",)
        for r in data:
            for k in keys:
                v = r.get(k) or ""
                if CORP_WORDS.search(v):
                    continue
                for m in NAME_SHAPE.finditer(v):
                    if m.group(1) not in peps:
                        warn.add(f"{name}.{k}: {v[:80]}")
    return sorted(warn)


def check_people():
    peps = load("people")
    pep_names = {p["name"] for p in peps}
    for p in peps:
        check(bool(p.get("office")) and bool(p.get("office_dates")), f"people: PEP {p['name']} published without office and dates")
    COMPANY = re.compile(r"\b(AO|TOO|LLC|LLP|Ltd|Limited|DMCC|FZE|Capital|Holdings?|Group|Brands|S\.A|GmbH|B\.V|Inc|Corp|Fund|Trust)\b", re.I)
    denied = {n for n in (private_names() | denylist_extra()) - pep_names if not COMPANY.search(n) and not CORP_WORDS.search(n)}
    for f in public_text_files():
        s = f.read_text(encoding="utf-8", errors="ignore")
        rel = f.relative_to(PUB.parent)
        for n in denied:
            check(n not in s, f"people: private individual named in {rel}")
        for rx, what in ((DOB, "date of birth"), (ADDRESS, "street address"), (PERSONAL_ID, "personal ID/tax number")):
            m = rx.search(s)
            check(not m, f"people: possible {what} in {rel}: {m.group(0)[:40] if m else ''}")
    warns = name_shape_warnings(pep_names)
    if warns:
        print(f"  (review) {len(warns)} name-shaped strings in free-text fields; listed in research/private/name_shape_review.txt")
        if PRIV.exists():
            (PRIV / "name_shape_review.txt").write_text("\n".join(warns), encoding="utf-8")
    for L in load("litigation"):
        if L["plaintiff_type"] == "Individuals":
            check("not named" in L["plaintiff"], f"people: individual plaintiff named in litigation id {L['id']}")


# ------------------------------------------------------------------ 6. language lint
BANNED = re.compile(r"\b(exposes?|exposed|revealing|reveals?|revealed|guilty|complicit|uses forced labou?r|corrupt\w*)\b", re.I)
ALLOW = [r"Corruption Perceptions Index", r"Bribery (and|&) Corruption", r"Anti-?Corruption", r"bribery_and_corruption", r"\bCPI\b",
         r"National Agency on Corruption Prevention", r"corruption_index", r"Basel AML Index[^\"]*", r"perceived levels of public sector corruption",
         r"highly corrupt", r"exposed persons?", r"politically exposed", r"Politically Exposed", r"exposure"]


def lint_text(s: str) -> list[str]:
    for a in ALLOW:
        s = re.sub(a, "", s, flags=re.I)
    return [m.group(0) for m in BANNED.finditer(s)]


def check_language():
    for p in DATA.glob("*.json"):
        for path, k, v, _ in walk(json.loads(p.read_text(encoding="utf-8"))):
            if isinstance(v, str) and k not in ("source_url", "url"):
                hits = lint_text(v)
                check(not hits, f"language: {hits} in {p.name}{path}")
    for f in site_copy_files():
        hits = lint_text(f.read_text(encoding="utf-8", errors="ignore"))
        check(not hits, f"language: {hits} in {f.relative_to(ROOT)}")


def main():
    for fn in (check_anchors, check_licence, check_provenance, check_sums, check_people, check_language):
        before = len(FAIL)
        try:
            fn()
        except Exception as e:  # a crashing check is a failing check
            FAIL.append(f"{fn.__name__} crashed: {e!r}")
        print(f"{'PASS' if len(FAIL) == before else 'FAIL'}  {fn.__name__[6:]}  ({len(FAIL) - before} problems)")
    if FAIL:
        print("\n".join("  - " + f for f in FAIL[:80]))
        if len(FAIL) > 80:
            print(f"  … and {len(FAIL) - 80} more")
        sys.exit(1)
    print("All section 6 checks passed.")


if __name__ == "__main__":
    main()
