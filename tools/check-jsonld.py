#!/usr/bin/env python3
"""Check the JSON-LD (schema.org) of the built site (public/). Only the standard library; development tool.

Use:  hugo --gc --minify && python3 tools/check-jsonld.py [--print] [page.html ...]
Without arguments it checks every page. Reports invalid JSON and missing properties; exit status 1 if there are errors.
Rich-result validators: https://validator.schema.org and https://search.google.com/test/rich-results (online, optional).
"""
import glob, json, os, re, sys
import tomllib

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public")
REQUIRED = {
    "Organization": ["name", "url"],
    "WebSite": ["name", "url"],
    "Person": ["name"],
    "Event": ["name", "startDate", "location"],
    "BlogPosting": ["headline", "datePublished", "author", "publisher"],
    "NewsArticle": ["headline", "datePublished", "author", "publisher"],
    "ItemList": ["name", "itemListElement"],
    "ScholarlyArticle": ["name", "author", "datePublished", "url"],
}
# expected type by page (regular expression on the path -> type)
EXPECTED = [(r"^index\.html$", "Organization"), (r"^activities/[^/]+/index\.html$", "Event"),
            (r"^blog/[^/]+/index\.html$", "BlogPosting"), (r"^news/[^/]+/index\.html$", "NewsArticle"), (r"^publications/index\.html$", "ItemList")]
SCRIPT = re.compile(r'<script type="?application/ld\+json"?>(.*?)</script>', re.S)


def nodes(x):
    if isinstance(x, dict):
        yield x
        for v in x.values():
            yield from nodes(v)
    elif isinstance(x, list):
        for v in x:
            yield from nodes(v)


def check(path, show):
    html = open(os.path.join(ROOT, path), encoding="utf-8").read()
    blocks, errors, types = SCRIPT.findall(html), [], []
    for b in blocks:
        try:
            data = json.loads(b)
        except ValueError as e:
            errors.append(f"invalid JSON: {e}")
            continue
        if show:
            print(json.dumps(data, indent=2, ensure_ascii=False))
        top = data.get("@graph", [data])
        for n in nodes(top):
            if isinstance(n.get("@type"), str):
                types.append(n["@type"])
        for n in top:
            if n.get("@type") == "ItemList":  # /publications/: one ScholarlyArticle per entry of data/publications.toml, all complete
                data_toml = tomllib.load(open(os.path.join(ROOT, "..", "data", "publications.toml"), "rb"))
                expected = len(data_toml.get("paper", [])) + len(data_toml.get("proceeding", []))
                items = [e.get("item", {}) for e in n.get("itemListElement", [])]
                if len(items) != expected:
                    errors.append(f"ItemList has {len(items)} items, data/publications.toml has {expected}")
                for it in items:
                    for prop in REQUIRED["ScholarlyArticle"]:
                        if not it.get(prop):
                            errors.append(f"ScholarlyArticle without '{prop}' ({str(it.get('name'))[:40]})")
        for n in top:  # the required properties are only checked in the main nodes, not in the nested ones
            for prop in REQUIRED.get(n.get("@type"), []):
                if not n.get(prop):
                    errors.append(f"{n['@type']} without '{prop}'")
    for rx, t in EXPECTED:
        if re.match(rx, path) and t not in types:
            errors.append(f"expected a {t}")
    kinds = ", ".join(sorted(set(types))) or "no JSON-LD"
    print(f"{'ERR' if errors else 'ok '} {path}: {kinds}")
    for e in sorted(set(errors)):
        print(f"      - {e}")
    return not errors


def main():
    if not os.path.isdir(ROOT):
        sys.exit("public/ does not exist: run `hugo --gc --minify` first")
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if not args:
        args = sorted(os.path.relpath(p, ROOT) for p in glob.glob(os.path.join(ROOT, "**/index.html"), recursive=True))
    results = [check(a, "--print" in sys.argv) for a in args]
    sys.exit(0 if all(results) else 1)


main()
