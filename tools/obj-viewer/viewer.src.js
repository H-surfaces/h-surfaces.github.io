// Interactive OBJ viewer (three.js). Bundled and minified by tools/build-viewer.sh into
// themes/hlab/assets/js/obj-viewer.min.js. Exposes mount(figure) for the `obj` shortcode.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Box3, Vector3, BufferGeometry, BufferAttribute,
  Mesh, MeshStandardMaterial, MeshBasicMaterial, FrontSide, BackSide, DoubleSide, Plane, HemisphereLight,
  DirectionalLight, SRGBColorSpace, Color, PlaneGeometry, EdgesGeometry, LineSegments, LineBasicMaterial,
  Float32BufferAttribute, Group, Sprite, SpriteMaterial, CanvasTexture
} from 'three';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// Minimal OBJ parser: `v` and `f` lines only (triangles, quads and n-gons -> triangle fans).
// Produces an indexed geometry so that smooth vertex normals can be computed.
export function parseOBJ(text) {
  const pos = [];
  const idx = [];
  const n = text.length;
  let i = 0;
  while (i < n) {
    let e = text.indexOf('\n', i);
    if (e < 0) e = n;
    const c0 = text.charCodeAt(i);
    const c1 = text.charCodeAt(i + 1);
    if (c0 === 118 && c1 === 32) {            // "v "
      const p = text.substring(i + 2, e).trim().split(/\s+/);
      pos.push(+p[0], +p[1], +p[2]);
    } else if (c0 === 102 && c1 === 32) {     // "f "
      const nv = pos.length / 3;
      const p = text.substring(i + 2, e).trim().split(/\s+/).map((s) => {
        const k = parseInt(s, 10);
        return k < 0 ? nv + k : k - 1;
      });
      for (let j = 1; j < p.length - 1; j++) idx.push(p[0], p[j], p[j + 1]);
    }
    i = e + 1;
  }
  if (!pos.length) throw new Error('The file has no vertices');
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  if (idx.length) {
    g.setIndex(new BufferAttribute(new Uint32Array(idx), 1));
    g.computeVertexNormals();
  }
  return g;
}

// ---------------------------------------------------------------------------
// Symmetries: the complete surface is generated from a fragment (the "piece") by a finite group of isometries
// declared in the frontmatter ([symmetry] with [[symmetry.generator]]).
// ---------------------------------------------------------------------------
function vec3(a, name) {
  if (!Array.isArray(a) || a.length !== 3 || a.some((x) => !Number.isFinite(+x))) throw new Error(name + ' must be [x, y, z]');
  return a.map(Number);
}
function unit(a, name) {
  const n = Math.hypot(a[0], a[1], a[2]);
  if (!n) throw new Error(name + ' cannot be zero');
  return a.map((x) => x / n);
}

function parseGenerator(g) {
  const type = String(g.type || '').toLowerCase();
  const label = g.label || type;
  if (type === 'reflection') {
    const n = unit(vec3(g.normal, 'normal'), 'normal'), q = g.point ? vec3(g.point, 'point') : [0, 0, 0];
    return { type, label, rev: true, f: (p) => {
      const d = (p[0] - q[0]) * n[0] + (p[1] - q[1]) * n[1] + (p[2] - q[2]) * n[2];
      return [p[0] - 2 * d * n[0], p[1] - 2 * d * n[1], p[2] - 2 * d * n[2]];
    } };
  }
  if (type === 'rotation') {
    const k = unit(vec3(g.axis, 'axis'), 'axis'), q = g.point ? vec3(g.point, 'point') : [0, 0, 0];
    const th = g.order ? 2 * Math.PI / Number(g.order) : Number(g.angle) * Math.PI / 180;
    if (!Number.isFinite(th)) throw new Error('a rotation needs `order` or `angle`');
    const c = Math.cos(th), s = Math.sin(th);
    return { type, label, rev: false, f: (p) => {
      const v = [p[0] - q[0], p[1] - q[1], p[2] - q[2]];
      const kv = k[0] * v[0] + k[1] * v[1] + k[2] * v[2];
      const cr = [k[1] * v[2] - k[2] * v[1], k[2] * v[0] - k[0] * v[2], k[0] * v[1] - k[1] * v[0]];
      return [0, 1, 2].map((i) => q[i] + v[i] * c + cr[i] * s + k[i] * kv * (1 - c));
    } };
  }
  if (type === 'inversion') {
    const c = g.center ? vec3(g.center, 'center') : [0, 0, 0], r = Number(g.radius);
    if (!(r > 0)) throw new Error('an inversion needs a positive `radius`');
    return { type, label, rev: true, f: (p) => {
      const v = [p[0] - c[0], p[1] - c[1], p[2] - c[2]];
      const d = v[0] * v[0] + v[1] * v[1] + v[2] * v[2];
      if (!d) return p.slice();
      const t = r * r / d;
      return [c[0] + t * v[0], c[1] + t * v[1], c[2] + t * v[2]];
    } };
  }
  if (type === 'translation') {
    return { type, label, v: vec3(g.vector, 'vector'), n: Math.max(1, parseInt(g.repeat, 10) || 1) };
  }
  if (type === 'matrix') {
    const m = g.matrix;
    if (!Array.isArray(m) || m.length !== 12 || m.some((x) => !Number.isFinite(+x))) throw new Error('`matrix` needs 12 numbers (3x4, by rows)');
    const a = m.map(Number);
    const det = a[0] * (a[5] * a[10] - a[6] * a[9]) - a[1] * (a[4] * a[10] - a[6] * a[8]) + a[2] * (a[4] * a[9] - a[5] * a[8]);
    return { type, label, rev: det < 0, f: (p) => [
      a[0] * p[0] + a[1] * p[1] + a[2] * p[2] + a[3],
      a[4] * p[0] + a[5] * p[1] + a[6] * p[2] + a[7],
      a[8] * p[0] + a[9] * p[1] + a[10] * p[2] + a[11]] };
  }
  throw new Error('unknown generator type "' + g.type + '"');
}

const MAX_ELEMENTS = 512;
// Triangle groups: [0, split) -> material 0 (A), [split, end) -> material 1 (B)
function setGroups(g, split) {
  const n = g.index ? g.index.count : g.attributes.position.count;
  g.clearGroups();
  const k = Math.min(split, n);
  if (k > 0) g.addGroup(0, k, 0);
  if (n - k > 0) g.addGroup(k, n - k, 1);
}

export function makeSymmetry(cfg, piece) {
  const raw = Array.isArray(cfg.generator) ? cfg.generator : [];
  if (!raw.length) throw new Error('no generators');
  const gens = raw.map(parseGenerator);
  const P = piece.attributes.position.array;
  const I = piece.index ? piece.index.array : null;
  if (!I) throw new Error('the piece has no faces');
  const nv = P.length / 3;
  piece.computeBoundingBox();
  const pc = piece.boundingBox.getCenter(new Vector3()), ps = piece.boundingBox.getSize(new Vector3());
  const pdiag = ps.length() || 1;
  // generic points used to tell group elements apart
  const probes = [[0.3137, 0.4219, 0.5231], [-0.2711, 0.3623, -0.4417], [0.1913, -0.4721, 0.3329]]
    .map((o) => [pc.x + o[0] * ps.x, pc.y + o[1] * ps.y, pc.z + o[2] * ps.z]);
  const q = 1e5 / pdiag;
  const keyOf = (pts) => pts.map((p) => p.map((x) => Math.round(x * q)).join(',')).join('|');
  let truncated = false;

  function elementsFor(mask) {
    const base = gens.filter((g, i) => mask[i] && g.type !== 'translation');
    const trans = gens.filter((g, i) => mask[i] && g.type === 'translation');
    const id = { seq: [], rev: false, shift: [0, 0, 0], probes: probes.map((p) => p.slice()) };
    id.key = keyOf(id.probes);
    const seen = new Map([[id.key, id]]);
    const queue = [id];
    truncated = false;
    for (let h = 0; h < queue.length; h++) {
      const e = queue[h];
      for (const g of base) {
        const pts = e.probes.map(g.f);
        const key = keyOf(pts);
        if (seen.has(key)) continue;
        if (seen.size >= MAX_ELEMENTS) { truncated = true; continue; }
        const el = { seq: e.seq.concat(g), rev: e.rev !== g.rev, shift: [0, 0, 0], probes: pts, key };
        seen.set(key, el);
        queue.push(el);
      }
    }
    let list = queue;
    for (const t of trans) {
      const out = [];
      for (const e of list) {
        for (let k = -t.n; k <= t.n; k++) {
          const sh = [e.shift[0] + k * t.v[0], e.shift[1] + k * t.v[1], e.shift[2] + k * t.v[2]];
          const pts = e.probes.map((p) => [p[0] + k * t.v[0], p[1] + k * t.v[1], p[2] + k * t.v[2]]);
          out.push({ seq: e.seq, rev: e.rev, shift: sh, probes: pts, key: keyOf(pts) });
        }
      }
      list = out;
    }
    return list;
  }

  const cache = new Map();
  function transformed(el) {
    let out = cache.get(el.key);
    if (out) return out;
    out = new Float32Array(P.length);
    const p = [0, 0, 0];
    for (let v = 0; v < nv; v++) {
      let r = [P[3 * v], P[3 * v + 1], P[3 * v + 2]];
      for (const g of el.seq) r = g.f(r);
      p[0] = r[0] + el.shift[0]; p[1] = r[1] + el.shift[1]; p[2] = r[2] + el.shift[2];
      out[3 * v] = p[0]; out[3 * v + 1] = p[1]; out[3 * v + 2] = p[2];
    }
    cache.set(el.key, out);
    return out;
  }

  const all = gens.map(() => true);
  const fullBox = new Box3();
  const tmp = new Vector3();
  const every = elementsFor(all);
  for (const el of every) {
    const t = transformed(el);
    for (let v = 0; v < nv; v++) fullBox.expandByPoint(tmp.set(t[3 * v], t[3 * v + 1], t[3 * v + 2]));
  }
  const fullDiag = fullBox.getSize(new Vector3()).length() || 1;

  // Joins the copies into a single welded mesh (shared vertices on the mirrors: smooth shading, and the
  // seams are not mistaken for boundary).
  function assemble(mask, center) {
    const els = elementsFor(mask);
    els.sort((u, w) => (u.rev ? 1 : 0) - (w.rev ? 1 : 0));       // keeping-orientation copies first
    const tol = 2e-4 * fullDiag, inv = 1 / tol, OFF = 65536, M = 131072;
    const grid = new Map();
    const pos = [];
    const find = (x, y, z) => {
      const cx = [Math.floor((x - tol / 2) * inv), Math.floor((x + tol / 2) * inv)];
      const cy = [Math.floor((y - tol / 2) * inv), Math.floor((y + tol / 2) * inv)];
      const cz = [Math.floor((z - tol / 2) * inv), Math.floor((z + tol / 2) * inv)];
      for (const a of cx) for (const b of cy) for (const c of cz) {
        const j = grid.get(((a + OFF) * M + (b + OFF)) * M + (c + OFF));
        if (j !== undefined) {
          const dx = pos[3 * j] - x, dy = pos[3 * j + 1] - y, dz = pos[3 * j + 2] - z;
          if (dx * dx + dy * dy + dz * dz < tol * tol * 0.25) return j;
        }
      }
      return -1;
    };
    const index = [];
    const seenTri = new Set();
    let split = -1;
    for (const el of els) {
      if (el.rev && split < 0) split = index.length;
      const t = transformed(el);
      const map = new Uint32Array(nv);
      for (let v = 0; v < nv; v++) {
        const x = t[3 * v] - center.x, y = t[3 * v + 1] - center.y, z = t[3 * v + 2] - center.z;
        let j = find(x, y, z);
        if (j < 0) {
          j = pos.length / 3;
          pos.push(x, y, z);
          grid.set(((Math.floor(x * inv) + OFF) * M + (Math.floor(y * inv) + OFF)) * M + (Math.floor(z * inv) + OFF), j);
        }
        map[v] = j;
      }
      for (let k = 0; k < I.length; k += 3) {
        const a = map[I[k]];
        const b = map[I[el.rev ? k + 2 : k + 1]];
        const c = map[I[el.rev ? k + 1 : k + 2]];
        if (a === b || b === c || a === c) continue;
        const key = [a, b, c].sort((u, w) => u - w).join(',');
        if (seenTri.has(key)) continue;
        seenTri.add(key);
        index.push(a, b, c);
      }
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
    g.setIndex(new BufferAttribute(new Uint32Array(index), 1));
    g.computeVertexNormals();
    setGroups(g, split < 0 ? Infinity : split);
    return { geometry: g, count: els.length, truncated };
  }

  return { gens, fullBox, assemble, swapColors: cfg.swap_colors === true };
}

function fmt(bytes) { return (bytes / 1048576).toFixed(1) + ' MB'; }

const AXIS_COLORS = ['#d1432f', '#2e9a4d', '#2f6fc9'];
const BG = { page: '', light: '#f4f4f2', dark: '#1c1e23' };

export async function mount(fig) {
  const stage = fig.querySelector('.obj-stage');
  const status = fig.querySelector('.obj-status');
  const src = fig.dataset.src;
  const say = (t) => { if (status) { status.textContent = t; status.hidden = !t; } };

  say('Downloading…');
  const res = await fetch(src);
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const text = await res.text();
  say('Preparing the surface… (' + fmt(text.length) + ')');
  await new Promise((r) => setTimeout(r, 30));   // let the browser paint the message
  let geometry = parseOBJ(text);
  let sym = null;
  if (fig.dataset.symmetry) {
    try { sym = makeSymmetry(JSON.parse(fig.dataset.symmetry), geometry); }
    catch (e) { console.warn('Symmetry ignored: ' + e.message); }
  }
  geometry.computeBoundingBox();
  const box = (sym ? sym.fullBox : geometry.boundingBox).clone();
  const center = box.getCenter(new Vector3());
  const size = box.getSize(new Vector3());
  const radius = Math.max(size.x, size.y, size.z) / 2 || 1;
  const symState = { mask: sym ? sym.gens.map(() => true) : null, count: 1, truncated: false, swap: !!(sym && sym.swapColors) };
  if (sym) {
    const a = sym.assemble(symState.mask, center);
    geometry = a.geometry; symState.count = a.count; symState.truncated = a.truncated;
  } else {
    geometry.translate(-center.x, -center.y, -center.z);
    setGroups(geometry, Infinity);
  }

  const renderer = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: false });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.localClippingEnabled = true;
  const canvas = renderer.domElement;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', fig.dataset.label || '3D surface');
  canvas.tabIndex = 0;

  const scene = new Scene();
  const camera = new PerspectiveCamera(40, 1, radius / 100, radius * 100);
  camera.up.set(0, 0, 1);                      // mathematical convention: z is "up"
  const home = new Vector3(1.6, -2.1, 1.1).normalize().multiplyScalar(radius * 3.2);
  camera.position.copy(home);
  scene.add(camera);
  scene.add(new HemisphereLight(0xffffff, 0x8a8f99, 1.1));
  const key = new DirectionalLight(0xffffff, 2.2);
  key.position.set(2, 3, 4);                   // headlight: follows the camera
  camera.add(key);
  camera.add(key.target);
  key.target.position.set(0, 0, -5);

  // Two colours: one for each side of the surface (two meshes sharing the geometry, front/back faces)
  const cs = getComputedStyle(fig);
  const color = new Color(fig.dataset.color || cs.getPropertyValue('--obj-color').trim() || '#c98a96');
  const colorBack = new Color(fig.dataset.colorBack || cs.getPropertyValue('--obj-color-back').trim() || '#5f8fbf');
  const mkMat = (c, side) => new MeshStandardMaterial({
    color: c, side, roughness: 0.55, metalness: 0.05, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1
  });
  // Two groups of triangles (geometry groups): A = copies that keep the orientation of space, B = copies made by
  // orientation-reversing symmetries. B can be coloured the other way round (see `swapColors`).
  const frontA = mkMat(color, FrontSide), backA = mkMat(colorBack, BackSide);
  const frontB = mkMat(color, FrontSide), backB = mkMat(colorBack, BackSide);
  const materials = [frontA, backA, frontB, backB];
  const meshes = [new Mesh(geometry, [frontA, frontB]), new Mesh(geometry, [backA, backB])];
  meshes.forEach((o) => scene.add(o));

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.autoRotateSpeed = 1.5;
  controls.update();

  const lineMats = [];                         // fat-line materials need the canvas size
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    lineMats.forEach((m) => m.resolution.set(w, h));
  }
  stage.querySelector('.obj-poster')?.remove();
  stage.appendChild(canvas);
  resize();
  new ResizeObserver(resize).observe(stage);
  say('');

  let visible = true;
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; }).observe(stage);
  (function loop() {
    requestAnimationFrame(loop);
    if (!visible) return;
    controls.update();
    renderer.render(scene, camera);
  })();

  // toolbar
  const bar = fig.querySelector('.obj-toolbar');
  bar.hidden = false;
  bar.addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-act]');
    if (!b) return;
    const act = b.dataset.act;
    if (act === 'reset') { controls.reset(); camera.position.copy(home); controls.target.set(0, 0, 0); controls.update(); }
    if (act === 'wire') { const w = !frontA.wireframe; materials.forEach((m) => { m.wireframe = w; }); b.setAttribute('aria-pressed', w); }
    if (act === 'spin') { controls.autoRotate = !controls.autoRotate; b.setAttribute('aria-pressed', controls.autoRotate); }
    if (act === 'full') { document.fullscreenElement ? document.exitFullscreen() : fig.requestFullscreen?.(); }
  });
  document.addEventListener('fullscreenchange', resize);

  // clipping planes are shared by every object that must be cut
  const clipTargets = [...materials];
  let clipPlanes = [];
  const ctx = {
    fig, stage, renderer, canvas, scene, camera, geometry, box, center, size, radius, materials, meshes,
    color, colorBack, lineMats, bg: 'page', sym, symState, listeners: [],
    curvature: fig.dataset.curvature !== 'false', vertexOn: false,
    // colours of the four materials; with `swap`, copies from orientation-reversing symmetries use the opposite colours
    applyColours() {
      const sw = symState.swap;
      frontA.color.copy(color); backA.color.copy(colorBack);
      frontB.color.copy(sw ? colorBack : color); backB.color.copy(sw ? color : colorBack);
    },
    vertexColours(on) {
      ctx.vertexOn = on;
      materials.forEach((m) => { m.vertexColors = on; m.needsUpdate = true; });
      if (on) { frontA.color.set(0xffffff); frontB.color.set(0xffffff); backA.color.set(0xb8b8b8); backB.color.set(0xb8b8b8); }
      else ctx.applyColours();
    },
    setGeometry(g) {
      const old = ctx.geometry;
      ctx.geometry = g;
      ctx.meshes.forEach((o) => { o.geometry = g; });
      old.dispose();
      ctx.listeners.forEach((fn) => fn());
    },
    setClip(planes) { clipPlanes = planes; clipTargets.forEach((m) => { m.clippingPlanes = planes; m.needsUpdate = true; }); },
    addClipTarget(m) { clipTargets.push(m); m.clippingPlanes = clipPlanes; },
    resize
  };
  ctx.applyColours();
  buildPanel(ctx);
}

// ---------------------------------------------------------------------------
// Mesh topology and discrete curvatures
// ---------------------------------------------------------------------------
let topoCache = null;
export function topology(geometry) {
  if (topoCache && topoCache.g === geometry) return topoCache;
  const idx = geometry.index ? geometry.index.array : null;
  const nv = geometry.attributes.position.count;
  if (!idx) return (topoCache = { g: geometry, ok: false });
  const count = new Map();
  const key = (a, b) => (a < b ? a * nv + b : b * nv + a);
  for (let t = 0; t < idx.length; t += 3) {
    for (let e = 0; e < 3; e++) {
      const k = key(idx[t + e], idx[t + (e + 1) % 3]);
      count.set(k, (count.get(k) || 0) + 1);
    }
  }
  const isB = new Uint8Array(nv);
  const bEdges = [];
  for (const [k, c] of count) {
    if (c === 1) { const a = Math.floor(k / nv), b = k - a * nv; bEdges.push(a, b); isB[a] = 1; isB[b] = 1; }
  }
  return (topoCache = { g: geometry, ok: true, idx, nv, isB, bEdges });
}

export function curvatures(geometry) {
  const topo = topology(geometry);
  if (!topo.ok) return null;
  if (topo.curv) return topo.curv;
  const { idx, nv, isB } = topo;
  const P = geometry.attributes.position.array;
  const N = geometry.attributes.normal.array;
  const area = new Float64Array(nv), ang = new Float64Array(nv), L = new Float64Array(nv * 3);
  const u = [0, 0, 0], v = [0, 0, 0];
  for (let t = 0; t < idx.length; t += 3) {
    const tri = [idx[t], idx[t + 1], idx[t + 2]];
    for (let c = 0; c < 3; c++) {
      const a = tri[c], b = tri[(c + 1) % 3], d = tri[(c + 2) % 3];
      // corner at a, opposite edge (b, d)
      for (let k = 0; k < 3; k++) { u[k] = P[3 * b + k] - P[3 * a + k]; v[k] = P[3 * d + k] - P[3 * a + k]; }
      const dot = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
      const cx = u[1] * v[2] - u[2] * v[1], cy = u[2] * v[0] - u[0] * v[2], cz = u[0] * v[1] - u[1] * v[0];
      const cr = Math.hypot(cx, cy, cz);
      if (cr < 1e-20) continue;
      if (c === 0) { const A = cr / 2 / 3; area[tri[0]] += A; area[tri[1]] += A; area[tri[2]] += A; }
      ang[a] += Math.atan2(cr, dot);
      const w = dot / cr;                                  // cot of the angle at a
      for (let k = 0; k < 3; k++) {
        const diff = P[3 * d + k] - P[3 * b + k];
        L[3 * b + k] += w * diff;                          // += cot * (x_d - x_b)
        L[3 * d + k] -= w * diff;                          // += cot * (x_b - x_d)
      }
    }
  }
  const H = new Float32Array(nv), K = new Float32Array(nv);
  for (let i = 0; i < nv; i++) {
    const A = area[i];
    if (!A) continue;
    // Laplace-Beltrami of the position: L/(2A) = -2 H nu  ->  H = -<L, nu> / (4A), nu = normal of the front side
    H[i] = -(L[3 * i] * N[3 * i] + L[3 * i + 1] * N[3 * i + 1] + L[3 * i + 2] * N[3 * i + 2]) / (4 * A);
    K[i] = (2 * Math.PI - ang[i]) / A;
  }
  // The discrete formulas are unreliable on the boundary: use the mean of the interior neighbours there.
  const sumH = new Float64Array(nv), sumK = new Float64Array(nv), cnt = new Uint16Array(nv);
  for (let t = 0; t < idx.length; t += 3) {
    for (let e = 0; e < 3; e++) {
      const a = idx[t + e], b = idx[t + (e + 1) % 3];
      if (isB[a] && !isB[b]) { sumH[a] += H[b]; sumK[a] += K[b]; cnt[a]++; }
      if (isB[b] && !isB[a]) { sumH[b] += H[a]; sumK[b] += K[a]; cnt[b]++; }
    }
  }
  for (let i = 0; i < nv; i++) if (isB[i]) { H[i] = cnt[i] ? sumH[i] / cnt[i] : 0; K[i] = cnt[i] ? sumK[i] / cnt[i] : 0; }
  return (topo.curv = { H, K });
}

// Diverging blue - white - red scale
const SCALE = ['#2b5fa5', '#f4f3ef', '#b2182b'];
function scaleColor(t, out) {
  const a = new Color(SCALE[t < 0 ? 0 : 2]), b = new Color(SCALE[1]);
  const w = Math.min(1, Math.abs(t));
  out.r = b.r + (a.r - b.r) * w; out.g = b.g + (a.g - b.g) * w; out.b = b.b + (a.b - b.b) * w;
}
function robustMax(vals, isB) {
  const a = [];
  for (let i = 0; i < vals.length; i++) if (!isB[i] && Number.isFinite(vals[i])) a.push(Math.abs(vals[i]));
  if (!a.length) return 1;
  a.sort((x, y) => x - y);
  return a[Math.min(a.length - 1, Math.floor(a.length * 0.98))] || 1;
}

// ---------------------------------------------------------------------------
// Floating options panel (draggable, collapsible, hideable). Each option group is a <details> section.
// ---------------------------------------------------------------------------
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}
let uid = 0;
function check(label, checked, onChange) {
  const id = 'obj-o' + (++uid);
  const wrap = el('div', 'obj-opt');
  const cb = el('input'); cb.type = 'checkbox'; cb.id = id; cb.checked = checked;
  const lb = el('label', null, label); lb.htmlFor = id;
  cb.addEventListener('change', () => onChange(cb.checked));
  wrap.append(cb, lb);
  wrap.input = cb;
  return wrap;
}
function section(title, open) {
  const d = el('details', 'obj-sec');
  d.open = !!open;
  d.append(el('summary', null, title));
  const b = el('div', 'obj-sec-body');
  d.append(b);
  d.body = b;
  return d;
}

function buildPanel(ctx) {
  const { stage } = ctx;
  const panel = el('div', 'obj-panel');
  panel.setAttribute('role', 'group');
  panel.setAttribute('aria-label', 'Viewer options');
  const head = el('div', 'obj-panel-head');
  head.append(el('span', 'obj-panel-title', 'Options'));
  const btnCollapse = el('button', 'obj-panel-btn', '–');
  btnCollapse.type = 'button'; btnCollapse.title = 'Collapse'; btnCollapse.setAttribute('aria-label', 'Collapse options');
  const btnClose = el('button', 'obj-panel-btn', '×');
  btnClose.type = 'button'; btnClose.title = 'Hide'; btnClose.setAttribute('aria-label', 'Hide options');
  head.append(btnCollapse, btnClose);
  const body = el('div', 'obj-panel-body');
  panel.append(head, body);

  const reopen = el('button', 'obj-panel-open', 'Options');
  reopen.type = 'button'; reopen.hidden = true;
  stage.append(panel, reopen);

  if (ctx.sym) body.append(symmetrySection(ctx));
  body.append(clipSection(ctx));
  if (ctx.curvature) body.append(colourSection(ctx));
  body.append(appearanceSection(ctx), imageSection(ctx));

  // collapse / hide
  btnCollapse.addEventListener('click', () => {
    const c = panel.classList.toggle('is-collapsed');
    btnCollapse.textContent = c ? '+' : '–';
    btnCollapse.title = c ? 'Expand' : 'Collapse';
    btnCollapse.setAttribute('aria-label', c ? 'Expand options' : 'Collapse options');
    keepInside();
  });
  btnClose.addEventListener('click', () => { panel.hidden = true; reopen.hidden = false; });
  reopen.addEventListener('click', () => { panel.hidden = false; reopen.hidden = true; keepInside(); });
  if (stage.clientWidth < 560) btnCollapse.click();   // small screens: start collapsed

  // drag by the header
  let drag = null;
  function keepInside() {
    const sr = stage.getBoundingClientRect();
    body.style.maxHeight = Math.max(120, sr.height - head.offsetHeight - 24) + 'px';
    const x = Math.min(Math.max(panel.offsetLeft, 0), Math.max(0, sr.width - panel.offsetWidth));
    const y = Math.min(Math.max(panel.offsetTop, 0), Math.max(0, sr.height - panel.offsetHeight));
    panel.style.left = x + 'px'; panel.style.top = y + 'px'; panel.style.right = 'auto';
  }
  head.addEventListener('pointerdown', (ev) => {
    if (ev.target.closest('button')) return;
    drag = { dx: ev.clientX - panel.offsetLeft, dy: ev.clientY - panel.offsetTop, id: ev.pointerId };
    head.setPointerCapture(ev.pointerId);
    ev.preventDefault();
  });
  head.addEventListener('pointermove', (ev) => {
    if (!drag) return;
    panel.style.left = (ev.clientX - drag.dx) + 'px';
    panel.style.top = (ev.clientY - drag.dy) + 'px';
    panel.style.right = 'auto';
    keepInside();
  });
  const end = () => { drag = null; };
  head.addEventListener('pointerup', end);
  head.addEventListener('pointercancel', end);
  panel.addEventListener('toggle', keepInside, true);
  new ResizeObserver(() => { if (!panel.hidden) keepInside(); }).observe(stage);
}

// --- Symmetries: which generators are applied to the fragment ---
function symmetrySection(ctx) {
  const { sym, symState } = ctx;
  const sec = section('Symmetries', true);
  const info = el('p', 'obj-note');
  const update = () => {
    const a = sym.assemble(symState.mask, ctx.center);
    symState.count = a.count; symState.truncated = a.truncated;
    ctx.setGeometry(a.geometry);
    info.textContent = a.count + (a.count === 1 ? ' copy' : ' copies') + ' of the piece'
      + (a.truncated ? ' (limited: the group is too large to show completely)' : '') + '.';
  };
  const boxes = sym.gens.map((g, i) => {
    const cb = check(g.label, true, (v) => { symState.mask[i] = v; update(); });
    sec.body.append(cb);
    return cb;
  });
  const swapCb = check('Swap the face colours on mirrored copies', symState.swap, (v) => {
    symState.swap = v;
    if (!ctx.vertexOn) ctx.applyColours();
  });
  swapCb.title = 'Copies made by an orientation-reversing symmetry (reflection, inversion…) show the pink side where the original shows the blue one';
  sec.body.append(swapCb);
  const row = el('div', 'obj-btnrow');
  const bAll = el('button', 'obj-sec-reset', 'Full surface'); bAll.type = 'button';
  const bOne = el('button', 'obj-sec-reset', 'Piece only'); bOne.type = 'button';
  const setAll = (v) => { boxes.forEach((b, i) => { b.input.checked = v; symState.mask[i] = v; }); update(); };
  bAll.addEventListener('click', () => setAll(true));
  bOne.addEventListener('click', () => setAll(false));
  row.append(bAll, bOne);
  sec.body.append(row, info);
  info.textContent = symState.count + ' copies of the piece' + (symState.truncated ? ' (limited: the group is too large to show completely).' : '.');
  return sec;
}

// --- Cut with half-spaces perpendicular to the axes, with visible planes ---
function clipSection(ctx) {
  const { box, center, size } = ctx;
  const sec = section('Cut with planes', !ctx.sym);
  const axes = ['x', 'y', 'z'];
  const state = axes.map((a, i) => ({ a, i, on: false, keepLow: true, c: 0, plane: new Plane() }));
  const lo = [box.min.x - center.x, box.min.y - center.y, box.min.z - center.z];
  const hi = [box.max.x - center.x, box.max.y - center.y, box.max.z - center.z];
  const off = [center.x, center.y, center.z];
  const dims = [size.x, size.y, size.z];
  let showPlanes = true;

  // visible planes: translucent quad + outline, same colour as the axis
  state.forEach((s) => {
    const g = new PlaneGeometry(1, 1);
    if (s.i === 0) g.rotateY(Math.PI / 2);
    if (s.i === 1) g.rotateX(Math.PI / 2);
    const m = new Mesh(g, new MeshBasicMaterial({ color: AXIS_COLORS[s.i], transparent: true, opacity: 0.16, side: DoubleSide, depthWrite: false }));
    const sc = dims.map((d) => d * 1.12 || 1);
    sc[s.i] = 1;
    m.scale.set(sc[0], sc[1], sc[2]);
    const edge = new LineSegments(new EdgesGeometry(g), new LineBasicMaterial({ color: AXIS_COLORS[s.i], transparent: true, opacity: 0.85 }));
    m.add(edge);
    m.visible = false;
    m.renderOrder = 5;
    ctx.scene.add(m);
    s.quad = m;
  });

  function apply() {
    ctx.setClip(state.filter((s) => s.on).map((s) => s.plane));
    state.forEach((s) => { s.quad.visible = s.on && showPlanes; });
  }
  function updatePlane(s) {
    // keep x <= c  ->  normal -e, constant c ;  keep x >= c  ->  normal e, constant -c
    s.plane.normal.set(0, 0, 0);
    s.plane.normal.setComponent(s.i, s.keepLow ? -1 : 1);
    s.plane.constant = s.keepLow ? s.c : -s.c;
    s.quad.position.set(0, 0, 0);
    s.quad.position.setComponent(s.i, s.c);
  }

  state.forEach((s) => {
    const row = el('div', 'obj-clip');
    const id = 'clip-' + s.a + '-' + (++uid);
    const cb = el('input'); cb.type = 'checkbox'; cb.id = id;
    const lab = el('label', null, s.a); lab.htmlFor = id;
    const side = el('button', 'obj-side', s.a + ' ≤'); side.type = 'button';
    side.title = 'Switch the side that is kept'; side.setAttribute('aria-label', 'Switch the kept side for ' + s.a);
    const rng = el('input'); rng.type = 'range'; rng.min = 0; rng.max = 1000; rng.value = 500; rng.disabled = true;
    rng.setAttribute('aria-label', 'Position of the plane ' + s.a + ' = c');
    const val = el('output', 'obj-val');
    const sync = () => {
      s.c = lo[s.i] + (hi[s.i] - lo[s.i]) * rng.value / 1000;
      val.textContent = (s.c + off[s.i]).toFixed(2);
      side.textContent = s.a + (s.keepLow ? ' ≤' : ' ≥');
      updatePlane(s);
    };
    cb.addEventListener('change', () => { s.on = cb.checked; rng.disabled = !cb.checked; row.classList.toggle('is-on', cb.checked); apply(); });
    rng.addEventListener('input', sync);
    side.addEventListener('click', () => { s.keepLow = !s.keepLow; sync(); });
    sync();
    const top = el('div', 'obj-clip-top');
    top.append(cb, lab, side, val);
    row.append(top, rng);
    sec.body.append(row);
  });
  const showCb = check('Show the cutting planes', true, (v) => { showPlanes = v; apply(); });
  const reset = el('button', 'obj-sec-reset', 'Show all');
  reset.type = 'button';
  reset.addEventListener('click', () => sec.querySelectorAll('.obj-clip input[type=checkbox]:checked').forEach((c) => c.click()));
  sec.body.append(showCb, reset);
  return sec;
}

// --- Colour by a function on the surface (mean / Gauss curvature) ---
function colourSection(ctx) {
  const { materials } = ctx;
  const sec = section('Colour by function', false);
  const topo = topology(ctx.geometry);
  const sel = el('select', 'obj-select');
  [['none', 'Plain colours'], ['H', 'Mean curvature H'], ['K', 'Gauss curvature K']].forEach(([v, t]) => {
    const o = el('option', null, t); o.value = v; sel.append(o);
  });
  sel.setAttribute('aria-label', 'Colour the surface by');
  if (!topo.ok) { sel.disabled = true; }
  const legend = el('div', 'obj-legend');
  legend.hidden = true;
  const bar = el('div', 'obj-legend-bar');
  bar.style.background = 'linear-gradient(to right,' + SCALE.join(',') + ')';
  const labels = el('div', 'obj-legend-labels');
  const lMin = el('span'), lMid = el('span', null, '0'), lMax = el('span');
  labels.append(lMin, lMid, lMax);
  const note = el('p', 'obj-note');
  legend.append(bar, labels, note);
  sec.body.append(sel, legend);

  // Minimum half-range of the scale, relative to the size of the surface (L = largest extent): the scale is
  // never tighter than 0.5/L for H or 0.25/L^2 for K. Without it, the discretisation noise of a surface with
  // (almost) zero curvature, such as a minimal surface for H, would be stretched over the whole colour scale.
  const L = Math.max(ctx.size.x, ctx.size.y, ctx.size.z) || 1;
  const floor = { H: 0.5 / L, K: 0.25 / (L * L) };
  const fitCb = check('Fit the scale to the data', false, () => refresh());
  sec.body.append(fitCb);

  let cache = {};
  function refresh() {
    const mode = sel.value;
    fitCb.hidden = mode === 'none';
    if (mode === 'none') {
      ctx.vertexColours(false);
      legend.hidden = true;
      return;
    }
    const fit = fitCb.input.checked;
    const k = mode + (fit ? '-fit' : '');
    if (!cache[k]) {
      const vals = curvatures(ctx.geometry)[mode];
      const r = robustMax(vals, topology(ctx.geometry).isB);
      const m = fit ? r : Math.max(r, floor[mode]);
      const col = new Float32Array(vals.length * 3);
      const tmp = { r: 0, g: 0, b: 0 };
      for (let i = 0; i < vals.length; i++) {
        scaleColor(Math.max(-1, Math.min(1, vals[i] / m)), tmp);
        col[3 * i] = tmp.r; col[3 * i + 1] = tmp.g; col[3 * i + 2] = tmp.b;
      }
      cache[k] = { col, m, floored: !fit && floor[mode] > r };
    }
    const { col, m, floored } = cache[k];
    ctx.geometry.setAttribute('color', new Float32BufferAttribute(col, 3));
    ctx.vertexColours(true);                       // the inner side is drawn slightly darker
    lMin.textContent = (-m).toPrecision(3);
    lMax.textContent = '+' + m.toPrecision(3);
    note.textContent = mode + ' is estimated on the mesh; the scale is clipped at the 98th percentile of |' + mode + '|'
      + (floored ? ' and has a minimum width relative to the size of the surface, so the values are close to 0 (white) here.' : '.')
      + (mode === 'H' ? ' H > 0 when the surface bends towards its inner (blue) side.' : '');
    legend.hidden = false;
  }
  sel.addEventListener('change', refresh);
  fitCb.hidden = true;
  ctx.listeners.push(() => { cache = {}; sel.disabled = !topology(ctx.geometry).ok; refresh(); });
  return sec;
}

// --- Background, axes, opacity, boundary ---
function appearanceSection(ctx) {
  const { stage, scene, materials, size, center, box, radius } = ctx;
  const sec = section('Appearance', false);

  // opacity
  const op = el('div', 'obj-row');
  const opLab = el('label', null, 'Opacity'); const opId = 'obj-o' + (++uid); opLab.htmlFor = opId;
  const opR = el('input'); opR.type = 'range'; opR.min = 10; opR.max = 100; opR.value = 100; opR.id = opId;
  const opV = el('output', 'obj-val', '100%');
  opR.addEventListener('input', () => {
    const o = opR.value / 100;
    opV.textContent = opR.value + '%';
    materials.forEach((m) => { const t = o < 1; if (m.transparent !== t) m.needsUpdate = true; m.transparent = t; m.opacity = o; m.depthWrite = !t; });
  });
  op.append(opLab, opR, opV);

  // background
  const bgRow = el('div', 'obj-row');
  bgRow.append(el('span', 'obj-row-label', 'Background'));
  const bgSel = el('select', 'obj-select');
  [['page', 'Page'], ['light', 'Light'], ['dark', 'Dark']].forEach(([v, t]) => { const o = el('option', null, t); o.value = v; bgSel.append(o); });
  bgSel.setAttribute('aria-label', 'Background');
  bgSel.addEventListener('change', () => {
    ctx.bg = bgSel.value;
    if (ctx.bg === 'page') stage.removeAttribute('data-bg'); else stage.dataset.bg = ctx.bg;
  });
  bgRow.append(bgSel);

  // axes (hidden at start)
  const axes = new Group();
  axes.visible = false;
  const O = [-center.x, -center.y, -center.z];                       // the origin of the original coordinates
  const lo = [box.min.x - center.x, box.min.y - center.y, box.min.z - center.z];
  const hi = [box.max.x - center.x, box.max.y - center.y, box.max.z - center.z];
  const m = radius * 0.12;
  ['x', 'y', 'z'].forEach((a, i) => {
    const a0 = Math.min(lo[i], O[i]) - m, a1 = Math.max(hi[i], O[i]) + m;
    const p = [O[0], O[1], O[2], O[0], O[1], O[2]];
    p[i] = a0; p[3 + i] = a1;
    const lg = new BufferGeometry();
    lg.setAttribute('position', new Float32BufferAttribute(p, 3));
    axes.add(new LineSegments(lg, new LineBasicMaterial({ color: AXIS_COLORS[i] })));
    // label
    const cv = document.createElement('canvas'); cv.width = cv.height = 64;
    const c2 = cv.getContext('2d');
    c2.fillStyle = AXIS_COLORS[i]; c2.font = 'italic 600 44px serif'; c2.textAlign = 'center'; c2.textBaseline = 'middle';
    c2.fillText(a, 32, 34);
    const sp = new Sprite(new SpriteMaterial({ map: new CanvasTexture(cv), depthTest: false, transparent: true }));
    const q = [O[0], O[1], O[2]]; q[i] = a1 + m * 0.8;
    sp.position.set(q[0], q[1], q[2]);
    sp.scale.set(m * 1.4, m * 1.4, 1);
    sp.renderOrder = 10;
    axes.add(sp);
  });
  scene.add(axes);
  const axCb = check('Show axes', false, (v) => { axes.visible = v; });

  // boundary
  let bLines = null;
  const hasB = () => { const t = topology(ctx.geometry); return t.ok && t.bEdges.length > 0; };
  function ensureBoundary() {
    if (bLines) return bLines;
    const topo = topology(ctx.geometry);
    const P = ctx.geometry.attributes.position.array, e = topo.bEdges;
    const pos = new Float32Array(e.length * 3);
    for (let k = 0; k < e.length; k++) for (let c = 0; c < 3; c++) pos[3 * k + c] = P[3 * e[k] + c];
    const g = new LineSegmentsGeometry();
    g.setPositions(pos);
    const mat = new LineMaterial({ color: 0xe8a317, linewidth: 3, worldUnits: false });
    mat.resolution.set(stage.clientWidth, stage.clientHeight);
    ctx.lineMats.push(mat);
    ctx.addClipTarget(mat);
    bLines = new LineSegments2(g, mat);
    bLines.visible = false;
    scene.add(bLines);
    return bLines;
  }
  const bdCb = check('Highlight the boundary', false, (v) => { ensureBoundary().visible = v; });
  const onlyCb = check('Boundary only (hide the surface)', false, (v) => {
    if (v) { bdCb.input.checked = true; ensureBoundary().visible = true; }
    ctx.meshes.forEach((o) => { o.visible = !v; });
  });
  const syncBoundary = () => {
    const ok = hasB();
    bdCb.input.disabled = !ok; onlyCb.input.disabled = !ok;
    bdCb.querySelector('label').textContent = ok ? 'Highlight the boundary' : 'Highlight the boundary (closed surface)';
  };
  syncBoundary();
  ctx.listeners.push(() => {
    if (bLines) { scene.remove(bLines); bLines.geometry.dispose(); bLines = null; }
    syncBoundary();
    if (bdCb.input.checked && hasB()) ensureBoundary().visible = true;
  });

  sec.body.append(op, bgRow, axCb, bdCb, onlyCb);
  return sec;
}

// --- Save a PNG of the current view ---
function imageSection(ctx) {
  const sec = section('Image', false);
  const btn = el('button', 'obj-sec-reset', 'Save as PNG');
  btn.type = 'button';
  btn.addEventListener('click', () => {
    const { renderer, scene, camera, canvas } = ctx;
    renderer.render(scene, camera);                       // the drawing buffer is only valid right after a render
    const out = document.createElement('canvas');
    out.width = canvas.width; out.height = canvas.height;
    const g = out.getContext('2d');
    const bg = BG[ctx.bg];
    if (bg) { g.fillStyle = bg; g.fillRect(0, 0, out.width, out.height); }
    g.drawImage(canvas, 0, 0);
    out.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement('a');
      const base = (ctx.fig.dataset.label || 'surface').replace(/^3D view:\s*/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'surface';
      a.href = URL.createObjectURL(blob);
      a.download = base + '.png';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    }, 'image/png');
  });
  sec.body.append(btn, el('p', 'obj-note', 'Transparent background when “Page” is selected.'));
  return sec;
}
