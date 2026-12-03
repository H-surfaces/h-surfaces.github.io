#!/usr/bin/env python3
"""Check the microformats2 of the built site (public/) with mf2py (development only).

Setup (once):  python3 -m venv tools/.venv && tools/.venv/bin/pip install mf2py
Use:           hugo --gc --minify && tools/.venv/bin/python tools/check-microformats.py [--json] [page.html ...]
Without arguments it checks a representative page of each kind. Paths are relative to public/ (e.g. blog/x/index.html).
Exit status 1 if any expected property is missing.
"""
import glob, json, os, sys
import mf2py

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public")
# properties that every item of a type must have (otherwise it is reported)
REQUIRED = {
    "h-card": ["name"],
    "h-entry": ["name", "url", "uid", "published", "author"],
    "h-event": ["name", "url", "start"],
    "h-feed": ["name"],
}
# pages checked by default: (glob, what is expected on them)
DEFAULTS = ["index.html", "activities/index.html", "blog/index.html", "news/index.html",
            "activities/*/index.html", "blog/*/index.html", "news/*/index.html", "projects/*/index.html"]


def walk(items, depth=0):
    for it in items:
        yield it, depth
        for ch in it.get("children", []):
            yield from walk([ch], depth + 1)
        for vals in it.get("properties", {}).values():
            for v in vals:
                if isinstance(v, dict) and "type" in v:
                    yield from walk([v], depth + 1)


def check(path, as_json):
    full = os.path.join(ROOT, path)
    with open(full, encoding="utf-8") as f:
        data = mf2py.parse(doc=f.read(), url="https://example.org/" + path.replace("index.html", ""))
    problems, counts = [], {}
    for it, _ in walk(data["items"]):
        t = it["type"][0]
        counts[t] = counts.get(t, 0) + 1
        for prop in REQUIRED.get(t, []):
            vals = it["properties"].get(prop)
            if not vals or not str(vals[0]).strip():
                problems.append(f"{t} without '{prop}'")
    if as_json:
        print(json.dumps(data, indent=2, ensure_ascii=False))
    summary = ", ".join(f"{n} × {t}" for t, n in sorted(counts.items())) or "no microformats"
    print(f"{'ERR' if problems else 'ok '} {path}: {summary}")
    for p in sorted(set(problems)):
        print(f"      - {p}")
    return not problems


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    as_json = "--json" in sys.argv
    if not args:
        args = []
        for g in DEFAULTS:
            hits = sorted(glob.glob(os.path.join(ROOT, g)))
            args += [os.path.relpath(h, ROOT) for h in hits[:2]]
    if not os.path.isdir(ROOT):
        sys.exit("public/ does not exist: run `hugo --gc --minify` first")
    ok = all([check(a, as_json) for a in args])
    sys.exit(0 if ok else 1)


main()
