/* Universe Physics Simulator — scene presets, builders and sandbox spawners */
(function(){
'use strict';
const U = window.U, T = U.TYPES;
const TWO_PI = Math.PI * 2;

/* ============================================================
   helpers
   ============================================================ */
function marker(scene, x, y, opts){
  opts = opts || {};
  const b = U.makeBody('asteroid', {
    name: opts.text || 'Label', x, y, r: 1e-6, visualR: 1e-6, physMass: 0, massMsun: 0, earthMass: 0,
    gravityOff: true, noCollide: true, label: true, labelPriority: opts.priority || 5,
    labelMin: opts.min ?? 0, labelMax: opts.max ?? 1e12, seed: 7
  });
  b.cat = 'marker'; b.marker = true; b.free = false;
  b.labelText = opts.text || 'Label'; b.labelSub = opts.sub || null;
  b.labelSize = opts.size || 11; b.labelColor = opts.color || '#e6ecff';
  b.glyph = 1e-6; b.glyphCap = 1e-6; b.glowR = 0;
  U.addBody(scene, b);
  return b;
}

function galaxyMass(res){
  let m = res.bh.physMass;
  for(const s of res.stars) m += s.physMass;
  return m;
}

function addCompanion(scene, main, gtype, x, y, R, N, seed, extra){
  extra = Object.assign({}, extra || {});
  const Mtot = galaxyMass(main), G = scene.G;
  const r = Math.hypot(x, y) || 1;
  const vf = extra.vf ?? 0.95; delete extra.vf;
  const v = Math.sqrt(G * Mtot / r) * vf;
  const opts = Object.assign({diskR: R, N, seed, vx: -y / r * v, vy: x / r * v, dir: 1, builtIn: true}, extra);
  return U.spawnGalaxy(scene, gtype, x, y, opts);
}

function addFieldStars(scene, opts){
  opts = opts || {};
  const n = opts.n || 22, rMin = opts.rMin || 6, rMax = opts.rMax || 16, rnd = U.rng(opts.seed || 4242);
  const types = opts.types || ['star_m','star_k','star_g','star_f','star_a','star_b','star_o'];
  const out = [];
  for(let i = 0; i < n; i++){
    const a = rnd() * TWO_PI, rr = rMin + rnd() * (rMax - rMin);
    const x = (opts.cx || 0) + Math.cos(a) * rr, y = (opts.cy || 0) + Math.sin(a) * rr * (opts.flat || 1);
    let type = opts.type || types[(rnd() * types.length) | 0];
    const d = T[type]; const rad = (opts.rad || 0.15) * (0.6 + rnd() * 0.8) * (type === 'star_o' || type === 'star_b' || type === 'red_giant' ? 1.5 : 1);
    const b = U.makeBody(type, {name: d.short, x, y, r: rad, visualR: rad * 1.25, baseR: rad, glyph: rad * 1.15, glyphCap: 3.4, physMass: opts.physMass ?? 0.4, massMsun: d.mass, seed: (rnd() * 1e9) | 0, ageFrac: 0.15 + rnd() * 0.55, spinPhase: rnd() * 6.28, label: false, gravityOff: opts.gravityOff ?? true, noCollide: true});
    U.addBody(scene, b); out.push(b);
  }
  return out;
}

function galaxyBackdrop(scene, c0, c1, c2, wash, wash2){
  scene.backdrop = {c0, c1, c2, wash, wash2, starCount: 120, nebula: true};
}

/* ============================================================
   GALAXY SCENES
   ============================================================ */
function buildMilkyWay(scene){
  galaxyBackdrop(scene, '#0b1230', '#050816', '#02030a', '#33459c', '#7c3f8f');
  const R = 40;
  const main = U.spawnGalaxy(scene, 'barred', 0, 0, {diskR: R, N: 500, seed: 20240, arms: 2, name: 'Milky Way', coreName: 'Sagittarius A*', labelCore: true, labelCoreMin: 0.6, labelCoreMax: 70, coreLabelText: 'Sagittarius A*', coreLabelSub: '4.3 million M☉ · galactic nucleus', bhMassMsun: 4.3e6, jets: 0.22, gasClouds: 6, builtIn: true, dir: 1, haloColor: '#ffb476'});
  addCompanion(scene, main, 'irregular', 46, -34, 6.4, 92, 811, {name: 'Large Magellanic Cloud', coreName: 'LMC Core', labelCore: true, labelCoreMin: 0.9, labelCoreMax: 60, coreLabelText: 'Large Magellanic Cloud', coreLabelSub: 'Satellite galaxy', haloColor: '#8a8cff', jets: 0.04, vf: 0.92});
  addCompanion(scene, main, 'dwarf', 32, -44, 3.6, 60, 812, {name: 'Small Magellanic Cloud', coreName: 'SMC Core', labelCore: true, labelCoreMin: 1.0, labelCoreMax: 60, coreLabelText: 'Small Magellanic Cloud', coreLabelSub: 'Dwarf satellite', haloColor: '#9aa8ff', jets: 0, vf: 0.92});
  marker(scene, 0, R * 0.8, {text: 'Milky Way', sub: 'Barred spiral · our galaxy', priority: 9, min: 1.2, max: 40, size: 13, color: '#fff0d8'});
  scene.viewRadius = scene.fitRadius = 63;
}

function buildAndromeda(scene){
  galaxyBackdrop(scene, '#0c1332', '#050817', '#02030a', '#31469e', '#8a4a7f');
  const main = U.spawnGalaxy(scene, 'spiral', 0, 0, {diskR: 44, N: 490, seed: 3301, arms: 2, name: 'Andromeda Galaxy', coreName: 'M31*', labelCore: true, labelCoreMin: 0.5, labelCoreMax: 40, coreLabelText: 'M31*', coreLabelSub: 'Supermassive black hole · 1.1×10⁸ M☉', bhMassMsun: 1.1e8, jets: 0.5, gasClouds: 6, flattenY: 0.58, angle: 0.42, dir: 1, builtIn: true, haloColor: '#ffb476'});
  addCompanion(scene, main, 'dwarf', -26, -48, 4.2, 66, 331, {name: 'M32', coreName: 'M32 Core', labelCore: true, labelCoreMin: 0.9, labelCoreMax: 40, coreLabelText: 'M32', coreLabelSub: 'Compact dwarf elliptical', haloColor: '#ffd0a0', jets: 0});
  addCompanion(scene, main, 'dwarf', 30, -52, 5.6, 80, 332, {name: 'M110', coreName: 'M110 Core', labelCore: true, labelCoreMin: 0.9, labelCoreMax: 40, coreLabelText: 'M110', coreLabelSub: 'Dwarf elliptical satellite', haloColor: '#ffd0a0', jets: 0});
  marker(scene, 0, 39, {text: 'Andromeda (M31)', sub: 'Spiral galaxy · 2.5 million ly away', priority: 9, min: 1.0, max: 40, size: 13, color: '#fff0d8'});
  scene.viewRadius = scene.fitRadius = 68;
}

function buildWhirlpool(scene){
  galaxyBackdrop(scene, '#0a1230', '#040716', '#02030a', '#2f469c', '#8c4588');
  const main = U.spawnGalaxy(scene, 'spiral', 0, 0, {diskR: 34, N: 450, seed: 771, arms: 2, name: 'Whirlpool Galaxy', coreName: 'M51 Nucleus', labelCore: true, labelCoreMin: 0.6, labelCoreMax: 40, coreLabelText: 'M51 Nucleus', coreLabelSub: 'Active nucleus', jets: 0.3, gasClouds: 4, flattenY: 0.82, angle: 0.55, dir: 1, builtIn: true, haloColor: '#ffb476'});
  addCompanion(scene, main, 'dwarf', 54, -24, 10.5, 132, 772, {name: 'NGC 5195', coreName: 'NGC 5195 Core', labelCore: true, labelCoreMin: 0.6, labelCoreMax: 40, coreLabelText: 'NGC 5195', coreLabelSub: 'Companion galaxy being pulled in', haloColor: '#ffd0a0', jets: 0.08, vf: 1.0});
  marker(scene, 0, 30, {text: 'Whirlpool Galaxy (M51)', sub: 'Grand-design spiral · interacting pair', priority: 9, min: 1.0, max: 40, size: 13, color: '#fff0d8'});
  scene.viewRadius = scene.fitRadius = 68;
}

function buildSombrero(scene){
  galaxyBackdrop(scene, '#0c112c', '#050714', '#02030a', '#33407e', '#6e3f6f');
  U.spawnGalaxy(scene, 'lenticular', 0, 0, {diskR: 36, N: 480, seed: 4404, name: 'Sombrero Galaxy', coreName: 'M104 Nucleus', labelCore: true, labelCoreMin: 0.6, labelCoreMax: 40, coreLabelText: 'M104 Nucleus', coreLabelSub: 'Dormant 1 billion M☉ black hole', bhMassMsun: 1e9, jets: 0.1, gasClouds: 3, flattenY: 0.28, angle: 0.14, dir: 1, builtIn: true, haloColor: '#ffcf9a'});
  marker(scene, 0, 31, {text: 'Sombrero Galaxy (M104)', sub: 'Edge-on lenticular galaxy', priority: 9, min: 1.0, max: 40, size: 13, color: '#fff0d8'});
  scene.viewRadius = scene.fitRadius = 50;
}

function buildM87(scene){
  galaxyBackdrop(scene, '#0d1230', '#050817', '#02030a', '#3a3f8c', '#7f4a70');
  const main = U.spawnGalaxy(scene, 'elliptical', 0, 0, {diskR: 30, N: 470, seed: 870, name: 'Messier 87', coreName: 'M87*', labelCore: true, labelCoreMin: 0.5, labelCoreMax: 40, coreLabelText: 'Messier 87*', coreLabelSub: '6.5 billion M☉ · first black hole imaged', bhMassMsun: 6.5e9, jets: 1, gasClouds: 2, ellFlat: 0.84, builtIn: true, haloColor: '#ffc27d'});
  addCompanion(scene, main, 'dwarf', -42, 28, 3.6, 56, 871, {name: 'M87 Satellite A', coreName: 'Satellite A', labelCore: false, haloColor: '#ffd0a0', jets: 0});
  addCompanion(scene, main, 'dwarf', 38, -34, 4.4, 60, 872, {name: 'M87 Satellite B', coreName: 'Satellite B', labelCore: false, haloColor: '#ffd0a0', jets: 0});
  marker(scene, 0, 27, {text: 'Messier 87', sub: 'Giant elliptical · Virgo Cluster', priority: 9, min: 1.0, max: 40, size: 13, color: '#fff0d8'});
  scene.viewRadius = scene.fitRadius = 56;
}

function buildAntennae(scene){
  galaxyBackdrop(scene, '#0b102c', '#050714', '#02030a', '#2d3f92', '#8a3e7a');
  const a = U.spawnGalaxy(scene, 'spiral', -25, -6, {diskR: 22, N: 200, seed: 901, arms: 2, name: 'NGC 4038', coreName: 'NGC 4038 Core', labelCore: true, labelCoreMin: 0.6, labelCoreMax: 40, coreLabelText: 'NGC 4038', coreLabelSub: 'Colliding spiral', jets: 0.12, gasClouds: 3, flattenY: 0.85, angle: 0.3, dir: 1, vx: 0.52, vy: 0.16, builtIn: true, haloColor: '#ffb476'});
  const b = U.spawnGalaxy(scene, 'spiral', 25, 6, {diskR: 22, N: 200, seed: 902, arms: 2, name: 'NGC 4039', coreName: 'NGC 4039 Core', labelCore: true, labelCoreMin: 0.6, labelCoreMax: 40, coreLabelText: 'NGC 4039', coreLabelSub: 'Colliding spiral', jets: 0.12, gasClouds: 3, flattenY: 0.85, angle: 2.4, dir: -1, vx: -0.52, vy: -0.16, builtIn: true, haloColor: '#ffb476'});
  marker(scene, 0, 33, {text: 'Antennae Galaxies', sub: 'NGC 4038 / 4039 · mid-collision', priority: 9, min: 0.8, max: 40, size: 13, color: '#fff0d8'});
  marker(scene, 0, 36.5, {text: 'Watch them merge: gravity pulls the two discs together', priority: 3, min: 1.2, max: 9, size: 10, color: '#9fb6e8'});
  scene.viewRadius = scene.fitRadius = 68;
}

function buildLMC(scene){
  galaxyBackdrop(scene, '#0b1230', '#050816', '#02030a', '#33459c', '#7c3f8f');
  U.spawnGalaxy(scene, 'irregular', 0, 0, {diskR: 22, N: 280, seed: 555, name: 'Large Magellanic Cloud', coreName: 'LMC Core', labelCore: true, labelCoreMin: 0.6, labelCoreMax: 40, coreLabelText: 'LMC Core', coreLabelSub: 'Star-forming irregular galaxy', jets: 0.05, gasClouds: 4, builtIn: true, haloColor: '#8a8cff'});
  marker(scene, 0, 19.5, {text: 'Large Magellanic Cloud', sub: 'Irregular satellite galaxy', priority: 9, min: 0.9, max: 40, size: 13, color: '#e9eeff'});
  scene.viewRadius = scene.fitRadius = 35;
}

/* ============================================================
   COSMIC STRUCTURES
   ============================================================ */
function buildObservableUniverse(scene){
  const rnd = U.rng(1234567);
  scene.viewRadius = 45.2; scene.fitRadius = 49; scene.expansion = true; scene.expansionOn = false; scene.h0 = 0.0012; scene.scaleFactor = 1;
  scene.meta.cmb = true; scene.meta.cmbRadius = 45; scene.bgStars = 0.45; scene.clockRate = 160;
  galaxyBackdrop(scene, '#0a1232', '#040817', '#010206', '#2b3c9a', '#7b3c8a');
  const R = 43.2;
  const cnames = ['Virgo Cluster','Coma Cluster','Perseus Cluster','Abell 1689','Bullet Cluster','El Gordo','Hydra Cluster','Centaurus Cluster','Shapley Supercluster','Abell 426','Abell 2029','MACS J0416','Phoenix Cluster','Abell 370','Sculptor Wall'];
  const clusters = [];
  let tries = 0;
  while(clusters.length < 32 && tries++ < 1200){
    const a = rnd() * TWO_PI, rr = Math.sqrt(rnd()) * R * 0.93;
    const x = Math.cos(a) * rr, y = Math.sin(a) * rr;
    if(clusters.some(c => Math.hypot(c.x - x, c.y - y) < 8.5)) continue;
    const k = clusters.length, named = k < cnames.length;
    const cl = {id: 'cw' + (k + 1), kind: 'galaxyCluster', x, y, radius: 1.9 + rnd() * 2.6, color: rnd() < 0.5 ? '#ffc38c' : '#a9b4ff', seed: (rnd() * 1e9) | 0, label: named ? cnames[k] : false, labelPriority: 5, labelMin: 1.6, labelMax: 22, labelColor: '#dfe6ff', labelSize: 10};
    if(named && k >= 7) cl.labelSub = 'galaxy supercluster';
    clusters.push(cl);
  }
  scene.clusters.push.apply(scene.clusters, clusters);
  // filament edges between nearest clusters
  const seen = new Set(), edges = [];
  clusters.forEach((c, i) => {
    const ds = clusters.map((o, j) => ({j, d: Math.hypot(o.x - c.x, o.y - c.y)})).filter(o => o.j !== i).sort((a, b) => a.d - b.d);
    for(let n = 0; n < 2; n++){
      const j = ds[n].j, key = Math.min(i, j) + '-' + Math.max(i, j);
      if(seen.has(key)) continue; seen.add(key);
      edges.push({c: true, a: c.id, b: clusters[j].id, a2: 0.08 + rnd() * 0.1, col: rnd() < 0.3 ? '#8d7bff' : '#5f75e0', w: 0.5 + rnd() * 0.8});
    }
  });
  scene.edges = edges;
  const cols = ['#cfe0ff','#ffe0b0','#ffc3a1','#c9c2ff','#ffd9e8','#a9c4ff'];
  const types = ['gal_elliptical','gal_spiral','gal_barred','gal_dwarf_node','gal_irregular'];
  const addNode = (x, y, o) => {
    o = o || {};
    const r0 = o.r ?? (0.09 + Math.pow(rnd(), 2) * 0.22);
    let type = o.type;
    if(!type){ const u = rnd(); type = u < 0.42 ? 'gal_elliptical' : u < 0.64 ? 'gal_spiral' : u < 0.8 ? 'gal_barred' : u < 0.93 ? 'gal_dwarf_node' : 'gal_irregular'; }
    const d = T[type];
    const col = o.color || (type === 'gal_elliptical' ? (rnd() < 0.5 ? '#ffd9a8' : '#ffe6c4') : cols[(rnd() * cols.length) | 0]);
    const b = U.makeBody(type, {name: o.name || d.short, x, y, r: r0, visualR: r0, baseR: r0, physMass: 0, massMsun: d.mass || 1e9, gravityOff: true, noCollide: true, color: col, color2: o.color2 || '#ffe0b8', seed: (rnd() * 1e9) | 0, spinPhase: rnd() * 6.28, flat: 0.45 + rnd() * 0.4, dir: rnd() < 0.5 ? 1 : -1, glyph: r0, glyphCap: 6});
    b.cat = 'galaxy'; b.webNode = true; b.free = true;
    b.label = !!o.label; b.labelText = o.label || null; b.labelSub = o.labelSub || null;
    b.labelPriority = o.priority || 3; b.labelMin = o.min ?? 2.0; b.labelMax = o.max ?? 28;
    b.labelSize = o.size || 10; b.labelColor = o.labelColor || '#e6ecff';
    U.addBody(scene, b);
    return b;
  };
  // matter along filaments
  for(const e of edges){
    const c1 = clusters.find(c => c.id === e.a), c2 = clusters.find(c => c.id === e.b);
    const len = Math.hypot(c2.x - c1.x, c2.y - c1.y) || 1; const n = Math.max(3, Math.round(len / 4.2));
    const nx = -(c2.y - c1.y) / len, ny = (c2.x - c1.x) / len;
    for(let i = 0; i < n; i++){
      const t = (i + 0.2 + rnd() * 0.6) / n, off = U.gauss(rnd) * Math.min(2.0, len * 0.10);
      addNode(c1.x + (c2.x - c1.x) * t + nx * off, c1.y + (c2.y - c1.y) * t + ny * off, {r: 0.08 + Math.pow(rnd(), 2) * 0.18});
    }
  }
  // clusters: bright core + members
  for(const c of clusters){
    addNode(c.x, c.y, {r: 0.34 + c.radius * 0.06, type: rnd() < 0.6 ? 'gal_elliptical' : 'gal_spiral', color: '#ffe2b6'});
    const m = 3 + ((rnd() * 3) | 0);
    for(let i = 0; i < m; i++){ const a = rnd() * TWO_PI, rr = c.radius * (0.25 + rnd() * 0.75); addNode(c.x + Math.cos(a) * rr, c.y + Math.sin(a) * rr * 0.85, {r: 0.11 + rnd() * 0.16}); }
  }
  // field galaxies
  for(let i = 0; i < 84; i++){ const a = rnd() * TWO_PI, rr = Math.sqrt(rnd()) * R * 0.97; addNode(Math.cos(a) * rr, Math.sin(a) * rr, {r: 0.07 + Math.pow(rnd(), 2) * 0.15}); }
  // named landmarks near home
  const named = [
    [-4.2, 2.8, 'Milky Way', 'Barred spiral · you are here', 'gal_barred', 0.44, '#ffe2b0', 9, 1.6, 18, 11.5],
    [-9.4, 5.2, 'Andromeda (M31)', 'Nearest large spiral', 'gal_spiral', 0.5, '#ffd9a8', 8, 1.6, 15, 10.5],
    [-7.6, -2.2, 'Triangulum (M33)', 'Satellite of M31', 'gal_spiral', 0.3, '#cfe0ff', 6, 1.9, 15, 10],
    [7.4, -6.4, 'Whirlpool (M51)', 'Interacting pair', 'gal_spiral', 0.34, '#cfe0ff', 5, 2.1, 12, 10],
    [15.2, 10.4, 'Sombrero (M104)', 'Edge-on lenticular', 'gal_lenticular', 0.38, '#ffe6c4', 5, 2.1, 12, 10],
    [-19.5, 17.8, 'Centaurus A', 'Radio galaxy', 'gal_elliptical', 0.46, '#ffd9b0', 5, 2.0, 10, 10],
    [25.0, -15.6, 'Virgo A (M87)', 'Giant elliptical galaxy', 'gal_elliptical', 0.52, '#ffe0b0', 5, 2.0, 10, 10]
  ];
  for(const [x, y, name, sub, type, rr, col, pri, mi, ma, sz] of named) addNode(x, y, {name, label: name, labelSub: sub, type, r: rr, color: col, priority: pri, min: mi, max: ma, size: sz});
  // horizon label
  marker(scene, 0, 45.8, {text: 'Cosmic microwave background', sub: 'Edge of the observable universe · 46.5 billion ly', priority: 4, min: 1.2, max: 9, size: 10.5, color: '#ffc99a'});
  scene.meta.statsNote = '≈ ' + scene.bodies.length + ' galaxies mapped in 2D';
}

function buildLocalGroup(scene){
  galaxyBackdrop(scene, '#0a1130', '#050816', '#02030a', '#31459c', '#7c3f8f');
  const G = scene.G;
  const mw = U.spawnGalaxy(scene, 'barred', -34, -6, {diskR: 20, N: 200, seed: 1001, arms: 2, name: 'Milky Way', coreName: 'Sagittarius A*', bhMassMsun: 4.3e6, labelCore: true, labelCoreMin: 0.3, labelCoreMax: 40, coreLabelText: 'Milky Way', coreLabelSub: 'Barred spiral', jets: 0.2, gasClouds: 2, dir: 1, vx: 0.22, vy: 0.2, builtIn: true, haloColor: '#ffb476'});
  const m31 = U.spawnGalaxy(scene, 'spiral', 34, 10, {diskR: 24, N: 220, seed: 1002, arms: 2, name: 'Andromeda', coreName: 'M31*', bhMassMsun: 1.1e8, labelCore: true, labelCoreMin: 0.3, labelCoreMax: 40, coreLabelText: 'Andromeda (M31)', coreLabelSub: 'Grand-design spiral', jets: 0.4, gasClouds: 2, flattenY: 0.66, angle: 0.5, dir: 1, vx: -0.22, vy: -0.2, builtIn: true, haloColor: '#ffb476'});
  const mwM = galaxyMass(mw), m31M = galaxyMass(m31);
  // Triangulum orbiting M31
  const dx = 20, dy = 29, d = Math.hypot(dx, dy), vrel = Math.sqrt(G * m31M / d) * 0.95;
  const m33 = U.spawnGalaxy(scene, 'spiral', 54, 39, {diskR: 9, N: 100, seed: 1003, arms: 2, name: 'Triangulum', coreName: 'M33 Core', labelCore: true, labelCoreMin: 0.6, labelCoreMax: 40, coreLabelText: 'Triangulum (M33)', coreLabelSub: 'Spiral satellite of M31', jets: 0.15, gasClouds: 1, flattenY: 0.8, dir: 1, vx: -0.22 + (-dy / d) * vrel, vy: -0.2 + (dx / d) * vrel, builtIn: true, haloColor: '#ffb476'});
  const m33M = galaxyMass(m33);
  // dwarf satellites
  const dwarfDefs = [
    {parent: mw, pm: mwM, px: -34, py: -6, pvx: 0.22, pvy: 0.2, ox: 27, oy: -20, R: 3.0, N: 30, seed: 1101, name: 'LMC'},
    {parent: mw, pm: mwM, px: -34, py: -6, pvx: 0.22, pvy: 0.2, ox: 23, oy: -25, R: 2.0, N: 24, seed: 1102, name: 'SMC'},
    {parent: mw, pm: mwM, px: -34, py: -6, pvx: 0.22, pvy: 0.2, ox: -18, oy: 20, R: 2.2, N: 22, seed: 1103, name: 'Sculptor Dwarf'},
    {parent: mw, pm: mwM, px: -34, py: -6, pvx: 0.22, pvy: 0.2, ox: -24, oy: -18, R: 1.8, N: 22, seed: 1104, name: 'Fornax Dwarf'},
    {parent: m31, pm: m31M, px: 34, py: 10, pvx: -0.22, pvy: -0.2, ox: -18, oy: 34, R: 2.2, N: 22, seed: 1105, name: 'NGC 185'},
    {parent: m31, pm: m31M, px: 34, py: 10, pvx: -0.22, pvy: -0.2, ox: 10, oy: 36, R: 2.0, N: 22, seed: 1106, name: 'NGC 147'},
    {parent: m31, pm: m31M, px: 34, py: 10, pvx: -0.22, pvy: -0.2, ox: -36, oy: -8, R: 1.8, N: 20, seed: 1107, name: 'Andromeda I'}
  ];
  for(const dd of dwarfDefs){
    const d2 = Math.hypot(dd.ox, dd.oy), v = Math.sqrt(G * dd.pm / d2) * 0.94;
    U.spawnGalaxy(scene, 'dwarf', dd.px + dd.ox, dd.py + dd.oy, {diskR: dd.R, N: dd.N, seed: dd.seed, name: dd.name, coreName: dd.name + ' Core', vx: dd.pvx + (-dd.oy / d2) * v, vy: dd.pvy + (dd.ox / d2) * v, dir: 1, builtIn: true, haloColor: '#9aa8ff', jets: 0, labelCore: false});
  }
  marker(scene, 0, 78, {text: 'The Local Group', sub: 'Milky Way + Andromeda + ~60 dwarf galaxies', priority: 9, min: 0.7, max: 30, size: 13, color: '#fff0d8'});
  scene.viewRadius = scene.fitRadius = 98;
}

function buildGalaxyCluster(scene, opts){
  opts = opts || {}; const cx = opts.cx || 0, cy = opts.cy || 0; const rnd = U.rng(opts.seed || 7031); const G = scene.G;
  const count = opts.count || 7, spread = opts.spread || 40, N = opts.N || 60;
  const names = ['BCG 1','NGC 4889','NGC 4874','NGC 4884','NGC 4921','NGC 4872','NGC 4869','NGC 4898','NGC 4906','NGC 4911'];
  const defs = [];
  for(let i = 0; i < count; i++){
    const a = rnd() * TWO_PI, rr = spread * (0.15 + 0.85 * Math.pow(rnd(), 0.72));
    const R = i === 0 ? (opts.giantR || 11) : (opts.galaxyR || 8) * (0.55 + rnd() * 0.55);
    const gtype = i === 0 ? 'elliptical' : ['elliptical','spiral','barred','lenticular','dwarf','spiral','elliptical','irregular'][(rnd() * 8) | 0];
    defs.push({x: cx + Math.cos(a) * rr, y: cy + Math.sin(a) * rr * 0.86, R, gtype, N: i === 0 ? Math.round(N * 1.7) : N, seed: (rnd() * 1e9) | 0, T: i === 0 ? 150 : 95});
  }
  let total = 0;
  for(const d of defs) total += (4 * Math.PI * Math.PI * Math.pow(d.R, 3) / (d.T * d.T)) / G;
  const rCore = spread * 0.45, gals = [];
  for(let i = 0; i < count; i++){
    const d = defs[i]; const rx = d.x - cx, ry = d.y - cy; const r = Math.hypot(rx, ry) || 1;
    const v = Math.sqrt(G * total / (r + rCore)) * (0.78 + rnd() * 0.22);
    const vx = -ry / r * v + U.gauss(rnd) * 0.18, vy = rx / r * v + U.gauss(rnd) * 0.18;
    const res = U.spawnGalaxy(scene, d.gtype, d.x, d.y, {diskR: d.R, N: d.N, seed: d.seed, Touter: d.T, name: names[i % names.length], coreName: names[i % names.length] + ' Core', vx, vy, dir: 1, angle: rnd() * TWO_PI, labelCore: false, builtIn: true, haloColor: i === 0 ? '#ffc27d' : '#ffb476', gasClouds: i === 0 ? 2 : 0});
    if(i < 3){ res.bh.label = true; res.bh.labelText = names[i]; res.bh.labelSub = 'Cluster galaxy'; res.bh.labelPriority = 5; res.bh.labelMin = 0.25; res.bh.labelMax = 60; res.bh.labelSize = 10.5; }
    gals.push(res);
  }
  const cl = {id: 'c' + (scene.cseq++), kind: 'galaxyCluster', x: cx, y: cy, radius: spread * 1.02, color: '#ffc38c', seed: (rnd() * 1e9) | 0, free: false, label: opts.label || 'Coma Cluster', labelSub: opts.labelSub || ('Galaxy cluster · ' + count + ' galaxies'), labelPriority: 8, labelMin: 0.2, labelMax: 60, labelColor: '#ffe2bf', labelSize: 12};
  scene.clusters.push(cl);
  return {cluster: cl, galaxies: gals, total};
}

function buildClusterScene(scene){
  galaxyBackdrop(scene, '#0b102e', '#050816', '#02030a', '#35408f', '#7c3f8f');
  buildGalaxyCluster(scene, {cx: 0, cy: 0, spread: 40, count: 7, N: 62, label: 'Coma Cluster', labelSub: 'Galaxy cluster · 7 member galaxies'});
  scene.viewRadius = scene.fitRadius = 66;
}

/* globular cluster spawner (also used by the build catalog) */
function spawnGlobular(scene, cx, cy, opts){
  opts = opts || {};
  const N = opts.N || 160, R = opts.R || 8, G = scene.G || 0.6, rnd = U.rng(opts.seed || 555);
  const a = R * 0.22, Mtot = N * 1.0, stars = [];
  let sx = 0, sy = 0, svx = 0, svy = 0;
  const pos = [], vel = [];
  for(let i = 0; i < N; i++){
    let rr = a / Math.sqrt(Math.pow(rnd(), -2 / 3) - 1);
    if(!(rr > 0) || rr > R * 1.15) rr = R * (0.15 + 0.85 * Math.pow(rnd(), 0.5));
    const ang = rnd() * TWO_PI;
    const x = Math.cos(ang) * rr, y = Math.sin(ang) * rr * (0.88 + 0.16 * rnd());
    const vc = Math.sqrt(G * Mtot / (rr + a));
    const sig = vc * 0.4, vt = vc * 0.74;
    const vx = -Math.sin(ang) * vt + U.gauss(rnd) * sig, vy = Math.cos(ang) * vt + U.gauss(rnd) * sig;
    pos.push([x, y]); vel.push([vx, vy]); sx += x; sy += y; svx += vx; svy += vy;
  }
  sx /= N; sy /= N; svx /= N; svy /= N;
  for(let i = 0; i < N; i++){
    const u = rnd();
    const type = u < 0.34 ? 'star_m' : u < 0.62 ? 'star_k' : u < 0.84 ? 'star_g' : u < 0.92 ? 'star_f' : u < 0.96 ? 'star_a' : 'star_b';
    const d = T[type];
    const rad = R * (0.016 + rnd() * 0.014) * (type === 'star_b' || type === 'star_a' ? 1.3 : 1);
    const st = U.makeBody(type, {name: d.short, x: cx + pos[i][0] - sx, y: cy + pos[i][1] - sy, vx: vel[i][0] - svx, vy: vel[i][1] - svy, physMass: 1.0, massMsun: d.mass, r: rad, visualR: rad * 1.2, baseR: rad, glyph: rad * 1.08, glyphCap: opts.cap || 2.9, seed: (rnd() * 1e9) | 0, ageFrac: 0.42 + rnd() * 0.4, spinPhase: rnd() * 6.28, label: false});
    U.addBody(scene, st); stars.push(st);
  }
  const cl = {id: 'c' + (scene.cseq++), kind: 'globular', x: cx, y: cy, radius: R, seed: (rnd() * 1e9) | 0, free: false, label: opts.label === undefined ? '47 Tucanae' : opts.label, labelSub: opts.labelSub || ('Globular cluster · ' + N + ' stars'), labelPriority: 8, labelMin: 0.2, labelMax: 400, labelColor: '#ffe4bd', labelSize: 12};
  scene.clusters.push(cl);
  return {cluster: cl, stars};
}

function buildGlobularScene(scene){
  galaxyBackdrop(scene, '#0b112c', '#050714', '#02030a', '#3a3f7e', '#7c3f7f');
  spawnGlobular(scene, 0, 0, {N: 190, R: 8.5, seed: 4702, label: '47 Tucanae', labelSub: 'Globular cluster · 190 live stars', cap: 3.0});
  addFieldStars(scene, {n: 26, rMin: 13, rMax: 24, rad: 0.1, seed: 4703});
  scene.viewRadius = scene.fitRadius = 14.5;
  scene.collision = false;
}
/* ============================================================
   STAR SYSTEMS & PLANET SCENES
   ============================================================ */
function buildSolar(scene){
  const res = U.buildSolarSystem(scene, 0, 0, {belt: 95, kuiper: 55, seed: 101, sunName: 'Sun'});
  scene.G = 1; scene.softening = 0.0005; scene.bgStars = 0.78;
  scene.clockRate = 1 / 24 / 1e6; // one Earth year per 24 sim seconds
  scene.meta.solar = true; scene.meta.solarRootId = res.sun.id; scene.meta.earthId = res.planets.earth ? res.planets.earth.id : null;
  galaxyBackdrop(scene, '#0c1434', '#050917', '#02030a', '#324b9c', '#7c3f7e');
  res.sun.label = true; res.sun.labelText = 'Sun'; res.sun.labelSub = 'G-type main-sequence star';
  scene.viewRadius = scene.fitRadius = 2.78;
}

function buildTrappist(scene){
  const G = scene.G, rnd = U.rng(5522);
  galaxyBackdrop(scene, '#190f19', '#0a0714', '#030208', '#7a2c46', '#3b2b7a');
  scene.G = 1; scene.softening = 0.05; scene.bgStars = 0.7;
  const star = U.makeBody('star_m', {name: 'TRAPPIST-1', x: 0, y: 0, physMass: 2.2, massMsun: 0.09, r: 0.95, visualR: 0.95, rKm: 0.12 * U.RSUN, tempK: 2560, color: '#ff7d5c', color2: '#ffcfae', ageFrac: 0.72, phase: 'main', label: true, labelText: 'TRAPPIST-1', labelPriority: 7, labelMin: 0.2, labelMax: 400, labelSub: 'Ultracool red dwarf · 0.09 M☉', seed: 5521});
  star.baseR = star.r; star.lifeSec = 300; star.lifeMyr = 100000;
  star.satG = G * star.physMass; star.satMass = 1; star.satSoft = 0.05; star.showOrbits = true;
  U.addBody(scene, star);
  const defs = [
    ['b','planet_lava', 1.9, 0.25, 4.0, 0.02, 620],
    ['c','planet_desert', 2.45, 0.27, 4.4, 0.03, 480],
    ['d','planet_ocean', 3.05, 0.29, 5.0, 0.02, 360],
    ['e','planet_ocean', 3.7, 0.31, 5.2, 0.015, 290],
    ['f','planet_ice', 4.55, 0.33, 5.4, 0.025, 230],
    ['g','planet_ice', 5.6, 0.37, 5.8, 0.04, 190],
    ['h','planet_ice', 6.9, 0.35, 4.6, 0.06, 160]
  ];
  const mu = G * star.physMass;
  for(const [letter, type, a, rr, cap, e, tempK] of defs){
    const d = T[type];
    const st = U.elementsState(mu, a, e, rnd() * TWO_PI, rnd() * TWO_PI);
    const p = U.makeBody(type, {name: 'TRAPPIST-1 ' + letter, parentId: star.id, lx: st.x, ly: st.y, lvx: st.vx, lvy: st.vy, r: rr, visualR: rr, baseR: rr, earthMass: d.earth, massMsun: d.earth * 3.003e-6, physMass: d.earth * 0.00012, glyph: cap / 72, glyphCap: cap, orbitR: a, orbitE: e, orbitRot: rnd() * TWO_PI, label: true, labelText: 'TRAPPIST-1 ' + letter, labelPriority: 4, labelMin: 0.6, labelMax: 900, ageFrac: 0.35, seed: (rnd() * 1e9) | 0, tempK, color: d.c1, color2: d.c2, kind: d.kind, ring: false});
    p._closeZoom = 86 / rr; p._a = a;
    U.addBody(scene, p);
  }
  marker(scene, 0, 8.8, {text: 'TRAPPIST-1 system', sub: '7 temperate rocky worlds · 40 ly away', priority: 8, min: 0.5, max: 26, size: 12, color: '#ffe6d4'});
  scene.viewRadius = scene.fitRadius = 11.5;
}

function buildBinaryScene(scene){
  galaxyBackdrop(scene, '#0e1330', '#060817', '#02030a', '#3d4a9c', '#8a447e');
  U.buildStarSystem(scene, 'binary', 0, 0, {seed: 402});
  marker(scene, 0, 17.5, {text: 'Alpha–Beta binary system', sub: 'Two stars + circumbinary worlds', priority: 8, min: 0.4, max: 26, size: 12, color: '#ffeed6'});
  scene.viewRadius = scene.fitRadius = 19.5;
  scene.softening = 0.2;
}

function buildSingleSystemScene(scene){
  galaxyBackdrop(scene, '#0e1330', '#060817', '#02030a', '#3d4a9c', '#8a447e');
  U.buildStarSystem(scene, 'single', 0, 0, {seed: 401, name: 'Aurelia'});
  marker(scene, 0, 15, {text: 'Aurelia system', sub: '1 star · 5 planets · live orbits', priority: 8, min: 0.4, max: 26, size: 12, color: '#ffeed6'});
  scene.viewRadius = scene.fitRadius = 16.5;
  scene.softening = 0.2;
}

/* generic planet close-up builder (planet root + moons + distant sun for lighting) */
function buildPlanetScene(scene, spec){
  galaxyBackdrop(scene, spec.c0 || '#0c1230', spec.c1 || '#050816', spec.c2 || '#02030a', spec.wash || '#33459c', spec.wash2 || '#7c3f8f');
  const G = scene.G, rnd = U.rng(spec.seed || 7001);
  const sunDir = spec.sunDir || [-0.78, -0.62];
  // distant sun so the planet has a real light direction
  const sun = addFieldStars(scene, {n: 1, rMin: 1, rMax: 1, rad: 1.1, seed: 9, type: 'star_g', gravityOff: true, cx: sunDir[0] * 44, cy: sunDir[1] * 44, physMass: 1})[0];
  sun.x = sunDir[0] * 44; sun.y = sunDir[1] * 44; sun.glyphCap = 8;
  const d = T[spec.type];
  const p = U.makeBody(spec.type, {name: spec.name, x: 0, y: 0, r: spec.r || 1.7, visualR: spec.r || 1.7, baseR: spec.r || 1.7, physMass: spec.mass || 6.0, massMsun: d.mass || 0.000003, earthMass: d.earth, rKm: d.radKm, tempK: spec.tempK ?? d.temp, color: spec.color || d.c1, color2: spec.color2 || d.c2, kind: d.kind, ring: spec.ring ?? !!d.ring, ringTilt: spec.ringTilt, ringColor: spec.ringColor, ageFrac: 0.38, label: true, labelText: spec.name, labelPriority: 8, labelMin: 0.05, labelMax: 220, labelSub: spec.sub || null, seed: spec.seed || 7001, spinPhase: 0.6});
  p.satG = G * p.physMass; p.satMass = 1; p.satSoft = 0.03; p.showOrbits = true;
  U.addBody(scene, p);
  const moons = spec.moons || [];
  for(const m of moons){
    const md = T.moon; const a = m.a, rr = m.r || 0.36;
    const muM = G * p.physMass;
    const st = U.elementsState(muM, a, m.e || 0.01, rnd() * TWO_PI, rnd() * TWO_PI);
    const mb = U.makeBody('moon', {name: m.name, parentId: p.id, lx: st.x, ly: st.y, lvx: st.vx, lvy: st.vy, r: rr, visualR: rr, baseR: rr, physMass: 0.02, earthMass: md.earth, massMsun: 1e-8, rKm: md.radKm, tempK: 220, color: m.color || '#c8c6c2', color2: m.color2 || '#8b8883', kind: 'rocky', glyph: 3.0 / 72, glyphCap: 3.0, orbitR: a, orbitE: m.e || 0.01, orbitRot: rnd() * TWO_PI, label: true, labelText: m.name, labelPriority: 4, labelMin: 0.7, labelMax: 800, ageFrac: 0.3, seed: (rnd() * 1e9) | 0});
    mb._closeZoom = 86 / rr;
    U.addBody(scene, mb);
  }
  scene.viewRadius = scene.fitRadius = spec.viewR || 9;
  scene.meta.planetId = p.id;
  if(spec.extra) spec.extra(scene, p);
  return p;
}

function buildEarthMoon(scene){
  buildPlanetScene(scene, {type: 'planet_ocean', name: 'Earth', r: 1.8, sub: 'Ocean world · 1 AU · 288 K', seed: 7101, viewR: 8.6, moons: [{name: 'Moon', a: 4.6, r: 0.48, e: 0.03}]});
}
function buildJupiter(scene){
  buildPlanetScene(scene, {type: 'gas_giant', name: 'Jupiter', r: 1.65, sub: 'Gas giant · 318 M⊕', seed: 7202, viewR: 9.8, moons: [
    {name: 'Io', a: 3.2, r: 0.3, color: '#e8d27a', color2: '#c57b38'},
    {name: 'Europa', a: 4.0, r: 0.3, color: '#d8c9ad', color2: '#b78c60'},
    {name: 'Ganymede', a: 4.95, r: 0.38, color: '#b3a89a', color2: '#7b6a5b'},
    {name: 'Callisto', a: 6.2, r: 0.36, color: '#8c8177', color2: '#574c44'}
  ]});
}
function buildSaturn(scene){
  buildPlanetScene(scene, {type: 'ringed_giant', name: 'Saturn', r: 1.55, sub: 'Ringed gas giant · 95 M⊕', seed: 7303, viewR: 11, ring: true, ringTilt: -0.14, ringColor: '#ecd9b0', moons: [
    {name: 'Enceladus', a: 4.0, r: 0.2, color: '#f0f4f6', color2: '#c0d2dc'},
    {name: 'Rhea', a: 5.0, r: 0.27, color: '#d9d3ca', color2: '#9d958a'},
    {name: 'Titan', a: 6.4, r: 0.38, color: '#e0aa58', color2: '#b67230'},
    {name: 'Iapetus', a: 8.2, r: 0.24, color: '#c2b39e', color2: '#6e6257'}
  ]});
}
function buildLavaWorld(scene){
  buildPlanetScene(scene, {type: 'planet_lava', name: 'Vulcanis', r: 1.8, sub: 'Molten lava world · 1,350 K', seed: 7404, viewR: 6.8, tempK: 1350, wash: '#7a2434', wash2: '#8a3a1f', moons: [{name: 'Cinder', a: 3.9, r: 0.34, color: '#8b6a5f', color2: '#4b3833'}]});
}
function buildIceWorld(scene){
  buildPlanetScene(scene, {type: 'planet_ice', name: 'Nivara', r: 1.6, sub: 'Frozen ice world · 170 K', seed: 7505, viewR: 7, tempK: 170, wash: '#28528f', wash2: '#3f3a8f', moons: [{name: 'Frost', a: 3.5, r: 0.3, color: '#b9d7ec', color2: '#7a96ad'}, {name: 'Rime', a: 4.8, r: 0.24, color: '#c8dbe8', color2: '#8497a8'}]});
}

function buildAsteroidBelt(scene){
  galaxyBackdrop(scene, '#0c1434', '#050917', '#02030a', '#324b9c', '#7c3f7e');
  const G = scene.G, rnd = U.rng(7601);
  const sun = U.makeBody('star_g', {name: 'Helion', x: 0, y: 0, physMass: 4.6, massMsun: 0.96, r: 1.05, visualR: 1.05, ageFrac: 0.42, label: true, labelText: 'Helion', labelPriority: 7, labelMin: 0.3, labelMax: 800, labelSub: 'G-type main-sequence star', seed: 7600});
  sun.baseR = sun.r; sun.satG = G * sun.physMass; sun.satMass = 1; sun.satSoft = 0.08; sun.showOrbits = true;
  U.addBody(scene, sun);
  const defs = [
    ['planet_rocky', 'Cinder', 3.7, 0.36, 4.2, 0.03],
    ['planet_ocean', 'Maris', 5.6, 0.42, 4.9, 0.02],
    ['gas_giant', 'Taurus', 9.1, 0.66, 6.4, 0.04]
  ];
  const mu = G * sun.physMass;
  defs.forEach(([type, name, a, rr, cap, e], i) => {
    const d = T[type]; const st = U.elementsState(mu, a, e, rnd() * TWO_PI, rnd() * TWO_PI);
    const p = U.makeBody(type, {name, parentId: sun.id, lx: st.x, ly: st.y, lvx: st.vx, lvy: st.vy, r: rr, visualR: rr, baseR: rr, earthMass: d.earth, massMsun: d.earth * 3.003e-6, physMass: d.earth * 0.00012, glyph: cap / 72, glyphCap: cap, orbitR: a, orbitE: e, orbitRot: rnd() * TWO_PI, label: true, labelText: name, labelPriority: 5, labelMin: 0.4, labelMax: 900, ageFrac: 0.32, seed: (rnd() * 1e9) | 0, tempK: d.temp, color: d.c1, color2: d.c2, kind: d.kind, ring: false});
    p._closeZoom = 86 / rr; p._a = a; U.addBody(scene, p);
  });
  for(let i = 0; i < 44; i++){
    const a = 6.5 + rnd() * 1.3, st = U.elementsState(mu, a, rnd() * 0.12, rnd() * TWO_PI, rnd() * TWO_PI);
    const rr = 0.07 + rnd() * 0.1;
    const ab = U.makeBody('asteroid', {name: 'Belt Rock ' + (i + 1), parentId: sun.id, lx: st.x, ly: st.y, lvx: st.vx, lvy: st.vy, r: rr, visualR: rr, baseR: rr, physMass: 1e-6, earthMass: 1e-6, glyph: 1.0 / 72, glyphCap: 1.2, orbitR: a, orbitE: 0.1, orbitRot: rnd() * TWO_PI, label: false, seed: (rnd() * 1e9) | 0, color: '#a3937f', color2: '#5e554c'});
    ab.orbitR = undefined; U.addBody(scene, ab);
  }
  for(let i = 0; i < 2; i++){
    const a = 12 + i * 1.6, e = i ? 0.72 : 0.58, st = U.elementsState(mu, a, e, rnd() * TWO_PI, i ? 2.2 : 0.7);
    const cb = U.makeBody('comet', {name: i ? 'Kite' : 'Ember', parentId: sun.id, lx: st.x, ly: st.y, lvx: st.vx, lvy: st.vy, r: 0.16, visualR: 0.16, baseR: 0.16, physMass: 1e-9, earthMass: 1e-9, glyph: 1.5 / 72, glyphCap: 1.7, orbitR: a, orbitE: e, orbitRot: rnd() * TWO_PI, label: true, labelText: i ? 'Comet Kite' : 'Comet Ember', labelPriority: 3, labelMin: 0.5, labelMax: 700, ageFrac: 0.4, seed: (rnd() * 1e9) | 0, color: '#b9ecff', color2: '#ffffff', orbitColor: 'rgba(150,200,255,0.18)'});
    cb._closeZoom = 400; U.addBody(scene, cb);
  }
  marker(scene, 0, 12.4, {text: 'Helion system', sub: 'Terrestrial worlds, gas giant & a crowded belt', priority: 8, min: 0.4, max: 22, size: 12, color: '#ffeed6'});
  scene.viewRadius = scene.fitRadius = 13.6;
  scene.softening = 0.08;
}

/* ============================================================
   STELLAR OBJECTS
   ============================================================ */
function buildSgrA(scene){
  galaxyBackdrop(scene, '#0d1028', '#060712', '#020209', '#40316e', '#7b3358');
  const G = 1, rnd = U.rng(9101);
  const bh = U.makeBody('smbh', {name: 'Sagittarius A*', x: 0, y: 0, physMass: 90, massMsun: 4.3e6, rKm: 1.27e7, r: 2.0, visualR: 2.0, baseR: 2.0, glyph: 2.0, glyphCap: 60, jets: 0.24, flare: 0.28, label: true, labelText: 'Sagittarius A*', labelSub: '4.3 million M☉ · galactic nucleus', labelPriority: 8, labelMin: 0.2, labelMax: 400, seed: 9100, spinPhase: 1.2, glowR: 2.0});
  U.addBody(scene, bh);
  const names = ['S1','S2','S4','S6','S8','S9','S12','S13'];
  for(let i = 0; i < 8; i++){
    const a = 5.2 + i * 2.15 + rnd() * 0.8, e = i === 1 ? 0.42 : rnd() * 0.28;
    const type = ['star_b','star_o','star_b','star_a','star_o','star_b','star_a','star_g'][i];
    const d = T[type]; const rr = 0.42 + rnd() * 0.22;
    const v = Math.sqrt(G * bh.physMass / a) * Math.sqrt(1 - e * e) * (i === 1 ? 0.86 : 1);
    const ang = rnd() * TWO_PI, dirn = i % 2 ? 1 : -1;
    const st = U.makeBody(type, {name: names[i], x: Math.cos(ang) * a * (1 - e), y: Math.sin(ang) * a * Math.sqrt(1 - e * e), vx: -Math.sin(ang) * v * dirn, vy: Math.cos(ang) * v * dirn, physMass: 0.22, massMsun: d.mass, r: rr, visualR: rr, baseR: rr, glyph: rr, glyphCap: 5.5, label: i < 3, labelText: names[i], labelSub: i === 1 ? 'Star on a 16-year orbit' : null, labelPriority: 4, labelMin: 0.25, labelMax: 60, ageFrac: 0.2, seed: (rnd() * 1e9) | 0});
    U.addBody(scene, st);
  }
  // two dusty gas streams spiralling in
  for(let i = 0; i < 2; i++){
    const a = 9 + i * 6, ang = i * 2.4 + 0.5, v = Math.sqrt(G * bh.physMass / (2 * a)) * 0.82;
    const gc = U.makeBody('gas_cloud', {name: i ? 'G2 Dusty Stream' : 'G1 Gas Stream', x: Math.cos(ang) * a, y: Math.sin(ang) * a, vx: -Math.sin(ang) * v, vy: Math.cos(ang) * v, physMass: 2.2, r: 1.35, visualR: 1.35, baseR: 1.35, gravityOff: false, noCollide: true, label: i === 0, labelText: 'G1 Gas Stream', labelMin: 0.3, labelMax: 40, labelPriority: 3, ageFrac: 0.5, seed: (rnd() * 1e9) | 0, alpha: 0.85});
    gc.collapse = 70; U.addBody(scene, gc);
  }
  addFieldStars(scene, {n: 46, rMin: 12, rMax: 34, rad: 0.16, seed: 9102, physMass: 0.2});
  marker(scene, 0, 27, {text: 'Sagittarius A*', sub: 'Stars trace the black hole’s gravity', priority: 9, min: 0.5, max: 20, size: 13, color: '#ffe6c8'});
  scene.viewRadius = scene.fitRadius = 28; scene.softening = 0.3; scene.G = 1;
}

function buildQuasar(scene){
  galaxyBackdrop(scene, '#0a1232', '#04081a', '#010207', '#2c58b0', '#6a3ac0');
  const G = 0.8, rnd = U.rng(9201);
  const q = U.makeBody('quasar', {name: 'Quasar 3C 273', x: 0, y: 0, physMass: 130, massMsun: 2e9, rKm: 3.6e9, r: 1.8, visualR: 1.8, baseR: 1.8, glyph: 1.8, glyphCap: 70, jets: 1, flare: 0.36, label: true, labelText: 'Quasar 3C 273', labelSub: 'Active galactic nucleus · 2.4 billion ly', labelPriority: 8, labelMin: 0.2, labelMax: 300, seed: 9200, spinPhase: 0.4});
  U.addBody(scene, q);
  addFieldStars(scene, {n: 110, rMin: 7, rMax: 31, rad: 0.19, seed: 9202, physMass: 0.05, gravityOff: false});
  // make the host-galaxy stars orbit the quasar
  for(const b of scene.bodies){
    if(b === q || b.cat !== 'stars') continue;
    const r = Math.hypot(b.x, b.y) || 1; const v = Math.sqrt(G * q.physMass / r) * (0.94 + rnd() * 0.1);
    b.vx = -b.y / r * v + U.gauss(rnd) * 0.1; b.vy = b.x / r * v + U.gauss(rnd) * 0.1;
    b.ageFrac = 0.15 + rnd() * 0.45;
  }
  for(let i = 0; i < 3; i++){
    const a = 13 + i * 5.5, ang = rnd() * TWO_PI, v = Math.sqrt(G * q.physMass / a) * 0.86;
    const gc = U.makeBody('gas_cloud', {name: 'Infalling Cloud ' + String.fromCharCode(65 + i), x: Math.cos(ang) * a, y: Math.sin(ang) * a, vx: -Math.sin(ang) * v, vy: Math.cos(ang) * v, physMass: 2.5, r: 2.2, visualR: 2.2, baseR: 2.2, gravityOff: false, noCollide: true, label: i === 0, labelText: 'Infalling Gas', labelMin: 0.25, labelMax: 50, labelPriority: 3, ageFrac: 0.5, seed: (rnd() * 1e9) | 0, alpha: 0.85});
    gc.collapse = 80; U.addBody(scene, gc);
  }
  scene.viewRadius = scene.fitRadius = 38; scene.softening = 0.4; scene.G = G;
}

function buildPulsarScene(scene){
  galaxyBackdrop(scene, '#0b1030', '#050818', '#02030a', '#2b4a9c', '#5a3a9a');
  const G = 1, rnd = U.rng(9301);
  const ps = U.makeBody('pulsar', {name: 'PSR B1919+21', x: 0, y: 0, physMass: 1.4, massMsun: 1.4, rKm: 12, r: 0.8, visualR: 0.8, baseR: 0.8, glyph: 0.8, glyphCap: 8, label: true, labelText: 'PSR B1919+21', labelSub: 'Pulsar · 1.34 s rotation', labelPriority: 8, labelMin: 0.2, labelMax: 300, seed: 9300, spinPhase: 0.3});
  ps.satG = G * ps.physMass; ps.satMass = 1; ps.satSoft = 0.05; ps.showOrbits = true;
  U.addBody(scene, ps);
  const defs = [['super_earth', 'Bellerophon', 4.4, 0.34, 5.0, 0.05], ['planet_ice', 'Echo', 7.1, 0.3, 4.4, 0.09]];
  for(const [type, name, a, rr, cap, e] of defs){
    const d = T[type]; const st = U.elementsState(G * ps.physMass, a, e, rnd() * TWO_PI, rnd() * TWO_PI);
    const p = U.makeBody(type, {name, parentId: ps.id, lx: st.x, ly: st.y, lvx: st.vx, lvy: st.vy, r: rr, visualR: rr, baseR: rr, earthMass: d.earth, massMsun: d.earth * 3.003e-6, physMass: d.earth * 0.00012, glyph: cap / 72, glyphCap: cap, orbitR: a, orbitE: e, orbitRot: rnd() * TWO_PI, label: true, labelText: name, labelPriority: 4, labelMin: 0.5, labelMax: 800, ageFrac: 0.32, seed: (rnd() * 1e9) | 0, tempK: d.temp, color: d.c1, color2: d.c2, kind: d.kind, ring: false});
    p._closeZoom = 86 / rr; U.addBody(scene, p);
  }
  marker(scene, 0, 10.2, {text: 'PSR B1919+21', sub: 'A lighthouse neutron star with worlds', priority: 8, min: 0.5, max: 26, size: 12, color: '#d9ecff'});
  scene.viewRadius = scene.fitRadius = 11.2; scene.softening = 0.12; scene.G = G;
}

function buildStellarBH(scene){
  galaxyBackdrop(scene, '#0d1028', '#060712', '#020209', '#40316e', '#7b3358');
  const G = 1, rnd = U.rng(9401);
  const bh = U.makeBody('stellar_bh', {name: 'Cygnus X-1', x: 0, y: 0, physMass: 14, massMsun: 21.2, rKm: 63, r: 0.95, visualR: 0.95, baseR: 0.95, glyph: 0.95, glyphCap: 36, jets: 0.2, flare: 0.18, label: true, labelText: 'Cygnus X-1', labelSub: 'Stellar-mass black hole · 21 M☉', labelPriority: 8, labelMin: 0.2, labelMax: 300, seed: 9400, spinPhase: 0.9});
  U.addBody(scene, bh);
  const names = ['HDE 226868', 'Donor B', 'Donor C', 'Donor D', 'Donor E'];
  for(let i = 0; i < 5; i++){
    const a = 3.3 + i * 1.25 + rnd() * 0.3, e = 0.04 + rnd() * 0.12;
    const type = i === 0 ? 'star_o' : (i % 2 ? 'star_b' : 'star_a'); const d = T[type]; const rr = i === 0 ? 0.6 : 0.34 + rnd() * 0.14;
    const st = U.elementsState(G * bh.physMass, a, e, rnd() * TWO_PI, rnd() * TWO_PI);
    const s = U.makeBody(type, {name: names[i], x: st.x, y: st.y, vx: st.vx, vy: st.vy, physMass: 0.25, massMsun: d.mass, r: rr, visualR: rr, baseR: rr, glyph: rr, glyphCap: 5, label: i === 0, labelText: 'HDE 226868', labelSub: 'Blue supergiant donor star', labelMin: 0.25, labelMax: 60, labelPriority: 4, ageFrac: 0.25, seed: (rnd() * 1e9) | 0});
    U.addBody(scene, s);
  }
  for(let i = 0; i < 2; i++){
    const a = 4.6 + i * 2.4, ang = i * 2.6 + 0.4, v = Math.sqrt(G * bh.physMass / a) * 0.88;
    const gc = U.makeBody('gas_cloud', {name: i ? 'Accretion Stream B' : 'Accretion Stream A', x: Math.cos(ang) * a, y: Math.sin(ang) * a, vx: -Math.sin(ang) * v, vy: Math.cos(ang) * v, physMass: 1.6, r: 0.95, visualR: 0.95, baseR: 0.95, noCollide: true, label: i === 0, labelText: 'Accretion Stream', labelMin: 0.3, labelMax: 40, labelPriority: 3, ageFrac: 0.5, seed: (rnd() * 1e9) | 0, alpha: 0.85});
    gc.collapse = 75; U.addBody(scene, gc);
  }
  addFieldStars(scene, {n: 22, rMin: 9, rMax: 17, rad: 0.13, seed: 9403, physMass: 0.2});
  marker(scene, 0, 12.4, {text: 'Cygnus X-1', sub: 'X-ray binary feeding on a blue supergiant', priority: 9, min: 0.5, max: 20, size: 12, color: '#ffe6c8'});
  scene.viewRadius = scene.fitRadius = 12.8; scene.softening = 0.15; scene.G = G;
}

/* ============================================================
   NEBULA & GAS SCENES
   ============================================================ */
function addNebula(scene, type, name, x, y, vR, opts){
  opts = opts || {}; const d = T[type]; const rnd = opts.rnd || Math.random;
  const b = U.makeBody(type, {name, x, y, r: vR, visualR: vR, baseR: vR, massMsun: d.mass, physMass: opts.physMass ?? 0, gravityOff: opts.gravityOff ?? true, noCollide: true, label: opts.label ?? true, labelPriority: opts.priority || 5, labelMin: opts.min ?? 0.4, labelMax: opts.max ?? 900, ageFrac: 0.4, seed: opts.seed ?? ((rnd() * 1e9) | 0), spinPhase: rnd() * 6.28, dir: opts.dir ?? 1, alpha: opts.alpha ?? 0.95});
  b.labelText = name; b.labelSub = opts.sub || null; b.labelSize = opts.size || 11; b.labelColor = opts.color || '#e6ecff';
  if(opts.dx !== undefined){ b.vx = opts.dx; b.vy = opts.dy || 0; }
  U.addBody(scene, b); return b;
}

function buildOrion(scene){
  galaxyBackdrop(scene, '#17102e', '#080817', '#02030a', '#7a2b6c', '#2a3b8c');
  const rnd = U.rng(8008);
  const neb = (type, name, x, y, vR, opts) => addNebula(scene, type, name, x, y, vR, Object.assign({rnd}, opts || {}));
  neb('emission_nebula', 'Orion Nebula (M42)', 0, 0, 8.2, {alpha: 0.92, priority: 7});
  neb('emission_nebula', 'De Mairan’s Nebula (M43)', 4.2, -2.6, 4.2, {alpha: 0.8, color: '#ff7bb0', label: true, priority: 4, min: 0.8});
  neb('dark_nebula', 'Dust Lane', -1.8, 1.6, 3.6, {alpha: 0.9, label: true, priority: 3, min: 1.0});
  neb('reflection_nebula', 'NGC 1977', -5.2, -1.4, 4.0, {alpha: 0.82, label: true, priority: 3, min: 1.0});
  const cloud = U.makeBody('gas_cloud', {name: 'Orion Molecular Core', x: 1.4, y: -1.2, r: 2.3, visualR: 2.3, baseR: 2.3, physMass: 9, massMsun: 2000, gravityOff: true, noCollide: true, label: true, labelPriority: 4, labelMin: 0.5, labelMax: 400, ageFrac: 0.5, seed: 999, alpha: 0.9});
  cloud.collapse = 47; cloud.labelText = 'Collapsing Core'; U.addBody(scene, cloud);
  // Trapezium cluster
  const trap = [[0.4,-0.5,'star_o','θ¹ Orionis C'],[1.3,-0.9,'star_b','θ¹ Orionis A'],[0.9,0.2,'star_b','θ¹ Orionis B'],[1.9,-0.1,'star_o','θ¹ Orionis D'],[-0.3,-1.2,'star_b','θ¹ Orionis E'],[2.5,0.5,'star_a','θ¹ Orionis F']];
  trap.forEach(([x, y, type, name], i) => {
    const d = T[type]; const rr = 0.36 + rnd() * 0.14;
    const b = U.makeBody(type, {name, x: 0.8 + x, y: -0.4 + y, vx: (rnd() - 0.5) * 0.25, vy: (rnd() - 0.5) * 0.25, r: rr, visualR: rr, baseR: rr, glyph: rr, glyphCap: 6, physMass: 2.4, massMsun: d.mass, label: i === 0, labelPriority: 6, labelMin: 0.6, labelMax: 120, ageFrac: 0.06, seed: (rnd() * 1e9) | 0});
    b.labelText = name; b.labelSub = i === 0 ? 'Trapezium cluster' : null; U.addBody(scene, b);
  });
  addFieldStars(scene, {n: 30, rMin: 5, rMax: 17, rad: 0.14, seed: 8009});
  marker(scene, 0, 12.6, {text: 'Orion Nebula', sub: 'Stellar nursery · 1,344 ly · gas collapsing into new stars', priority: 9, min: 0.45, max: 20, size: 12.5, color: '#ffd9ea'});
  scene.viewRadius = scene.fitRadius = 17; scene.softening = 0.3;
}

function buildCarina(scene){
  galaxyBackdrop(scene, '#191026', '#080716', '#02030a', '#8a3458', '#3c3a9c');
  const rnd = U.rng(8108);
  const neb = (type, name, x, y, vR, opts) => addNebula(scene, type, name, x, y, vR, Object.assign({rnd}, opts || {}));
  neb('emission_nebula', 'Carina Nebula (NGC 3372)', 0, 0, 9.2, {alpha: 0.9, priority: 7});
  neb('dark_nebula', 'Keyhole Dust', 2.2, 1.2, 4.2, {alpha: 0.9, label: true, sub: 'Dense dust silhouette', priority: 4, min: 0.8});
  neb('emission_nebula', 'Southern Pillars', -4.4, -2.4, 4.4, {alpha: 0.76, color: '#ff6e9e', label: true, priority: 3, min: 1.0});
  neb('reflection_nebula', 'Blue Halo', 5.4, -3.4, 3.0, {alpha: 0.7, label: false});
  const eta = U.makeBody('star_o', {name: 'η Carinae', x: -1.2, y: -0.8, physMass: 6.5, massMsun: 100, r: 0.9, visualR: 0.9, baseR: 0.9, glyph: 0.8, glyphCap: 14, label: true, labelPriority: 7, labelMin: 0.3, labelMax: 120, ageFrac: 0.02, seed: 8111});
  eta.labelText = 'η Carinae'; eta.labelSub = 'Luminous blue variable · 100 M☉'; eta.vx = 0.04; eta.vy = -0.03; U.addBody(scene, eta);
  for(let i = 0; i < 5; i++){
    const d = T.star_o; const ang = rnd() * TWO_PI, rr = 2.2 + rnd() * 4.5;
    U.addBody(scene, U.makeBody(i % 2 ? 'star_o' : 'star_b', {name: d.short, x: Math.cos(ang) * rr, y: Math.sin(ang) * rr, physMass: 2.0, r: 0.36 + rnd() * 0.16, visualR: 0.42, baseR: 0.42, glyph: 0.4, glyphCap: 6, ageFrac: 0.05, seed: (rnd() * 1e9) | 0}));
  }
  const snr = addNebula('snr', 'SN 185 Remnant', -4.8, 3.0, 2.6, {alpha: 0.7, label: false});
  snr.vr = 0.006; snr.vrMax = 4.2; snr.life = 220; snr.age = 0;
  addFieldStars(scene, {n: 26, rMin: 8, rMax: 19, rad: 0.15, seed: 8112});
  marker(scene, 0, 14.2, {text: 'Carina Nebula', sub: 'Giant star-forming complex · 8,500 ly', priority: 9, min: 0.45, max: 20, size: 12.5, color: '#ffd9ea'});
  scene.viewRadius = scene.fitRadius = 19.5; scene.softening = 0.3;
}

function buildPleiades(scene){
  galaxyBackdrop(scene, '#0b1232', '#050817', '#02030a', '#2c4aa8', '#7a3f92');
  const rnd = U.rng(8208);
  addNebula(scene, 'reflection_nebula', 'Pleiades (M45)', 0.5, 0, 9.4, {alpha: 0.9, rnd, priority: 7, min: 0.4, max: 80});
  const names = ['Alcyone','Atlas','Electra','Maia','Merope','Taygeta','Pleione','Celaeno','Asterope','Sterope II'];
  for(let i = 0; i < 26; i++){
    const hot = i < 9; const type = hot ? ['star_b','star_b','star_b','star_a','star_b','star_a','star_b','star_a','star_b'][i] : (rnd() < 0.5 ? 'star_a' : 'star_f');
    const d = T[type]; const ang = rnd() * TWO_PI, rr = hot ? rnd() * 5.6 : 5 + rnd() * 7.5;
    const rad = hot ? 0.34 + rnd() * 0.2 : 0.18 + rnd() * 0.12;
    const b = U.makeBody(type, {name: hot ? names[i] : d.short, x: Math.cos(ang) * rr, y: Math.sin(ang) * rr * 0.85, vx: -Math.sin(ang) * rr * 0.016 + U.gauss(rnd) * 0.05, vy: Math.cos(ang) * rr * 0.016 + U.gauss(rnd) * 0.05, physMass: 1.0, massMsun: d.mass, r: rad, visualR: rad * 1.3, baseR: rad, glyph: rad * 1.1, glyphCap: 6, label: hot && i < 5, labelPriority: 5, labelMin: 0.5, labelMax: 80, ageFrac: hot ? 0.05 + rnd() * 0.04 : 0.3, seed: (rnd() * 1e9) | 0});
    b.labelText = names[i] || d.short; b.labelSub = hot ? null : null; U.addBody(scene, b);
  }
  addFieldStars(scene, {n: 22, rMin: 11, rMax: 18, rad: 0.13, seed: 8209});
  marker(scene, 0, 11.8, {text: 'Pleiades (M45)', sub: 'Open star cluster bathing in blue reflection haze · 444 ly', priority: 9, min: 0.45, max: 20, size: 12.5, color: '#dbe9ff'});
  scene.viewRadius = scene.fitRadius = 14.5; scene.softening = 0.3;
}

function buildRingNebula(scene){
  galaxyBackdrop(scene, '#0b1130', '#050817', '#02030a', '#25506e', '#3d4a9c');
  const rnd = U.rng(8308);
  addNebula(scene, 'planetary_nebula', 'Ring Nebula (M57)', 0, 0, 5.4, {alpha: 0.95, rnd, priority: 8, min: 0.3, max: 120, color: '#6ce8c8'});
  const pn = scene.bodies[scene.bodies.length - 1];
  pn.vr = 0.006; pn.vrMax = 8.2; pn.fade = false; pn.life = 600; pn.age = 0;
  const wd = U.makeBody('white_dwarf', {name: 'Central White Dwarf', x: 0, y: 0, physMass: 1.0, massMsun: 0.61, rKm: 0.012 * U.RSUN, r: 0.36, visualR: 0.36, baseR: 0.36, glyph: 0.36, glyphCap: 6, gravityOff: true, label: true, labelPriority: 6, labelMin: 0.6, labelMax: 240, ageFrac: 0.4, seed: 8300, phase: 'remnant'});
  wd.labelText = 'Central White Dwarf'; wd.labelSub = '0.61 M☉ stellar ember'; U.addBody(scene, wd);
  addFieldStars(scene, {n: 28, rMin: 8, rMax: 16, rad: 0.14, seed: 8309});
  marker(scene, 0, 11, {text: 'Ring Nebula (M57)', sub: 'Planetary nebula shed by a dying Sun-like star · 2,570 ly', priority: 9, min: 0.45, max: 20, size: 12.5, color: '#d4fff4'});
  scene.viewRadius = scene.fitRadius = 13.5; scene.softening = 0.3;
}

function buildCrab(scene){
  galaxyBackdrop(scene, '#0e1028', '#060712', '#020209', '#3e3a8c', '#7a3a5c');
  const rnd = U.rng(8408);
  addNebula(scene, 'emission_nebula', 'Crab Nebula Halo', 0, 0, 4.2, {alpha: 0.32, rnd, label: false});
  const snr = addNebula(scene, 'snr', 'Crab Nebula (M1)', 0, 0, 5.4, {alpha: 0.95, rnd, priority: 7, min: 0.3, max: 80});
  snr.vr = 0.012; snr.vrMax = 9.6; snr.life = 400; snr.age = 0;
  const ps = U.makeBody('pulsar', {name: 'Crab Pulsar', x: 0, y: 0, physMass: 1.4, massMsun: 1.4, rKm: 12, r: 0.55, visualR: 0.55, baseR: 0.55, glyph: 0.55, glyphCap: 8, gravityOff: true, label: true, labelPriority: 7, labelMin: 0.5, labelMax: 200, ageFrac: 0.2, seed: 8400, spinPhase: 0.5});
  ps.labelText = 'Crab Pulsar'; ps.labelSub = 'Neutron star · 33 ms rotation, remnant of SN 1054'; U.addBody(scene, ps);
  addFieldStars(scene, {n: 34, rMin: 7, rMax: 17, rad: 0.15, seed: 8409});
  marker(scene, 0, 13.8, {text: 'Crab Nebula (M1)', sub: 'Supernova remnant · expanding shock shell · 6,500 ly', priority: 9, min: 0.45, max: 20, size: 12.5, color: '#ffd9c2'});
  scene.viewRadius = scene.fitRadius = 16; scene.softening = 0.3;
}

function buildMolecularCloud(scene){
  galaxyBackdrop(scene, '#0c1028', '#050815', '#02030a', '#3a3f92', '#6f3a8c');
  const rnd = U.rng(8508);
  addNebula(scene, 'dark_nebula', 'Dust Silhouette', 0.5, 0.8, 3.2, {alpha: 0.85, rnd, label: false});
  const defs = [{x: -3.2, y: 0.4, r: 4.6, m: 16, c: 70, n: 'Cloud A'}, {x: 3.6, y: 1.5, r: 3.2, m: 9, c: 62, n: 'Cloud B'}, {x: 1.0, y: -4.0, r: 2.5, m: 6, c: 54, n: 'Cloud C'}];
  let cx = 0, cy = 0, mm = 0; defs.forEach(d => { cx += d.x * d.m; cy += d.y * d.m; mm += d.m; }); cx /= mm; cy /= mm;
  for(const d of defs){
    const dx = d.x - cx, dy = d.y - cy, r = Math.hypot(dx, dy) || 1, v = Math.sqrt(scene.G * mm / 20 / r) * 0.55;
    const g = U.makeBody('gas_cloud', {name: d.n, x: d.x, y: d.y, vx: -dy / r * v * 0.5, vy: dx / r * v * 0.5, r: d.r, visualR: d.r, baseR: d.r, physMass: d.m, massMsun: d.m * 250, gravityOff: false, noCollide: true, label: true, labelPriority: 5, labelMin: 0.4, labelMax: 400, ageFrac: 0.5, seed: (rnd() * 1e9) | 0, alpha: 0.92});
    g.collapse = d.c; g.labelText = d.n + ' · collapsing'; g.labelSub = 'Molecular cloud'; U.addBody(scene, g);
  }
  addFieldStars(scene, {n: 16, rMin: 5, rMax: 15, rad: 0.17, seed: 8509, physMass: 0.3});
  addNebula(scene, 'reflection_nebula', 'Reflection Rim', -5.8, -3.6, 3.2, {alpha: 0.55, rnd, label: false});
  marker(scene, 0, 13.4, {text: 'Star-forming molecular clouds', sub: 'Watch gravity collapse gas into newborn stars', priority: 9, min: 0.45, max: 18, size: 12.5, color: '#e9e2ff'});
  scene.viewRadius = scene.fitRadius = 15.5; scene.softening = 0.5;
}

function buildHorsehead(scene){
  galaxyBackdrop(scene, '#141026', '#080714', '#020209', '#7a2f5a', '#33358c');
  const rnd = U.rng(8608);
  addNebula(scene, 'emission_nebula', 'IC 434 Emission Background', 0.2, 0, 8.6, {alpha: 0.82, rnd, priority: 6, color: '#ff5f8f', min: 0.4, max: 80});
  addNebula(scene, 'dark_nebula', 'Horsehead Silhouette', -0.8, 0.9, 3.5, {alpha: 0.95, rnd, priority: 7, min: 0.4, max: 120});
  addNebula(scene, 'dark_nebula', 'Dust Column', 2.4, -0.8, 1.9, {alpha: 0.85, rnd, label: false});
  addNebula(scene, 'reflection_nebula', 'NGC 2023', -4.4, -2.4, 2.8, {alpha: 0.72, rnd, priority: 4, min: 0.9});
  const sig = U.makeBody('star_o', {name: 'σ Orionis', x: 4.6, y: 2.0, physMass: 4.0, massMsun: 18, r: 0.5, visualR: 0.55, baseR: 0.5, glyph: 0.5, glyphCap: 9, gravityOff: true, label: true, labelPriority: 6, labelMin: 0.5, labelMax: 100, ageFrac: 0.1, seed: 8611});
  sig.labelText = 'σ Orionis'; sig.labelSub = 'Hot star ionising IC 434'; U.addBody(scene, sig);
  addFieldStars(scene, {n: 34, rMin: 4.5, rMax: 15, rad: 0.14, seed: 8609});
  marker(scene, 0, 11.8, {text: 'Horsehead Nebula', sub: 'Dark dust cloud silhouetted against glowing hydrogen · 1,375 ly', priority: 9, min: 0.45, max: 20, size: 12.5, color: '#ffd0da'});
  scene.viewRadius = scene.fitRadius = 14; scene.softening = 0.3;
}

/* ============================================================
   SCENE REGISTRY
   ============================================================ */
(function(){
  'use strict';
  const U = window.U;
  const registry = Object.create(null);
  const list = [];

  function register(id, name, group, builder, opts){
    const entry = Object.assign({ id, name, group, builder }, opts || {});
    registry[id] = entry;
    list.push(entry);
  }

  register('milky-way', 'Milky Way', 'Galaxies', buildMilkyWay);
  register('andromeda', 'Andromeda', 'Galaxies', buildAndromeda);
  register('whirlpool', 'Whirlpool Galaxy', 'Galaxies', buildWhirlpool);
  register('sombrero', 'Sombrero Galaxy', 'Galaxies', buildSombrero);
  register('m87', 'Messier 87', 'Galaxies', buildM87);
  register('antennae', 'Antennae Galaxies', 'Galaxies', buildAntennae);
  register('lmc', 'Large Magellanic Cloud', 'Galaxies', buildLMC);
  register('observable-universe', 'Observable Universe', 'Cosmic Structures', buildObservableUniverse);
  register('local-group', 'Local Group', 'Cosmic Structures', buildLocalGroup);
  register('galaxy-cluster', 'Galaxy Cluster', 'Cosmic Structures', scene => buildGalaxyCluster(scene, {cx:0,cy:0,spread:40,count:7,N:62,label:'Galaxy Cluster',labelSub:'Galaxy cluster'}));
  register('cluster', 'Coma Cluster', 'Clusters', buildClusterScene);
  register('globular', 'Globular Cluster', 'Clusters', buildGlobularScene);
  register('solar-system', 'Solar System', 'Systems', buildSolar);
  register('trappist', 'TRAPPIST-1', 'Systems', buildTrappist);
  register('binary', 'Binary Star System', 'Systems', buildBinaryScene);
  register('single-system', 'Compact System', 'Systems', buildSingleSystemScene);
  register('earth-moon', 'Earth & Moon', 'Planets', buildEarthMoon);
  register('jupiter', 'Jupiter', 'Planets', buildJupiter);
  register('saturn', 'Saturn', 'Planets', buildSaturn);
  register('lava-world', 'Lava World', 'Planets', buildLavaWorld);
  register('ice-world', 'Ice World', 'Planets', buildIceWorld);
  register('asteroid-belt', 'Asteroid Belt', 'Small Bodies', buildAsteroidBelt);
  register('sgr-a', 'Sagittarius A*', 'Black Holes', buildSgrA);
  register('quasar', 'Quasar', 'Black Holes', buildQuasar);
  register('planet', 'Planet', 'Planets', scene => buildPlanetScene(scene, {type:'planet_rocky',name:'Planet'}));
  register('pleiades', 'Pleiades', 'Clusters', buildPleiades);
  register('ring-nebula', 'Ring Nebula', 'Nebulae', buildRingNebula);
  register('orion', 'Orion Nebula', 'Nebulae', buildOrionNebula);
  register('pillars', 'Pillars of Creation', 'Nebulae', buildPillars);
  register('crab-pulsar', 'Crab Pulsar', 'Special', buildCrabPulsar);
  register('supernova', 'Supernova Remnant', 'Nebulae', buildSupernova);
  register('molecular-cloud', 'Molecular Cloud', 'Nebulae', buildMolecularCloud);
  register('horsehead', 'Horsehead Nebula', 'Nebulae', buildHorsehead);

  U.SCENE_REGISTRY = registry;
  U.SCENE_LIST = list;
  U.getScene = function(id){ return registry[id] || null; };
  U.buildScene = function(id, opts){
    const entry = registry[id];
    if(!entry) return null;
    const scene = U.newScene(Object.assign({name: entry.name, preset: id}, opts || {}));
    entry.builder(scene);
    if(!scene.fitRadius && !scene.viewRadius) scene.viewRadius = 10;
    U.fitCamera(scene, scene.fitRadius || scene.viewRadius || 10);
    return scene;
  };
})();
})();

