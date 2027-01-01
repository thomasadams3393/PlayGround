#!/usr/bin/env node
// Independent runtime validation: loads the actual browser navigation module
// (js/util.js + js/nav.js) against the baked map with a DOM stub, then drives the
// runtime height sampler along real ramp centerlines and across the surface merge.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve('.');
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/tulsa-map.json'), 'utf8'));

const noop = () => {};
const ctxStub = new Proxy({}, {
  get(t, p) {
    if (p in t) return t[p];
    if (p === 'measureText') return () => ({ width: 10 });
    if (p === 'createLinearGradient' || p === 'createRadialGradient') return () => ({ addColorStop: noop });
    return noop;
  },
  set(t, p, v) { t[p] = v; return true; },
});
global.window = global;
global.document = {
  createElement: () => ({ width: 0, height: 0, style: {}, getContext: () => ctxStub }),
};
vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'js/util.js'), 'utf8'), { filename: 'js/util.js' });
vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'js/nav.js'), 'utf8'), { filename: 'js/nav.js' });

const nav = global.SBF.nav.build(map);
const byId = new Map(map.roads.map(r => [r.i, r]));
const failures = [];
const fail = (m) => failures.push(m);
const ok = (cond, m) => { if (!cond) fail(m); };
const chains = map.rampChains || [];

// 1) Every point along every chain road must resolve in the runtime height sampler.
let geometrySamples = 0, geometryFailures = 0;
for (const c of chains) {
  for (const rid of c.roadIds) {
    const r = byId.get(rid); if (!r) { fail(`chain ${c.id} missing road ${rid}`); continue; }
    for (let i = 1; i < r.p.length / 2; i++) {
      const x0 = r.p[(i - 1) * 2], z0 = r.p[(i - 1) * 2 + 1], y0 = r.e[i - 1] ?? 0;
      const x1 = r.p[i * 2], z1 = r.p[i * 2 + 1], y1 = r.e[i] ?? 0;
      const L = Math.hypot(x1 - x0, z1 - z0);
      const steps = Math.max(1, Math.ceil(L / 6));
      for (let s = 0; s <= steps; s++) {
        const t = s / steps, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t, ey = y0 + (y1 - y0) * t;
        const hs = nav.heightSample(x, z, ey);
        geometrySamples++;
        if (!hs || !hs.seg || !hs.onRoad || Math.abs(hs.y - ey) > 0.35) {
          geometryFailures++;
          if (geometryFailures <= 20) fail(`heightSample chain ${c.id} road ${rid} at (${x.toFixed(1)},${z.toFixed(1)}) expected y=${ey.toFixed(2)} got ${hs ? `seg=${!!hs.seg} onRoad=${hs.onRoad} y=${hs.y?.toFixed?.(2)}` : 'null'}`);
        }
      }
    }
  }
}

// 2) Build each chain's road-endpoint graph, then drive the runtime height
// sampler along a real low->high ramp path (or deck->deck for connectors).
function endpointsOfRoad(r) {
  const n = r.p.length / 2;
  return [
    { x: r.p[0], z: r.p[1], y: r.e[0] ?? 0 },
    { x: r.p[(n - 1) * 2], z: r.p[(n - 1) * 2 + 1], y: r.e[n - 1] ?? 0 },
  ];
}
function buildGraph(roads) {
  const nodes = [];
  const findNode = (p) => {
    for (let i = 0; i < nodes.length; i++) {
      if (Math.hypot(nodes[i].x - p.x, nodes[i].z - p.z) <= 6 && Math.abs(nodes[i].y - p.y) <= 1.5) return i;
    }
    nodes.push({ x: p.x, z: p.z, y: p.y, roads: [] });
    return nodes.length - 1;
  };
  const edges = [];
  for (const r of roads) {
    const [a, b] = endpointsOfRoad(r);
    const na = findNode(a), nb = findNode(b);
    let L = 0; for (let i = 2; i < r.p.length; i += 2) L += Math.hypot(r.p[i] - r.p[i - 2], r.p[i + 1] - r.p[i - 1]);
    const e = { a: na, b: nb, r, L };
    edges.push(e); nodes[na].roads.push(e); nodes[nb].roads.push(e);
  }
  return { nodes, edges };
}
function shortestPath(g, start, target) {
  const dist = new Array(g.nodes.length).fill(Infinity), prevN = new Array(g.nodes.length).fill(-1), prevE = new Array(g.nodes.length).fill(null);
  const used = new Array(g.nodes.length).fill(false);
  dist[start] = 0;
  for (let it = 0; it < g.nodes.length; it++) {
    let u = -1, best = Infinity;
    for (let i = 0; i < g.nodes.length; i++) if (!used[i] && dist[i] < best) { best = dist[i]; u = i; }
    if (u < 0) break;
    used[u] = true;
    if (u === target) break;
    for (const e of g.nodes[u].roads) {
      const v = e.a === u ? e.b : e.a;
      if (used[v]) continue;
      const nd = dist[u] + e.L + Math.abs(e.r.e[0] - e.r.e[e.r.e.length - 1]) * 0.1;
      if (nd < dist[v]) { dist[v] = nd; prevN[v] = u; prevE[v] = e; }
    }
  }
  if (!Number.isFinite(dist[target])) return null;
  const edges = []; let cur = target;
  while (cur !== start) { const e = prevE[cur]; if (!e) return null; edges.push({ e, from: prevN[cur], to: cur }); cur = prevN[cur]; }
  edges.reverse();
  return { edges, length: dist[target] };
}
function pathPolyline(g, path) {
  const pts = [];
  for (const step of path.edges) {
    const r = step.e.r; const n = r.p.length / 2;
    const fromNode = g.nodes[step.from], toNode = g.nodes[step.to];
    const da = Math.hypot(r.p[0] - fromNode.x, r.p[1] - fromNode.z);
    const db = Math.hypot(r.p[(n - 1) * 2] - fromNode.x, r.p[(n - 1) * 2 + 1] - fromNode.z);
    const forward = da <= db;
    for (let k = 0; k < n; k++) {
      const idx = forward ? k : n - 1 - k;
      const p = { x: r.p[idx * 2], z: r.p[idx * 2 + 1], y: r.e[idx] ?? 0, ri: r.i };
      const last = pts[pts.length - 1];
      if (last && Math.hypot(last.x - p.x, last.z - p.z) < 0.05) { last.y = p.y; continue; }
      pts.push(p);
    }
    void toNode;
  }
  return pts;
}
function samplePathAt(poly, dist) {
  let acc = 0;
  for (let i = 1; i < poly.length; i++) {
    const a = poly[i - 1], b = poly[i];
    const L = Math.hypot(b.x - a.x, b.z - a.z);
    if (dist <= acc + L || i === poly.length - 1) {
      const t = L > 0 ? Math.max(0, Math.min(1, (dist - acc) / L)) : 0;
      return { x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t, y: a.y + (b.y - a.y) * t };
    }
    acc += L;
  }
  return { ...poly[poly.length - 1] };
}
function polyLength(poly) {
  let L = 0; for (let i = 1; i < poly.length; i++) L += Math.hypot(poly[i].x - poly[i - 1].x, poly[i].z - poly[i - 1].z);
  return L;
}

let simulatedChains = 0, simulatedSteps = 0;
const simStats = { exit: 0, entrance: 0, connector: 0 };
for (const c of chains) {
  if (c.kind !== 'connector' && c.clipped) continue; // edge stub has no complete merge path
  const roads = c.roadIds.map(id => byId.get(id)).filter(Boolean);
  if (!roads.length) { fail(`chain ${c.id} has no roads`); continue; }
  const g = buildGraph(roads);
  let best = null;
  if (c.kind === 'exit' || c.kind === 'entrance') {
    const lows = g.nodes.map((n, i) => ({ n, i })).filter(x => x.n.y <= 1.5);
    const highs = g.nodes.map((n, i) => ({ n, i })).filter(x => x.n.y >= Math.max(...g.nodes.map(nn => nn.y)) - 1.2);
    for (const lo of lows) for (const hi of highs) {
      if (lo.i === hi.i) continue;
      const p = shortestPath(g, lo.i, hi.i);
      if (p && (!best || p.length > best.path.length)) best = { path: p };
    }
  } else {
    let far = null;
    for (let i = 0; i < g.nodes.length; i++) for (let j = i + 1; j < g.nodes.length; j++) {
      if (g.nodes[i].y < 5 || g.nodes[j].y < 5) continue;
      const p = shortestPath(g, i, j);
      if (p && (!far || p.length > far.path.length)) far = { path: p };
    }
    if (!far) {
      for (let i = 0; i < g.nodes.length; i++) for (let j = i + 1; j < g.nodes.length; j++) {
        const p = shortestPath(g, i, j);
        if (p && (!far || p.length > far.path.length)) far = { path: p };
      }
    }
    best = far;
  }
  if (!best || !best.path.edges.length) {
    fail(`runtime drive path missing for chain ${c.id} (${c.kind})`);
    continue;
  }
  const poly = pathPolyline(g, best.path);
  const total = polyLength(poly);
  if (total < 10) { fail(`runtime drive path too short for chain ${c.id}`); continue; }
  let yCur = poly[0].y;
  const stepM = 4; // ~4m per sample is harsher than a 60fps frame at max speed
  let steps = 0, bad = false;
  for (let d = 0; d <= total + 0.01; d += stepM) {
    const s = samplePathAt(poly, Math.min(d, total));
    const hs = nav.heightSample(s.x, s.z, yCur);
    steps++; simulatedSteps++;
    if (!hs || !hs.seg || !hs.onRoad || Math.abs(hs.y - s.y) > 0.55) {
      bad = true;
      if (failures.length < 40) fail(`drive chain ${c.id} (${c.kind}) at ${d.toFixed(0)}/${total.toFixed(0)}m (${s.x.toFixed(1)},${s.z.toFixed(1)}) expected ${s.y.toFixed(2)} got ${hs ? `seg=${!!hs.seg} onRoad=${hs.onRoad} y=${hs.y?.toFixed?.(2)}` : 'null'}`);
      break;
    }
    yCur = hs.y;
  }
  const last = poly[poly.length - 1];
  if (!bad) {
    if (Math.abs(yCur - last.y) > 0.7) fail(`drive chain ${c.id} ended at y=${yCur.toFixed(2)} expected ${last.y.toFixed(2)}`);
    if (c.kind === 'exit' || c.kind === 'entrance') {
      const start = poly[0];
      if (start.y > 1.5 || last.y < 8.0) fail(`drive chain ${c.id} did not span surface->deck (${start.y.toFixed(1)} -> ${last.y.toFixed(1)})`);
    }
  } else continue;
  simulatedChains++; simStats[c.kind]++;
}

const summary = {
  runtimeModule: 'js/nav.js heightSample on baked data/tulsa-map.json',
  geometrySamples,
  geometryFailures,
  simulatedChains,
  simulatedSteps,
  simulatedByKind: simStats,
  failures: failures.length,
};
console.log(JSON.stringify(summary, null, 2));
if (failures.length) {
  for (const f of failures.slice(0, 80)) console.error('FAIL:', f);
  process.exit(1);
}
console.log('RUNTIME RAMP VALIDATION PASSED');
