#!/bin/bash
# Regenerates the line drawings used as the background of the section pages (Projects, Activities, Publications, Blog, News,
# Theses, Gallery): themes/hlab/static/img/head/<name>.svg. Each section chooses its drawing with `headerArt = "<name>"`
# in its _index.md. The home header has its own drawing (tools/make-hero-surface.py catenoid).
# Format of each line: name surface azimuth elevation (degrees). Needs only Python 3 (and the OBJ of the gallery for schwarzp).
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=themes/hlab/static/img/head
mkdir -p "$OUT"
while read -r name surface az el; do
  [ -z "$name" ] && continue
  python3 tools/make-hero-surface.py "$surface" --size 1500x440 --fit --horizontal --az "$az" --el "$el" -o "$OUT/$name.svg"
done <<'LIST'
nodoid-1    nodoid    15  50
unduloid-1  unduloid  15  50
schwarzp-1  schwarzp  25  45
unduloid-2  unduloid -20  35
nodoid-2    nodoid   -20  35
schwarzp-2  schwarzp -25  40
schwarzp-3  schwarzp   0  55
LIST
