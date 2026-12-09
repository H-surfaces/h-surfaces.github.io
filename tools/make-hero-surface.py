#!/usr/bin/env python3
"""Draws a minimal surface with its boundary as a line drawing (SVG) for the background of the home header:
themes/hlab/static/img/hero-surface.svg. Only the alpha of the strokes matters: the CSS uses the SVG as a mask
and paints it with the accent colour (so it works in light and dark mode).

    python3 tools/make-hero-surface.py [catenoid|enneper|helicoid|nodoid|unduloid|schwarzp] [--az grados] [--el grados] [-o output.svg]

catenoid, enneper, helicoid: minimal surfaces. nodoid, unduloid: Delaunay surfaces of constant mean curvature H != 0 (the
generating curve is integrated numerically). schwarzp: the Schwarz P-type minimal surface of the gallery
(content/gallery/schwarz-p-s2xr), cut by the plane x = 0 so that its interior can be seen; its mesh is read from the OBJ and
the strokes are shaded by depth. tools/make-head-surfaces.sh regenerates all the variants used by the section pages.

Mesh lines on the side that faces the viewer are drawn stronger than the hidden ones; the boundary is thicker.
"""
import math, os, sys, argparse

ap = argparse.ArgumentParser()
ap.add_argument("surface", nargs="?", default="catenoid", choices=["catenoid", "enneper", "helicoid", "nodoid", "unduloid", "schwarzp"])
ap.add_argument("-o", "--out", default=os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "themes", "hlab", "static", "img", "hero-surface.svg"))
ap.add_argument("--az", type=float, default=None, help="azimuth (degrees)")
ap.add_argument("--el", type=float, default=None, help="elevation (degrees)")
ap.add_argument("--size", default="1100x700", help="size of the drawing, WIDTHxHEIGHT (the home header uses 1100x700)")
ap.add_argument("--fit", action="store_true", help="scale and centre the surface to fill the drawing (default: fixed scale of the home header)")
ap.add_argument("--horizontal", action="store_true", help="put the z axis of the surface along the horizontal direction of the drawing")
args = ap.parse_args()

# ---- surfaces: X(u, v) -> (x, y, z); u, v ranges; which lines are the boundary -------------------------------
def catenoid(u, v):            # u = angle, v = height parameter
    return (math.cosh(v) * math.cos(u), math.cosh(v) * math.sin(u), v)

def enneper(u, v):             # u = angle, v = radius
    return (v * math.cos(u) - v ** 3 * math.cos(3 * u) / 3, -v * math.sin(u) - v ** 3 * math.sin(3 * u) / 3, v * v * math.cos(2 * u))

def helicoid(u, v):            # u = angle (turns), v = radius
    return (v * math.cos(u), v * math.sin(u), 0.38 * u)

def delaunay_profile(c, h=1.0, length=9.0, n=6000):
    """Profile (r(s), z(s)) of a rotational surface with mean curvature h (2h = theta' + sin(theta)/r), integrated with RK4.
    First integral: r sin(theta) = h r^2 + c; 0 < c < 1/4 (h = 1): unduloid (no loops); c < 0: nodoid (with loops)."""
    if c > 0:   # unduloid: start at the neck, where sin(theta) = 1
        r0, th0 = (1 - math.sqrt(1 - 4 * h * c)) / (2 * h), math.pi / 2
    else:       # nodoid: start at the smallest radius, where sin(theta) = -1
        r0, th0 = (-1 + math.sqrt(1 - 4 * h * c)) / (2 * h), -math.pi / 2
    def F(st):
        r, z, th = st
        return (math.cos(th), math.sin(th), 2 * h - math.sin(th) / r)
    st = (r0, 0.0, th0); out = [(0.0, st[0], st[1])]
    ds = length / n
    for i in range(n):
        k1 = F(st); k2 = F([a + ds / 2 * b for a, b in zip(st, k1)]); k3 = F([a + ds / 2 * b for a, b in zip(st, k2)])
        k4 = F([a + ds * b for a, b in zip(st, k3)])
        st = tuple(a + ds / 6 * (b + 2 * c2 + 2 * d + e) for a, b, c2, d, e in zip(st, k1, k2, k3, k4))
        out.append(((i + 1) * ds, st[0], st[1]))
    return out

def make_rotational(prof):
    s_max = prof[-1][0]; n = len(prof) - 1
    zc = (min(q[2] for q in prof) + max(q[2] for q in prof)) / 2      # centre the surface vertically
    def f(u, v):
        t = min(max(v / s_max * n, 0), n - 1e-9); i = int(t); a = t - i
        r = prof[i][1] * (1 - a) + prof[i + 1][1] * a; z = prof[i][2] * (1 - a) + prof[i + 1][2] * a
        return (r * math.cos(u), r * math.sin(u), z - zc)
    return f

_nod = delaunay_profile(-0.4, length=13.0)      # nodoid (loops)
_und = delaunay_profile(0.2, length=9.0)       # unduloid

SURF = {
    "catenoid": dict(f=catenoid, u=(0, 2 * math.pi, True), v=(-1.3, 1.3), nu=48, nv=15, bnd_v=(-1.3, 1.3), az=28, el=62, scale=0.225),
    "enneper":  dict(f=enneper,  u=(0, 2 * math.pi, True), v=(0.0, 1.45), nu=48, nv=12, bnd_v=(1.45,),     az=35, el=50, scale=0.27),
    "nodoid":   dict(f=make_rotational(_nod), u=(0, 2 * math.pi, True), v=(0.0, 13.0), nu=24, nv=30, bnd_v=(0.0, 13.0), az=20, el=62, scale=0.19),
    "unduloid": dict(f=make_rotational(_und), u=(0, 2 * math.pi, True), v=(0.0, 9.0), nu=36, nv=28, bnd_v=(0.0, 9.0), az=20, el=62, scale=0.19),
    "helicoid": dict(f=helicoid, u=(-2.6 * math.pi, 2.6 * math.pi, False), v=(-1.6, 1.6), nu=60, nv=14, bnd_v=(-1.6, 1.6), az=25, el=48, scale=0.30),
}
S = SURF.get(args.surface)              # None for schwarzp (it comes from a mesh)
f = S["f"] if S else None
DEFAULT_VIEW = {"schwarzp": (75, 60)}
az0, el0 = (S["az"], S["el"]) if S else DEFAULT_VIEW[args.surface]
az = math.radians(args.az if args.az is not None else az0)
el = math.radians(args.el if args.el is not None else el0)
W, H = (float(t) for t in args.size.lower().split("x"))
SCALE, OFFX, OFFY = (S["scale"] * H if S else 0.2 * H), 0.0, 0.0

def rot(p):
    x, y, z = p
    if args.horizontal:
        x, y, z = z, x, y
    x, y = x * math.cos(az) - y * math.sin(az), x * math.sin(az) + y * math.cos(az)      # about z
    y, z = y * math.cos(el) - z * math.sin(el), y * math.sin(el) + z * math.cos(el)      # about x (tilt)
    return x, y, z                                                                        # z points to the viewer

def normal(u, v):
    h = 1e-4
    a = [(p - q) / (2 * h) for p, q in zip(f(u + h, v), f(u - h, v))]
    b = [(p - q) / (2 * h) for p, q in zip(f(u, v + h), f(u, v - h))]
    n = (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])
    return rot(n)

def to2d(p):
    x, y, z = rot(p)
    return W / 2 + OFFX + x * SCALE, H / 2 + OFFY - y * SCALE

def fit_to(points, fill=0.94):
    """Scales and centres the drawing so that the projected points fill `fill` of the width or the height."""
    global SCALE, OFFX, OFFY
    xs = [rot(p)[0] for p in points]; ys = [rot(p)[1] for p in points]
    bw, bh = max(xs) - min(xs), max(ys) - min(ys)
    SCALE = min(fill * W / bw, fill * H / bh)
    OFFX, OFFY = -(max(xs) + min(xs)) / 2 * SCALE, (max(ys) + min(ys)) / 2 * SCALE

def d(runs):
    return " ".join("M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in r) for r in runs)

layers = []   # (runs, stroke-width, stroke-opacity)

if S:
    def curve(points_uv, front, back):
        """Splits a polyline in runs facing the viewer / not and appends them to `front` / `back`."""
        run, kind = [], None
        def flush():
            if len(run) > 1:
                (front if kind else back).append(run[:])
        prev = None
        for (u, v) in points_uv:
            k = normal(u, v)[2] > 0
            p = to2d(f(u, v))
            if k != kind and run:
                flush(); run[:] = [run[-1]] if prev is not None else []
            kind = k
            run.append(p); prev = p
        flush()

    u0, u1, closed = S["u"]
    v0, v1 = S["v"]
    n_pts = 90
    if args.fit:
        fit_to([f(u0 + (u1 - u0) * i / 60, v0 + (v1 - v0) * j / 60) for i in range(61) for j in range(61)])
    front, back, bfront, bback = [], [], [], []
    # lines u = const (meridians / rays)
    for i in range(S["nu"] + (0 if closed else 1)):
        u = u0 + (u1 - u0) * i / S["nu"]
        curve([(u, v0 + (v1 - v0) * j / n_pts) for j in range(n_pts + 1)], front, back)
    # lines v = const (parallels / circles / helices)
    for j in range(S["nv"] + 1):
        v = v0 + (v1 - v0) * j / S["nv"]
        is_bnd = any(abs(v - b) < 1e-9 for b in S["bnd_v"])
        curve([(u0 + (u1 - u0) * i / (n_pts * 2), v) for i in range(n_pts * 2 + 1)], bfront if is_bnd else front, bback if is_bnd else back)
    layers = [(back, 0.7, 0.28), (front, 0.9, 0.8), (bback, 1.6, 0.45), (bfront, 2.4, 1)]
else:
    # Schwarz P-type surface of the gallery: 16 pieces, each a grid of 49 x 121 vertices; kept: the half x <= 0
    here = os.path.dirname(os.path.abspath(__file__))
    obj = os.path.join(here, "..", "content", "gallery", "schwarz-p-s2xr", "surface_R3model.obj")
    V, F = [], []
    for line in open(obj):
        t = line.split()
        if t and t[0] == "v":
            V.append((float(t[1]), float(t[2]), float(t[3])))
        elif t and t[0] == "f":
            F.append(tuple(int(q.split("/")[0]) - 1 for q in t[1:4]))
    NR, NC = 49, 121
    npieces = len(V) // (NR * NC)
    assert npieces * NR * NC == len(V), "unexpected grid"
    CUT = 0.0
    STEP_I, STEP_J = 8, 24
    def clip(poly):
        """Parts of a 3D polyline with x <= CUT (the crossing points are interpolated)."""
        out, cur = [], []
        for a, b in zip(poly, poly[1:]):
            ina, inb = a[0] <= CUT, b[0] <= CUT
            if ina and not cur:
                cur = [a]
            if ina and inb:
                cur.append(b)
            elif ina != inb:
                tt = (CUT - a[0]) / (b[0] - a[0]); q = tuple(x + tt * (y - x) for x, y in zip(a, b))
                if ina:
                    cur.append(q); out.append(cur); cur = []
                else:
                    cur = [q, b]
        if len(cur) > 1:
            out.append(cur)
        return out
    polys = []
    for g in range(npieces):
        P = V[g * NR * NC:(g + 1) * NR * NC]
        for i in sorted(set(range(0, NR, STEP_I)) | {NR - 1}):
            polys += clip([P[i * NC + j] for j in range(NC)])
        for j in sorted(set(range(0, NC, STEP_J)) | {NC - 1}):
            polys += clip([P[i * NC + j] for i in range(NR)])
    # the curve where the surface meets the plane x = CUT
    cutsegs = []
    for tri in F:
        pts = [V[k] for k in tri]
        c = []
        for a, b in ((0, 1), (1, 2), (2, 0)):
            pa, pb = pts[a], pts[b]
            if (pa[0] - CUT) * (pb[0] - CUT) < 0:
                tt = (CUT - pa[0]) / (pb[0] - pa[0]); c.append(tuple(x + tt * (y - x) for x, y in zip(pa, pb)))
        if len(c) == 2:
            cutsegs.append(c)
    allpts = [p for poly in polys for p in poly]
    if args.fit:
        fit_to(allpts)
    depth = sorted(rot(p)[2] for p in allpts[::7])
    t1, t2 = depth[len(depth) // 3], depth[2 * len(depth) // 3]
    bands = ([], [], [])         # far, middle, near
    for poly in polys:
        run, band = [], None
        for a, b in zip(poly, poly[1:]):
            z = (rot(a)[2] + rot(b)[2]) / 2
            k = 0 if z < t1 else (1 if z < t2 else 2)
            if k != band and run:
                bands[band].append(run); run = [run[-1]]
            band = k
            if not run:
                run = [to2d(a)]
            run.append(to2d(b))
        if len(run) > 1:
            bands[band].append(run)
    # chain the little segments of the cut curve into polylines (smaller file)
    key = lambda q: (round(q[1], 5), round(q[2], 5))
    ends = {}
    for n, (a, b) in enumerate(cutsegs):
        ends.setdefault(key(a), []).append(n); ends.setdefault(key(b), []).append(n)
    used, chains = set(), []
    for n0 in range(len(cutsegs)):
        if n0 in used:
            continue
        used.add(n0); chain = list(cutsegs[n0])
        for side in (1, 0):                       # grow at the end, then at the start
            while True:
                tip = chain[-1] if side else chain[0]
                nxt = next((m for m in ends.get(key(tip), []) if m not in used), None)
                if nxt is None:
                    break
                used.add(nxt); a, b = cutsegs[nxt]
                new = b if key(a) == key(tip) else a
                chain.append(new) if side else chain.insert(0, new)
        chains.append(chain)
    cut = [[to2d(q) for q in ch] for ch in chains]
    layers = [(bands[0], 0.7, 0.2), (bands[1], 0.8, 0.5), (bands[2], 0.9, 0.85), (cut, 2.2, 1)]

# The fade towards the left is part of the drawing (an SVG mask), so the CSS needs a single mask layer: combining two
# mask layers (mask-composite) is not reliable across browsers (Safari showed solid bands).
paths = "\n".join(f'<path d="{d(runs)}" stroke-width="{w}" stroke-opacity="{o}"/>' for runs, w, o in layers if runs)
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W:g} {H:g}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">
<!-- {args.surface}: generated by tools/make-hero-surface.py. Only the alpha matters (CSS mask). -->
<defs>
<linearGradient id="g" x1="0" x2="1" y1="0" y2="0" gradientUnits="objectBoundingBox"><stop offset="0.12" stop-color="#fff" stop-opacity="0"/><stop offset="0.55" stop-color="#fff" stop-opacity="1"/></linearGradient>
<mask id="fade" maskUnits="userSpaceOnUse" x="0" y="0" width="{W:g}" height="{H:g}"><rect width="{W:g}" height="{H:g}" fill="url(#g)" stroke="none"/></mask>
</defs>
<g mask="url(#fade)">
{paths}
</g>
</svg>
'''
os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)
open(args.out, "w").write(svg)
print(args.surface, round(len(svg) / 1024), "KB ->", os.path.normpath(args.out))
