// Builds the 3D exploration world for each location archetype.
import * as THREE from 'three';
import { makeRng, pick, randi, rand } from './utils.js';
import {
  asphaltTexture, grassTexture, dirtTexture, snowTexture, roadTexture, sidewalkTexture,
  facadeTexture, storefrontTexture, signTexture, glowTexture, warningStripeTexture, flagCanadaTexture,
} from './textures.js';
import { createCar, createHumanoid } from './models.js';

const matCache = new Map();
function M(color, opts = {}) {
  const key = `${color}|${JSON.stringify(opts)}`;
  if (matCache.has(key)) return matCache.get(key);
  const m = new THREE.MeshStandardMaterial({
    color: new THREE.Color(color), roughness: opts.rough ?? 0.86, metalness: opts.metal ?? 0.03, flatShading: opts.flat ?? false,
    emissive: new THREE.Color(opts.emissive ?? 0x000000), emissiveIntensity: opts.ei ?? 0,
    transparent: !!opts.transparent, opacity: opts.opacity ?? 1, side: opts.double ? THREE.DoubleSide : THREE.FrontSide,
  });
  m.userData.key = key; matCache.set(key, m); return m;
}
function T(tex, rx = 1, ry = 1) {
  const key = `${tex.uuid}|${rx}|${ry}`;
  if (matCache.has(key)) return matCache.get(key);
  const t = tex.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.needsUpdate = true;
  matCache.set(key, t); return t;
}

function box(parent, w, h, d, material, x, y, z, opts = {}) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z);
  if (opts.rx) m.rotation.x = opts.rx; if (opts.ry) m.rotation.y = opts.ry; if (opts.rz) m.rotation.z = opts.rz;
  m.castShadow = opts.cast ?? true; m.receiveShadow = opts.receive ?? true;
  parent.add(m); return m;
}
function plane(parent, w, h, material, x, y, z, rx = -Math.PI / 2, ry = 0, rz = 0) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.receiveShadow = true; parent.add(m); return m;
}
function glowSprite(parent, x, y, z, color, scale = 2, opacity = 0.7) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(color), color: new THREE.Color(color), transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false }));
  s.position.set(x, y, z); s.scale.setScalar(scale); parent.add(s); return s;
}

function facadeMat(o) {
  const key = `F|${JSON.stringify(o)}`;
  if (matCache.has(key)) return matCache.get(key);
  const tex = facadeTexture(`${o.color}|${o.cols}|${o.rows}|${o.seed}|${o.brick ? 1 : 0}|${o.door ? 1 : 0}|${o.stripe || ''}|${o.lit ?? 0.2}`, o.color, {
    cols: o.cols || 4, rows: o.rows || 3, seed: o.seed || 3, brick: !!o.brick, door: !!o.door, stripe: o.stripe, litChance: o.lit ?? 0.2, rubble: !!o.rubble, frame: o.frame, doorColor: o.doorColor,
  });
  const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.86, metalness: 0.02 });
  m.userData.key = key; matCache.set(key, m); return m;
}
function storefrontMat(o) {
  const key = `S|${JSON.stringify(o)}`;
  if (matCache.has(key)) return matCache.get(key);
  const tex = storefrontTexture(`${o.band}|${o.sign}|${o.glass}|${o.seed}|${o.shelves ? 1 : 0}|${o.signColor || ''}`, o.base, o.glass, { sign: o.sign, band: o.band, signColor: o.signColor, shelves: o.shelves, seed: o.seed });
  const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7, metalness: 0.05 });
  m.userData.key = key; matCache.set(key, m); return m;
}

// ------------------------------------------------------------ LOOT PROPS ----
function createLootProp(kind, accent = '#ffc94d') {
  const g = new THREE.Group();
  const glow = M(0xffc94d, { emissive: 0xffa800, ei: 0.55, rough: 0.5 });
  switch (kind) {
    case 'cooler': box(g, 0.9, 0.55, 0.6, M('#3b7fb5'), 0, 0.3, 0); box(g, 0.94, 0.12, 0.64, M('#e8e8e8'), 0, 0.62, 0); box(g, 0.96, 0.08, 0.1, glow, 0, 0.4, 0.32, { cast: false }); break;
    case 'locker': box(g, 0.7, 1.8, 0.6, M('#6b7c86', { metal: 0.5, rough: 0.5 }), 0, 0.9, 0); box(g, 0.62, 0.06, 0.03, glow, 0, 1.15, 0.31, { cast: false }); box(g, 0.62, 0.06, 0.3, M('#4b5a63'), 0, 1.86, 0, { cast: false }); break;
    case 'medbox': box(g, 0.8, 0.6, 0.55, M('#f0f0ea'), 0, 0.32, 0); box(g, 0.34, 0.1, 0.03, M('#d33a2c', { emissive: 0xd33a2c, ei: 0.3 }), 0, 0.4, 0.29, { cast: false }); box(g, 0.1, 0.34, 0.03, M('#d33a2c', { emissive: 0xd33a2c, ei: 0.3 }), 0, 0.4, 0.29, { cast: false }); break;
    case 'duffel': box(g, 1.0, 0.45, 0.5, M('#4a5238'), 0, 0.28, 0); box(g, 0.2, 0.06, 0.54, glow, -0.25, 0.5, 0, { cast: false }); box(g, 0.2, 0.06, 0.54, glow, 0.25, 0.5, 0, { cast: false }); break;
    case 'shelf': box(g, 0.5, 1.6, 1.3, M('#7a8288', { metal: 0.4, rough: 0.5 }), 0, 0.8, 0); for (let i = 0; i < 3; i++) box(g, 0.56, 0.08, 1.2, glow, 0, 0.45 + i * 0.42, 0, { cast: false }); break;
    case 'pallet': box(g, 1.1, 0.14, 1.1, M('#9a7a4a'), 0, 0.08, 0); box(g, 0.85, 0.7, 0.85, M('#b58a52'), 0, 0.5, 0); box(g, 0.9, 0.1, 0.9, glow, 0, 0.88, 0, { cast: false }); box(g, 0.6, 0.45, 0.6, M('#caa05f'), 0.05, 1.1, 0.02, { ry: 0.25 }); break;
    case 'jerrycan': box(g, 0.55, 0.9, 0.9, M('#c0392b', { rough: 0.5 }), 0, 0.45, 0); box(g, 0.3, 0.35, 0.35, M('#c0392b', { rough: 0.5 }), 0, 0.95, 0.3); box(g, 0.58, 0.08, 0.12, glow, 0, 0.5, 0.47, { cast: false }); break;
    default: // crate
      box(g, 0.95, 0.75, 0.85, M('#a67c4a'), 0, 0.4, 0);
      box(g, 1.0, 0.12, 0.9, M('#7a5a34'), 0, 0.78, 0);
      box(g, 0.08, 0.78, 0.9, M('#7a5a34'), -0.48, 0.4, 0);
      box(g, 0.08, 0.78, 0.9, M('#7a5a34'), 0.48, 0.4, 0);
      box(g, 0.5, 0.06, 0.03, glow, 0, 0.55, 0.44, { cast: false });
      break;
  }
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

// --------------------------------------------------------------- BUILDINGS ----
// Generic building with textured front (+Z) and facade sides. Registers collider.
function building(world, o) {
  const { group, colliders } = world;
  const parent = o.parent || group;
  const mats = [];
  const side = facadeMat({ color: o.color, cols: o.sideCols || 4, rows: o.sideRows || Math.max(1, Math.round(o.h / 3)), seed: o.seed || 5, brick: o.brick, stripe: o.stripe, lit: o.lit ?? 0.18, rubble: o.rubble });
  const front = o.frontMat || facadeMat({ color: o.color, cols: o.frontCols || 4, rows: Math.max(1, Math.round(o.h / 3)), seed: (o.seed || 5) + 7, brick: o.brick, door: o.door !== false, stripe: o.stripe, lit: o.lit ?? 0.22, rubble: o.rubble, doorColor: o.doorColor });
  // BoxGeometry material order: +x, -x, +y, -y, +z (front), -z
  mats.push(side, side, M(o.roofColor || '#3a3d42', { rough: 0.95 }), side, front, side);
  const b = new THREE.Mesh(new THREE.BoxGeometry(o.w, o.h, o.d), mats);
  b.position.set(o.x, o.h / 2 + (o.y || 0), o.z); if (o.ry) b.rotation.y = o.ry;
  b.castShadow = true; b.receiveShadow = true; parent.add(b);
  // roof slab
  const roof = box(parent, o.w + 0.5, 0.35, o.d + 0.5, M(o.roofColor || '#3a3d42', { rough: 0.95 }), o.x, o.h + 0.15 + (o.y || 0), o.z);
  if (o.ry) roof.rotation.y = o.ry;
  // corner trims
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const trim = box(parent, 0.35, o.h + 0.1, 0.35, M(o.trim || '#d8d2c4'), o.x + sx * (o.w / 2 - 0.1), o.h / 2 + (o.y || 0), o.z + sz * (o.d / 2 - 0.1));
    if (o.ry) trim.rotation.y = o.ry;
  }
  if (!o.noCollide) colliders.push({ minX: o.x - o.w / 2 - 0.15, maxX: o.x + o.w / 2 + 0.15, minZ: o.z - o.d / 2 - 0.15, maxZ: o.z + o.d / 2 + 0.15 });
  return b;
}

function frontSign(world, text, o) {
  const w = o.w || 8, h = o.h || 1.5;
  const tex = signTexture(text, { bg: o.bg || '#13212e', fg: o.fg || '#f6e7c1', sub: o.sub, w: 512, h: Math.round(512 * h / w), borderColor: o.border, stripes: o.stripes });
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.18), [M('#22262c'), M('#22262c'), M('#22262c'), M('#22262c'), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: o.glow ?? 0.35 }), M('#22262c')]);
  m.position.set(o.x, o.y, o.z); if (o.ry) m.rotation.y = o.ry; if (o.rx) m.rotation.x = o.rx;
  (o.parent || world.group).add(m); return m;
}

function tent(world, x, z, color, ry = 0, s = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; world.group.add(g);
  const m = M(color, { rough: 0.9 });
  const body = new THREE.Mesh(new THREE.ConeGeometry(1.9 * s, 2.1 * s, 4), m); body.position.y = 1.05 * s; body.rotation.y = Math.PI / 4; body.castShadow = true; g.add(body);
  box(g, 0.9 * s, 1.2 * s, 0.08, M('#2a2622'), 0, 0.6 * s, 1.05 * s, { rx: -0.56 });
  world.colliders.push({ minX: x - 1.5 * s, maxX: x + 1.5 * s, minZ: z - 1.5 * s, maxZ: z + 1.5 * s });
  return g;
}

function campfire(world, x, z, big = false) {
  const g = new THREE.Group(); g.position.set(x, 0, z); world.group.add(g);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const s = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 0), M('#6d6a66')); s.position.set(Math.cos(a) * 0.7, 0.14, Math.sin(a) * 0.7); g.add(s); }
  for (let i = 0; i < 3; i++) box(g, 1.1, 0.16, 0.16, M('#4a3324'), 0, 0.2 + i * 0.1, 0, { ry: i * 1.1 });
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xffa02a, transparent: true, opacity: 0.9 });
  const f1 = new THREE.Mesh(new THREE.ConeGeometry(0.36 * (big ? 1.4 : 1), 1.15 * (big ? 1.4 : 1), 6), flameMat); f1.position.y = 0.75 * (big ? 1.4 : 1); g.add(f1);
  const f2 = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.7, 5), new THREE.MeshBasicMaterial({ color: 0xffe27a })); f2.position.y = 0.6; g.add(f2);
  glowSprite(g, 0, 1.1, 0, '#ff9a3a', 5.5 * (big ? 1.4 : 1), 0.6);
  world.campfires.push({ x, z, flames: [f1, f2], group: g });
  return g;
}

function lampPost(world, x, z, lit = true) {
  const g = new THREE.Group(); g.position.set(x, 0, z); world.group.add(g);
  box(g, 0.16, 5.2, 0.16, M('#2f343a', { metal: 0.4, rough: 0.5 }), 0, 2.6, 0);
  box(g, 1.1, 0.12, 0.16, M('#2f343a', { metal: 0.4, rough: 0.5 }), 0.45, 5.15, 0);
  const head = box(g, 0.5, 0.16, 0.34, M('#fff0c0', { emissive: 0xffd27a, ei: lit ? 2.2 : 0.05 }), 0.9, 5.02, 0);
  if (lit) glowSprite(g, 0.9, 4.9, 0, '#ffd27a', 3.2, 0.55);
  world.colliders.push({ minX: x - 0.22, maxX: x + 0.22, minZ: z - 0.22, maxZ: z + 0.22 });
  return g;
}

function wreckCar(world, x, z, ry = 0, color = 0x7a5a4a, solid = true) {
  const types = ['sedan', 'pickup', 'hatch', 'wagon', 'sports'];
  const car = createCar(pick(world.rng, types), color, { lights: false, rough: 0.7 });
  car.position.set(x, 0, z); car.rotation.y = ry; car.scale.setScalar(0.94);
  world.group.add(car);
  if (solid) {
    const c = Math.abs(Math.cos(ry)), s = Math.abs(Math.sin(ry));
    const hw = 1.0 * c + 2.2 * s, hd = 2.2 * c + 1.0 * s;
    world.colliders.push({ minX: x - hw, maxX: x + hw, minZ: z - hd, maxZ: z + hd });
  }
  return car;
}

function container(world, x, z, color, ry = 0) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; world.group.add(g);
  const c = box(g, 6.0, 2.6, 2.5, M(color, { rough: 0.8 }), 0, 1.3, 0);
  for (let i = -2.4; i <= 2.5; i += 0.6) box(g, 0.08, 2.4, 2.56, M('#000000', { rough: 0.9 }), i, 1.3, 0, { cast: false });
  box(g, 6.06, 0.14, 2.56, M('#2c2f33'), 0, 2.66, 0);
  const cos = Math.abs(Math.cos(ry)), sin = Math.abs(Math.sin(ry));
  const hw = 3.05 * cos + 1.3 * sin, hd = 3.05 * sin + 1.3 * cos;
  world.colliders.push({ minX: x - hw, maxX: x + hw, minZ: z - hd, maxZ: z + hd });
  return g;
}

function fenceLine(world, x1, z1, x2, z2, opts = {}) {
  const dx = x2 - x1, dz = z2 - z1, len = Math.hypot(dx, dz), ang = Math.atan2(dx, dz);
  const h = opts.h || 1.5, mat = M(opts.color || '#7a6248', { rough: 0.95 });
  const g = new THREE.Group(); g.position.set((x1 + x2) / 2, 0, (z1 + z2) / 2); g.rotation.y = ang; world.group.add(g);
  for (let i = 0; i < Math.floor(len / 2.4); i++) {
    const off = -len / 2 + i * 2.4 + 1.2;
    box(g, 0.16, h + 0.2, 0.16, mat, 0, (h + 0.2) / 2, off);
  }
  for (const y of [h * 0.35, h * 0.8]) box(g, 0.08, 0.14, len, mat, 0, y, 0, { cast: false });
  if (opts.collide) {
    const pad = 0.3;
    world.colliders.push({ minX: Math.min(x1, x2) - pad, maxX: Math.max(x1, x2) + pad, minZ: Math.min(z1, z2) - pad, maxZ: Math.max(z1, z2) + pad });
  }
}

function addTrees(world, opts = {}) {
  const rng = world.rng;
  const g = world.group;
  const count = opts.count || 64;
  const pts = [];
  const bx = 31, bzN = -31, bzS = 31;
  let guard = 0;
  while (pts.length < count && guard++ < 800) {
    const side = Math.floor(rng() * 4);
    let x, z;
    if (side === 0) { x = rand(rng, -50, -bx); z = rand(rng, -48, 36); }
    else if (side === 1) { x = rand(rng, bx, 50); z = rand(rng, -48, 36); }
    else if (side === 2) { x = rand(rng, -50, 50); z = rand(rng, -50, bzN); }
    else { x = rand(rng, -50, 50); z = rand(rng, bzS + 3, 44); }
    if (Math.abs(x) < 6 && z > 20) continue; // keep road/driveway open
    pts.push([x, z]);
  }
  // corner trees inside bounds
  for (const [x, z] of [[-26, -23], [26, -23], [-26, 9], [26, 9], [-27, 16], [27, 16]]) pts.push([x + rand(rng, -1, 1), z + rand(rng, -1, 1)]);
  const snow = !!opts.snow;
  // Chunky voxel trees: cube trunks + stacked cube foliage slabs (Minecraft / Fortnite vibe).
  const trunkGeo = new THREE.BoxGeometry(1, 1, 1);
  const leafGeo = new THREE.BoxGeometry(1, 1, 1);
  const trunkMat = M('#7a5232', { rough: 0.95 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 });
  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, pts.length);
  const leaves = new THREE.InstancedMesh(leafGeo, leafMat, pts.length * 3);
  const d = new THREE.Object3D(); const c = new THREE.Color();
  const pineColors = snow ? ['#3f8a68', '#4e9c78', '#357a5c', '#5aa985'] : ['#3e9b4c', '#4bb25a', '#338a45', '#58bf63'];
  const autumn = ['#ff8a3d', '#ffb43a', '#f2543d', '#ffd24a', '#e86a33'];
  let li = 0;
  pts.forEach(([x, z], i) => {
    const s = rand(rng, 0.8, 1.55); const maple = opts.autumn ? rng() < 0.5 : rng() < 0.3;
    d.rotation.set(0, 0, 0);
    d.position.set(x, 1.25 * s, z); d.scale.set(0.52 * s, 2.5 * s, 0.52 * s); d.rotation.y = rng() * 0.5; d.updateMatrix(); trunks.setMatrixAt(i, d.matrix);
    if (maple) {
      c.set(snow ? '#79a98c' : pick(rng, autumn));
      d.rotation.y = (rng() - 0.5) * 0.5;
      d.position.set(x, 3.35 * s, z); d.scale.set(3.1 * s, 2.5 * s, 3.1 * s); d.updateMatrix(); leaves.setMatrixAt(li, d.matrix); leaves.setColorAt(li, c); li++;
      const c2 = c.clone().multiplyScalar(1.12);
      d.rotation.y = rng() * 0.8;
      d.position.set(x + 0.75 * s, 4.7 * s, z - 0.35 * s); d.scale.set(1.9 * s, 1.7 * s, 1.9 * s); d.updateMatrix(); leaves.setMatrixAt(li, d.matrix); leaves.setColorAt(li, c2); li++;
      d.position.set(x - 0.95 * s, 4.35 * s, z + 0.45 * s); d.scale.set(1.6 * s, 1.5 * s, 1.6 * s); d.updateMatrix(); leaves.setMatrixAt(li, d.matrix); leaves.setColorAt(li, c2); li++;
    } else {
      c.set(pick(rng, pineColors));
      d.rotation.y = rng() * 0.4;
      d.position.set(x, 3.5 * s, z); d.scale.set(3.2 * s, 1.7 * s, 3.2 * s); d.updateMatrix(); leaves.setMatrixAt(li, d.matrix); leaves.setColorAt(li, c); li++;
      d.position.set(x, 4.9 * s, z); d.scale.set(2.3 * s, 1.55 * s, 2.3 * s); d.rotation.y = (rng() - 0.5) * 0.4; d.updateMatrix(); leaves.setMatrixAt(li, d.matrix); leaves.setColorAt(li, c.clone().multiplyScalar(1.1)); li++;
      d.position.set(x, 6.0 * s, z); d.scale.set(1.45 * s, 1.3 * s, 1.45 * s); d.updateMatrix(); leaves.setMatrixAt(li, d.matrix); leaves.setColorAt(li, snow ? c.clone().lerp(new THREE.Color('#ffffff'), 0.45) : c.clone().multiplyScalar(1.18)); li++;
    }
  });
  trunks.castShadow = true; trunks.receiveShadow = true; leaves.castShadow = true; leaves.receiveShadow = true;
  trunks.instanceMatrix.needsUpdate = true; leaves.instanceMatrix.needsUpdate = true;
  if (leaves.instanceColor) leaves.instanceColor.needsUpdate = true;
  g.add(trunks, leaves);
}

function boundaryFence(world, opts = {}) {
  const b = world.bounds;
  // visible fence + collider walls around playable area
  const c = opts.color || '#7a6248';
  fenceLine(world, b.minX - 1, b.minZ - 1, b.minX - 1, b.maxZ + 1, { color: c, h: opts.h || 1.6 });
  fenceLine(world, b.maxX + 1, b.minZ - 1, b.maxX + 1, b.maxZ + 1, { color: c, h: opts.h || 1.6 });
  fenceLine(world, b.minX - 1, b.minZ - 1, b.maxX + 1, b.minZ - 1, { color: c, h: opts.h || 1.6 });
  fenceLine(world, b.minX - 1, b.maxZ + 1, b.maxX + 1, b.maxZ + 1, { color: c, h: opts.h || 1.6 });
  const pad = 0.8;
  world.colliders.push({ minX: b.minX - 3, maxX: b.minX - pad, minZ: b.minZ - 3, maxZ: b.maxZ + 3 });
  world.colliders.push({ minX: b.maxX + pad, maxX: b.maxX + 3, minZ: b.minZ - 3, maxZ: b.maxZ + 3 });
  world.colliders.push({ minX: b.minX - 3, maxX: b.maxX + 3, minZ: b.minZ - 3, maxZ: b.minZ - pad });
  world.colliders.push({ minX: b.minX - 3, maxX: b.maxX + 3, minZ: b.maxZ + pad, maxZ: b.maxZ + 3 });
}

// ------------------------------------------------------------- BASE GROUND ----
function baseGround(world, opts = {}) {
  const g = world.group;
  const isSnow = !!opts.snow;
  const isDirt = !!opts.dirt;
  const groundTex = isSnow ? snowTexture() : isDirt ? dirtTexture() : grassTexture();
  const outer = plane(g, 160, 160, M(isSnow ? '#eef5ff' : isDirt ? '#b47c48' : '#4fae46', { rough: 1 }), 0, -0.06, 0);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(74, 76), new THREE.MeshStandardMaterial({ map: T(groundTex, 9, 9), roughness: 0.96 }));
  ground.rotation.x = -Math.PI / 2; ground.position.set(0, -0.02, -1); ground.receiveShadow = true; g.add(ground);

  // road along the south edge
  const road = new THREE.Mesh(new THREE.PlaneGeometry(76, 8.5), new THREE.MeshStandardMaterial({ map: T(asphaltTexture(), 10, 1.4), roughness: 0.92 }));
  road.rotation.x = -Math.PI / 2; road.position.set(0, 0.0, 27.2); road.receiveShadow = true; g.add(road);
  // sidewalks on both road edges (top edge partially inside playable)
  const swMat = new THREE.MeshStandardMaterial({ map: T(sidewalkTexture(), 10, 1), roughness: 0.9 });
  for (const z of [22.4, 32.0]) { const sw = box(g, 76, 0.14, 1.5, swMat, 0, 0.06, z, { cast: false }); }
  // dashed center line
  for (let x = -36; x <= 36; x += 3.2) box(g, 1.6, 0.02, 0.16, M('#ffd23f', { rough: 0.8 }), x, 0.03, 27.2, { cast: false, receive: false });
  // parking lot / forecourt
  const lotW = opts.lotW || 26, lotD = opts.lotD || 19, lotZ = opts.lotZ ?? 12.5;
  const lot = new THREE.Mesh(new THREE.PlaneGeometry(lotW, lotD), new THREE.MeshStandardMaterial({ map: T(asphaltTexture(), lotW / 7, lotD / 7), roughness: 0.93 }));
  lot.rotation.x = -Math.PI / 2; lot.position.set(opts.lotX || 0, 0.012, lotZ); lot.receiveShadow = true; g.add(lot);
  // parking bay lines
  const lineMat = M('#fff7e6', { rough: 0.85 });
  for (let i = -3; i <= 3; i++) {
    box(g, 0.14, 0.02, 4.6, lineMat, i * 3.1 + (opts.lotX || 0), 0.03, lotZ + (opts.lotZ ?? 12.5) - 4.5, { cast: false, receive: false });
  }
  // curb around lot (thin)
  const curbMat = M('#b9b6ad', { rough: 0.9 });
  box(g, lotW + 0.5, 0.24, 0.34, curbMat, opts.lotX || 0, 0.11, lotZ - lotD / 2, { cast: false });
}

// ------------------------------------------------------------ WORLD BUILD ----
export function buildWorld(loc) {
  const rng = makeRng((loc.seed || 1234) ^ 0x5f3759df);
  const group = new THREE.Group();
  const world = {
    group, colliders: [], lootSpots: [], zombieSpawns: [], perimeterSpawns: [], exit: { x: 0, z: 22.6, r: 3.8, label: 'Leave' },
    playerStart: { x: 2.8, z: 19.6 }, npc: null, rescue: null, bounds: { minX: -29, maxX: 29, minZ: -28, maxZ: 29 },
    campfires: [], rng, theme: loc.type, title: loc.title, extra: {},
  };
  const type = loc.type;
  const isBorder = type === 'border';

  // Base
  if (isBorder) baseGround(world, { snow: true, lotW: 24, lotD: 16, lotZ: 14 });
  else if (type === 'farm') baseGround(world, { dirt: true, lotW: 16, lotD: 10, lotZ: 17 });
  else baseGround(world, { lotW: 26, lotD: 17 });

  const cand = []; // loot candidates [x,z,kind?]
  const carColors = [0x6b4a3a, 0x4a5d6b, 0x8a7a5a, 0x5a3a3a, 0x39503f];
  const themes = {
    store: { color: '#c8b98f', band: '#1f4d3a', glass: '#7fb4a8', sign: 'MARKET', doorColor: '#5a3d28' },
    gas: { color: '#d9d2c0', band: '#b2382e', glass: '#88aec4', sign: 'GAS & GO' },
    house: { color: '#c9b28a', band: '#5a4632' },
    farm: {},
    pharmacy: { color: '#e4e6e1', band: '#2d7a52', glass: '#9ccab8', sign: 'PHARMACY' },
    police: { color: '#3f5a78', band: '#16263a', glass: '#6d90ad', sign: 'POLICE' },
    motel: { color: '#c98a6a', band: '#7a2f2f', glass: '#86a8bd', sign: 'MOTEL' },
    gunstore: { color: '#5c5146', band: '#c2571f', glass: '#8d9aa0', sign: 'GUNS & AMMO' },
    hardware: { color: '#d8d2c2', band: '#c2571f', glass: '#7fa9bd', sign: 'HARDWARE' },
    diner: { color: '#e0cfae', band: '#a3312a', glass: '#8db8c6', sign: 'DINER' },
    warehouse: { color: '#7d8a92', band: '#2a3238', glass: '#6f8796', sign: 'FREIGHT' },
    camp: {}, bandit: {},
    hospital: { color: '#e3e7e6', band: '#b83a34', glass: '#8fb6c9', sign: 'HOSPITAL' },
    border: { color: '#e6e2d6', band: '#1c3f73', glass: '#8db0c9', sign: 'CANADA BORDER' },
  };
  const th = themes[type] || themes.store;

  switch (type) {
    case 'store': {
      building(world, { x: 0, z: -15, w: 16, h: 5.2, d: 10, color: th.color, frontMat: storefrontMat({ base: th.color, band: th.band, glass: th.glass, sign: 'ZOMBO MART', shelves: true, seed: 3 }), brick: true, door: false, roofColor: '#2c3138', seed: 11 });
      frontSign(world, loc.title, { x: 0, y: 6.2, z: -9.4, w: 11, h: 1.6, bg: th.band, fg: '#f7e6b5', sub: 'OPEN 24/7 · BRAINS SOLD SEPARATELY', glow: 0.5 });
      // awning
      box(world.group, 15.4, 0.22, 2.6, M(th.band, { rough: 0.8 }), 0, 3.6, -8.8, { rx: 0.12 });
      for (let i = 0; i < 5; i++) box(world.group, 0.22, 3.4, 0.22, M('#d9d4c8'), -7 + i * 3.5, 1.7, -7.6);
      // carts, dumpster, crates
      for (const [x, z] of [[-9, -7], [-7.8, -6.4]]) { box(world.group, 0.7, 0.8, 1.05, M('#8d979e', { metal: 0.5, rough: 0.5 }), x, 0.55, z, { ry: rng() }); box(world.group, 0.04, 0.5, 0.9, M('#d0d5d8'), x + 0.4, 0.9, z); }
      box(world.group, 2.6, 1.4, 1.5, M('#2f6b4f', { rough: 0.7 }), 9.6, 0.72, -8.5); world.colliders.push({ minX: 8.2, maxX: 11, minZ: -9.4, maxZ: -7.6 });
      wreckCar(world, -9.5, 6.5, 0.35, pick(rng, carColors));
      cand.push([-6.5, -7.6], [5.8, -7.8], [7.5, -6.6], [-10.5, -10.5], [10.8, -11.2], [-11.5, 2.5], [11.4, 2.0], [-3.2, 14.8], [8.6, 15.2], [-12.2, 16.5]);
      world.extra.spawnAreas = [{ x: 0, z: -10, r: 6 }, { x: -9, z: 0, r: 5 }];
      break;
    }
    case 'gas': {
      // canopy
      box(world.group, 15, 0.55, 8.5, M('#e4e0d4'), 0, 5.3, -2.5);
      box(world.group, 15.2, 0.35, 8.7, M('#b2382e'), 0, 5.0, -2.5);
      for (const [x, z] of [[-6.6, -6], [6.6, -6], [-6.6, 1], [6.6, 1]]) { box(world.group, 0.5, 5.1, 0.5, M('#cfc9bb'), x, 2.55, z); world.colliders.push({ minX: x - 0.35, maxX: x + 0.35, minZ: z - 0.35, maxZ: z + 0.35 }); }
      frontSign(world, 'GAS & GO', { x: 0, y: 5.65, z: -2.5, w: 9, h: 0.7, bg: '#b2382e', fg: '#fff3d6', glow: 0.6 });
      for (const x of [-3.2, 3.2]) {
        box(world.group, 1.0, 1.9, 0.8, M('#d8d4c8'), x, 0.95, -2.5);
        box(world.group, 1.1, 0.6, 0.9, M('#b2382e'), x, 1.85, -2.5);
        box(world.group, 0.5, 0.4, 0.2, M('#1a1d21'), x, 1.2, -2.05);
        box(world.group, 1.12, 1.1, 0.84, M('#2c3138'), x, 0.56, -2.5);
        world.colliders.push({ minX: x - 0.65, maxX: x + 0.65, minZ: -3.05, maxZ: -1.95 });
      }
      building(world, { x: 10.5, z: -14.5, w: 9, h: 4.4, d: 8, color: th.color, frontMat: storefrontMat({ base: th.color, band: th.band, glass: th.glass, sign: 'MINI MART', shelves: true, seed: 12 }), door: false, roofColor: '#2c3138', seed: 14 });
      frontSign(world, loc.title, { x: -8, y: 7.2, z: -13.5, w: 3.0, h: 7.5, bg: '#17242f', fg: '#ffd85e', sub: 'GAS · FOOD · ICE', glow: 0.6, ry: 0.15 });
      box(world.group, 0.35, 7.4, 0.35, M('#3a3f46', { metal: 0.4 }), -8.2, 3.7, -13.8);
      wreckCar(world, 7, -3, 1.3, pick(rng, carColors));
      wreckCar(world, -10.5, 8.5, 0.1, pick(rng, carColors));
      cand.push([-5.6, -4.8], [5.8, -4.7], [14.5, -9.6], [7.6, -10.0], [-8.5, -10], [13, -3], [-12.5, 1], [3.5, 8], [-2.2, 12.5], [10.5, 9.5]);
      world.extra.spawnAreas = [{ x: 0, z: -4, r: 7 }, { x: 10, z: -10, r: 5 }];
      break;
    }
    case 'house': {
      building(world, { x: -9.5, z: -14, w: 11, h: 5.4, d: 9, color: '#d6c19a', brick: true, door: true, roofColor: '#5a3a2e', lit: 0.3, seed: 21 });
      frontSign(world, 'HOME SWEET HOME', { x: -9.5, y: 4.4, z: -9.42, w: 4.2, h: 0.55, bg: '#3a2a20', fg: '#f0e0c0', glow: 0.15 });
      building(world, { x: 9.5, z: -16, w: 12, h: 6.2, d: 9.5, color: '#9fb4bd', brick: true, door: true, roofColor: '#33424c', lit: 0.25, seed: 22 });
      frontSign(world, 'THE BLUE HOUSE', { x: 9.5, y: 5.0, z: -11.2, w: 4.6, h: 0.55, bg: '#22323c', fg: '#e8f0f4', glow: 0.15 });
      // porch roofs & driveways
      for (const [x, z] of [[-9.5, -8.1], [9.5, -9.9]]) { box(world.group, 4.2, 0.25, 2.2, M('#4a3628'), x, 3.25, z); for (const dx of [-1.8, 1.8]) box(world.group, 0.22, 3.2, 0.22, M('#e6dfd2'), x + dx, 1.6, z + 0.9); }
      box(world.group, 3.2, 0.05, 8, M('#767b80', { rough: 0.9 }), -9.5, 0.03, -2.5, { cast: false });
      box(world.group, 3.2, 0.05, 8, M('#767b80', { rough: 0.9 }), 9.5, 0.03, -4.5, { cast: false });
      wreckCar(world, -9.5, -3.8, 0.1, 0x704f3a);
      wreckCar(world, 9.5, -6.2, -0.12, 0x3f5568);
      fenceLine(world, -22, -7, -20, -25, { color: '#e0d8c8', h: 1.3, collide: true });
      fenceLine(world, 22, -9, 20, -25, { color: '#e0d8c8', h: 1.3, collide: true });
      // trees & kid toys
      box(world.group, 1.6, 0.25, 0.8, M('#c94f3d'), -15, 0.3, -4, { ry: 0.6 });
      box(world.group, 0.25, 0.6, 0.25, M('#e0b23a'), -2.5, 0.35, -6.5);
      cand.push([-9.5, -7.6], [9.5, -9.2], [-15, -9], [15.2, -11], [-4.2, -12.5], [3.2, -14], [-11.5, 2.5], [11.8, 1.5], [-1.2, 11.5], [6.2, 12.5]);
      world.extra.spawnAreas = [{ x: 0, z: -10, r: 5 }, { x: -15, z: -12, r: 5 }, { x: 15, z: -13, r: 5 }];
      break;
    }
    case 'farm': {
      // barn
      building(world, { x: -8, z: -15, w: 15, h: 7.5, d: 11, color: '#a8352c', door: true, frontCols: 3, sideCols: 3, sideRows: 2, roofColor: '#3c2c28', trim: '#e9e1d0', frontMat: facadeMat({ color: '#a8352c', cols: 3, rows: 2, seed: 31, door: true, lit: 0.1, stripe: '#e9e1d0', frame: '#e9e1d0', doorColor: '#7a2820' }), seed: 33 });
      // barn roof pitch
      const roofL = box(world.group, 8.6, 0.4, 11.6, M('#3c2c28'), -12.1, 9.2, -15, { rz: 0.62 }); const roofR = box(world.group, 8.6, 0.4, 11.6, M('#3c2c28'), -3.9, 9.2, -15, { rz: -0.62 });
      frontSign(world, loc.title, { x: -8, y: 8.1, z: -9.3, w: 8, h: 1.3, bg: '#3a211c', fg: '#f4e3c2', glow: 0.3 });
      // hayloft opening
      box(world.group, 2.4, 2.4, 0.3, M('#2a1a16'), -8, 7.4, -9.34);
      // silo
      const silo = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 10, 14), M('#b9bfc2', { metal: 0.35, rough: 0.6 })); silo.position.set(6.5, 5, -18); silo.castShadow = true; world.group.add(silo);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(2.65, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), M('#8d979e', { metal: 0.4, rough: 0.5 })); dome.position.set(6.5, 10, -18); world.group.add(dome);
      world.colliders.push({ minX: 3.6, maxX: 9.4, minZ: -21, maxZ: -15 });
      // crop rows
      for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) { const px = 12 + c * 1.6, pz = -15 + r * 2.4; box(world.group, 1.1, 0.75, 0.5, M(c % 2 ? '#7c9a3a' : '#6a8a34'), px, 0.4, pz, { cast: false }); }
      // fence around crops
      fenceLine(world, 10, -17, 26, -17, { h: 1.1 }); fenceLine(world, 10, -5, 26, -5, { h: 1.1 }); fenceLine(world, 10, -17, 10, -5, { h: 1.1, collide: true });
      // tractor
      const tr = new THREE.Group(); tr.position.set(-13, 0, 2); tr.rotation.y = 0.4; world.group.add(tr);
      box(tr, 2.2, 1.0, 3.2, M('#3d7a3a'), 0, 1.0, 0); box(tr, 1.5, 1.1, 1.4, M('#2f5f2d'), 0, 2.0, -0.5); box(tr, 1.9, 0.14, 3.4, M('#c0392b'), 0, 1.56, 0);
      for (const [wx, wz, r] of [[-1.25, -0.9, 0.85], [1.25, -0.9, 0.85], [-1.25, 1.2, 0.5], [1.25, 1.2, 0.5]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.45, 12), M('#1d1f22')); w.rotation.z = Math.PI / 2; w.position.set(wx, r, wz); tr.add(w); }
      world.colliders.push({ minX: -15.2, maxX: -10.8, minZ: 0, maxZ: 4 });
      // hay bales, windmill
      for (const [x, z] of [[-18, -4], [-16.5, -5.2], [-18.5, -6.2], [3, 4], [4.5, 4.6]]) { const bale = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 1.1, 12), M('#d9b25f', { rough: 0.95 })); bale.rotation.z = Math.PI / 2; bale.position.set(x, 0.75, z); bale.castShadow = true; world.group.add(bale); world.colliders.push({ minX: x - 0.7, maxX: x + 0.7, minZ: z - 0.6, maxZ: z + 0.6 }); }
      const wm = new THREE.Group(); wm.position.set(17, 0, 7); world.group.add(wm); box(wm, 0.3, 9, 0.3, M('#6b5a44'), 0, 4.5, 0);
      const blades = new THREE.Group(); blades.position.set(0, 9, 0.25); wm.add(blades);
      for (let i = 0; i < 4; i++) { const b = box(blades, 0.16, 3.4, 0.08, M('#d9d2c0'), 0, 1.7, 0, { cast: false }); const holder = new THREE.Group(); holder.rotation.z = i * Math.PI / 2; holder.add(b); blades.add(holder); }
      world.extra.blades = blades;
      cand.push([-8, -8.8], [0.5, -11], [-17, -12], [2.5, -5.8], [11.2, -7], [-1.5, 2], [6, 5.5], [-19, 5], [-6, 12], [11, 10]);
      world.extra.spawnAreas = [{ x: 0, z: -8, r: 6 }, { x: 14, z: -11, r: 5 }];
      break;
    }
    case 'pharmacy': {
      building(world, { x: 0, z: -15, w: 13, h: 5.6, d: 9, color: th.color, frontMat: storefrontMat({ base: th.color, band: th.band, glass: th.glass, sign: 'PHARMACY', shelves: true, seed: 4 }), door: false, roofColor: '#2f3a36', seed: 41 });
      // glowing green cross
      box(world.group, 1.9, 0.55, 0.4, M('#39d47a', { emissive: 0x2fd06a, ei: 1.2 }), 0, 7.2, -10.2); box(world.group, 0.55, 1.9, 0.4, M('#39d47a', { emissive: 0x2fd06a, ei: 1.2 }), 0, 7.2, -10.2);
      box(world.group, 0.5, 1.8, 0.5, M('#8e9496'), 0, 5.9, -10.4);
      frontSign(world, loc.title, { x: 0, y: 4.2, z: -10.35, w: 8, h: 0.9, bg: th.band, fg: '#f2fff6', glow: 0.5 });
      box(world.group, 12.2, 0.22, 2.2, M(th.band), 0, 3.55, -9.6, { rx: 0.1 });
      wreckCar(world, 9.2, 5.5, 0.25, pick(rng, carColors));
      for (const [x, z] of [[-8, -8.5], [7, -8.5]]) { box(world.group, 0.9, 1.3, 0.6, M('#ecece6'), x, 0.75, z); }
      cand.push([-5.2, -8.9], [5.2, -8.9], [8.2, -7.8], [-9.5, -11], [10.5, -11.5], [-11, 2], [11.2, 1], [-3, 11], [4.5, 13.5], [-9, 15]);
      world.extra.spawnAreas = [{ x: 0, z: -9, r: 5 }, { x: -8, z: 0, r: 5 }];
      break;
    }
    case 'police': {
      building(world, { x: 0, z: -16, w: 17, h: 8.5, d: 11, color: th.color, frontMat: facadeMat({ color: th.color, cols: 6, rows: 3, seed: 43, door: true, lit: 0.3, stripe: '#cfd6de', frame: '#d8dde2', doorColor: '#1c2a3a' }), sideCols: 4, sideRows: 3, seed: 44, roofColor: '#1e2a38' });
      frontSign(world, 'POLICE', { x: 0, y: 7.1, z: -10.3, w: 7.5, h: 1.3, bg: '#16283f', fg: '#eaf2ff', glow: 0.7, sub: 'PROTECT & SERVE (IF ALIVE)' });
      // columns + steps + barrier
      for (const x of [-5.5, -1.8, 1.8, 5.5]) { box(world.group, 0.7, 4.4, 0.7, M('#d8d4c8'), x, 2.2, -9.2); world.colliders.push({ minX: x - 0.45, maxX: x + 0.45, minZ: -9.7, maxZ: -8.7 }); }
      box(world.group, 14, 0.5, 3.2, M('#c9c4b8'), 0, 2.6, -9.2);
      box(world.group, 14.5, 0.3, 4.4, M('#a9a69e'), 0, 0.15, -8.8, { cast: false });
      // police cruisers
      const pc1 = createCar('police', 0x24384f, { lights: false, rough: 0.5 }); pc1.position.set(-9, 0, 1.5); pc1.rotation.y = 0.5; world.group.add(pc1); world.colliders.push({ minX: -11.8, maxX: -6.2, minZ: -0.8, maxZ: 3.8 });
      const pc2 = createCar('police', 0x24384f, { lights: false, rough: 0.5 }); pc2.position.set(9.5, 0, 2.5); pc2.rotation.y = -0.35; world.group.add(pc2); world.colliders.push({ minX: 7, maxX: 12, minZ: 0.2, maxZ: 4.8 });
      // barriers
      for (const x of [-3.5, 0, 3.5]) { box(world.group, 2.8, 0.9, 0.8, M('#e0b23a'), x, 0.5, 9.5); box(world.group, 2.8, 0.18, 0.84, M('#22242a'), x, 0.75, 9.5, { cast: false }); }
      cand.push([-3.2, -8.4], [3.2, -8.4], [-7.8, -8.5], [7.8, -8.5], [-12.8, -7], [13, -8.5], [-14, 7], [14, 8], [1.5, 14.5], [-5, 12]);
      world.extra.spawnAreas = [{ x: 0, z: -6, r: 6 }, { x: -12, z: -2, r: 5 }, { x: 12, z: -2, r: 5 }];
      break;
    }
    case 'motel': {
      building(world, { x: -3, z: -17, w: 23, h: 7.2, d: 8, color: th.color, frontMat: facadeMat({ color: th.color, cols: 9, rows: 2, seed: 51, lit: 0.35, frame: '#3c2a24', stripe: '#7a2f2f' }), sideCols: 3, sideRows: 2, seed: 52, door: false, roofColor: '#3b2c28' });
      // balcony walkway + doors
      box(world.group, 23.4, 0.3, 2.2, M('#5a3f34'), -3, 3.5, -12.2);
      for (let i = 0; i < 9; i++) {
        const dx = -13 + i * 2.55;
        box(world.group, 1.0, 2.0, 0.16, M(i % 2 ? '#3f6b8a' : '#8a3f3a'), dx, 1.15, -12.9);
        box(world.group, 1.0, 2.0, 0.16, M(i % 2 ? '#3f6b8a' : '#8a3f3a'), dx, 4.65, -12.9);
        box(world.group, 0.12, 1.0, 0.12, M('#e6dfd2'), dx + 1.2, 4.1, -11.4);
      }
      box(world.group, 23.4, 0.14, 0.14, M('#e6dfd2'), -3, 4.55, -11.3);
      for (const x of [-13, -7.5, -1.5, 4.5, 9]) { box(world.group, 0.28, 3.4, 0.28, M('#e6dfd2'), x, 1.7, -11.4); }
      // neon sign
      box(world.group, 0.5, 8.5, 0.5, M('#3a3f46', { metal: 0.4 }), 13.5, 4.25, -6.5); world.colliders.push({ minX: 13.1, maxX: 13.9, minZ: -6.9, maxZ: -6.1 });
      frontSign(world, 'STARLITE MOTEL', { x: 13.5, y: 8.6, z: -6.4, w: 8.5, h: 2.2, bg: '#241a2e', fg: '#ff7ac8', sub: 'VACANCY · NO REFUNDS · NO ZOMBIES*', glow: 0.9 });
      frontSign(world, 'MOTEL', { x: 13.5, y: 5.8, z: -6.4, w: 3.4, h: 2.2, bg: '#173c3a', fg: '#6ff2e0', glow: 0.9 });
      // pool
      const pool = plane(world.group, 9, 5, M('#2d8fb5', { rough: 0.15, metal: 0.3, emissive: 0x0b3346, ei: 0.5 }), 7.5, 0.04, 3.5);
      box(world.group, 9.8, 0.18, 0.4, M('#d9d4c8'), 7.5, 0.09, 0.9); box(world.group, 9.8, 0.18, 0.4, M('#d9d4c8'), 7.5, 0.09, 6.1);
      box(world.group, 0.4, 0.18, 5.6, M('#d9d4c8'), 2.7, 0.09, 3.5); box(world.group, 0.4, 0.18, 5.6, M('#d9d4c8'), 12.3, 0.09, 3.5);
      // vending machine
      box(world.group, 1.1, 2.0, 0.8, M('#c0392b', { emissive: 0x441111, ei: 0.3 }), 9.8, 1.0, -12.2); box(world.group, 0.7, 1.0, 0.05, M('#ffe9a8', { emissive: 0xffd27a, ei: 0.8 }), 9.8, 1.3, -11.78, { cast: false });
      cand.push([-13.2, -11.8], [-7.8, -11.8], [-2.2, -11.8], [3.4, -11.8], [8.8, -11.8], [-11, 1.5], [0.5, 2], [-9.5, 12], [4, 13], [12.5, 13.5]);
      world.extra.spawnAreas = [{ x: 0, z: -10, r: 6 }, { x: 10, z: 2, r: 5 }];
      break;
    }
    case 'gunstore': {
      building(world, { x: 0, z: -15, w: 13, h: 5.4, d: 9, color: th.color, brick: true, door: true, frontMat: facadeMat({ color: th.color, cols: 4, rows: 2, seed: 61, door: true, lit: 0.2, brick: true, stripe: '#c2571f', frame: '#1c1d20', doorColor: '#2a2c30' }), roofColor: '#23262b', seed: 62, trim: '#c2571f' });
      frontSign(world, loc.title, { x: 0, y: 5.9, z: -10.1, w: 10, h: 1.5, bg: '#1d1f23', fg: '#ffb347', sub: 'GUNS · AMMO · SLIGHTLY USED GRENADES', glow: 0.7 });
      // barred windows
      for (const x of [-4.2, 4.2]) for (let i = 0; i < 4; i++) box(world.group, 0.09, 1.9, 0.1, M('#191b1e'), x - 1.2 + i * 0.8, 2.7, -10.42, { cast: false });
      // sandbags
      for (let i = 0; i < 6; i++) { box(world.group, 1.3, 0.4, 0.7, M('#b3a37f'), -4 + (i % 3) * 1.25 + (i > 2 ? 0.6 : 0), 0.22 + (i > 2 ? 0.4 : 0), -6.2, { ry: 0.1 * (i % 3) }); }
      world.colliders.push({ minX: -5.2, maxX: 0.2, minZ: -6.8, maxZ: -5.7 });
      wreckCar(world, -10, 4, 0.4, pick(rng, carColors)); wreckCar(world, 10, 6, -0.3, pick(rng, carColors));
      cand.push([-6.2, -9.6], [6.2, -9.6], [9.5, -8], [-10.5, -10.5], [11.5, -4], [-11.5, 1.5], [3.5, 3.5], [-3, 12], [8, 13], [-10, 14]);
      world.extra.spawnAreas = [{ x: 0, z: -8, r: 5 }, { x: 10, z: 0, r: 5 }];
      break;
    }
    case 'hardware': {
      building(world, { x: 0, z: -16, w: 19, h: 7.8, d: 12, color: th.color, frontMat: storefrontMat({ base: th.color, band: th.band, glass: th.glass, sign: 'HARDWARE', shelves: true, seed: 7 }), door: false, roofColor: '#2e3338', trim: '#8b8f93', seed: 71, sideCols: 5, sideRows: 3 });
      frontSign(world, loc.title, { x: 0, y: 8.8, z: -9.9, w: 13, h: 1.8, bg: th.band, fg: '#fff4dc', sub: 'EVERYTHING MUST GO (INCLUDING YOU)', glow: 0.6 });
      box(world.group, 18.4, 0.25, 2.8, M(th.band), 0, 4.0, -9.5, { rx: 0.1 });
      // lumber pile & pallets
      for (let i = 0; i < 5; i++) box(world.group, 5.5, 0.16, 0.5, M('#c9a36a'), -13.5, 0.15 + i * 0.17, -3 + (i % 2) * 0.2, { cast: i === 4 }); world.colliders.push({ minX: -16.5, maxX: -10.5, minZ: -3.6, maxZ: -2.2 });
      for (const [x, z] of [[11, -5], [13, 6], [-12, 8]]) { box(world.group, 1.4, 1.2, 1.4, M('#b58a52'), x, 0.6, z); world.colliders.push({ minX: x - 0.8, maxX: x + 0.8, minZ: z - 0.8, maxZ: z + 0.8 }); }
      cand.push([-8.8, -8.9], [-3, -8.9], [2.8, -8.9], [8.6, -8.9], [-12.2, -8.5], [12.2, -9], [-11.5, 2], [9.5, 2], [1.5, 13], [-6.5, 14.5]);
      world.extra.spawnAreas = [{ x: 0, z: -8, r: 6 }, { x: 12, z: -2, r: 5 }, { x: -13, z: -2, r: 4 }];
      break;
    }
    case 'diner': {
      building(world, { x: 0, z: -15, w: 15, h: 4.8, d: 9, color: th.color, frontMat: storefrontMat({ base: th.color, band: th.band, glass: th.glass, sign: "ROSIE'S DINER", shelves: false, seed: 9, signColor: '#ffe9b0' }), door: false, roofColor: '#7a2f2f', trim: '#f1ede2', seed: 81 });
      // checkered stripe
      for (let i = 0; i < 16; i++) box(world.group, 0.95, 0.3, 0.12, M(i % 2 ? '#f1ede2' : '#a3312a'), -7.1 + i * 0.95, 4.5, -10.4, { cast: false });
      frontSign(world, loc.title, { x: 0, y: 6.3, z: -10.1, w: 11, h: 1.6, bg: '#1f2a33', fg: '#ffd166', sub: 'PIE · COFFEE · POSSIBLY PEOPLE', glow: 0.8 });
      box(world.group, 0.4, 1.6, 0.4, M('#8d979e'), -4, 5.2, -10.4); box(world.group, 0.4, 1.6, 0.4, M('#8d979e'), 4, 5.2, -10.4);
      // booths visible outside? patio tables
      for (const [x, z] of [[-7.5, -5.5], [7.5, -5.5]]) { box(world.group, 1.5, 0.12, 1.5, M('#c94f3d'), x, 0.85, z); box(world.group, 0.14, 0.85, 0.14, M('#3a3f46'), x, 0.42, z); }
      wreckCar(world, 10, 5, -0.4, pick(rng, carColors)); wreckCar(world, -10.5, 6.5, 0.25, pick(rng, carColors));
      cand.push([-6, -8.9], [6, -8.9], [-10.5, -9.5], [10.5, -10], [-12.5, 1], [12.5, 0.5], [-3, 12], [4.5, 13.5], [-8, 15.5], [9.5, 16]);
      world.extra.spawnAreas = [{ x: 0, z: -9, r: 5 }, { x: 10, z: 0, r: 5 }];
      break;
    }
    case 'warehouse': {
      building(world, { x: -2, z: -17, w: 24, h: 10, d: 14, color: th.color, door: false, frontMat: facadeMat({ color: th.color, cols: 5, rows: 2, seed: 91, door: true, lit: 0.1, frame: '#23282d', doorColor: '#39424a', stripe: '#e0b23a', frontCols: 5 }), sideCols: 4, sideRows: 3, seed: 92, roofColor: '#252a2e', trim: '#3a4046' });
      // roll-up doors
      for (const x of [-8, 3]) { box(world.group, 5.2, 5.2, 0.3, M('#8e9aa2', { metal: 0.3, rough: 0.6 }), x, 2.6, -9.9); for (let i = 0; i < 8; i++) box(world.group, 5.2, 0.08, 0.34, M('#5d6870'), x, 0.4 + i * 0.62, -9.88, { cast: false }); }
      frontSign(world, loc.title, { x: -2, y: 10.6, z: -9.8, w: 14, h: 1.8, bg: '#1d242a', fg: '#ffd166', sub: 'MEGASTORE DISTRIBUTION · DOCK 9', glow: 0.5 });
      container(world, 15, -8, 0x2f6b8a, 0.2); container(world, 16.5, 0.5, 0xa8503a, -0.35);
      for (const [x, z] of [[-12, -7.5], [-10.2, -8], [-11, 8]]) { box(world.group, 1.6, 1.1, 1.4, M('#b58a52'), x, 0.55, z, { ry: rng() }); world.colliders.push({ minX: x - 0.9, maxX: x + 0.9, minZ: z - 0.85, maxZ: z + 0.85 }); }
      cand.push([-8, -9.2], [3, -9.2], [-13, -9.2], [9, -9.2], [-14, 2], [10.5, 1], [-5, 13], [5, 14], [-13, 14.5], [13, 10.5]);
      world.extra.spawnAreas = [{ x: 0, z: -9, r: 6 }, { x: 14, z: 0, r: 5 }];
      break;
    }
    case 'hospital': {
      building(world, { x: 0, z: -17, w: 22, h: 11, d: 12, color: th.color, door: true, frontMat: facadeMat({ color: th.color, cols: 7, rows: 4, seed: 95, door: true, lit: 0.3, stripe: '#b83a34', frame: '#cfd6d8', doorColor: '#2f4d5c' }), sideCols: 5, sideRows: 4, seed: 96, roofColor: '#4b5459', trim: '#cfd6d8' });
      frontSign(world, loc.title, { x: 0, y: 9.6, z: -10.7, w: 13, h: 1.6, bg: '#b83a34', fg: '#ffffff', sub: 'EMERGENCY · MATERNITY · MORGUE (BUSY)', glow: 0.7 });
      // red cross sign
      box(world.group, 2.4, 0.7, 0.4, M('#d4382f', { emissive: 0xd4382f, ei: 1.0 }), 0, 12.4, -12); box(world.group, 0.7, 2.4, 0.4, M('#d4382f', { emissive: 0xd4382f, ei: 1.0 }), 0, 12.4, -12);
      box(world.group, 0.6, 3.2, 0.6, M('#8d979e'), 0, 10.6, -12.2);
      // ambulance
      const amb = createCar('rv', 0xe9e9e4, { lights: false, rough: 0.5 }); amb.scale.set(0.72, 0.72, 0.72); amb.position.set(-11, 0, 3); amb.rotation.y = 0.4; world.group.add(amb);
      box(amb, 2.0, 2.3, 1.2, M('#d4382f', { emissive: 0xd4382f, ei: 0.4 }), 0, 1.9, 0.55, { cast: false }).scale.set(0.01, 1, 1);
      world.colliders.push({ minX: -13.5, maxX: -8.5, minZ: 0.5, maxZ: 5.5 });
      // canopy
      box(world.group, 9, 0.4, 4.4, M('#e9e9e4'), 3, 4.2, -7.6); for (const x of [-1, 7]) { box(world.group, 0.4, 4.0, 0.4, M('#cfd6d8'), x, 2.0, -5.6); world.colliders.push({ minX: x - 0.3, maxX: x + 0.3, minZ: -5.95, maxZ: -5.25 }); }
      cand.push([-8, -10], [8, -10], [-5.5, -6.5], [5.5, -6.5], [-13, -9], [13, -9.5], [11, 0], [-4, 5], [6, 10], [-10, 13]);
      world.extra.spawnAreas = [{ x: 0, z: -7, r: 6 }, { x: 12, z: -3, r: 5 }, { x: -12, z: -4, r: 4 }];
      break;
    }
    case 'camp': {
      // ring of tents & vehicles
      tent(world, -8, -8, '#c9622a', 0.4, 1.2); tent(world, 8.5, -9, '#3f7a8a', -0.5, 1.15); tent(world, -10.5, 1.5, '#7a8a4a', 1.2, 1.05); tent(world, 10.5, 0.5, '#a8503a', -1.1, 1.0);
      campfire(world, 0, -6, true);
      // log seats
      for (const [x, z, ry] of [[-2.6, -5.3, 0.5], [2.6, -5.3, -0.5], [0, -3.2, 0]]) { const log = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 2.2, 8), M('#6b4f36')); log.rotation.z = Math.PI / 2; log.rotation.y = ry; log.position.set(x, 0.38, z); log.castShadow = true; world.group.add(log); }
      // flags / bunting
      box(world.group, 0.2, 6, 0.2, M('#6b5a44'), -6, 3, -14); box(world.group, 0.2, 6, 0.2, M('#6b5a44'), 6, 3, -14);
      for (let i = 0; i < 10; i++) { const flag = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.6, 3), M(['#c94f3d', '#e0b23a', '#3f7a8a', '#e8e4d8'][i % 4])); flag.position.set(-5.4 + i * 1.2, 5.75 - Math.sin((i + 0.5) / 10 * Math.PI) * 0.9, -14); flag.rotation.x = Math.PI; world.group.add(flag); }
      // bus / RV
      const bus = createCar('rv', 0x9a8f6a, { lights: false, rough: 0.6 }); bus.position.set(15.5, 0, -13); bus.rotation.y = Math.PI / 2; world.group.add(bus);
      world.colliders.push({ minX: 12.2, maxX: 18.8, minZ: -14.6, maxZ: -11.4 });
      // trader npc placeholder (mesh created by scene at this position)
      const traderLook = { skin: '#c68a5e', hairColor: '#4a3a2a', shirtColor: '#3f7a4a', pantsColor: '#4a3a2c', hairStyle: 'cap', accessory: 'backpack', accent: '#e0b23a' };
      // physical model in world for atmosphere (static)
      const tr = createHumanoid({ look: traderLook, scale: 1 }); tr.group.position.set(1.2, 0, -7.6); tr.group.rotation.y = Math.PI; world.group.add(tr.group);
      world.traderModel = tr;
      world.npc = { x: 1.2, z: -7.6, name: 'Wanda the Trader', look: traderLook };
      // supplies on tables
      box(world.group, 2.2, 0.12, 1.1, M('#8a6b46'), -2.2, 0.9, -7.8); for (const x of [-3.1, -1.3]) box(world.group, 0.12, 0.9, 0.9, M('#6b5236'), x, 0.45, -7.8);
      box(world.group, 0.5, 0.4, 0.5, M('#b58a52'), -2.6, 1.16, -7.8); box(world.group, 0.4, 0.3, 0.4, M('#3b7fb5'), -1.9, 1.1, -7.9); box(world.group, 0.35, 0.35, 0.35, M('#d4382f'), -2.2, 1.12, -7.6);
      world.colliders.push({ minX: -3.5, maxX: -0.9, minZ: -8.5, maxZ: -7.1 });
      cand.push([-4.5, -9.5], [4.5, -9.8]);
      world.extra.spawnAreas = [];
      break;
    }
    case 'bandit': {
      // barricades & raider camp
      campfire(world, 0, -4, true);
      tent(world, -9, -12, '#5a2f2a', 0.3, 1.3); tent(world, 9, -13, '#4a3f2f', -0.4, 1.2); tent(world, 11, -2, '#5a2f2a', -1.2, 1.05);
      container(world, -13, -4, 0x6b3a2a, 0.55); container(world, 14, -9, 0x4a4f55, -0.3);
      // spikes/barricades
      for (let i = 0; i < 5; i++) {
        const x = -9 + i * 4.5, z = 7 + (i % 2) * 0.6;
        box(world.group, 3.4, 0.9, 0.5, M('#7a6248'), x, 0.55, z, { ry: 0.08 * i }); box(world.group, 3.6, 0.22, 0.54, M('#e0b23a'), x, 0.8, z, { ry: 0.08 * i });
        world.colliders.push({ minX: x - 1.8, maxX: x + 1.8, minZ: z - 0.45, maxZ: z + 0.45 });
      }
      for (let i = 0; i < 6; i++) { const p = new THREE.Mesh(new THREE.ConeGeometry(0.14, 1.5, 5), M('#6b5034')); p.position.set(-6 + i * 2.4, 0.75, 12.5); world.group.add(p); }
      // loot cages
      for (const [x, z] of [[-15, -13], [15, -16]]) { box(world.group, 2.2, 1.8, 2.0, M('#6b5236'), x, 0.9, z); world.colliders.push({ minX: x - 1.2, maxX: x + 1.2, minZ: z - 1.1, maxZ: z + 1.1 }); }
      wreckCar(world, 6, 3, 1.2, 0x5a3a3a);
      cand.push([-6.5, -8], [6.5, -8.5], [-12, -10], [12, -11], [-4, 2], [4, -1], [15.5, -4], [-17, 3], [0, 12.5], [9, 14.5], [-8, 16], [16, 6]);
      world.extra.spawnAreas = [{ x: 0, z: -6, r: 6 }, { x: -10, z: -4, r: 5 }, { x: 10, z: -2, r: 5 }];
      break;
    }
    case 'border': {
      // Canadian border crossing: gate arch across the road to the north
      // road heading north through gate at x=0
      const rd = plane(world.group, 9.5, 44, new THREE.MeshStandardMaterial({ map: T(roadTexture(), 1, 9), roughness: 0.9 }), 0, 0.02, -8); rd.rotation.z = 0;
      // gate arch pillars
      for (const x of [-7.5, 7.5]) {
        box(world.group, 1.8, 9.5, 2.0, M('#c9cdd0', { rough: 0.7 }), x, 4.75, -24);
        box(world.group, 2.2, 0.5, 2.4, M('#1c3f73'), x, 9.6, -24);
        world.colliders.push({ minX: x - 1.2, maxX: x + 1.2, minZ: -25.2, maxZ: -22.8 });
      }
      box(world.group, 17, 1.4, 2.2, M('#1c3f73', { rough: 0.6 }), 0, 9.6, -24);
      frontSign(world, 'CANADA', { x: 0, y: 11.3, z: -22.8, w: 13, h: 2.6, bg: '#ffffff', fg: '#d52b1e', sub: 'WELCOME, EH · ZOMBIES NEED NOT APPLY', subColor: '#1c3f73', glow: 0.8 });
      // flags
      for (const x of [-7.5, 7.5]) {
        box(world.group, 0.14, 3.2, 0.14, M('#d8dde0', { metal: 0.4 }), x, 12.2, -23);
        const flag = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.3), new THREE.MeshStandardMaterial({ map: flagCanadaTexture(), side: THREE.DoubleSide, roughness: 0.8 }));
        flag.position.set(x + 1.35, 13.2, -23); world.group.add(flag); world.extra.flags = world.extra.flags || []; world.extra.flags.push(flag);
      }
      // barrier arm (closes until siege timer ends)
      const barrier = new THREE.Group(); barrier.position.set(9.2, 0, -21); world.group.add(barrier);
      box(barrier, 0.6, 1.4, 0.6, M('#3a3f46', { metal: 0.4 }), 0, 0.7, 0); world.colliders.push({ minX: 8.7, maxX: 9.7, minZ: -21.5, maxZ: -20.5 });
      const arm = new THREE.Group(); arm.position.set(0, 1.3, 0); barrier.add(arm);
      for (let i = 0; i < 8; i++) box(arm, 0.25, 0.22, 1.7, M(i % 2 ? '#f1ede2' : '#c0392b', { emissive: i % 2 ? 0 : 0x3a0c08, ei: 0.2 }), 0, 0, -0.85 - i * 1.7, { cast: false });
      world.extra.barrierArm = arm;
      // gate collider (removed on open)
      world.extra.gateCollider = { minX: -6.5, maxX: 6.5, minZ: -25.5, maxZ: -23 };
      world.colliders.push(world.extra.gateCollider);
      // customs booths
      building(world, { x: -15, z: -15, w: 10, h: 4.6, d: 7, color: '#e6e2d6', door: true, roofColor: '#1c3f73', trim: '#d52b1e', seed: 101, lit: 0.35, frontSignText: '' });
      frontSign(world, 'CUSTOMS', { x: -15, y: 5.4, z: -11.4, w: 7, h: 1.2, bg: '#1c3f73', fg: '#ffffff', glow: 0.6 });
      const booth = createCar('police', 0xd52b1e, { lights: false }); booth.position.set(-2.8, 0, -19.5); booth.rotation.y = 0.2; world.group.add(booth); world.colliders.push({ minX: -5.2, maxX: -0.4, minZ: -21.6, maxZ: -17.4 });
      // snow patches on lot edges
      for (const [x, z, s] of [[-16, 4, 6], [15, 2, 5], [10, -9, 4], [-11, -6, 4]]) plane(world.group, s * 2, s * 1.3, M('#e7eef4', { rough: 1 }), x, 0.025, z, -Math.PI / 2, 0, rand(rng, 0, 3));
      // maple trees inside corners
      cand.push([-7, -10], [7, -10], [-11, 2], [11, 3], [-17, -8], [12, -16], [17, -2], [-4, 10], [4, 14], [-15, 14]);
      world.extra.spawnAreas = [{ x: 0, z: -12, r: 7 }, { x: -14, z: -6, r: 5 }, { x: 14, z: -4, r: 5 }];
      // exit for border is the gate (unlocked after timer)
      world.exit = { x: 0, z: -27.5, r: 4.5, label: 'Cross into Canada' };
      world.playerStart = { x: 2.8, z: 18.5 };
      break;
    }
    case 'start': default: {
      building(world, { x: 0, z: -15, w: 14, h: 5, d: 10, color: '#e8c98a', door: false, roofColor: '#d94f3a', trim: '#fff1d6', seed: 111, frontMat: storefrontMat({ base: '#e8c98a', band: '#1f6b4a', glass: '#7fd0c4', sign: 'SUNNY PALMS', shelves: true, seed: 1 }) });
      frontSign(world, loc.title, { x: 0, y: 6.1, z: -9.4, w: 11, h: 1.5, bg: '#1f6b4a', fg: '#fff1b8', sub: 'EVERYTHING MUST GO · EVEN THE WALLS', glow: 0.55 });
      box(world.group, 13.4, 0.22, 2.4, M('#ef7a3a', { rough: 0.8 }), 0, 3.55, -8.8, { rx: 0.12 });
      for (let i = 0; i < 4; i++) box(world.group, 0.22, 3.3, 0.22, M('#fff1d6'), -6 + i * 4, 1.65, -7.6);
      // parking lot dressing: dumpster, carts, picnic bench, abandoned cars
      box(world.group, 2.6, 1.4, 1.5, M('#2f8f6b', { rough: 0.7 }), 8.9, 0.72, -8.5); world.colliders.push({ minX: 7.5, maxX: 10.3, minZ: -9.4, maxZ: -7.6 });
      for (const [x, z] of [[-7.4, -6.2], [-6.2, -5.6]]) { box(world.group, 0.7, 0.8, 1.05, M('#c6ced6', { metal: 0.5, rough: 0.5 }), x, 0.55, z, { ry: rng() }); box(world.group, 0.04, 0.5, 0.9, M('#fff3b0'), x + 0.4, 0.9, z); }
      wreckCar(world, -9.2, 8.2, 0.25, 0x4a82c4);
      wreckCar(world, 9.6, 7.4, -0.35, 0xe0a53a);
      // red picnic table by the store
      box(world.group, 2.4, 0.14, 0.9, M('#d94f3a', { rough: 0.8 }), 5.2, 0.82, -4.4);
      box(world.group, 0.18, 0.8, 0.8, M('#a83a2c'), 4.3, 0.4, -4.4); box(world.group, 0.18, 0.8, 0.8, M('#a83a2c'), 6.1, 0.4, -4.4);
      cand.push([6.2, 12.6], [-5.6, 12.2], [9.4, 4.2], [-10.4, -3.2], [4.2, -6.4], [-5, -8.9], [5, -8.9], [-11.5, 9], [11.5, 12]);
      world.extra.spawnAreas = [];
      break;
    }
  }

  // ---- place the exit car (the party's ride / getaway car) unless border (still parked to the south)
  const exitCar = createCar(loc.carType || pick(world.rng, ['sedan', 'wagon', 'pickup', 'hatch']), loc.carColor ?? 0x8a6b4a, { lights: true, rough: 0.45 });
  const exitPos = loc.type === 'border' ? { x: 0, z: 22.6 } : { x: 6.4, z: 18.6 };
  exitCar.position.set(exitPos.x, 0, exitPos.z);
  exitCar.rotation.y = loc.type === 'border' ? 0.3 : 0.1;
  world.group.add(exitCar);
  world.exitCar = exitCar;
  if (loc.type !== 'border') {
    world.exit = { x: exitPos.x, z: exitPos.z, r: 3.9, label: 'Get in the car & leave' };
    // solid body so nobody clips through the getaway car (and loot never spawns inside it)
    world.colliders.push({ minX: exitPos.x - 1.15, maxX: exitPos.x + 1.15, minZ: exitPos.z - 2.3, maxZ: exitPos.z + 2.3 });
  }

  // ---- loot caches
  const kindsByTheme = {
    store: ['crate', 'cooler', 'shelf', 'pallet'], gas: ['jerrycan', 'cooler', 'crate', 'duffel'], house: ['duffel', 'cooler', 'locker', 'crate'],
    farm: ['crate', 'cooler', 'duffel', 'pallet'], pharmacy: ['medbox', 'shelf', 'crate', 'medbox'], police: ['locker', 'crate', 'medbox', 'duffel'],
    motel: ['duffel', 'cooler', 'locker', 'crate'], gunstore: ['locker', 'crate', 'duffel', 'pallet'], hardware: ['crate', 'pallet', 'locker', 'duffel'],
    diner: ['cooler', 'crate', 'shelf', 'duffel'], warehouse: ['pallet', 'crate', 'locker', 'duffel'], camp: ['cooler', 'crate', 'medbox', 'duffel'],
    bandit: ['duffel', 'crate', 'locker', 'pallet'], hospital: ['medbox', 'locker', 'crate', 'medbox'], border: ['crate', 'medbox', 'duffel', 'cooler'], start: ['crate'],
  };
  const kinds = kindsByTheme[type] || ['crate'];
  const want = Math.max(0, loc.caches || 0);
  const spots = [];
  const shuffled = cand.slice().sort(() => rng() - 0.5);
  let extra = 0;
  while (spots.length < want) {
    let p;
    if (extra < shuffled.length) p = shuffled[extra++];
    else {
      // fallback ring around lot edges
      const a = rng() * Math.PI * 2; p = [Math.cos(a) * rand(rng, 15, 23), 10 + Math.sin(a) * rand(rng, 8, 13)];
    }
    const [sx, sz] = safeSpot(world, p[0], p[1], 1.0);
    if (spots.some(s => Math.hypot(s[0] - sx, s[1] - sz) < 1.8)) continue;
    if (Math.hypot(sx - world.playerStart.x, sz - world.playerStart.z) < 3) continue;
    spots.push([sx, sz]);
  }
  spots.forEach(([x, z], i) => {
    const kind = kinds[i % kinds.length];
    const g = createLootProp(kind);
    g.position.set(x, 0, z); g.rotation.y = rng() * 6.28;
    world.group.add(g);
    // beacon
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xffc94d, transparent: true, opacity: 0.9 });
    const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), beamMat);
    beacon.position.set(x, 2.25, z); world.group.add(beacon);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.15, 24), new THREE.MeshBasicMaterial({ color: 0xffc94d, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.set(x, 0.05, z); world.group.add(ring);
    world.lootSpots.push({ x, z, kind, group: g, beacon, ring, opened: false, phase: rng() * 6.28 });
  });

  // ---- rescue survivor spot
  if (loc.rescue && loc.objective !== 'border') {
    const candidates = [[-18, -9], [18, -10], [18, 8], [-19, 9], [-20, -4], [20, -2]];
    let best = null;
    for (const c of candidates) {
      const [sx, sz] = safeSpot(world, c[0], c[1], 1.6);
      if (Math.hypot(sx - world.exit.x, sz - world.exit.z) > 12) { best = [sx, sz]; break; }
    }
    if (!best) best = safeSpot(world, -18, 9, 1.6);
    const [rx, rz] = best;
    // cage / trapped car with beacon
    const cage = new THREE.Group(); cage.position.set(rx, 0, rz); world.group.add(cage);
    for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(cage, 0.14, 2.3, 0.14, M('#4a4f55', { metal: 0.5 }), dx, 1.15, dz);
    for (const y of [0.5, 1.4]) { box(cage, 2.15, 0.12, 0.1, M('#4a4f55', { metal: 0.5 }), 0, y, 1); box(cage, 2.15, 0.12, 0.12, M('#4a4f55', { metal: 0.5 }), 0, y, -1); box(cage, 0.1, 0.12, 2.15, M('#4a4f55', { metal: 0.5 }), 1, y, 0); box(cage, 0.1, 0.12, 2.15, M('#4a4f55', { metal: 0.5 }), -1, y, 0); }
    world.colliders.push({ minX: rx - 1.15, maxX: rx + 1.15, minZ: rz - 1.15, maxZ: rz + 1.15 });
    const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), new THREE.MeshBasicMaterial({ color: 0x6fe3ff })); beacon.position.set(rx, 3.2, rz); world.group.add(beacon);
    const light = glowSprite(world.group, rx, 3.0, rz, '#6fe3ff', 3.5, 0.6);
    world.rescue = { x: rx, z: rz, beacon, light, cage, rescued: false, npc: null, model: null };
  }

  // ---- spawning points
  const areas = world.extra.spawnAreas || [];
  const spawnCount = 40;
  let g2 = 0;
  while (world.zombieSpawns.length < spawnCount && g2++ < 400) {
    let x, z;
    if (areas.length && rng() < 0.75) { const a = pick(rng, areas); const ang = rng() * 6.28, rr = rng() * a.r; x = a.x + Math.cos(ang) * rr; z = a.z + Math.sin(ang) * rr; }
    else { x = rand(rng, -26, 26); z = rand(rng, -25, 14); }
    if (!isFree(world, x, z, 0.85)) continue;
    if (Math.hypot(x - world.playerStart.x, z - world.playerStart.z) < 11) continue;
    if (Math.hypot(x - world.exit.x, z - world.exit.z) < 5) continue;
    world.zombieSpawns.push({ x, z });
  }
  // perimeter points for siege waves & noise spawns
  for (let i = 0; i < 22; i++) {
    const t = i / 22 * 4; let x, z;
    if (t < 1) { x = -27 + t * 54; z = 28.2; } else if (t < 2) { x = 27.4; z = 28 - (t - 1) * 54; } else if (t < 3) { x = 27 - (t - 2) * 54; z = -26.2; } else { x = -27.4; z = -26 + (t - 3) * 54; }
    if (Math.hypot(x - world.exit.x, z - world.exit.z) < 6) continue;
    const [sx, sz] = safeSpot(world, x, z, 0.9);
    world.perimeterSpawns.push({ x: sx, z: sz });
  }

  // ---- vegetation & boundary
  addTrees(world, { count: 58, snow: isBorder, autumn: type !== 'gas' && !isBorder });
  boundaryFence(world, { color: type === 'camp' || type === 'bandit' || type === 'farm' ? '#7a5f42' : '#8a8f92', h: 1.7 });
  // A couple of lamps in the lot
  lampPost(world, -12.5, 14, true); lampPost(world, 12.5, 14, true);

  world.groundY = 0;
  return world;
}

function isFree(world, x, z, pad = 0.6) {
  const b = world.bounds;
  if (x < b.minX + 1 || x > b.maxX - 1 || z < b.minZ + 1 || z > b.maxZ - 1) return false;
  for (const c of world.colliders) {
    if (x > c.minX - pad && x < c.maxX + pad && z > c.minZ - pad && z < c.maxZ + pad) return false;
  }
  return true;
}
function safeSpot(world, x, z, pad = 0.9) {
  const b = world.bounds;
  x = Math.max(b.minX + 1.4, Math.min(b.maxX - 1.4, x)); z = Math.max(b.minZ + 1.4, Math.min(b.maxZ - 2, z));
  if (isFree(world, x, z, pad)) return [x, z];
  for (let r = 1; r <= 8; r++) {
    for (let a = 0; a < 8; a++) {
      const nx = x + Math.cos(a / 8 * 6.28) * r, nz = z + Math.sin(a / 8 * 6.28) * r;
      if (isFree(world, nx, nz, pad)) return [nx, nz];
    }
  }
  return [x, z];
}

export { createLootProp, isFree };
