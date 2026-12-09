#!/usr/bin/env python3
"""Default image for link previews (Open Graph; Mastodon, chat apps...): themes/hlab/static/img/og-default.png, 1200x630.
Mastodon does not draw SVG, so the PNG is generated from the header drawing (hero-surface.svg) in the accent colour.
Needs `rsvg-convert` (brew install librsvg); it uses Source Serif 4 if it is installed in the system (otherwise a serif font); the PNG is versioned,
so this only has to be run when the drawing, the logo, the colours or the name change.

    python3 tools/make-og-image.py
"""
import os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
IMG = os.path.join(HERE, "..", "themes", "hlab", "static", "img")
PAPER, INK, ACCENT, MUTED = "#fbfaf7", "#1e1f23", "#6e1a29", "#5b5d66"   # same values as :root in main.css

surface = open(os.path.join(IMG, "hero-surface.svg"), encoding="utf-8").read()
surface = re.sub(r'<\?xml[^>]*\?>', '', surface).replace('stroke="#000"', f'stroke="{ACCENT}"', 1)
surface = surface.replace('<svg ', '<svg x="430" y="0" width="860" height="630" ', 1)   # the drawing, on the right
logo = open(os.path.join(IMG, "..", "favicon.svg"), encoding="utf-8").read().replace('<svg ', '<svg x="72" y="130" width="104" height="104" ', 1)   # the logo (tools/make-logo.sh), above the title
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="{PAPER}"/>
<rect width="1200" height="10" fill="{ACCENT}"/>
{surface}
{logo}
<g font-family="Source Serif 4, Source Serif 4 48pt, Georgia, serif">
<text x="72" y="320" font-size="96" font-weight="700" fill="{INK}">H-surfaces</text>
<rect x="72" y="360" width="96" height="5" fill="{ACCENT}"/>
<text x="72" y="420" font-size="30" fill="{MUTED}">Geometric Analysis</text>
<text x="72" y="462" font-size="30" fill="{MUTED}">Constant mean curvature surfaces</text>
</g>
</svg>'''
out = os.path.join(IMG, "og-default.png")
try:
    subprocess.run(["rsvg-convert", "-w", "1200", "-h", "630", "-o", out], input=svg.encode(), check=True)
except FileNotFoundError:
    sys.exit("rsvg-convert not found: brew install librsvg")
print("written", os.path.relpath(out))
