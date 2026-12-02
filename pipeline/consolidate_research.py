"""Concatenate per-group research CSVs (research/pilot/*, research/phase2/*) into research/all_<name>.csv.

Phase 2 folders take precedence over pilot folders for the same group only for files that exist in both
(phase2 holds upgrades/atlas; pilot holds M1/M3-M8). A `source_folder` column records provenance.
"""
import csv, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[1]
NAMES = ["entities", "ownership_paths", "disclosure_retrace", "state_links", "pep_links", "flags", "upstream", "downstream",
         "atlas_entities", "atlas_links", "brands", "channel_records", "upgrades", "call_log"]

def main():
    csv.field_size_limit(sys.maxsize)
    folders = sorted((ROOT / "research/pilot").glob("*/")) + sorted((ROOT / "research/phase2").glob("*/"))
    for name in NAMES:
        rows, keys = [], []
        for d in folders:
            f = d / f"{name}.csv"
            if not f.exists():
                continue
            with open(f, encoding="utf-8", newline="") as fh:
                for r in csv.DictReader(fh):
                    r = {k.strip(): (v or "") for k, v in r.items() if k}
                    r["source_folder"] = str(d.relative_to(ROOT / "research"))
                    rows.append(r)
                    for k in r:
                        if k not in keys:
                            keys.append(k)
        if not rows:
            continue
        keys = ["source_folder"] + [k for k in keys if k != "source_folder"]
        with open(ROOT / f"research/all_{name}.csv", "w", newline="", encoding="utf-8") as fh:
            w = csv.DictWriter(fh, fieldnames=keys); w.writeheader(); w.writerows(rows)
        print(f"all_{name}.csv: {len(rows)} rows from {len({r['source_folder'] for r in rows})} folders")

if __name__ == "__main__":
    main()
