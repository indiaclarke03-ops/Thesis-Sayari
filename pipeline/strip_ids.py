"""Move Sayari entity/record IDs out of committed research CSVs (S007).

Any column named sayari_entity_id, record_id or containing 'sayari_id' in a CSV under
research/ (outside research/private/) is moved to research/private/ids/<path>.csv keyed by
the row's first column, and blanked in place. Run with --check to fail if any remain.
"""
import csv, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[1]
RES = ROOT / "research"
IDCOLS = lambda h: [c for c in h if c in ("sayari_entity_id", "record_id") or "sayari_id" in c or c.endswith("_entity_id")]

def files():
    for p in RES.rglob("*.csv"):
        if "private" not in p.relative_to(RES).parts:
            yield p

def main(check=False):
    bad = []
    for p in files():
        with open(p, newline="", encoding="utf-8") as f:
            rows = list(csv.reader(f))
        if not rows:
            continue
        head = rows[0]; cols = IDCOLS(head)
        if not cols:
            continue
        idx = [head.index(c) for c in cols]
        has = [r for r in rows[1:] if any(i < len(r) and r[i].strip() not in ("", "[private]") for i in idx)]
        if not has:
            continue
        if check:
            bad.append(str(p.relative_to(ROOT))); continue
        out = RES / "private" / "ids" / p.relative_to(RES)
        out.parent.mkdir(parents=True, exist_ok=True)
        existing = list(csv.reader(open(out, encoding="utf-8"))) if out.exists() else [[head[0]] + cols]
        existing += [[r[0]] + [r[i] if i < len(r) else "" for i in idx] for r in has]
        csv.writer(open(out, "w", newline="", encoding="utf-8")).writerows(existing)
        for r in rows[1:]:
            for i in idx:
                if i < len(r) and r[i].strip() not in ("", "[private]"):
                    r[i] = "[private]"
        csv.writer(open(p, "w", newline="", encoding="utf-8")).writerows(rows)
        print("stripped", p.relative_to(ROOT), len(has), "rows")
    if check and bad:
        print("Sayari IDs present in committed CSVs:", *bad, sep="\n  "); sys.exit(1)

if __name__ == "__main__":
    main(check="--check" in sys.argv)

# --- free-text redaction of Sayari-style IDs (22-char base64url with mixed case) -------------
import re
ID_RE = re.compile(r"(?<![A-Za-z0-9_-])[A-Za-z0-9_-]{22}(?![A-Za-z0-9_-])")

def looks_like_id(t):
    # Sayari IDs: random base64url. Require upper AND lower AND (digit or 2+ uppercase after pos 0),
    # and reject snake_case identifiers (all lowercase words joined by _).
    if not (re.search(r"[A-Z]", t) and re.search(r"[a-z]", t)):
        return False
    if re.fullmatch(r"[A-Za-z]+(_[A-Za-z]+)+", t):
        return False
    return bool(re.search(r"[0-9]", t)) or sum(c.isupper() for c in t[1:]) >= 3

def text_files():
    for ext in ("*.csv", "*.md", "*.json", "*.ts", "*.tsx"):
        for p in list(RES.rglob(ext)) + list((ROOT / "public").rglob(ext)) if (ROOT / "public").exists() else RES.rglob(ext):
            if "private" not in p.parts:
                yield p

def redact(check=False):
    bad = []
    for p in set(text_files()):
        s = p.read_text(encoding="utf-8")
        # never touch tokens inside URLs (e.g. hashed PDF filenames on company sites)
        url_spans = [m.span() for m in re.finditer(r"https?://\S+", s)]
        hits = [m.group(0) for m in ID_RE.finditer(s) if looks_like_id(m.group(0))
                and not any(a <= m.start() < b for a, b in url_spans)]
        if not hits:
            continue
        if check:
            bad.append(f"{p.relative_to(ROOT)} ({len(hits)})"); continue
        for h in set(hits):
            s = s.replace(h, "[sayari-id]")
        p.write_text(s, encoding="utf-8"); print("redacted", p.relative_to(ROOT), len(hits))
    if check and bad:
        print("Sayari-style IDs in text:", *bad, sep="\n  "); sys.exit(1)

if __name__ == "__main__":
    redact(check="--check" in sys.argv)
