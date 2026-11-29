#!/usr/bin/env bash
# Bundles tools/obj-viewer/viewer.src.js (three.js + OrbitControls) into a single minified ES module:
#   themes/hlab/assets/js/obj-viewer.min.js
# Requires node/npm. Dependencies are installed in a temporary folder, not in the project.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
OUT="$HERE/../themes/hlab/assets/js/obj-viewer.min.js"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
cp "$HERE/obj-viewer/viewer.src.js" "$TMP/"
cd "$TMP"
npm init -y >/dev/null
npm install --silent --no-audit --no-fund three@0.187.0 esbuild
npx esbuild viewer.src.js --bundle --minify --format=esm --target=es2020 --legal-comments=none --banner:js="/* three.js r187 + OrbitControls: MIT License, (c) three.js authors, https://threejs.org */" --outfile="$OUT"
ls -la "$OUT"
