#!/usr/bin/env python3
"""Generates the example pair of OBJ files of a conjugate (associate) pair: helicoid <-> catenoid.

Both surfaces share the isothermal parametrization (u, v):
    helicoid (minimal) : (sinh v sin u, -sinh v cos u, u)
    catenoid (conjugate): (cosh v cos u,  cosh v sin u, v)
Each file contains the faces of the grid and, as polylines `l` under a `g name` group, the boundary arcs of the
patch. The arc names are the same in the two files (the viewer colours by name), so the arcs of the same colour
are the curves that correspond to each other under the conjugation.

Usage: python3 tools/make-conjugate-example.py [output folder]
       (default: content/gallery/helicoid-catenoid/, the page bundle of the example entry)
"""
import math, os, sys

NU, NV = 48, 14                       # divisions in u and in v
U0, U1 = 0.0, math.pi                 # half a turn of the helicoid = half of the catenoid's neck
V0, V1 = 0.0, 1.2

def helicoid(u, v): return (math.sinh(v) * math.sin(u), -math.sinh(v) * math.cos(u), u)
def catenoid(u, v): return (math.cosh(v) * math.cos(u), math.cosh(v) * math.sin(u), v)

def write(path, f, comment):
    pts, faces = [], []
    for i in range(NU + 1):
        for j in range(NV + 1):
            pts.append(f(U0 + (U1 - U0) * i / NU, V0 + (V1 - V0) * j / NV))
    idx = lambda i, j: i * (NV + 1) + j + 1
    for i in range(NU):
        for j in range(NV):
            a, b, c, d = idx(i, j), idx(i + 1, j), idx(i + 1, j + 1), idx(i, j + 1)
            faces.append((a, b, c)); faces.append((a, c, d))
    arcs = {
        'u0': [idx(0, j) for j in range(NV + 1)],        # u = U0 (a segment of ruling / a meridian)
        'u1': [idx(NU, j) for j in range(NV + 1)],       # u = U1
        'v0': [idx(i, 0) for i in range(NU + 1)],        # v = V0 (the axis / the neck circle)
        'v1': [idx(i, NV) for i in range(NU + 1)],       # v = V1 (a helix / a circle)
    }
    with open(path, 'w') as o:
        o.write('# %s\n' % comment)
        for p in pts: o.write('v %.6f %.6f %.6f\n' % p)
        for t in faces: o.write('f %d %d %d\n' % t)
        for name, ix in arcs.items():
            o.write('g %s\nl %s\n' % (name, ' '.join(map(str, ix))))

out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), '..', 'content', 'gallery', 'helicoid-catenoid')
os.makedirs(out, exist_ok=True)
write(os.path.join(out, 'helicoid.obj'), helicoid, 'Helicoid, 0<=u<=pi, 0<=v<=1.2 (minimal surface of the conjugate pair)')
write(os.path.join(out, 'catenoid.obj'), catenoid, 'Catenoid patch, 0<=u<=pi, 0<=v<=1.2 (conjugate surface)')
print('written in', out)
