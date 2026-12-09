#!/bin/bash
# Generates the site logo (the symbol \mathcal{H}) from tools/logo/logo.tex:
#   tools/logo/logo.pdf                       vector drawing (source; browsers do not use PDF as an image or a favicon)
#   themes/hlab/static/img/logo-h.svg         the same glyph as one SVG path (no fonts), a single colour: the CSS paints it as a mask
#   themes/hlab/static/favicon.svg            the glyph in white on the accent-colour rounded square (favicon, JSON-LD logo, Open Graph image)
# Needs LaTeX (pdflatex, latex) and dvisvgm (TeX Live / MacTeX).
set -euo pipefail
cd "$(dirname "$0")/.."
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
cp tools/logo/logo.tex "$TMP/"
(cd "$TMP" && pdflatex -interaction=batchmode logo.tex >/dev/null && latex -interaction=batchmode logo.tex >/dev/null && dvisvgm --no-fonts --exact-bbox -o logo.svg logo.dvi >/dev/null 2>&1)
cp "$TMP/logo.pdf" tools/logo/logo.pdf
python3 - "$TMP/logo.svg" <<'PY'
import re, sys
src = open(sys.argv[1], encoding="utf-8").read()
vx, vy, vw, vh = (float(t) for t in re.search(r"viewBox='([^']+)'", src).group(1).split())
d = re.search(r"<path id='[^']*' d='([^']+)'", src).group(1)
ux, uy = (float(t) for t in re.search(r"<use x='([^']+)' y='([^']+)'", src).groups())
glyph = f'<path transform="translate({ux:g} {uy:g})" d="{d}"/>'
open("themes/hlab/static/img/logo-h.svg", "w", encoding="utf-8").write(
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vx:g} {vy:g} {vw:g} {vh:g}">{glyph}</svg>\n')
k = 38 / vw                                       # glyph 38 units wide in the 64 x 64 square
fav = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="6" fill="#6e1a29"/>'
       f'<g fill="#fff" transform="translate({32 - vw * k / 2:g} {32 - vh * k / 2:g}) scale({k:g}) translate({-vx:g} {-vy:g})">{glyph}</g></svg>\n')
open("themes/hlab/static/favicon.svg", "w", encoding="utf-8").write(fav)
PY
echo "tools/logo/logo.pdf, themes/hlab/static/img/logo-h.svg, themes/hlab/static/favicon.svg"
