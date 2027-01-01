// Road spatial index, height-aware road sampling, street-sign lookup, districts,
// map canvas and GPS route graph. Uses only the offline Tulsa bake.
(function () {
  const U = SBF.util;
  const N = {};
  const CELL = 64;
  const key = (ix, iz) => ix + ',' + iz;

  function build(map) {
    const roads = map.roads;
    const segs = [];
    const grid = new Map();
    // ramp chain lookup by road index
    const chainByRoad = new Map();
    for (const c of map.rampChains || []) for (const rid of c.roadIds) chainByRoad.set(rid, c);
    // intersection endpoints (cross-street lookup)
    const epGrid = new Map(); const eps = [];
    function addEp(x, z, name, ri) {
      if (!name) return;
      const rec = { x, z, name, ri }; eps.push(rec);
      const ix = Math.floor(x / 30), iz = Math.floor(z / 30);
      for (let ax = ix - 1; ax <= ix + 1; ax++) for (let az = iz - 1; az <= iz + 1; az++) {
        const k = key(ax, az); let a = epGrid.get(k); if (!a) epGrid.set(k, a = []); a.push(rec);
      }
    }
    for (let ri = 0; ri < roads.length; ri++) {
      const r = roads[ri]; const p = r.p; const e = r.e; const n = p.length / 2;
      if (n < 2) continue;
      // endpoint cross-street records
      addEp(p[0], p[1], r.n || r.ref || '', ri);
      addEp(p[p.length - 2], p[p.length - 1], r.n || r.ref || '', ri);
      for (let i = 1; i < n; i++) {
        const ax = p[(i - 1) * 2], az = p[(i - 1) * 2 + 1], bx = p[i * 2], bz = p[i * 2 + 1];
        const eA = e[i - 1] || 0, eB = e[i] || 0;
        const dx = bx - ax, dz = bz - az, len = Math.hypot(dx, dz); if (len < 0.05) continue;
        const s = {
          ri, ax, az, bx, bz, dx, dz, len, eA, eB, y: (eA + eB) * 0.5,
          w: r.w, hw: r.w * 0.5, highway: r.h, link: /_link$/.test(r.h), isH: r.isH === 1,
          elev: r.x === 1, name: r.n || '', ref: r.r || '', dest: r.d || r.ds || '', ow: r.ow
        };
        s.id = segs.length; segs.push(s);
        // register in overlapped cells
        const minx = Math.min(ax, bx), maxx = Math.max(ax, bx), minz = Math.min(az, bz), maxz = Math.max(az, bz);
        const pad = r.w * 0.5 + 3;
        const x0 = Math.floor((minx - pad) / CELL), x1 = Math.floor((maxx + pad) / CELL);
        const z0 = Math.floor((minz - pad) / CELL), z1 = Math.floor((maxz + pad) / CELL);
        for (let ix = x0; ix <= x1; ix++) for (let iz = z0; iz <= z1; iz++) {
          const k = key(ix, iz); let a = grid.get(k); if (!a) grid.set(k, a = []); a.push(s);
        }
      }
    }
    const nav = {
      map, roads, segs, grid, chainByRoad, eps, epGrid,
      bounds: { minX: map.meta.minX, maxX: map.meta.maxX, minZ: map.meta.minZ, maxZ: map.meta.maxZ }
    };

    // --- road sampling ---------------------------------------------------------
    // Collect nearby segments in a radius around x,z (cell lookup).
    nav.nearSegments = function (x, z, radius) {
      const out = []; const seen = new Set();
      const x0 = Math.floor((x - radius) / CELL), x1 = Math.floor((x + radius) / CELL);
      const z0 = Math.floor((z - radius) / CELL), z1 = Math.floor((z + radius) / CELL);
      for (let ix = x0; ix <= x1; ix++) for (let iz = z0; iz <= z1; iz++) {
        const a = grid.get(key(ix, iz)); if (!a) continue;
        for (let i = 0; i < a.length; i++) { const s = a[i]; if (seen.has(s.id)) continue; seen.add(s.id); out.push(s); }
      }
      return out;
    };
    function closestOnSeg(s, x, z) {
      const vx = x - s.ax, vz = z - s.az;
      let t = (vx * s.dx + vz * s.dz) / (s.len * s.len); t = t < 0 ? 0 : t > 1 ? 1 : t;
      const px = s.ax + s.dx * t, pz = s.az + s.dz * t;
      return { t, px, pz, dist: Math.hypot(x - px, z - pz), y: s.eA + (s.eB - s.eA) * t };
    }
    nav.closestOnSeg = closestOnSeg;

    // Height-aware sample. Returns road surface elevation under the car and best matching road.
    nav.heightSample = function (x, z, yCur) {
      const list = nav.nearSegments(x, z, 26);
      let best = null, bestScore = 1e9; let on = false;
      for (let i = 0; i < list.length; i++) {
        const s = list[i]; const c = closestOnSeg(s, x, z);
        const shoulder = s.link ? 1.6 : (s.isH ? 1.2 : 2.2);
        if (c.dist > s.hw + shoulder) continue;
        const dy = c.y - yCur;
        // vertical compatibility: only follow ramps/decks whose elevation is close to current car height
        if (Math.abs(dy) > 2.4) continue;
        // score: distance dominates, slight preference for same-height road
        const off = Math.max(0, c.dist - s.hw);
        const score = c.dist + Math.abs(dy) * 0.6 + (s.link ? -0.15 : 0);
        if (score < bestScore) {
          bestScore = score; best = { seg: s, c, y: c.y, onRoad: c.dist <= s.hw + 0.55, offRoad: off };
        }
      }
      if (!best) {
        // behind/under deck with no matching road: ground level unless currently high
        const target = yCur > 2.5 ? 0 : 0; // fall to ground
        return { y: target, onRoad: false, offRoad: 0, seg: null, falling: yCur > 2.5 };
      }
      return { y: best.y, onRoad: best.onRoad, offRoad: best.offRoad, seg: best.seg, t: best.c.t, px: best.c.px, pz: best.c.pz, dist: best.c.dist };
    };

    // Locate for HUD: nearest compatible road (looser radius), ramp chain, cross street, district, heading.
    nav.locate = function (x, z, yCur, yaw) {
      const list = nav.nearSegments(x, z, 45);
      let best = null, bestScore = 1e9;
      for (const s of list) {
        const c = closestOnSeg(s, x, z);
        if (c.dist > s.hw + 14) continue;
        if (Math.abs(c.y - yCur) > 2.8) continue;
        const score = c.dist + Math.abs(c.y - yCur) * 0.8;
        if (score < bestScore) { bestScore = score; best = { seg: s, c }; }
      }
      const out = { seg: null, road: null, street: '', sub: '', cross: '', district: nav.districtAt(x, z), dir: compass(yaw || 0), ramp: null };
      if (best) {
        const s = best.seg, r = roads[s.ri];
        out.seg = s; out.road = r;
        const chain = chainByRoad.get(s.ri);
        if (chain) {
          out.ramp = chain;
          if (chain.kind === 'exit') { out.street = 'EXIT' + (chain.freeway ? ' ' + chain.freeway : ''); out.sub = chain.dest || 'Local streets'; }
          else if (chain.kind === 'entrance') { out.street = 'FREEWAY ENTRANCE'; out.sub = (chain.freeway || 'Freeway') + (chain.dest ? ' → ' + chain.dest : ''); }
          else if (chain.kind === 'connector') { out.street = chain.freeway || 'FREEWAY CONNECTOR'; out.sub = chain.dest || 'Freeway connector'; }
          else if (chain.kind === 'surface') { out.street = r.n || r.r || 'Ramp connector'; out.sub = chain.dest || 'Connector'; }
          else { out.street = r.n || r.r || 'Ramp'; out.sub = chain.dest || ''; }
        } else {
          let nm = r.n || '';
          if (!nm && r.r) nm = r.r;
          if (!nm && s.link) nm = 'Ramp';
          if (!nm && r.isH) nm = 'Highway';
          if (!nm) nm = 'Unnamed road';
          out.street = nm;
          if (r.isH && r.r && r.n && r.r !== r.n) out.sub = r.r;
          else if (r.x && !r.isH) out.sub = 'Ramp';
          else if (s.link) out.sub = r.d || r.ds || '';
          else if (r.r && r.r !== r.n) out.sub = r.r;
        }
        out.cross = nav.crossNear(x, z, yaw, s);
      }
      return out;
    };
    function compass(yaw) {
      const fx = Math.sin(yaw), fz = Math.cos(yaw); // +z south, +x east
      if (Math.abs(fz) >= Math.abs(fx)) return fz > 0 ? 'South' : 'North';
      return fx > 0 ? 'East' : 'West';
    }
    nav.crossNear = function (x, z, yaw, curSeg) {
      const curName = curSeg ? (curSeg.name || curSeg.ref) : '';
      const fx = Math.sin(yaw || 0), fz = Math.cos(yaw || 0);
      const ix = Math.floor(x / 30), iz = Math.floor(z / 30);
      const cand = new Map(); // by rounded coordinate + name
      for (let ax = ix - 2; ax <= ix + 2; ax++) for (let az = iz - 2; az <= iz + 2; az++) {
        const a = epGrid.get(key(ax, az)); if (!a) continue;
        for (const e of a) {
          const d = Math.hypot(e.x - x, e.z - z); if (d > 85) continue;
          if (e.name === curName) continue;
          if (e.ri === (curSeg && curSeg.ri)) continue;
          const k = Math.round(e.x / 6) + ',' + Math.round(e.z / 6) + '|' + e.name;
          const ahead = ((e.x - x) * fx + (e.z - z) * fz) / (d || 1);
          const score = d - ahead * 22;
          const old = cand.get(k);
          if (!old || score < old.score) cand.set(k, { name: e.name, score, d, ahead });
        }
      }
      let best = null;
      for (const c of cand.values()) if (!best || c.score < best.score) best = c;
      return best ? best.name : '';
    };

    // --- districts (internal fix zones + recognizable neighborhoods) -----------
    nav.districtAt = function (x, z) {
      // world x east, z south. Downtown core around (-2550, 1050)
      if (x > -3500 && x < -1700 && z > 250 && z < 1750) return 'Downtown';
      if (x > -3500 && x < -1500 && z > -520 && z <= 250) return 'Greenwood';
      if (x > -4300 && x < -2250 && z > -2350 && z <= -780) return 'Cheyenne Park';
      if (x < -4300 && z <= 800) return 'Northwest Tulsa';
      if (x >= -2250 && x < -500 && z > -780 && z <= 1800) return 'Midtown';
      if (x >= -500 && x < 2200 && z > -900 && z <= 1500) return 'East Tulsa';
      if (z > 1750) return x < -1700 ? 'Southwest Tulsa' : 'South Tulsa';
      if (z <= -900) return x > -2250 ? 'North Tulsa' : 'Northwest Tulsa';
      if (x >= 2200) return z < 500 ? 'Northeast Tulsa' : 'East Tulsa';
      return 'Tulsa';
    };
    // Internal fix zones for the Phase 2 report.
    nav.zoneAt = function (x, z) {
      if (z > 250 && z < 1750 && x > -3500 && x < -1700) return 'downtown';
      if (x < -2300 && z < -750 && z > -2700) return 'home';
      if ((z < 0 || x < -1700) && z <= 250) return 'north';
      if (x >= -500 && z < 1750) return 'east';
      if (z >= 1500) return 'south';
      return 'highways';
    };
    nav.ZONES = [
      { id: 'home', name: 'Cheyenne Park / home neighborhood' },
      { id: 'downtown', name: 'Downtown' },
      { id: 'north', name: 'North Tulsa' },
      { id: 'east', name: 'East Tulsa' },
      { id: 'south', name: 'South Tulsa' },
      { id: 'highways', name: 'Highways & interchanges' },
    ];

    // --- GPS route graph ------------------------------------------------------
    buildRouteGraph(nav);
    // --- static map canvas ----------------------------------------------------
    nav.mapCanvas = buildMapCanvas(map, 2048);
    return nav;
  }

  // ---------------------------------------------------------------------------
  // Route graph: every polyline vertex is a node; vertices within tolerance in 3D
  // are welded so crossing / meeting roads connect. One-way tags are respected.
  // ---------------------------------------------------------------------------
  function buildRouteGraph(nav) {
    const roads = nav.roads;
    const pts = []; // {x,y,z, road}
    const roadVerts = []; // [startIndex, count] per road
    for (let ri = 0; ri < roads.length; ri++) {
      const r = roads[ri]; const p = r.p, e = r.e; const n = p.length / 2;
      const start = pts.length;
      for (let i = 0; i < n; i++) pts.push({ x: p[i * 2], z: p[i * 2 + 1], y: e[i] || 0, ri, i });
      roadVerts.push([start, n]);
    }
    const parent = new Int32Array(pts.length); for (let i = 0; i < pts.length; i++) parent[i] = i;
    function find(a) { while (parent[a] !== a) { parent[a] = parent[parent[a]]; a = parent[a]; } return a; }
    function union(a, b) { a = find(a); b = find(b); if (a !== b) parent[a] = b; }
    // spatial hash of vertices, 10m cells, weld within 7m horizontally and 2.2m vertically
    const cell = 10; const h = new Map();
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i]; const ix = Math.floor(p.x / cell), iz = Math.floor(p.z / cell);
      for (let ax = ix - 1; ax <= ix + 1; ax++) for (let az = iz - 1; az <= iz + 1; az++) {
        const k = ax + ',' + az; const a = h.get(k); if (!a) continue;
        for (let j = 0; j < a.length; j++) {
          const q = pts[a[j]];
          if (Math.abs(p.y - q.y) > 2.2) continue;
          const dx = p.x - q.x, dz = p.z - q.z;
          if (dx * dx + dz * dz < 49) { // 7m
            // don't weld adjacent vertices of same road unless they're within 7m anyway (harmless)
            union(i, a[j]);
          }
        }
      }
      const k = ix + ',' + iz; let a = h.get(k); if (!a) h.set(k, a = []); a.push(i);
    }
    // map roots to dense node ids
    const rootToNode = new Map(); let nodeCount = 0;
    const nodeOf = new Int32Array(pts.length);
    for (let i = 0; i < pts.length; i++) {
      const r = find(i); let n = rootToNode.get(r);
      if (n === undefined) { n = nodeCount++; rootToNode.set(r, n); }
      nodeOf[i] = n;
    }
    // adjacency: array of {to, cost, ri, ai, bi} (ai,bi point indices for geometry)
    const adj = Array.from({ length: nodeCount }, () => []);
    const classCost = (h) => {
      if (h === 'motorway' || h === 'trunk') return 0.62;
      if (h === 'motorway_link' || h === 'trunk_link') return 0.78;
      if (h === 'primary') return 0.86;
      if (h === 'secondary') return 0.92;
      if (h === 'tertiary') return 0.96;
      if (/_link$/.test(h)) return 0.95;
      if (h === 'residential' || h === 'living_street' || h === 'unclassified') return 1.12;
      return 1.0;
    };
    for (let ri = 0; ri < roads.length; ri++) {
      const r = roads[ri]; const [start, n] = roadVerts[ri];
      // skip driveways/ones shorter than 3m? keep all for connectivity
      const cf = classCost(r.h);
      for (let i = 1; i < n; i++) {
        const a = start + i - 1, b = start + i; const A = pts[a], B = pts[b];
        const len = Math.hypot(B.x - A.x, B.z - A.z) + Math.abs(B.y - A.y) * 1.2; if (len < 0.05) continue;
        const cost = len * cf + (i === 1 ? 2.5 : 0); // slight intersection/turn delay
        const na = nodeOf[a], nb = nodeOf[b]; if (na === nb) continue;
        const fwd = r.ow !== -1, back = r.ow !== 1;
        if (fwd) adj[na].push({ to: nb, cost, ri, a, b });
        if (back) adj[nb].push({ to: na, cost, ri, a, b });
      }
    }
    nav.graph = { pts, roadVerts, nodeOf, adj, nodeCount };
    // nearest graph node search by grid (reuse vertex hash? build small spatial index of pts)
    const gcell = 40; const ghash = new Map();
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i]; const k = Math.floor(p.x / gcell) + ',' + Math.floor(p.z / gcell);
      let a = ghash.get(k); if (!a) ghash.set(k, a = []); a.push(i);
    }
    nav.nearestNode = function (x, z, y, maxR) {
      maxR = maxR || 60; const r = Math.ceil(maxR / gcell);
      const ix = Math.floor(x / gcell), iz = Math.floor(z / gcell);
      let best = -1, bd = 1e18;
      for (let ax = ix - r; ax <= ix + r; ax++) for (let az = iz - r; az <= iz + r; az++) {
        const a = ghash.get(ax + ',' + az); if (!a) continue;
        for (const i of a) {
          const p = pts[i]; const dx = p.x - x, dz = p.z - z, dy = Math.abs(p.y - (y || 0));
          if (dy > 2.6) continue;
          const d = dx * dx + dz * dz + dy * dy * 4; if (d < bd && d <= maxR * maxR) { bd = d; best = nodeOf[i]; }
        }
      }
      return best;
    };
    nav.route = function (sx, sz, sy, gx, gz, gy) {
      const s = nav.nearestNode(sx, sz, sy || 0, 70), g = nav.nearestNode(gx, gz, gy || 0, 90);
      if (s < 0 || g < 0) return null;
      const { adj, nodeCount, pts } = nav.graph;
      const dist = new Float64Array(nodeCount).fill(Infinity); const prev = new Int32Array(nodeCount).fill(-1); const prevA = new Int32Array(nodeCount).fill(-1); const prevB = new Int32Array(nodeCount).fill(-1);
      const heap = new U.MinHeap(); dist[s] = 0; heap.push(0, s);
      let found = false;
      while (heap.size) {
        const [d, u] = heap.pop(); if (d > dist[u] + 1e-6) continue;
        if (u === g) { found = true; break; }
        const list = adj[u];
        for (let i = 0; i < list.length; i++) {
          const e = list[i]; const nd = d + e.cost;
          if (nd < dist[e.to]) { dist[e.to] = nd; prev[e.to] = u; prevA[e.to] = e.a; prevB[e.to] = e.b; heap.push(nd, e.to); }
        }
      }
      if (!found) return null;
      const steps = []; let cur = g; let guard = 0;
      while (cur !== s && cur >= 0 && guard++ < nodeCount + 5) {
        const a = prevA[cur], b = prevB[cur]; if (a < 0) break;
        const A = pts[a], B = pts[b];
        // orient from prev to cur
        const pnode = prev[cur]; const nodeA = nav.graph.nodeOf[a], nodeB = nav.graph.nodeOf[b];
        if (nodeA === pnode) steps.push([A.x, A.y, A.z, B.x, B.y, B.z]);
        else steps.push([B.x, B.y, B.z, A.x, A.y, A.z]);
        cur = pnode;
      }
      steps.reverse();
      // build polyline, de-duplicating joints
      const line = [];
      for (const st of steps) {
        const n = line.length;
        if (!n || Math.hypot(line[n - 1].x - st[0], line[n - 1].z - st[2]) > 0.4) line.push({ x: st[0], y: st[1], z: st[2] });
        line.push({ x: st[3], y: st[4], z: st[5] });
      }
      // merge consecutive points; keep first and last
      let total = 0; for (let i = 1; i < line.length; i++) total += Math.hypot(line[i].x - line[i - 1].x, line[i].z - line[i - 1].z);
      return { line, dist: total, cost: dist[g] };
    };
  }

  // ---------------------------------------------------------------------------
  // Static base map drawn once to a canvas for minimap / full map.
  // ---------------------------------------------------------------------------
  function buildMapCanvas(map, W) {
    const meta = map.meta; const wW = meta.maxX - meta.minX, wH = meta.maxZ - meta.minZ;
    const H = Math.round(W * wH / wW);
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const ctx = c.getContext('2d');
    const px = x => (x - meta.minX) / wW * W;
    const pz = z => (z - meta.minZ) / wH * H;
    // background
    ctx.fillStyle = '#152538'; ctx.fillRect(0, 0, W, H);
    // very subtle city grid texture
    ctx.strokeStyle = 'rgba(255,255,255,.025)'; ctx.lineWidth = 1;
    for (let gx = 0; gx < W; gx += 64) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
    for (let gy = 0; gy < H; gy += 64) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }
    // greens
    for (const g of map.greens) {
      const p = g.p; if (g.t === 'rail') continue;
      if (p.length < 6) continue;
      ctx.beginPath(); ctx.moveTo(px(p[0]), pz(p[1]));
      for (let i = 2; i < p.length; i += 2) ctx.lineTo(px(p[i]), pz(p[i + 1]));
      ctx.closePath();
      ctx.fillStyle = g.t === 'water' ? '#1e5682' : g.t === 'cemetery' ? '#27473f' : g.t === 'forest' ? '#1b4532' : '#1e4b36';
      ctx.fill();
    }
    // roads by priority: draw low first
    const order = { living_street: 0, residential: 0, unclassified: 0, tertiary: 1, secondary: 2, primary: 3, tertiary_link: 2, secondary_link: 3, primary_link: 3, motorway_link: 4, trunk_link: 4, motorway: 5, trunk: 5 };
    const roads = map.roads.slice().sort((a, b) => (order[a.h] || 0) - (order[b.h] || 0));
    const style = {
      0: ['#75899f', 1.1], 1: ['#c9b98a', 1.9], 2: ['#f0d27a', 2.6], 3: ['#ffc061', 3.4], 4: ['#ff9b4a', 3.4], 5: ['#ff7b3f', 5.2],
    };
    // aura for highways
    for (const pass of [0, 1]) {
      for (const r of roads) {
        const o = order[r.h] || 0; const st = style[o]; const p = r.p;
        const isHw = o >= 4;
        if (pass === 0) {
          if (!isHw) continue;
          ctx.strokeStyle = 'rgba(40,18,10,.85)'; ctx.lineWidth = st[1] + 3.4;
        } else {
          ctx.strokeStyle = st[0]; ctx.lineWidth = st[1];
        }
        ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(px(p[0]), pz(p[1]));
        for (let i = 2; i < p.length; i += 2) ctx.lineTo(px(p[i]), pz(p[i + 1]));
        ctx.stroke();
      }
    }
    // landmark dots
    for (const l of map.landmarks) {
      const x = px(l.x), y = pz(l.z);
      ctx.beginPath(); ctx.arc(x, y, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = '#ffe08a'; ctx.fill(); ctx.strokeStyle = '#2a2110'; ctx.lineWidth = 1; ctx.stroke();
    }
    return {
      canvas: c, width: W, height: H,
      toMap: (x, z) => [px(x), pz(z)],
      fromMap: (mx, my) => [meta.minX + mx / W * wW, meta.minZ + my / H * wH],
    };
  }

  N.build = build;
  SBF.nav = N;
})();
