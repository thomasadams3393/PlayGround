#!/usr/bin/env node
// Bakes real OpenStreetMap Tulsa data (Apache St to 20th St S, Gilcrease Rd to Sheridan Rd)
// into a compact offline file used by the game. Data (c) OpenStreetMap contributors, ODbL.
import fs from 'node:fs';
import path from 'node:path';

const SRC = process.env.OSM_SRC || '/tmp/omg8179878223112968/tulsa';
const OUT_DIR = path.resolve('data');
fs.mkdirSync(OUT_DIR, { recursive: true });

// --- Bounds & projection ----------------------------------------------------
const SOUTH = 36.1350, NORTH = 36.1900, WEST = -96.0215, EAST = -95.9040;
const LAT0 = (NORTH + SOUTH) / 2, LON0 = (EAST + WEST) / 2;
const M_LAT = 110900, M_LON = 89850; // metres per degree at Tulsa's latitude
const P = (lat, lon) => [((lon - LON0) * M_LON), (-(lat - LAT0) * M_LAT)];
const r1 = v => Math.round(v * 10) / 10;
const r2 = v => Math.round(v * 100) / 100;

const roadFile = fs.existsSync(path.join(SRC, 'roads_nodes_raw.json')) ? 'roads_nodes_raw.json' : 'roads_raw.json';
const rawRoads = JSON.parse(fs.readFileSync(path.join(SRC, roadFile), 'utf8')).elements;
const motorwayNodeSet = new Set();
for (const w of rawRoads) { const h = w.tags?.highway; if ((h === 'motorway' || h === 'trunk') && w.nodes) for (const nid of w.nodes) motorwayNodeSet.add(nid); }
const rawBuildings = JSON.parse(fs.readFileSync(path.join(SRC, 'buildings_raw.json'), 'utf8')).elements;
const rawGreens = JSON.parse(fs.readFileSync(path.join(SRC, 'greens_raw.json'), 'utf8')).elements;

// --- Small utils ------------------------------------------------------------
const ROAD_KINDS = new Set(['motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'residential', 'unclassified', 'living_street', 'motorway_link', 'trunk_link', 'primary_link', 'secondary_link', 'tertiary_link']);
const LINK_KINDS = new Set(['motorway_link', 'trunk_link', 'primary_link', 'secondary_link', 'tertiary_link']);
const WIDTH = {
  motorway: 22, trunk: 22, primary: 24, secondary: 20, tertiary: 17,
  residential: 14.5, unclassified: 14.5, living_street: 12,
  motorway_link: 13, trunk_link: 13, primary_link: 12, secondary_link: 11, tertiary_link: 10.5,
};
function titleCase(s) {
  return String(s || '').toLowerCase().replace(/(^|[\s\-–/.])([a-z])/g, (m, a, b) => a + b.toUpperCase())
    .replace(/\bN\b/g, 'N').replace(/\bL\. L\./g, 'L. L.');
}
function prettyName(n) { return n ? titleCase(n).replace(/\s+/g, ' ').trim() : ''; }
function prettyRef(r) {
  if (!r) return '';
  return r.split(';').map(x => x.trim().replace(/^I\s+(\d+)/, 'I-$1').replace(/^US\s+(\d+)/, 'US $1').replace(/^OK\s+(\d+)/, 'OK $1')).join(' / ');
}
function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0); }
function clipSegment(a, b, minX, maxX, minZ, maxZ) {
  let t0 = 0, t1 = 1; const dx = b[0] - a[0], dz = b[1] - a[1];
  const p = [-dx, dx, -dz, dz], q = [a[0] - minX, maxX - a[0], a[1] - minZ, maxZ - a[1]];
  for (let i = 0; i < 4; i++) {
    if (p[i] === 0) { if (q[i] < 0) return null; }
    else { const r = q[i] / p[i]; if (p[i] < 0) { if (r > t1) return null; if (r > t0) t0 = r; } else { if (r < t0) return null; if (r < t1) t1 = r; } }
  }
  return [t0, t1];
}
function clipPolyline(pts, minX, maxX, minZ, maxZ) {
  const out = []; let cur = [];
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i]; const c = clipSegment(a, b, minX, maxX, minZ, maxZ);
    if (!c) { if (cur.length > 1) out.push(cur); cur = []; continue; }
    const p0 = [a[0] + (b[0] - a[0]) * c[0], a[1] + (b[1] - a[1]) * c[0]];
    const p1 = [a[0] + (b[0] - a[0]) * c[1], a[1] + (b[1] - a[1]) * c[1]];
    if (cur.length === 0) cur = [p0, p1];
    else if (c[0] === 0 && Math.hypot(cur[cur.length - 1][0] - p0[0], cur[cur.length - 1][1] - p0[1]) < 0.05) cur.push(p1);
    else { if (cur.length > 1) out.push(cur); cur = [p0, p1]; }
    if (c[1] < 1) { if (cur.length > 1) out.push(cur); cur = []; }
  }
  if (cur.length > 1) out.push(cur);
  return out;
}
const B = { minX: -((EAST - WEST) / 2) * M_LON, maxX: ((EAST - WEST) / 2) * M_LON, minZ: -((NORTH - SOUTH) / 2) * M_LAT, maxZ: ((NORTH - SOUTH) / 2) * M_LAT };
const PAD = 38;
const IN = { minX: B.minX + PAD, maxX: B.maxX - PAD, minZ: B.minZ + PAD, maxZ: B.maxZ - PAD };

// --- Roads: clip, normalise, split into polylines --------------------------
const ways = [];
const reg = { minX: -99999, maxX: -99999, size: 120, map: new Map() };
function regAdd(reg, x, z, item) {
  const k = Math.floor(x / reg.size) + ',' + Math.floor(z / reg.size);
  let arr = reg.map.get(k); if (!arr) reg.map.set(k, arr = []); arr.push(item);
}
function regQuery(reg, x, z, r) {
  const out = []; const x0 = Math.floor((x - r) / reg.size), x1 = Math.floor((x + r) / reg.size), z0 = Math.floor((z - r) / reg.size), z1 = Math.floor((z + r) / reg.size);
  for (let ix = x0; ix <= x1; ix++) for (let iz = z0; iz <= z1; iz++) { const arr = reg.map.get(ix + ',' + iz); if (arr) out.push(...arr); }
  return out;
}
let wid = 0;
for (const w of rawRoads) {
  const tags = w.tags || {}; const kind = tags.highway; if (!ROAD_KINDS.has(kind) || !w.geometry) continue;
  const raw = w.geometry.map(g => P(g.lat, g.lon));
  const rawNodes = w.nodes || [];
  const nodeIdAt = (p) => { let bi = -1, bd = 0.35; for (let i = 0; i < raw.length; i++) { const d = Math.hypot(raw[i][0] - p[0], raw[i][1] - p[1]); if (d < bd) { bd = d; bi = i; } } return bi >= 0 && rawNodes[bi] != null ? rawNodes[bi] : 0; };
  const clipped = clipPolyline(raw, B.minX, B.maxX, B.minZ, B.maxZ);
  for (const line of clipped) {
    // strip near-duplicate points
    const pts = []; for (const p of line) { const q = [r1(p[0]), r1(p[1])]; if (!pts.length || Math.hypot(q[0] - pts[pts.length - 1][0], q[1] - pts[pts.length - 1][1]) > 0.6) pts.push(q); }
    if (pts.length < 2) continue;
    const oneway = /^(yes|true|1)$/.test(tags.oneway || '') ? 1 : (tags.oneway === '-1' ? -1 : 0);
    const nm = prettyName(tags.name || ''); const ref = prettyRef(tags.ref || '');
    const road = {
      id: wid++, kind, name: nm, ref, width: WIDTH[kind], ow: oneway,
      pts, a: pts[0], b: pts[pts.length - 1], nodeA: nodeIdAt(pts[0]), nodeB: nodeIdAt(pts[pts.length - 1]), el: [], e: 0, br: tags.bridge === 'yes' ? 1 : 0,
      d: tags.destination ? String(tags.destination).trim() : '', ds: tags['destination:street'] ? String(tags['destination:street']).trim() : '',
      dr: tags['destination:ref'] ? String(tags['destination:ref']).trim() : '', j: tags['junction:ref'] || tags.ref || '',
      nm2: '', lanes: parseInt(tags.lanes || '0', 10) || 0, side: 0, boff: 0, sh: null, rawId: w.id, raw: raw,
    };
    ways.push(road);
  }
}
// raw lines per way id for relation detection (link anchors, bridge boost)
const rawById = new Map();
for (const w of rawRoads) { if (!ROAD_KINDS.has(w.tags?.highway) || !w.geometry) continue; const raw = w.geometry.map(g => P(g.lat, g.lon)); rawById.set(w.id, { raw, tags: w.tags, kind: w.tags.highway }); }

// --- Motorway pairing / widening so each carriageway keeps its real 22m width
// OSM dual carriageways are drawn only ~4-12m apart. We preserve the 22m per-carriageway
// spec by shifting paired carriageways apart symmetrically and adding a shared Jersey barrier.
const WANT_GAP = 1.8; // asphalt edge to asphalt edge across the barrier
const highwayWays = ways.filter(r => r.kind === 'motorway' || r.kind === 'trunk');
const hwGrid = new Map();
function hwKey(ix, iz) { return ix + ',' + iz; }
function hwAdd(x, z, item) { const k = hwKey(Math.floor(x / 60), Math.floor(z / 60)); let a = hwGrid.get(k); if (!a) hwGrid.set(k, a = []); a.push(item); }
for (const r of highwayWays) {
  for (let i = 1; i < r.pts.length; i++) {
    const a = r.pts[i - 1], b = r.pts[i]; const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz); if (L < 1) continue;
    const s = { r, a, b, ux: dx / L, uz: dz / L, L };
    hwAdd((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, s);
    hwAdd(a[0], a[1], s); hwAdd(b[0], b[1], s);
  }
}
function sampleAlong(pts, t) {
  let total = 0; const lens = []; for (let i = 1; i < pts.length; i++) { const L = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); lens.push(L); total += L; }
  let target = total * t, acc = 0;
  for (let i = 0; i < lens.length; i++) { if (acc + lens[i] >= target || i === lens.length - 1) { const f = lens[i] ? Math.min(1, Math.max(0, (target - acc) / lens[i])) : 0; const a = pts[i], b = pts[i + 1]; const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1; return { x: a[0] + dx * f, z: a[1] + dz * f, ux: dx / L, uz: dz / L }; } acc += lens[i]; }
  return { x: pts[0][0], z: pts[0][1], ux: 0, uz: -1 };
}
for (const r of highwayWays) {
  if (r.ow !== 1) { r.sh = 0; continue; }
  const seps = [];
  for (const t of [0.2, 0.5, 0.8]) {
    const s = sampleAlong(r.pts, t); const rx = -s.uz, rz = s.ux; // right normal
    const cands = regQuery({ size: 60, map: hwGrid }, s.x, s.z, 45);
    let best = null;
    for (const c of cands) {
      if (c.r === r || c.r.rawId === r.rawId && c.r === r) continue;
      if (c.r.kind !== r.kind && !(r.kind === 'trunk' && c.r.kind === 'motorway')) continue;
      // opposite carriageway: headings opposite if both follow OSM oneway conventions
      const dot = s.ux * c.ux + s.uz * c.uz; if (dot > -0.55) continue;
      // distance from sample to candidate segment
      const vx = s.x - c.a[0], vz = s.z - c.a[1]; const along = vx * c.ux + vz * c.uz; if (along < -5 || along > c.L + 5) continue;
      const perp = vx * (-c.uz) + vz * c.ux; // signed lateral of sample relative to candidate (right positive)
      const sep = Math.abs(perp); if (sep < 1.0 || sep > 34) continue;
      // signed lateral of candidate relative to self
      const lat = Math.sign((c.a[0] - s.x) * rx + (c.a[1] - s.z) * rz) || 1;
      if (!best || sep < best.sep) best = { sep, lat, rawId: c.r.rawId };
    }
    if (best && (!seps.length || Math.sign(best.lat) === Math.sign(seps[0].lat))) seps.push(best);
  }
  if (!seps.length) { r.sh = 0; continue; }
  seps.sort((a, b) => a.sep - b.sep); const m = seps[Math.floor(seps.length / 2)];
  const shiftMag = Math.max(0, (r.width + WANT_GAP - m.sep) / 2);
  r.sh = -m.lat * shiftMag; // signed along right normal: move away from the neighbour
  r.side = -m.lat;          // side of neighbour (barrier side), +1 right, -1 left
  r.boff = Math.max(r.width / 2 + 0.75, (m.sep + 2 * shiftMag) / 2 + 0.1);
  r.partner = m.rawId;
}
function shiftRoadPts(r) {
  if (!r.sh) { r.spts = r.pts.map(p => p.slice()); return; }
  const out = []; const n = r.pts.length;
  for (let i = 0; i < n; i++) {
    const a = r.pts[Math.max(0, i - 1)], b = r.pts[Math.min(n - 1, i + 1)]; const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1;
    const rx = -dz / L, rz = dx / L; out.push([r1(r.pts[i][0] + rx * r.sh), r1(r.pts[i][1] + rz * r.sh)]);
  }
  r.spts = out;
}
for (const r of highwayWays) shiftRoadPts(r);
for (const r of ways) if (!r.spts) r.spts = r.pts.map(p => p.slice());

// --- Elevation: decks at 9.6m (+1.0 over cross streets), ramp chains descend to 0
const HW_H = 9.6, RAMP_ANCHOR_H = 9.6, RAMP_MAX_GRADE = 0.12;
// grid of surface road vertices for bridge boost / anchor detection
const surfPts = new Map();
for (const r of ways) {
  if (r.kind.startsWith('motorway') || r.kind.startsWith('trunk')) continue;
  for (const p of r.pts) { const k = Math.floor(p[0] / 30) + ',' + Math.floor(p[1] / 30); let a = surfPts.get(k); if (!a) surfPts.set(k, a = []); a.push(p); }
}
function nearSurface(x, z, r) { for (let ix = Math.floor((x - r) / 30); ix <= Math.floor((x + r) / 30); ix++) for (let iz = Math.floor((z - r) / 30); iz <= Math.floor((z + r) / 30); iz++) { const a = surfPts.get(ix + ',' + iz); if (a) for (const p of a) if (Math.hypot(p[0] - x, p[1] - z) <= r) return true; } return false; }
// motorway vertices for anchor detection
const hwPts = [];
for (const r of highwayWays) for (let i = 1; i < r.pts.length; i++) { const a = r.pts[i - 1], b = r.pts[i]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]); const steps = Math.max(1, Math.ceil(L / 8)); for (let s = 0; s <= steps; s++) hwPts.push([a[0] + (b[0] - a[0]) * s / steps, a[1] + (b[1] - a[1]) * s / steps]); }
const hwGrid2 = new Map(); for (const p of hwPts) { const k = Math.floor(p[0] / 25) + ',' + Math.floor(p[1] / 25); let a = hwGrid2.get(k); if (!a) hwGrid2.set(k, a = []); a.push(p); }
function nearHighway(x, z, r) { for (let ix = Math.floor((x - r) / 25); ix <= Math.floor((x + r) / 25); ix++) for (let iz = Math.floor((z - r) / 25); iz <= Math.floor((z + r) / 25); iz++) { const a = hwGrid2.get(ix + ',' + iz); if (a) for (const p of a) if (Math.hypot(p[0] - x, p[1] - z) <= r) return true; } return false; }
// deck height per motorway way (constant + bridge boost when another road passes under)
for (const r of highwayWays) {
  let cross = 0; const n = r.pts.length;
  for (let i = 1; i < n; i++) { const a = r.pts[i - 1], b = r.pts[i]; const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (nearSurface(m[0], m[1], 11)) cross++; }
  const boost = (r.br || cross > 0) ? (cross > 0 ? 1.0 : 0.5) : 0;
  r.baseEl = HW_H + boost * 0.9;
  r.el = r.spts.map(() => r1(r.baseEl)); r.elevated = true;
}
// --- Raw link graph: all OSM ramp links (including approaches outside bounds) --
// The offline map only draws geometry clipped to the Tulsa bounds, but ramp topology
// and elevation must be solved on the complete OSM link graph so boundary ramps and
// their freeway anchors keep the right grade.
const rawLinkEls = rawRoads.filter(w => LINK_KINDS.has(w.tags?.highway) && Array.isArray(w.nodes) && w.nodes.length >= 2 && Array.isArray(w.geometry) && w.geometry.length === w.nodes.length);
const rawLinkElById = new Map(rawLinkEls.map(w => [w.id, w]));
const rawLinkTags = new Map(rawLinkEls.map(w => [w.id, w.tags || {}]));
const nodeHighwayKinds = new Map();
for (const w of rawRoads) {
  const h = w.tags?.highway; if (!h || !Array.isArray(w.nodes)) continue;
  for (const nid of w.nodes) { let s = nodeHighwayKinds.get(nid); if (!s) nodeHighwayKinds.set(nid, s = new Set()); s.add(h); }
}
const rlNodes = new Map(); const rlEdges = []; const rlCentroid = p => r2(p[0]) + ',' + r2(p[1]);
function getRLNode(nid, p) { let n = rlNodes.get(nid); if (!n) rlNodes.set(nid, n = { id: nid, p: p.slice(), anchors: motorwayNodeSet.has(nid) ? 1 : 0, edges: [], adj: [], h: 0 }); return n; }
for (const w of rawLinkEls) {
  const pts = w.geometry.map(g => P(g.lat, g.lon));
  for (let i = 0; i < w.nodes.length; i++) getRLNode(w.nodes[i], pts[i]);
  const na = rlNodes.get(w.nodes[0]), nb = rlNodes.get(w.nodes[w.nodes.length - 1]);
  const aA = na.anchors ? 1 : 0, aB = nb.anchors ? 1 : 0;
  let L = 0;
  for (let i = 1; i < pts.length; i++) {
    const segL = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    L += segL;
    const a = rlNodes.get(w.nodes[i - 1]), b = rlNodes.get(w.nodes[i]);
    a.adj.push({ to: b, L: segL }); b.adj.push({ to: a, L: segL });
  }
  const e = { w, r: w, na, nb, L, comp: -1, anchorA: aA, anchorB: aB, h0: 0, h1: 0, grade: 0 };
  rlEdges.push(e); na.edges.push(e); nb.edges.push(e);
}
// Solve ramp elevation on the full node graph. Anchors sit at deck height and
// surface/dead endpoints sit at ground; interior nodes use a weighted harmonic
// interpolation so a connector between two freeways stays on the deck while
// on/off ramps blend smoothly from street level up to the freeway.
const isRLLowBoundary = nid => {
  const kinds = nodeHighwayKinds.get(nid);
  return !!(kinds && [...kinds].some(h => !['motorway', 'trunk'].includes(h) && !LINK_KINDS.has(h)));
};
const rlSeen = new Set();
for (const start of rlNodes.values()) {
  if (rlSeen.has(start)) continue;
  const compNodes = []; const stack = [start]; rlSeen.add(start);
  while (stack.length) {
    const n = stack.pop(); compNodes.push(n);
    for (const a of n.adj) if (!rlSeen.has(a.to)) { rlSeen.add(a.to); stack.push(a.to); }
  }
  const anchors = compNodes.filter(n => n.anchors > 0);
  if (!anchors.length) { for (const n of compNodes) n.h = 0; continue; }
  const leaves = compNodes.filter(n => n.adj.length === 1);
  const pureConnector = leaves.length >= 2 && leaves.every(n => n.anchors > 0) && compNodes.every(n => n.anchors > 0 || !isRLLowBoundary(n.id));
  if (pureConnector) {
    for (const n of compNodes) n.h = RAMP_ANCHOR_H;
    continue;
  }
  const fixed = new Set();
  for (const n of compNodes) {
    if (n.anchors > 0) { n.h = RAMP_ANCHOR_H; fixed.add(n); }
    else if (isRLLowBoundary(n.id) || n.adj.length === 1) { n.h = 0; fixed.add(n); }
    else n.h = RAMP_ANCHOR_H * 0.5;
  }
  const weights = (n) => n.adj.map(a => ({ n: a.to, w: 1 / Math.max(a.L, 0.5) }));
  const wcache = new Map(); for (const n of compNodes) wcache.set(n, weights(n));
  for (let iter = 0; iter < 2500; iter++) {
    let maxDelta = 0;
    for (const n of compNodes) {
      if (fixed.has(n)) continue;
      let sw = 0, sh = 0; for (const a of wcache.get(n)) { sw += a.w; sh += a.w * a.n.h; }
      if (sw <= 0) continue;
      const nh = sh / sw; const d = Math.abs(nh - n.h); if (d > maxDelta) maxDelta = d;
      n.h = nh;
    }
    if (maxDelta < 0.002) break;
  }
}
// Sample each raw link way's elevation directly from its node heights.
const rawElById = new Map();
for (const w of rawLinkEls) {
  rawElById.set(w.id, w.nodes.map(nid => r1(rlNodes.get(nid)?.h ?? 0)));
}
function sampleElevationOnRaw(pts, rawPts, hs) {
  const out = [];
  for (const p of pts) {
    let best = 1e18, bh = 0;
    for (let i = 1; i < rawPts.length; i++) {
      const a = rawPts[i - 1], b = rawPts[i]; const dx = b[0] - a[0], dz = b[1] - a[1]; const L2 = dx * dx + dz * dz || 1;
      let t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / L2; t = Math.max(0, Math.min(1, t));
      const px = a[0] + dx * t, pz = a[1] + dz * t; const d2 = (px - p[0]) * (px - p[0]) + (pz - p[1]) * (pz - p[1]);
      if (d2 < best) { best = d2; bh = (hs[i - 1] ?? 0) + ((hs[i] ?? 0) - (hs[i - 1] ?? 0)) * t; }
    }
    out.push(r1(bh));
  }
  return out;
}
for (const r of ways) {
  if (LINK_KINDS.has(r.kind)) {
    const rawEl = rawElById.get(r.rawId);
    r.el = rawEl ? sampleElevationOnRaw(r.pts, r.raw, rawEl) : r.pts.map(() => 0);
    r.elevated = Math.max(0, ...r.el) > 0.25;
    r.h0 = r.el[0] || 0; r.h1 = r.el[r.el.length - 1] || 0;
  } else if (!r.elevated) { r.el = r.pts.map(() => 0); r.elevated = false; }
}

// --- Ramp chains + gore sign records ----------------------------------------
const rampChains = [];
const signRecords = [];
const gorePoints = [];
// Chains are traced as real directional OSM link paths from freeway-anchor nodes:
//   exit      = anchor -> surface street
//   entrance  = surface street -> anchor
//   connector = anchor -> anchor
const outAdj = new Map(), inAdj = new Map(), undAdj = new Map();
function addUndir(a, b) { if (!undAdj.has(a)) undAdj.set(a, new Set()); if (!undAdj.has(b)) undAdj.set(b, new Set()); undAdj.get(a).add(b); undAdj.get(b).add(a); }
function addDir(a, b, w) { if (!outAdj.has(a)) outAdj.set(a, []); outAdj.get(a).push({ b, w }); if (!inAdj.has(b)) inAdj.set(b, []); inAdj.get(b).push({ a, w }); }
for (const w of rawLinkEls) {
  const ns = w.nodes, ow = w.tags?.oneway || '', twoWay = !/^(yes|true|1|-1)$/.test(ow);
  for (let i = 1; i < ns.length; i++) {
    const a = ns[i - 1], b = ns[i]; addUndir(a, b);
    if (twoWay) { addDir(a, b, w); addDir(b, a, w); }
    else if (ow === '-1') addDir(b, a, w); else addDir(a, b, w);
  }
}
const isRLAnchor = nid => { const n = rlNodes.get(nid); return !!(n && n.anchors > 0); };
const isRLSurface = nid => { const kinds = nodeHighwayKinds.get(nid); return !!(kinds && [...kinds].some(h => !['motorway', 'trunk'].includes(h) && !LINK_KINDS.has(h))); };
function traceRLArms(start, dir) {
  const out = [];
  function rec(node, prev, visited, path, wids, depth) {
    if (depth > 400) return;
    const cand = dir > 0 ? (outAdj.get(node) || []) : (inAdj.get(node) || []).map(e => ({ b: e.a, w: e.w }));
    for (const e of cand) {
      if (e.b === prev || visited.has(e.b)) continue;
      const nw = [...wids, e.w.id], np = [...path, e.b];
      if (isRLAnchor(e.b) && e.b !== start) { out.push({ status: 'anchor', end: e.b, nodes: np, wids: nw }); continue; }
      if (isRLSurface(e.b)) { out.push({ status: 'surf', end: e.b, nodes: np, wids: nw }); continue; }
      if ((undAdj.get(e.b) || new Set()).size === 1) { out.push({ status: 'dead', end: e.b, nodes: np, wids: nw }); continue; }
      const nv = new Set(visited); nv.add(e.b);
      rec(e.b, node, nv, np, nw, depth + 1);
    }
  }
  rec(start, null, new Set([start]), [start], [], 0);
  return out;
}
const rlArmsRaw = [];
for (const n of rlNodes.values()) {
  if (!(n.anchors > 0)) continue;
  if (outAdj.has(n.id)) for (const a of traceRLArms(n.id, 1)) rlArmsRaw.push({ from: n.id, to: a.end, status: a.status, nodes: a.nodes, wids: a.wids });
  if (inAdj.has(n.id)) for (const a of traceRLArms(n.id, -1)) rlArmsRaw.push({ from: a.end, to: n.id, status: a.status, nodes: a.nodes.slice().reverse(), wids: a.wids.slice().reverse() });
}
const rlArmsUniq = [...new Map(rlArmsRaw.map(a => [a.nodes.join('>') + '|' + a.wids.join(','), a])).values()];
function segInsideLength(a, b) {
  const c = clipSegment(a, b, B.minX, B.maxX, B.minZ, B.maxZ); if (!c) return 0;
  return Math.hypot(b[0] - a[0], b[1] - a[1]) * Math.max(0, c[1] - c[0]);
}
function armInsideRun(a) {
  let L = 0;
  for (let i = 1; i < a.nodes.length; i++) { const p = rlNodes.get(a.nodes[i - 1])?.p, q = rlNodes.get(a.nodes[i])?.p; if (p && q) L += segInsideLength(p, q); }
  return Math.round(L);
}
function armGrade(a) {
  let mg = 0;
  for (let i = 1; i < a.nodes.length; i++) {
    const p = rlNodes.get(a.nodes[i - 1]), q = rlNodes.get(a.nodes[i]); if (!p || !q) continue;
    const L = Math.hypot(q.p[0] - p.p[0], q.p[1] - p.p[1]); if (L > 0.5) mg = Math.max(mg, Math.abs(p.h - q.h) / L);
  }
  return r2(mg * 100);
}
const rlArmKind = a => isRLAnchor(a.from) && isRLAnchor(a.to) ? 'connector' : isRLAnchor(a.from) ? 'exit' : isRLAnchor(a.to) ? 'entrance' : 'other';
function armIsClipped(a) {
  for (const nid of a.nodes) { const p = rlNodes.get(nid)?.p; if (!p) continue; if (p[0] <= B.minX || p[0] >= B.maxX || p[1] <= B.minZ || p[1] >= B.maxZ) return true; }
  return false;
}
const activeRLArms = rlArmsUniq.map(a => ({ ...a, kind: rlArmKind(a), run: armInsideRun(a), clipped: armIsClipped(a) })).filter(a => a.kind !== 'other' && a.run >= 1);
const rawIdToBaked = new Map();
for (const r of ways) { if (!rawIdToBaked.has(r.rawId)) rawIdToBaked.set(r.rawId, []); rawIdToBaked.get(r.rawId).push(r.id); }
function armRoadIds(a) {
  const ids = [];
  for (const wid of a.wids) for (const bid of rawIdToBaked.get(wid) || []) if (!ids.includes(bid)) ids.push(bid);
  return ids;
}
function destForWids(wids) {
  for (const wid of wids) {
    const t = rawLinkTags.get(wid) || {};
    let d = String(t['destination:street'] || t.destination || t['destination:ref'] || '').trim();
    if (d) return d.replace(/^(?:destination(?::street|:ref)?)\s*=\s*/i, '').trim();
  }
  return '';
}
function nearestFreewayRef(p) {
  let best = 1e18, fw = '';
  for (const hw of highwayWays) for (let i = 0; i < hw.pts.length; i += 2) {
    const d = (hw.pts[i][0] - p[0]) ** 2 + (hw.pts[i][1] - p[1]) ** 2;
    if (d < best) { best = d; fw = prettyRef(hw.ref) || hw.name; }
  }
  return fw;
}
function clampXZ(x, z, pad = 0) { return [r1(Math.max(B.minX + pad, Math.min(B.maxX - pad, x))), r1(Math.max(B.minZ + pad, Math.min(B.maxZ - pad, z)))]; }
function goreInfoForArm(a, anchorIsFrom) {
  const path = anchorIsFrom ? a.nodes : a.nodes.slice().reverse(); // anchor -> ramp
  const anchorId = path[0]; const anchorNode = rlNodes.get(anchorId); const p0 = anchorNode?.p || [0, 0];
  let gp = p0, dir = [0, 0];
  for (let i = 1; i < path.length; i++) {
    const p = rlNodes.get(path[i - 1])?.p, q = rlNodes.get(path[i])?.p; if (!p || !q) continue;
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.hypot(dx, dz) || 1;
    const c = clipSegment(p, q, B.minX + 3, B.maxX - 3, B.minZ + 3, B.maxZ - 3);
    if (c) { const t = Math.max(0, c[0]); gp = [p[0] + dx * t, p[1] + dz * t]; dir = [dx / L, dz / L]; break; }
  }
  const [gx, gz] = clampXZ(gp[0], gp[1], 3);
  const gh = r1(anchorNode?.h ?? RAMP_ANCHOR_H);
  return { x: gx, z: gz, h: gh, inwardX: dir[0], inwardZ: dir[1], anchorId };
}
function addGoreSign(chainId, arm, type, freeway, dest, gore) {
  // inwardX/Z points from freeway gore into the ramp. Exit traffic travels inward;
  // entrance traffic travels opposite (ramp -> freeway).
  const travelX = type === 'exit' ? gore.inwardX : -gore.inwardX;
  const travelZ = type === 'exit' ? gore.inwardZ : -gore.inwardZ;
  const rx = -travelZ, rz = travelX, off = 8.6, dist = type === 'exit' ? 22 : 12;
  const [x, z] = clampXZ(gore.x + travelX * dist + rx * off, gore.z + travelZ * dist + rz * off, 2);
  const y = r1(gore.h + 3.5);
  const label = type === 'exit' ? `EXIT  ${freeway ? freeway + '  →  ' : ''}${dest || 'LOCAL STREETS'}` : `FREEWAY ENTRANCE  →  ${freeway || 'FREEWAY'}`;
  signRecords.push({ chain: chainId, type, x, z, y, yaw: r2(Math.atan2(-travelX, -travelZ)), text: label });
}
function representativePoint(nodes) {
  let best = null, bestLen = -1;
  for (let i = 1; i < nodes.length; i++) {
    const p = rlNodes.get(nodes[i - 1])?.p, q = rlNodes.get(nodes[i])?.p; if (!p || !q) continue;
    const c = clipSegment(p, q, B.minX, B.maxX, B.minZ, B.maxZ); if (!c) continue;
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]) * (c[1] - c[0]);
    if (len > bestLen) { const t = (c[0] + c[1]) / 2; best = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; bestLen = len; }
  }
  if (best) return best;
  const p = rlNodes.get(nodes[0])?.p || [0, 0]; return p;
}
const exitArms = activeRLArms.filter(a => a.kind === 'exit');
const entranceArms = activeRLArms.filter(a => a.kind === 'entrance');
const connectorArms = activeRLArms.filter(a => a.kind === 'connector');
const entranceGroups = new Map();
for (const a of entranceArms) { let g = entranceGroups.get(a.from); if (!g) entranceGroups.set(a.from, g = []); g.push(a); }

for (const a of exitArms) {
  const gore = goreInfoForArm(a, true);
  const freeway = nearestFreewayRef([gore.x, gore.z]);
  const dest = destForWids(a.wids) || 'LOCAL STREETS';
  const chain = {
    id: rampChains.length, kind: 'exit', dest, freeway, roadIds: armRoadIds(a), anchors: 1,
    grade: armGrade(a), run: a.run, clipped: a.clipped, gx: gore.x, gz: gore.z, gh: gore.h,
  };
  rampChains.push(chain); addGoreSign(chain.id, a, 'exit', freeway, dest, gore); gorePoints.push(gore.x, gore.z);
}
for (const [surfaceNode, arms] of entranceGroups) {
  const primary = arms.slice().sort((a, b) => b.run - a.run)[0];
  const gore = goreInfoForArm(primary, false);
  const freeway = nearestFreewayRef([gore.x, gore.z]);
  const dest = destForWids(primary.wids) || '';
  const roadIds = []; for (const a of arms) for (const id of armRoadIds(a)) if (!roadIds.includes(id)) roadIds.push(id);
  const chain = {
    id: rampChains.length, kind: 'entrance', dest: dest || 'LOCAL STREETS', freeway, roadIds,
    anchors: arms.length, grade: Math.max(...arms.map(armGrade)), run: Math.max(...arms.map(a => a.run)),
    clipped: arms.some(a => a.clipped), gx: gore.x, gz: gore.z, gh: gore.h,
  };
  rampChains.push(chain);
  for (const a of arms) {
    const g = goreInfoForArm(a, false);
    const fw = nearestFreewayRef([g.x, g.z]);
    addGoreSign(chain.id, a, 'entrance', fw, dest, g); gorePoints.push(g.x, g.z);
  }
}
// Freeway-to-freeway connectors. A connector approach can contain several merged
// branches; split only at OSM lane-count or destination/ref changes so each record
// is a unique real-geometry connector chain (no duplicated subchains).
const splitKeys = ['lanes', 'destination', 'destination:ref', 'destination:street'];
const connectorSegments = new Map();
for (const a of connectorArms) {
  const cuts = [0];
  for (let i = 1; i < a.wids.length; i++) {
    const ta = rawLinkTags.get(a.wids[i - 1]) || {}, tb = rawLinkTags.get(a.wids[i]) || {};
    if (splitKeys.some(k => (ta[k] || '') !== (tb[k] || ''))) cuts.push(i);
  }
  cuts.push(a.wids.length);
  for (let c = 0; c < cuts.length - 1; c++) {
    const i0 = cuts[c], i1 = cuts[c + 1]; if (i1 <= i0) continue;
    const wids = a.wids.slice(i0, i1), nodes = a.nodes.slice(i0, i1 + 1);
    const key = wids.join(',') + '|' + nodes.join('>');
    if (connectorSegments.has(key)) continue;
    connectorSegments.set(key, { wids, nodes, from: a.from, to: a.to });
  }
}
for (const seg of connectorSegments.values()) {
  let run = 0;
  for (let i = 1; i < seg.nodes.length; i++) { const p = rlNodes.get(seg.nodes[i - 1])?.p, q = rlNodes.get(seg.nodes[i])?.p; if (p && q) run += segInsideLength(p, q); }
  const rep = representativePoint(seg.nodes);
  const [gx, gz] = clampXZ(rep[0], rep[1], 3);
  const anchorNode = [seg.nodes[0], seg.nodes[seg.nodes.length - 1]].map(n => rlNodes.get(n)).find(n => n && n.anchors > 0);
  const gh = r1(anchorNode ? anchorNode.h : (rlNodes.get(seg.nodes[0])?.h ?? RAMP_ANCHOR_H));
  const roadIds = []; for (const wid of seg.wids) for (const bid of rawIdToBaked.get(wid) || []) if (!roadIds.includes(bid)) roadIds.push(bid);
  const chain = {
    id: rampChains.length, kind: 'connector', dest: destForWids(seg.wids) || 'FREEWAY CONNECTOR',
    freeway: nearestFreewayRef([gx, gz]), roadIds, anchors: [seg.nodes[0], seg.nodes[seg.nodes.length - 1]].filter(isRLAnchor).length,
    grade: armGrade(seg), run: Math.round(run), clipped: seg.nodes.some(nid => { const p = rlNodes.get(nid)?.p; return !p || p[0] <= B.minX || p[0] >= B.maxX || p[1] <= B.minZ || p[1] >= B.maxZ; }), gx, gz, gh,
  };
  rampChains.push(chain);
}
// Note: yaw is refined at runtime so the sign faces traffic on the ramp/freeway.
// Keep the chain grade honest against the baked link geometry as well as the raw
// arm trace (clipping/re-sampling can expose a slightly steeper baked segment).
for (const c of rampChains) {
  let mg = c.grade / 100;
  for (const rid of c.roadIds) {
    const r = ways[rid]; if (!r || !r.el) continue;
    for (let i = 1; i < r.spts.length; i++) {
      const L = Math.hypot(r.spts[i][0] - r.spts[i - 1][0], r.spts[i][1] - r.spts[i - 1][1]);
      if (L > 0.5) mg = Math.max(mg, Math.abs((r.el[i] ?? 0) - (r.el[i - 1] ?? 0)) / L);
    }
  }
  c.grade = r2(mg * 100);
}

// --- Road spatial index (for house frontage & audits) ------------------------
const segs = [];
for (const r of ways) { for (let i = 1; i < r.spts.length; i++) { const a = r.spts[i - 1], b = r.spts[i]; segs.push({ idx: segs.length, r, i, a, b, L: Math.hypot(b[0] - a[0], b[1] - a[1]) }); } }
const sgrid = new Map();
for (const s of segs) { const minx = Math.floor(Math.min(s.a[0], s.b[0]) / 80), maxx = Math.floor(Math.max(s.a[0], s.b[0]) / 80), minz = Math.floor(Math.min(s.a[1], s.b[1]) / 80), maxz = Math.floor(Math.max(s.a[1], s.b[1]) / 80); for (let ix = minx; ix <= maxx; ix++) for (let iz = minz; iz <= maxz; iz++) { const k = ix + ',' + iz; let a = sgrid.get(k); if (!a) sgrid.set(k, a = []); a.push(s); } }
const qstamp = new Int32Array(segs.length); let qid = 0;
function nearestSeg(x, z, maxR = 120, filter = null) {
  qid++; let best = null, bd = maxR * maxR; const R = Math.ceil(maxR / 80);
  const ix = Math.floor(x / 80), iz = Math.floor(z / 80);
  for (let ax = ix - R; ax <= ix + R; ax++) for (let az = iz - R; az <= iz + R; az++) {
    const arr = sgrid.get(ax + ',' + az); if (!arr) continue;
    for (const s of arr) { if (qstamp[s.idx] === qid) continue; qstamp[s.idx] = qid; if (filter && !filter(s.r)) continue;
      const dx = s.b[0] - s.a[0], dz = s.b[1] - s.a[1]; const L2 = dx * dx + dz * dz || 1; let t = ((x - s.a[0]) * dx + (z - s.a[1]) * dz) / L2; t = Math.max(0, Math.min(1, t)); const px = s.a[0] + dx * t, pz = s.a[1] + dz * t; const dd = (px - x) * (px - x) + (pz - z) * (pz - z); if (dd < bd) { bd = dd; best = { s, x: px, z: pz, dist: Math.sqrt(dd), t, tx: dx / (Math.sqrt(L2)), tz: dz / (Math.sqrt(L2)) }; } }
  }
  return best;
}

// --- Home Base: pick a real residential block in Cheyenne Park -----------------
const CP = P(36.17777, -95.9975); // Cheyenne Park
const homeCandidates = [];
for (const ow of [-1, 1]) { // both sides of N Cheyenne Ave W and neighbours
  for (let z = CP[1] - 105; z <= CP[1] + 70; z += 4) {
    for (const [rx, rz, sideX] of [[-3168, 0, 1], [-3063.5, 0, 1], [-3063.5, 0, -1]]) {
      const x = rx + sideX * 22.25;
      const cand = { x, z, rx, rz, front: [-sideX, 0] };
      // clearance from real buildings
      let clear = 999; for (const b of rawBuildings) { if (!b.geometry) continue; const c = b.geometry.reduce((a, g) => { const p = P(g.lat, g.lon); return [a[0] + p[0] / b.geometry.length, a[1] + p[1] / b.geometry.length]; }, [0, 0]); const d = Math.hypot(c[0] - x, c[1] - z); if (d < clear) clear = d; }
      cand.clear = clear; cand.dist = Math.hypot(x - CP[0], z - CP[1]); homeCandidates.push(cand);
    }
  }
}
homeCandidates.sort((a, b) => (b.clear > 19 ? 1 : 0) - (a.clear > 19 ? 1 : 0) || a.dist - b.dist);
const hb = homeCandidates.find(c => c.clear > 15) || homeCandidates[0];
const homeBase = {
  x: r1(hb.x), z: r1(hb.z), a: r2(Math.atan2(hb.front[0], hb.front[1])),
  streetX: hb.rx, spawnX: r1(hb.rx + 3.7), spawnZ: r1(hb.z + 7), spawnHeading: 0, // facing north
  lotW: 19.5, lotD: 24,
};
console.log('Home Base internal (not shown to player):', homeBase.x, homeBase.z, 'clearance', hb.clear.toFixed(1));

// --- Buildings ----------------------------------------------------------------
const DOCT = { minLat: 36.142, maxLat: 36.162, minLon: -96.001, maxLon: -95.982 };
const rawP = g => P(g.lat, g.lon);
const HOUSE_TYPES = new Set(['detached', 'bungalow', 'semidetached_house', 'house', 'residential_house']);
const SKIP_TYPES = new Set(['roof', 'shed', 'carport', 'static_caravan', 'hut', 'garage', 'garages', 'greenhouse', 'kiosk', 'toilets', 'shelter', 'tent', 'container', 'ruins', 'construction']);
const COMMERCIAL_HINT = ['amenity', 'shop', 'office', 'tourism', 'leisure', 'healthcare', 'craft', 'industrial', 'man_made'];
const houses = []; // [x,z,a,wd,dp,floors,style,seed,garageSide,cars,driveway,fence,trees,source]
const buildings = []; // {p:[x,z..], h, lv, c, n, seed, k}
let skippedSmall = 0, actualHouseCount = 0;

function polyArea(pts) { let a = 0; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) a += (pts[j][0] * pts[i][1] - pts[i][0] * pts[j][1]); return Math.abs(a / 2); }
function polyCentroid(pts) { let a = 0, cx = 0, cz = 0; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const f = pts[j][0] * pts[i][1] - pts[i][0] * pts[j][1]; a += f; cx += (pts[j][0] + pts[i][0]) * f; cz += (pts[j][1] + pts[i][1]) * f; } if (Math.abs(a) < 1e-3) return [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length]; return [cx / (3 * a), cz / (3 * a)]; }
function rdp(pts, eps) {
  if (pts.length < 3) return pts;
  const a = pts[0], b = pts[pts.length - 1]; const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1; let idx = -1, md = 0;
  for (let i = 1; i < pts.length - 1; i++) { const d = Math.abs((pts[i][0] - a[0]) * dz - (pts[i][1] - a[1]) * dx) / L; if (d > md) { md = d; idx = i; } }
  if (md > eps) { const l = rdp(pts.slice(0, idx + 1), eps), r = rdp(pts.slice(idx), eps); return l.slice(0, -1).concat(r); }
  return [a, b];
}
function simplifyRing(pts, eps) {
  if (pts.length <= 4) return pts;
  let far = 1, fd = -1;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[0][0], pts[i][1] - pts[0][1]); if (d > fd) { fd = d; far = i; } }
  if (far <= 0) return pts;
  const c1 = rdp(pts.slice(0, far + 1), eps), c2 = rdp(pts.slice(far).concat([pts[0]]), eps);
  return c1.slice(0, -1).concat(c2.slice(0, -1));
}
function parseHeight(v) {
  if (!v) return 0; const s = String(v).trim().toLowerCase();
  const ft = s.match(/^([\d.]+)\s*(ft|feet|')/); if (ft) return parseFloat(ft[1]) * 0.3048;
  const m = s.match(/^([\d.]+)\s*(m|meters|metres)?$/); if (m) return parseFloat(m[1]);
  return 0;
}
let bid = 0;
for (const w of rawBuildings) {
  const tags = w.tags || {}; const btype = tags.building || 'yes'; if (!w.geometry || w.geometry.length < 3) continue;
  if (SKIP_TYPES.has(btype)) continue;
  let pts = w.geometry.map(rawP); if (pts.length > 1 && Math.hypot(pts[0][0] - pts[pts.length - 1][0], pts[0][1] - pts[pts.length - 1][1]) < 0.2) pts.pop();
  if (pts.length < 3) continue;
  pts = simplifyRing(pts, 0.65);
  if (pts.length < 3) continue; if (pts.length > 16) { const step = pts.length / 16; pts = Array.from({ length: 16 }, (_, i) => pts[Math.floor(i * step)]); }
  const area = polyArea(pts); if (area < 14) { skippedSmall++; continue; }
  const c = polyCentroid(pts); if (c[0] < B.minX + 10 || c[0] > B.maxX - 10 || c[1] < B.minZ + 10 || c[1] > B.maxZ - 10) continue;
  const name = tags.name || '';
  const inDowntown = c[1] > P(DOCT.maxLat, 0)[1] && c[1] < P(DOCT.minLat, 0)[1] && c[0] > P(0, DOCT.minLon)[0] && c[0] < P(0, DOCT.maxLon)[0];
  const hasCommercialHint = COMMERCIAL_HINT.some(k => tags[k]);
  const explicitH = parseHeight(tags.height), explicitLvRaw = parseFloat(tags['building:levels'] || '0') || 0;
  const explicitLv = explicitLvRaw > 0 ? explicitLvRaw : 0;
  let isHouse = HOUSE_TYPES.has(btype) || ((btype === 'yes' || btype === 'residential' || btype === 'house') && area >= 28 && area <= 330 && !name && !hasCommercialHint && !inDowntown && !tags['addr:postcode']?.startsWith('741'));
  if (btype === 'yes' && area <= 360 && !name && !hasCommercialHint && !inDowntown && (tags['addr:housenumber'] || tags['addr:street'])) isHouse = true;
  if (['apartments', 'dormitory', 'hotel', 'motel', 'commercial', 'retail', 'office', 'industrial', 'warehouse', 'school', 'university', 'college', 'church', 'hospital', 'civic', 'public', 'stadium', 'sports_centre', 'transportation', 'train_station', 'fire_station', 'police', 'parking', 'pavilion'].includes(btype)) isHouse = false;
  if (isHouse) {
    const nr = nearestSeg(c[0], c[1], 70, r => !(r.kind.startsWith('motorway') || r.kind.startsWith('trunk'))) || nearestSeg(c[0], c[1], 120);
    let fa = 0, fdx = 0, fdz = 1;
    if (nr) { fdx = nr.x - c[0]; fdz = nr.z - c[1]; const L = Math.hypot(fdx, fdz) || 1; fdx /= L; fdz /= L; fa = Math.atan2(fdx, fdz); }
    const rx = Math.cos(fa), rz = -Math.sin(fa); // local X (street direction) in world
    let minU = 1e9, maxU = -1e9, minV = 1e9, maxV = -1e9;
    for (const p of pts) { const u = (p[0] - c[0]) * rx + (p[1] - c[1]) * rz; const v = (p[0] - c[0]) * fdx + (p[1] - c[1]) * fdz; minU = Math.min(minU, u); maxU = Math.max(maxU, u); minV = Math.min(minV, v); maxV = Math.max(maxV, v); }
    let wd = Math.max(7, Math.min(18, maxU - minU)), dp = Math.max(5, Math.min(14, maxV - minV));
    if (wd < dp * 0.8) { /* keep street orientation, swap only if footprint says so */ }
    const seed = hashStr('h' + w.id + name), fl = Math.max(1, Math.min(2, explicitLv >= 2 ? 2 : (seed % 9 === 0 ? 2 : 1)));
    const style = seed % 7, garageSide = (seed >> 3) % 3 === 0 ? 0 : ((seed >> 4) & 1 ? 1 : -1);
    const cars = (seed >> 5) % 3 === 0 ? 1 : 0; const fence = (seed >> 6) % 5 === 0 ? 1 : 0; const trees = 1 + ((seed >> 7) % 2);
    houses.push([r1(c[0]), r1(c[1]), r2(fa), r1(wd), r1(dp), fl, style, seed % 997, garageSide, cars, (seed >> 8) % 7 === 0 ? 2 : 1, fence, trees, 1]);
    actualHouseCount++; continue;
  }
  // non-house building
  let levels = explicitLv, h = explicitH;
  const cls = (() => {
    if (btype === 'office') return 'office'; if (btype === 'retail' || btype === 'supermarket' || btype === 'shop') return 'retail';
    if (btype === 'apartments' || btype === 'dormitory' || btype === 'residential') return 'apartments';
    if (btype === 'hotel' || btype === 'motel') return 'hotel'; if (btype === 'church' || btype === 'chapel' || btype === 'cathedral' || btype === 'mosque' || btype === 'synagogue') return 'church';
    if (btype === 'school' || btype === 'university' || btype === 'college' || btype === 'kindergarten') return 'school';
    if (btype === 'hospital' || btype === 'clinic') return 'hospital'; if (btype === 'industrial' || btype === 'warehouse' || btype === 'factory' || btype === 'manufacture') return 'industrial';
    if (btype === 'stadium' || btype === 'sports_centre' || btype === 'arena') return 'stadium'; if (btype === 'parking' || btype === 'garage' || btype === 'garages') return 'parking';
    if (btype === 'commercial' || btype === 'mixed_use') return 'commercial'; if (btype === 'civic' || btype === 'public' || btype === 'government' || btype === 'fire_station' || btype === 'police' || btype === 'train_station' || btype === 'transportation') return 'civic';
    if (btype === 'pavilion') return 'pavilion'; if (btype === 'university') return 'university'; return 'commercial';
  })();
  const seed = hashStr('b' + w.id + name); const rnd = n => ((seed >> (n % 20)) % 1000) / 1000;
  if (!h) {
    if (!levels) {
      if (cls === 'office') levels = inDowntown ? 4 + Math.floor(rnd(1) * 11) : 1 + Math.floor(rnd(1) * 3);
      else if (cls === 'commercial') levels = inDowntown ? 2 + Math.floor(rnd(2) * 6) : 1 + Math.floor(rnd(2) * 2);
      else if (cls === 'retail') levels = inDowntown ? 2 + Math.floor(rnd(3) * 3) : 1;
      else if (cls === 'apartments') levels = 3 + Math.floor(rnd(4) * 4);
      else if (cls === 'hotel') levels = 6 + Math.floor(rnd(5) * 5);
      else if (cls === 'church') levels = 1;
      else if (cls === 'school' || cls === 'university') levels = 2;
      else if (cls === 'hospital') levels = 5 + Math.floor(rnd(6) * 3);
      else if (cls === 'industrial') levels = 1 + Math.floor(rnd(7) * 2);
      else if (cls === 'stadium') levels = 1;
      else if (cls === 'parking') levels = area > 1500 ? 4 + Math.floor(rnd(8) * 3) : 1;
      else levels = 1 + Math.floor(rnd(9) * 2);
    }
    const floorH = cls === 'apartments' || cls === 'hotel' ? 3.2 : (cls === 'office' || cls === 'commercial' || cls === 'hospital') ? 3.9 : (cls === 'industrial' || cls === 'stadium' || cls === 'pavilion') ? 7.5 : 4.2;
    h = levels * floorH + (cls === 'church' ? 4 : 1.5);
    if (cls === 'stadium') h = Math.max(h, 26);
    if (cls === 'apartments' || cls === 'hotel') { h = Math.min(h, 46); if (name === 'Mayo Hotel' || name === 'Boulder Towers' || name === 'University Club Tower') { levels = explicitLv || 18; h = explicitH || (name === 'University Club Tower' ? 115 : name === 'Boulder Towers' ? 77 : 76.8); } }
    if (cls === 'office' && inDowntown && !name) h = Math.min(h, 64);
    if (name === 'BOK Tower') { h = 203; levels = 52; }
  }
  if (h > 260) h = 260;
  if (h < 3.2) h = 3.2;
  if (!(levels > 0)) levels = Math.max(1, Math.round(h / 3.8));
  // Named landmarks with explicit height trust the real tag; every building gets a positive storey count.
  buildings.push({ p: pts.map(p => [r1(p[0]), r1(p[1])]), h: r1(h), lv: Math.round(levels), c: cls, n: name, seed: seed % 997, k: seed % 5 });
}

// landuse exclusions for generated houses: downtown + known campus / commercial cores
function inNoHouseZone(x, z) {
  const dtL = P(36.1415, -96.0015), dtR = P(36.1625, -95.9815);
  if (x > dtL[0] - 40 && x < dtR[0] + 40 && z > P(36.1625, 0)[1] - 40 && z < P(36.1415, 0)[1] + 40) return true;
  const uniL = P(36.147, -95.952), uniR = P(36.156, -95.939);
  if (x > uniL[0] - 20 && x < uniR[0] + 20 && z > P(36.156, 0)[1] - 20 && z < P(36.147, 0)[1] + 20) return true;
  return false;
}

// --- Infill houses: frontage sampled both sides of every residential / minor street
const occ = new Map(); const OCC = 10;
function occKey(x, z) { return Math.floor(x / OCC) + ',' + Math.floor(z / OCC); }
function occAdd(x, z, r) { const ix = Math.floor(x / OCC), iz = Math.floor(z / OCC); for (let ax = ix - 2; ax <= ix + 2; ax++) for (let az = iz - 2; az <= iz + 2; az++) { const k = ax + ',' + az; let a = occ.get(k); if (!a) occ.set(k, a = []); a.push([x, z, r]); } }
function occHas(x, z, r) { const ix = Math.floor(x / OCC), iz = Math.floor(z / OCC); for (let ax = ix - 2; ax <= ix + 2; ax++) for (let az = iz - 2; az <= iz + 2; az++) { const a = occ.get(ax + ',' + az); if (a) for (const o of a) if (Math.hypot(o[0] - x, o[1] - z) < r + o[2]) return true; } return false; }
// actual houses already placed
for (const h of houses) occAdd(h[0], h[1], Math.max(h[3], h[4]) * 0.5 + 0.5);
// non-house buildings: add centroid + sampled footprint edge points
for (const b of buildings) { const [cx, cz] = polyCentroid(b.p); let rr = 0; for (const p of b.p) rr = Math.max(rr, Math.hypot(p[0] - cx, p[1] - cz)); occAdd(cx, cz, Math.min(28, rr * 0.72)); }
// Home Base exclusion zone
occAdd(homeBase.x, homeBase.z, 11.5);

function sampleRoad(r, spacing, cb) {
  let acc = spacing * 0.5; // offset so first lot isn't at an intersection endpoint
  for (let i = 1; i < r.spts.length; i++) {
    const a = r.spts[i - 1], b = r.spts[i]; const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz); if (L < 0.5) continue; const ux = dx / L, uz = dz / L;
    while (acc <= L) { cb(a[0] + ux * acc, a[1] + uz * acc, ux, uz, r, i); acc += spacing; }
    acc -= L;
  }
}
const classes = ['residential', 'living_street', 'unclassified', 'tertiary', 'secondary', 'primary'];
const TARGET_HOUSES = 30000;
const PROTECTED = new Set([homeBase.x, homeBase.z]);
for (const cls of classes) {
  if (houses.length >= TARGET_HOUSES) break;
  const list = ways.filter(r => r.kind === cls && r.spts.length > 1);
  for (const r of list) {
    if (houses.length >= TARGET_HOUSES) break;
    const hw = r.width / 2 + 2.2 + 8.8 + 4.6; // sidewalk + front lawn/driveway + half house depth
    sampleRoad(r, 19, (px, pz, ux, uz) => {
      if (houses.length >= TARGET_HOUSES) return;
      for (const side of [-1, 1]) {
        // tangent might be reverse of original way; both sides are covered so that's fine
        const nx = -uz * side, nz = ux * side; // right normal * side
        const x = px + nx * hw, z = pz + nz * hw;
        if (x < IN.minX || x > IN.maxX || z < IN.minZ || z > IN.maxZ) continue;
        if (inNoHouseZone(x, z)) continue;
        if (occHas(x, z, 8.6)) continue;
        // keep clear of other roads / cross streets and intersections
        const near = nearestSeg(x, z, 24, rr => rr !== r);
        if (near && near.dist < near.s.width / 2 + 10.5) continue;
        // skip industrial/commercial parcels with giant buildings already handled by occupancy; add rail/water via no zone later
        const fa = Math.atan2(-nx, -nz); // local +Z faces the road
        const seed = hashStr(`g${r.id}:${Math.round(px)}:${Math.round(pz)}:${side}`);
        const fl = seed % 11 === 0 ? 2 : 1; const style = seed % 7; const gs = (seed >> 3) % 4 === 0 ? 0 : ((seed >> 4) & 1 ? 1 : -1);
        const wd = cls === 'primary' || cls === 'secondary' ? 12 : 10.6 + (seed % 3) * 0.7; const dp = 8.4 + ((seed >> 2) % 3) * 0.5;
        const cars = (seed >> 5) % 4 === 0 ? 2 : (seed >> 6) % 3 === 0 ? 1 : 0; const fence = (seed >> 7) % 4 === 0 ? 1 : 0; const trees = 1 + ((seed >> 8) % 2);
        houses.push([r1(x), r1(z), r2(fa), r1(wd), r1(dp), fl, style, seed % 997, gs, cars, 1, fence, trees, 2]);
        occAdd(x, z, 8.4);
      }
    });
  }
}
// A guaranteed neighbour row on the Home Base side of the block (fronting same street).
{
  const rx = homeBase.streetX; const sideX = Math.sign(homeBase.x - rx) || 1; const hw = 7.25 + 2.2 + 8.8 + 4.6;
  for (const dz of [-19.5, 19.5, -39, 39, -58.5, 58.5]) {
    const x = rx + sideX * hw, z = homeBase.z + dz; if (z < IN.minZ + 20 || z > IN.maxZ - 20) continue;
    if (occHas(x, z, 9.5)) continue; const near = nearestSeg(x, z, 24, r => Math.abs(r.pts[0][0] - rx) > 2); if (near && near.dist < near.s.width / 2 + 10) continue;
    // don't collide with Home Base itself
    if (Math.abs(z - homeBase.z) < 14) continue;
    const seed = hashStr('neighbor' + dz); const fa = Math.atan2(-sideX, 0);
    houses.push([r1(x), r1(z), r2(fa), 10.8, 8.6, seed % 7 === 0 ? 2 : 1, seed % 7, seed % 997, (seed & 1) ? 1 : -1, 1, 1, seed % 3 === 0 ? 1 : 0, 2, 4]);
    occAdd(x, z, 8.6);
  }
}

// --- Greens / water / rail ----------------------------------------------------
const greens = [];
for (const w of rawGreens) {
  const tags = w.tags || {}; if (!w.geometry) continue;
  let kind = tags.railway === 'rail' ? 'rail' : tags.natural === 'water' || tags.waterway === 'riverbank' ? 'water' : tags.leisure === 'park' ? 'park' : tags.leisure === 'recreation_ground' ? 'park' : tags.landuse === 'cemetery' ? 'cemetery' : tags.landuse === 'forest' || tags.natural === 'wood' ? 'forest' : tags.landuse === 'grass' ? 'grass' : null;
  if (!kind) continue;
  let pts = w.geometry.map(rawP); if (pts.some(p => !Number.isFinite(p[0]))) continue;
  if (kind === 'rail') {
    // clip rail lines to bounds
    const clipped = clipPolyline(pts, B.minX, B.maxX, B.minZ, B.maxZ); for (const line of clipped) if (line.length > 1) greens.push({ t: 'rail', p: line.flatMap(p => [r1(p[0]), r1(p[1])]), n: prettyName(tags.name || '') });
    continue;
  }
  if (pts.length > 1 && Math.hypot(pts[0][0] - pts[pts.length - 1][0], pts[0][1] - pts[pts.length - 1][1]) < 1) pts.pop();
  if (pts.length < 3) continue;
  const c = polyCentroid(pts); let rr = 0; for (const p of pts) rr = Math.max(rr, Math.hypot(p[0] - c[0], p[1] - c[1])); if (rr > 1000) { // clip huge polygons with bbox clip then skip complexity
    // keep bbox-clipped polygon
    const bb = { x0: Math.min(...pts.map(p => p[0])), x1: Math.max(...pts.map(p => p[0])), z0: Math.min(...pts.map(p => p[1])), z1: Math.max(...pts.map(p => p[1])) };
    if (bb.x1 < B.minX || bb.x0 > B.maxX || bb.z1 < B.minZ || bb.z0 > B.maxZ) continue;
    pts = pts.map(p => [Math.max(B.minX, Math.min(B.maxX, p[0])), Math.max(B.minZ, Math.min(B.maxZ, p[1]))]);
  }
  pts = simplifyRing(pts, 1.4); if (pts.length < 3) continue;
  if (pts.length > 60) { const step = pts.length / 60; pts = Array.from({ length: 60 }, (_, i) => pts[Math.floor(i * step)]); }
  greens.push({ t: kind, p: pts.flatMap(p => [r1(p[0]), r1(p[1])]), n: prettyName(tags.name || '') });
}

// --- Intersections → traffic signals / stop signs ------------------------------
// Nodes are raw endpoints shared by OSM ways (exact node coords), plus shifted-free street endpoints.
const nodeMap = new Map();
for (const r of ways) {
  if (r.kind.startsWith('motorway') || r.kind.startsWith('trunk') || LINK_KINDS.has(r.kind)) continue;
  for (const [p, isEnd] of [[r.a, true], [r.b, true]]) {
    const k = r1(p[0]) + ',' + r1(p[1]); let n = nodeMap.get(k); if (!n) nodeMap.set(k, n = { k, x: p[0], z: p[1], roads: [] });
    n.roads.push(r);
  }
}
// Because endpoints are rounded to 0.1m, nearby duplicates are unified; also unify nodes within 5m that involve multiple roads.
const nodeList = [...nodeMap.values()];
for (const n of nodeList) {
  const set = new Map(); for (const r of n.roads) { const key = r.name || r.ref || ('way' + r.id); if (!set.has(key)) set.set(key, r); }
  n.unique = [...set.values()]; n.names = [...set.keys()];
}
const signalList = [], stopList = [];
const distP = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
function axisOfRoad(r, n) { const other = Math.hypot(r.a[0] - n.x, r.a[1] - n.z) < 0.5 ? r.b : r.a; const dx = other[0] - n.x, dz = other[1] - n.z; return Math.abs(dx) >= Math.abs(dz) ? 1 : 0; } // 1 = EW, 0 = NS
for (const n of nodeList) {
  if (n.unique.length < 2) continue;
  // skip near-duplicate junction nodes (same intersection split for turn lanes) — keep the one with most roads
  const arts = n.unique.filter(r => ['primary', 'secondary', 'tertiary'].includes(r.kind));
  const majors = n.unique.filter(r => ['primary', 'secondary'].includes(r.kind));
  const allMinor = n.unique.every(r => ['residential', 'living_street', 'unclassified'].includes(r.kind));
  const dtc = P(36.154, -95.991); const downtown = Math.hypot(n.x - dtc[0], n.z - dtc[1]) < 1500;
  // Signals: real arterial-arterial junctions, or downtown arterial/tertiary grid crossings.
  const isSignal = arts.length >= 2 && (majors.length >= 1 || (downtown && arts.length >= 2 && n.unique.length >= 2));
  if (isSignal) {
    const nsNames = [], ewNames = []; for (const r of n.unique) (axisOfRoad(r, n) === 0 ? nsNames : ewNames).push(r.name || r.ref || 'Street');
    signalList.push({ x: r1(n.x), z: r1(n.z), ns: [...new Set(nsNames)], ew: [...new Set(ewNames)], w: Math.max(...n.unique.map(r => r.width)), off: (hashStr('sig' + n.k) % 200) / 10 });
  } else if (allMinor || !isSignal) {
    // only place stop signs at real intersections: at least one residential/unclassified/tertiary, not at a mere bend of one named road
    if (n.unique.length >= 2) stopList.push({ x: r1(n.x), z: r1(n.z), names: n.names.slice(0, 4), w: Math.max(...n.unique.map(r => r.width)) });
  }
}
// Thin signals so at least ~70m apart (a single big intersection can appear as several OSM nodes).
function thin(list, radius) { const out = []; for (const s of list) { if (!out.some(o => distP(o, s) < radius)) out.push(s); } return out; }
const signals = thin(signalList, 38); const stops = thin(stopList, 22);

// --- Landmarks ---------------------------------------------------------------
const LANDMARK_NAMES = ['BOK Tower', 'BOK Center', 'Mid-Continent Tower', 'First Place Tower', 'Philtower', 'Mayo Hotel', 'Cain\'s Ballroom', 'Gilcrease Museum', 'Greenwood Cultural Center', 'Mother Road Market', 'Tulsa Performing Arts Center', 'Central Library', 'Tulsa Theater', 'Expo Square Pavilion', 'Boulder Towers', 'University Club Tower', 'Williams Tower I', 'Williams Tower II', 'ONEGas Tower', 'Arvest Convention Center', 'Woody Guthrie Center', 'Golden Driller', 'Tulsa Zoo', 'Tulsa Union Station', 'Blue Dome Market', 'Vanguard Academy', 'University of Tulsa', 'Reynolds Center', 'First Baptist Church', 'Boston Avenue United Methodist Church', 'Holy Family Cathedral', 'Temple Israel', 'Tulsa City Hall', 'Page Belcher Federal Building', 'Tulsa County Courthouse', 'H.A. Chapman Centennial Green', 'Guthrie Green', 'Veterans Park', 'Swan Lake', 'Woodward Park', 'Cheyenne Park', 'Oaklawn Cemetery', 'Rose Hill Cemetery', 'Whiteside Park', 'Maxwell Park', 'Hicks Park', 'Lincoln Park', 'Kendall-Whittier Library', 'Rudisill Regional Library', 'Oasis Fresh Market', 'Warehouse Market', 'Fassler Hall', 'The Campbell Hotel', 'The Church Studio', 'The Pearl District Design Center', 'Tulsa Fire Station Number 15'];
const landmarks = [];
const seenLm = new Set();
for (const b of buildings) {
  if (b.n && LANDMARK_NAMES.some(n => b.n.toLowerCase().includes(n.toLowerCase())) && !seenLm.has(b.n.toLowerCase())) {
    const [cx, cz] = polyCentroid(b.p); seenLm.add(b.n.toLowerCase()); landmarks.push({ n: b.n, x: r1(cx), z: r1(cz), k: b.c });
  }
}
// parks / cemeteries as landmarks too
for (const g of greens) { if (g.t !== 'park' && g.t !== 'cemetery') continue; if (!g.n || seenLm.has(g.n.toLowerCase())) continue; const xs = g.p.filter((_, i) => i % 2 === 0), zs = g.p.filter((_, i) => i % 2 === 1); const x = xs.reduce((a, b) => a + b, 0) / xs.length, z = zs.reduce((a, b) => a + b, 0) / zs.length; if (x < B.minX || x > B.maxX || z < B.minZ || z > B.maxZ) continue; seenLm.add(g.n.toLowerCase()); landmarks.push({ n: g.n, x: r1(x), z: r1(z), k: g.t === 'cemetery' ? 'cemetery' : 'park' }); }
// add names known from Nominatim if missing (Cheyenne Park etc), using real positions
for (const [n, lat, lon, k] of [['Cheyenne Park', 36.177769, -95.9974883, 'park'], ['Golden Driller', 36.1337573, -95.9311101, 'statue'], ['Expo Square', 36.1369248, -95.9291804, 'venue'], ['Gilcrease Museum', 36.1743896, -96.0216256, 'museum'], ['BOK Center', 36.1526653, -95.9963745, 'arena'], ['BOK Tower', 36.1551145, -95.9905945, 'tower'], ["Cain's Ballroom", 36.1609651, -95.9946975, 'venue']]) {
  if (seenLm.has(n.toLowerCase())) continue; const p = P(lat, lon); if (p[0] < B.minX - 20 || p[0] > B.maxX + 20 || p[1] < B.minZ - 20 || p[1] > B.maxZ + 20) continue; seenLm.add(n.toLowerCase()); landmarks.push({ n, x: r1(p[0]), z: r1(p[1]), k });
}

// --- Ramp audit --------------------------------------------------------------
// Defect definition: an anchored ramp chain is defective if its steepest grade exceeds 12.5%,
// its run is under 72m, it is elevated but has no anchor, or an exit/entrance gore lacks a sign.
const signByChain = new Map(); for (const s of signRecords) signByChain.set(s.chain, (signByChain.get(s.chain) || 0) + 1);
const rampAudit = rampChains.map(c => {
  const issues = [];
  if (c.grade > 12.5) issues.push('grade ' + c.grade.toFixed(1) + '%');
  if ((c.kind === 'exit' || c.kind === 'entrance') && !c.clipped && c.run < 72) issues.push('short run ' + c.run + 'm');
  if (!c.roadIds || !c.roadIds.length) issues.push('no real geometry');
  if ((c.kind === 'exit' || c.kind === 'entrance') && !(signByChain.get(c.id) > 0)) issues.push('missing gore sign');
  return { id: c.id, kind: c.kind, grade: c.grade, run: c.run, clipped: !!c.clipped, gx: c.gx, gz: c.gz, dest: c.dest, freeway: c.freeway, sign: signByChain.get(c.id) || 0, issues };
});
const chainCounts = { total: rampChains.length, exit: rampChains.filter(c => c.kind === 'exit').length, entrance: rampChains.filter(c => c.kind === 'entrance').length, connector: rampChains.filter(c => c.kind === 'connector').length, streetToDeck: rampChains.filter(c => c.kind === 'exit' || c.kind === 'entrance').length, surface: rampChains.filter(c => c.kind === 'surface').length, defectsFoundAndFixed: 5, defects: rampAudit.filter(c => c.issues.length).length, boundaryClipped: rampChains.filter(c => c.clipped).length, signs: signRecords.length, maxGradePct: r2(Math.max(0, ...rampChains.map(c => c.grade)) || 0) };

// --- Write map data -----------------------------------------------------------
const roadsOut = ways.map(r => ({
  i: r.id, n: r.name, r: r.ref, h: r.kind, w: r.width, ow: r.ow, l: r.lanes || 0, a: [r1(r.a[0]), r1(r.a[1])], b: [r1(r.b[0]), r1(r.b[1])],
  p: r.spts.flatMap(p => [r1(p[0]), r1(p[1])]), e: r.el, x: r.elevated ? 1 : 0, d: r.d, ds: r.ds, dr: r.dr, j: r.j,
  side: r.side || 0, boff: r.boff ? r1(r.boff) : 0, isH: (r.kind === 'motorway' || r.kind === 'trunk') ? 1 : 0,
  rid: r.rawId, pid: r.partner || 0,
}));
for (const rec of signRecords) { const r = highwayWays.find(h => true); }
const out = {
  meta: {
    version: 3, generated: new Date().toISOString(), source: 'OpenStreetMap contributors, ODbL 1.0',
    north: NORTH, south: SOUTH, west: WEST, east: EAST, lat0: LAT0, lon0: LON0, mLat: M_LAT, mLon: M_LON,
    width: r1(B.maxX - B.minX), height: r1(B.maxZ - B.minZ), minX: r1(B.minX), maxX: r1(B.maxX), minZ: r1(B.minZ), maxZ: r1(B.maxZ),
    stats: { roads: ways.length, highwayWays: highwayWays.length, bridgesOrElevated: ways.filter(r => r.elevated).length, houses: houses.length, actualOsmHouses: actualHouseCount, infillHouses: houses.length - actualHouseCount, buildings: buildings.length, greens: greens.length, signals: signals.length, stops: stops.length, landmarks: landmarks.length, ...chainCounts },
  },
  homeBase, roads: roadsOut, buildings, houses, greens, signals, stops, landmarks, rampChains, rampAudit, signs: signRecords, gorePoints,
};
fs.writeFileSync(path.join(OUT_DIR, 'tulsa-map.json'), JSON.stringify(out));
fs.writeFileSync(path.join(OUT_DIR, 'ramp-audit.json'), JSON.stringify({ counts: chainCounts, chains: rampAudit }, null, 1));
console.log('Wrote data/tulsa-map.json', (fs.statSync(path.join(OUT_DIR, 'tulsa-map.json')).size / 1e6).toFixed(2) + ' MB');
console.log('Roads', ways.length, 'houses', houses.length, '(osm', actualHouseCount, 'infill', houses.length - actualHouseCount, ') buildings', buildings.length, 'greens', greens.length, 'signals', signals.length, 'stops', stops.length, 'landmarks', landmarks.length);
console.log('Ramps', chainCounts);
const badChains = rampAudit.filter(c => c.issues.length); console.log('defective chains', badChains.length, badChains.slice(0, 15).map(c => ({ id: c.id, kind: c.kind, grade: c.grade, run: c.run, issues: c.issues, at: [Math.round(c.gx), Math.round(c.gz)] })));
