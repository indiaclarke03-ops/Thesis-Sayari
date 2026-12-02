"""Negative tests: each section 6 check must FAIL when a violation is planted in a copy of public/data."""
import importlib, json, shutil, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "pipeline"))


def run_with(mutate, check_name):
    import check
    importlib.reload(check)
    tmp = Path(tempfile.mkdtemp())
    shutil.copytree(ROOT / "public", tmp / "public")
    check.PUB, check.DATA = tmp / "public", tmp / "public" / "data"
    mutate(check.DATA)
    getattr(check, check_name)()
    failed = bool(check.FAIL)
    shutil.rmtree(tmp)
    return failed


def edit(name, fn):
    def m(d):
        p = d / f"{name}.json"; o = json.loads(p.read_text()); fn(o); p.write_text(json.dumps(o))
    return m


CASES = [
    ("anchors", "check_anchors", edit("meta", lambda o: o["anchors"].__setitem__("core_t1_usd_m_2024", 6500))),
    ("anchors label", "check_anchors", edit("meta", lambda o: o["anchors"].__setitem__("core_t1_label", "US$6.43bn"))),
    ("licence word", "check_licence", edit("groups", lambda o: o[0].__setitem__("x", "Euromonitor market share"))),
    ("licence notes key", "check_licence", edit("groups", lambda o: o[0].__setitem__("notes", "x"))),
    ("sayari id", "check_licence", edit("groups", lambda o: o[0].__setitem__("x", "iAh3FBG8BCpB7L_qMAoMrA"))),
    ("sayari graph url", "check_licence", edit("groups", lambda o: o[0].__setitem__("x", "https://graph.sayari.com/resource/entity/abc"))),
    ("provenance grade C", "check_provenance", edit("ownership", lambda o: o[0].__setitem__("grade", "C"))),
    ("provenance low conf", "check_provenance", edit("state", lambda o: o[0].__setitem__("confidence", "low"))),
    ("provenance no source", "check_provenance", edit("brands", lambda o: o[0].__setitem__("source", None))),
    ("cross-type sum", "check_sums", edit("groups", lambda o: o[0].__setitem__("total_public_money_usd", 1))),
    ("matrix amount", "check_sums", edit("channels", lambda o: o["matrix"][0].__setitem__("subsidy_or_tax_incentive", 12.5))),
    ("people dob", "check_people", edit("groups", lambda o: o[0].__setitem__("x", "born 12 May 1961"))),
    ("people address", "check_people", edit("groups", lambda o: o[0].__setitem__("x", "Ulica Ilica 13"))),
    ("people PEP no dates", "check_people", edit("people", lambda o: o[0].__setitem__("office_dates", ""))),
    ("language", "check_language", edit("findings", lambda o: o[0].__setitem__("title", "Records reveal a complicit lender"))),
]

if __name__ == "__main__":
    bad = [label for label, fn, mut in CASES if not run_with(mut, fn)]
    print(f"{len(CASES) - len(bad)}/{len(CASES)} negative tests caught")
    if bad:
        print("NOT CAUGHT:", bad); sys.exit(1)
