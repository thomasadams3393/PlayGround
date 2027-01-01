#!/usr/bin/env node
// Independent static validation for the Phase 2 ramp bake. This script reads only
// the baked offline files (it does not import the bake pipeline) and checks the
// 125-chain contract, real link geometry, elevation/slope bounds, gore signs and
// static merge contact with surface streets / freeways.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('.');
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/tulsa-map.json'), 'utf8'));
const audit = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/ramp-audit.json'), 'utf8'));
const failures = [];
const notes = [];
const fail = (msg) => failures.push(msg);
const ok = (cond, msg) => { if (!cond) fail(msg); };

const kinds = ['exit', 'entrance', 'connector'];
const chains = map.rampChains || [];
const byId = new Map(map.roads.map(r => [r.i, r]));
const chainCounts = Object.fromEntries(kinds.map(k => [k, chains.filter(c => c.kind === k).length]));
const expected = { total: 125, exit: 43, entrance: 43, connector: 39, streetToDeck: 86, surface: 0 };

ok(chains.length === expected.total, `chain total ${chains.length} != ${expected.total}`);
for (const k of kinds) ok(chainCounts[k] === expected[k], `${k} chains ${chainCounts[k]} != ${expected[k]}`);
ok(map.meta?.stats?.total === expected.total, `meta total ${map.meta?.stats?.total} != ${expected.total}`);
for (const k of kinds) ok(map.meta?.stats?.[k] === expected[k], `meta ${k} ${map.meta?.stats?.[k]} != ${expected[k]}`);
ok(audit.counts?.total === expected.total, `audit total ${audit.counts?.total} != ${expected.total}`);
for (const k of kinds) ok(audit.counts?.[k] === expected[k], `audit ${k} ${audit.counts?.[k]} != ${expected[k]}`);
ok(audit.chains?.length === chains.length, `audit chain list length ${audit.chains?.length} != ${chains.length}`);

const ids = new Set();
for (let i = 0; i < chains.length; i++) {
  const c = chains[i];
  ok(c.id === i, `chain index ${i} has id ${c.id}`);
  ok(!ids.has(c.id), `duplicate chain id ${c.id}`);
  ids.add(c.id);
  ok(kinds.includes(c.kind), `chain ${c.id} has invalid kind ${c.kind}`);
  ok(Array.isArray(c.roadIds) && c.roadIds.length > 0, `chain ${c.id} has no real geometry`);
  const unique = new Set(c.roadIds);
  ok(unique.size === c.roadIds.length, `chain ${c.id} repeats a road id`);
  ok(Number.isFinite(c.run) && c.run > 0, `chain ${c.id} has non-positive run ${c.run}`);
  ok(Number.isFinite(c.grade) && c.grade >= 0 && c.grade <= 12.5, `chain ${c.id} grade ${c.grade} outside 0..12.5%`);

  let totalLen = 0, maxRoadLen = 0, recGrade = 0;
  for (const rid of c.roadIds) {
    const r = byId.get(rid);
    ok(!!r, `chain ${c.id} references missing road ${rid}`);
    if (!r) continue;
    ok(/_link$/.test(r.h), `chain ${c.id} road ${rid} is not a link (${r.h})`);
    ok(Array.isArray(r.p) && r.p.length >= 4 && r.p.length % 2 === 0, `chain ${c.id} road ${rid} has invalid geometry`);
    ok(Array.isArray(r.e) && r.e.length === r.p.length / 2, `chain ${c.id} road ${rid} elevation length mismatch`);
    let roadLen = 0;
    for (let i = 2; i < r.p.length; i += 2) {
      const L = Math.hypot(r.p[i] - r.p[i - 2], r.p[i + 1] - r.p[i - 1]);
      roadLen += L;
      const j = i / 2;
      const y0 = r.e?.[j - 1], y1 = r.e?.[j];
      ok(Number.isFinite(y0) && Number.isFinite(y1), `chain ${c.id} road ${rid} has non-finite elevation`);
      ok(y0 >= -0.01 && y0 <= 10.6 && y1 >= -0.01 && y1 <= 10.6, `chain ${c.id} road ${rid} elevation out of range`);
      if (L > 0.5) recGrade = Math.max(recGrade, Math.abs(y1 - y0) / L * 100);
    }
    totalLen += roadLen; maxRoadLen = Math.max(maxRoadLen, roadLen);
  }
  ok(totalLen > 0, `chain ${c.id} has zero geometry length`);
  ok(c.run <= totalLen + 2.5, `chain ${c.id} run ${c.run} exceeds geometry ${totalLen.toFixed(1)}`);
  ok(c.run >= Math.max(0, maxRoadLen - 2.5), `chain ${c.id} run ${c.run} shorter than its main road ${maxRoadLen.toFixed(1)}`);
  ok(recGrade <= 12.5, `chain ${c.id} recomputed grade ${recGrade.toFixed(2)} exceeds 12.5%`);
  ok(recGrade <= c.grade + 0.05, `chain ${c.id} stored grade ${c.grade} below recomputed ${recGrade.toFixed(2)}`);

  const a = audit.chains.find(x => x.id === c.id);
  ok(!!a, `audit missing chain ${c.id}`);
  if (a) {
    ok(a.kind === c.kind, `audit chain ${c.id} kind mismatch`);
    ok(Array.isArray(a.issues) && a.issues.length === 0, `audit chain ${c.id} has issues: ${a.issues?.join(', ')}`);
  }
}

// All baked link roads (not just chain-referenced ones) must stay grade-safe.
let linkRoads = 0, linkMaxGrade = 0;
for (const r of map.roads) {
  if (!/_link$/.test(r.h)) continue;
  linkRoads++;
  ok(Array.isArray(r.e) && r.e.length === r.p.length / 2, `link road ${r.i} elevation length mismatch`);
  for (let i = 1; i < r.p.length / 2; i++) {
    const L = Math.hypot(r.p[i * 2] - r.p[(i - 1) * 2], r.p[i * 2 + 1] - r.p[(i - 1) * 2 + 1]);
    const g = L > 0.5 ? Math.abs((r.e[i] ?? 0) - (r.e[i - 1] ?? 0)) / L * 100 : 0;
    if (g > linkMaxGrade) linkMaxGrade = g;
    ok(g <= 12.5, `link road ${r.i} segment grade ${g.toFixed(2)}% exceeds 12.5%`);
    ok((r.e[i] ?? 0) >= -0.01 && (r.e[i] ?? 0) <= 10.6, `link road ${r.i} elevation ${r.e[i]} out of range`);
  }
}
ok(linkRoads > 0, 'no link roads baked');
ok(linkMaxGrade <= 12.5, `global link max grade ${linkMaxGrade.toFixed(2)}% exceeds 12.5%`);

// Connector uniqueness: every connector must have a distinct real OSM link subset.
for (const kind of kinds) {
  const seen = new Map();
  for (const c of chains.filter(c => c.kind === kind)) {
    const key = c.roadIds.slice().sort((x, y) => x - y).join(',');
    if (seen.has(key)) {
      const other = seen.get(key);
      // Two clipped exit arms may branch beyond the map edge after sharing the
      // exact same in-bounds stub. Real connectors must never duplicate.
      ok(kind === 'exit' && c.clipped && other.clipped, `${kind} chains ${c.id} and ${other.id} duplicate the same road geometry`);
      notes.push(`${kind} chains ${c.id}/${other.id} are distinct OSM branches sharing the clipped edge stub`);
    }
    seen.set(key, c);
  }
}

// Spatial segment grid for endpoint merge checks.
function makeGrid(roads, filter) {
  const CELL = 120, grid = new Map(), segs = [];
  const key = (ix, iz) => ix + ',' + iz;
  for (const r of roads) {
    if (/_link$/.test(r.h) || !filter(r)) continue;
    for (let i = 2; i < r.p.length; i += 2) {
      const s = { ax: r.p[i - 2], az: r.p[i - 1], bx: r.p[i], bz: r.p[i + 1] };
      segs.push(s);
      const x0 = Math.floor(Math.min(s.ax, s.bx) / CELL), x1 = Math.floor(Math.max(s.ax, s.bx) / CELL);
      const z0 = Math.floor(Math.min(s.az, s.bz) / CELL), z1 = Math.floor(Math.max(s.az, s.bz) / CELL);
      for (let ix = x0; ix <= x1; ix++) for (let iz = z0; iz <= z1; iz++) {
        const k = key(ix, iz); let a = grid.get(k); if (!a) grid.set(k, a = []); a.push(s);
      }
    }
  }
  return {
    dist(x, z) {
      const a = grid.get(key(Math.floor(x / CELL), Math.floor(z / CELL)));
      if (!a) return Infinity;
      let best = Infinity;
      for (const s of a) {
        const dx = s.bx - s.ax, dz = s.bz - s.az, L2 = dx * dx + dz * dz || 1;
        let t = ((x - s.ax) * dx + (z - s.az) * dz) / L2; t = Math.max(0, Math.min(1, t));
        const d = Math.hypot(s.ax + dx * t - x, s.az + dz * t - z);
        if (d < best) best = d;
      }
      return best;
    }
  };
}
const surfaceGrid = makeGrid(map.roads, r => !['motorway', 'trunk'].includes(r.h));
const highwayGrid = makeGrid(map.roads, r => ['motorway', 'trunk'].includes(r.h));

// Static merge behavior: non-clipped exits/entrances touch a surface street;
// connectors touch the freeway network; all chains reach the deck height.
let staticMergeExit = 0, staticMergeEntrance = 0, staticMergeConnector = 0;
for (const c of chains) {
  const roads = c.roadIds.map(id => byId.get(id)).filter(Boolean);
  const endpoints = [];
  for (const r of roads) {
    endpoints.push([r.p[0], r.p[1]]);
    endpoints.push([r.p[r.p.length - 2], r.p[r.p.length - 1]]);
  }
  const minSurface = Math.min(...endpoints.map(([x, z]) => surfaceGrid.dist(x, z)));
  const minHighway = Math.min(...endpoints.map(([x, z]) => highwayGrid.dist(x, z)));
  const els = roads.flatMap(r => r.e || []);
  const minEl = Math.min(...els), maxEl = Math.max(...els);
  if (c.kind === 'exit' || c.kind === 'entrance') {
    if (!c.clipped) {
      ok(minSurface <= 25, `${c.kind} chain ${c.id} does not meet a surface street (${minSurface.toFixed(1)}m)`);
      ok(minEl <= 1.5, `${c.kind} chain ${c.id} lacks a low surface end (min elevation ${minEl})`);
      ok(maxEl >= 8.5, `${c.kind} chain ${c.id} lacks a freeway-height end (max elevation ${maxEl})`);
      if (c.kind === 'exit') staticMergeExit++; else staticMergeEntrance++;
    }
  } else if (c.kind === 'connector') {
    if (!c.clipped) {
      ok(minHighway <= 30, `connector chain ${c.id} does not meet the freeway network (${minHighway.toFixed(1)}m)`);
      ok(maxEl >= 5, `connector chain ${c.id} is not elevated (max elevation ${maxEl})`);
      staticMergeConnector++;
    }
  }
}

// Gore signs: one or more for every exit/entrance arm group, near its ramp.
const signsByChain = new Map();
for (const s of map.signs || []) {
  if (!signsByChain.has(s.chain)) signsByChain.set(s.chain, []);
  signsByChain.get(s.chain).push(s);
  ok(chains[s.chain]?.kind === 'exit' || chains[s.chain]?.kind === 'entrance', `sign for non-street chain ${s.chain}`);
  ok(Number.isFinite(s.x) && Number.isFinite(s.z) && Number.isFinite(s.y), `sign chain ${s.chain} has bad coordinates`);
  ok(Math.abs(s.yaw) <= Math.PI * 2 && String(s.text || '').length > 4, `sign chain ${s.chain} has bad yaw/text`);
  ok(s.x >= map.meta.minX && s.x <= map.meta.maxX && s.z >= map.meta.minZ && s.z <= map.meta.maxZ, `sign chain ${s.chain} outside map bounds`);
}
for (const c of chains) {
  if (c.kind !== 'exit' && c.kind !== 'entrance') continue;
  const signs = signsByChain.get(c.id) || [];
  ok(signs.length > 0, `${c.kind} chain ${c.id} lacks a gore sign`);
  const roads = c.roadIds.map(id => byId.get(id)).filter(Boolean);
  for (const s of signs) {
    let best = Infinity;
    for (const r of roads) {
      for (let i = 2; i < r.p.length; i += 2) {
        const ax = r.p[i - 2], az = r.p[i - 1], bx = r.p[i], bz = r.p[i + 1];
        const dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz || 1;
        let t = ((s.x - ax) * dx + (s.z - az) * dz) / L2; t = Math.max(0, Math.min(1, t));
        best = Math.min(best, Math.hypot(ax + dx * t - s.x, az + dz * t - s.z));
      }
    }
    ok(best <= 80, `sign for chain ${c.id} is ${best.toFixed(1)}m from its ramp`);
  }
}
ok((map.gorePoints?.length || 0) % 2 === 0, 'gorePoints length is not an even x,z list');
ok((map.gorePoints?.length || 0) / 2 === (map.signs?.length || 0), 'gorePoints count does not match sign count');

const summary = {
  chains: { total: chains.length, ...chainCounts },
  linkRoads,
  linkMaxGradePct: Number(linkMaxGrade.toFixed(2)),
  storedMaxGradePct: Number(Math.max(...chains.map(c => c.grade)).toFixed(2)),
  signs: map.signs.length,
  staticMerge: { exit: staticMergeExit, entrance: staticMergeEntrance, connector: staticMergeConnector },
  boundaryClipped: chains.filter(c => c.clipped).length,
  failures: failures.length,
};
console.log(JSON.stringify(summary, null, 2));
if (notes.length) for (const n of notes) console.log('NOTE:', n);
if (failures.length) {
  for (const f of failures) console.error('FAIL:', f);
  process.exit(1);
}
console.log('STATIC RAMP VALIDATION PASSED');
