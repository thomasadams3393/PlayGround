// PRIMORDIA — shader-free Three.js asset factories (CanvasTextures, built-in materials, double-helix geometry)
import { TAU, mulberry32, clamp, lerp, hexToRgb, mixHex, shade } from './util.js';
import { classifyPlanet } from './data.js';

export function makeGlowTexture(inner = 'rgba(255,255,255,1)', mid = 'rgba(255,220,170,0.55)', size = 128) {
  const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d');
  const g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, inner); g.addColorStop(0.22, mid); g.addColorStop(0.55, mid.replace(/[\d.]+\)$/, '0.14)')); g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g; x.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
import * as THREE from '../vendor/three.module.min.js';

export function makeStarTexture() {
  const s = 64, c = document.createElement('canvas'); c.width = c.height = s; const x = c.getContext('2d');
  const g = x.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.2, 'rgba(255,255,255,0.92)'); g.addColorStop(0.42, 'rgba(255,255,255,0.4)'); g.addColorStop(0.72, 'rgba(255,255,255,0.08)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, s, s);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function makeDustTexture() {
  const w = 256, h = 96, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  const g = x.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
  g.addColorStop(0, 'rgba(9,6,5,0.9)'); g.addColorStop(0.45, 'rgba(14,9,7,0.62)'); g.addColorStop(0.78, 'rgba(20,13,10,0.22)'); g.addColorStop(1, 'rgba(20,13,10,0)');
  x.save(); x.translate(w / 2, h / 2); x.scale(1, h / w); x.translate(-w / 2, -w / 2); x.fillStyle = g; x.beginPath(); x.arc(w / 2, w / 2, w / 2, 0, TAU); x.fill(); x.restore();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function makeCoronaTexture(tint = '#ffd27a') {
  const s = 256, c = document.createElement('canvas'); c.width = c.height = s; const x = c.getContext('2d');
  const g = x.createRadialGradient(s / 2, s / 2, s * 0.1, s / 2, s / 2, s / 2);
  const [r, gg, b] = hexToRgb(tint);
  g.addColorStop(0, `rgba(${r},${gg},${b},0.95)`); g.addColorStop(0.18, `rgba(${r},${gg},${b},0.62)`); g.addColorStop(0.4, `rgba(${r},${gg},${b},0.24)`); g.addColorStop(0.7, `rgba(${r},${gg},${b},0.06)`); g.addColorStop(1, `rgba(${r},${gg},${b},0)`);
  x.fillStyle = g; x.fillRect(0, 0, s, s);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function makePlasmaTexture(baseColor = '#ffd27a', seed = 1, w = 512, h = 256) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  const img = x.createImageData(w, h); const d = img.data;
  const [br, bg, bb] = hexToRgb(baseColor); const s = seed * 0.017;
  for (let j = 0; j < h; j++) {
    const v = j / h, lat = Math.sin(v * Math.PI);
    for (let i = 0; i < w; i++) {
      const u = i / w, a = u * TAU;
      const n1 = Math.sin(a * 7 + Math.sin(v * 23 + s) * 2.2 + Math.sin(a * 3 - v * 15 + s * 2) * 1.8);
      const n2 = Math.sin(a * 17 - v * 44 + s * 4 + Math.sin(a * 5 + v * 31) * 1.2);
      const n3 = Math.sin(v * 63 + Math.sin(a * 11 + s * 3) * 2.6);
      const gran = Math.sin(a * 41 + n2 * 2.5) * Math.sin(v * 97 + n1 * 3);
      let t = 0.52 + 0.26 * n1 + 0.14 * n2 + 0.1 * n3 + 0.07 * gran;
      t = clamp(t, 0, 1); const hot = clamp(Math.pow(t, 2.6), 0, 1);
      // darker base -> base -> near-white turbulence
      const edge = 0.72 + 0.28 * lat;
      const k = j * w * 4 + i * 4;
      d[k] = clamp((br * (0.42 + t * 0.82) + 255 * hot * 0.42) * edge, 0, 255);
      d[k + 1] = clamp((bg * (0.25 + t * 0.75) + 235 * hot * 0.55) * edge, 0, 255);
      d[k + 2] = clamp((bb * (0.2 + t * 0.6) + 200 * hot * 0.7) * edge, 0, 255);
      d[k + 3] = 255;
    }
  }
  x.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = THREE.RepeatWrapping; tex.anisotropy = 4; return tex;
}

export function makeChromosphereTexture(tint = '#ff9a4a') {
  const w = 256, h = 128, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  const img = x.createImageData(w, h), d = img.data; const [r, g, b] = hexToRgb(tint);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const a = i / w * TAU, v = j / h;
    const n = Math.abs(Math.sin(a * 9 + Math.sin(v * 21) * 2.4) * Math.cos(v * 17 + Math.sin(a * 4) * 1.6));
    const alpha = Math.pow(n, 2.2) * 0.9 + 0.06;
    const k = (j * w + i) * 4; d[k] = Math.min(255, r + 40 * n); d[k + 1] = g * (0.6 + n * 0.5); d[k + 2] = b * 0.5; d[k + 3] = alpha * 255;
  }
  x.putImageData(img, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; return t;
}

function blob(ctx, x, y, rx, ry, rot, color, alpha, W) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color;
  for (const off of [0, W, -W]) {
    if (x + off + rx < -4 || x + off - rx > W + 4) continue;
    ctx.beginPath(); ctx.ellipse(x + off, y, rx, ry, rot, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

export function makePlanetTexture(p, starLum = 1, overrideCls = null) {
  const W = 384, H = 192, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  const info = classifyPlanet(p, starLum); const cls = overrideCls || info.cls; const rng = mulberry32((p.seed || 1) ^ 0x9e3779b9);
  const pal = info.palette;
  if (p.kind === 'gas' || p.kind === 'ice') {
    const base = p.color || pal[1] || '#d9b38c';
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, shade(base, -0.35)); g.addColorStop(0.28, shade(base, 0.12)); g.addColorStop(0.5, base); g.addColorStop(0.72, shade(base, -0.24)); g.addColorStop(1, shade(base, -0.48)); x.fillStyle = g; x.fillRect(0, 0, W, H);
    const bands = 16;
    for (let i = 0; i < bands; i++) {
      const y = (i / bands) * H + (rng() - 0.5) * 8, hh = 4 + rng() * 12;
      const ccol = i % 2 ? shade(base, 0.25 + rng() * 0.18) : shade(mixHex(base, i % 3 ? '#6b4a3a' : '#f3e6cd', 0.3), rng() * 0.2);
      x.globalAlpha = 0.28 + rng() * 0.3; x.fillStyle = ccol; x.beginPath();
      for (let k = 0; k <= 24; k++) { const px = k / 24 * W, py = y + Math.sin(k * 0.6 + i * 1.4) * 5 + Math.sin(k * 0.2 + i) * 3; if (k === 0) x.moveTo(px, py - hh / 2); else x.lineTo(px, py - hh / 2); }
      for (let k = 24; k >= 0; k--) { const px = k / 24 * W, py = y + Math.sin(k * 0.6 + i * 1.4) * 5 + Math.sin(k * 0.2 + i) * 3; x.lineTo(px, py + hh / 2); }
      x.closePath(); x.fill();
    }
    x.globalAlpha = 1;
    for (let i = 0; i < 4; i++) blob(x, rng() * W, 35 + rng() * (H - 70), 12 + rng() * 22, 6 + rng() * 9, 0, i === 0 ? '#fff4dd' : shade(base, -0.4), 0.4, W);
    // subtle horizontal grain
    for (let j = 0; j < 28; j++) { x.globalAlpha = 0.06 + rng() * 0.07; x.fillStyle = rng() < 0.5 ? '#fff' : '#000'; x.fillRect(0, rng() * H, W, 1 + rng() * 2); }
    x.globalAlpha = 1;
  } else {
    // terrestrial / dwarf / furnace worlds
    const deep = pal[0], mid = pal[1], high = pal[2], cloud = pal[3] || '#f2f7f8';
    let baseCol = deep;
    const waterW = p.water || 0;
    if (['Snowball World', 'Ocean World', 'Lush Biosphere', 'Toxic Greenhouse'].includes(cls) || waterW > 48) {
      const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, shade(deep, -0.15)); g.addColorStop(0.42, mid); g.addColorStop(0.6, mixHex(mid, high, 0.25)); g.addColorStop(1, shade(deep, -0.3)); x.fillStyle = g; x.fillRect(0, 0, W, H);
      // bathymetry swirls
      for (let i = 0; i < 24; i++) blob(x, rng() * W, 20 + rng() * (H - 40), 25 + rng() * 55, 9 + rng() * 18, (rng() - .5) * .8, rng() < .5 ? shade(mid, 0.18) : shade(deep, 0.12), 0.16 + rng() * 0.14, W);
      // land masses
      const landCount = cls === 'Ocean World' ? 14 : cls === 'Snowball World' ? 8 : 56;
      for (let i = 0; i < landCount; i++) {
        const y = 16 + rng() * (H - 32), lat = Math.abs(y / H - .5) * 2; const x0 = rng() * W, rx = (8 + rng() * 28) * (1 - lat * 0.35), ry = 5 + rng() * 15;
        const col = cls === 'Snowball World' ? '#e9f4fb' : cls === 'Toxic Greenhouse' ? (rng() < .5 ? pal[2] : pal[0]) : (rng() < .55 ? high : rng() < .5 ? pal[2] : shade(high, -0.22));
        blob(x, x0, y, rx, ry, rng() * 2, col, 0.65 + rng() * 0.3, W);
        if (cls === 'Lush Biosphere' && rng() < 0.5) blob(x, x0 + rx * 0.3, y - ry * 0.3, rx * 0.45, ry * 0.5, rng(), shade(pal[2], 0.2), 0.5, W);
      }
    } else {
      baseCol = mixHex(p.color || mid, high, 0.25);
      const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, shade(baseCol, -0.42)); g.addColorStop(0.5, baseCol); g.addColorStop(1, shade(baseCol, -0.5)); x.fillStyle = g; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 110; i++) blob(x, rng() * W, rng() * H, 4 + rng() * 28, 3 + rng() * 15, rng() * 2, rng() < .55 ? shade(baseCol, -0.28) : shade(high, 0.15), 0.18 + rng() * 0.25, W);
      if (cls === 'Molten Magma') {
        for (let i = 0; i < 20; i++) { x.strokeStyle = i % 2 ? '#ffb347' : '#ff6b2a'; x.shadowColor = '#ff7a2a'; x.shadowBlur = 8; x.lineWidth = 1 + rng() * 2.2; x.beginPath(); let px = rng() * W, py = rng() * H; x.moveTo(px, py); for (let k = 0; k < 6; k++) { px += (rng() - .5) * 48; py += (rng() - .4) * 24; x.lineTo(px, py); } x.stroke(); } x.shadowBlur = 0;
      }
    }
    // polar ice caps
    const temp = info.temp;
    if (['Snowball World', 'Lush Biosphere', 'Ocean World', 'Garden World'].includes(cls) || temp < 255) {
      for (const top of [true, false]) {
        const hcap = cls === 'Snowball World' ? 0.36 : cls === 'Lush Biosphere' ? 0.1 : 0.15;
        const g = top ? x.createLinearGradient(0, 0, 0, H * hcap) : x.createLinearGradient(0, H, 0, H * (1 - hcap));
        g.addColorStop(0, 'rgba(244,251,255,0.96)'); g.addColorStop(1, 'rgba(244,251,255,0)');
        x.fillStyle = g; x.fillRect(0, top ? 0 : H * (1 - hcap), W, H * hcap);
      }
    }
    // clouds
    const cloudCount = cls === 'Lush Biosphere' || cls === 'Ocean World' ? 40 : cls === 'Toxic Greenhouse' ? 30 : 16;
    for (let i = 0; i < cloudCount; i++) {
      const y = 14 + rng() * (H - 28), x0 = rng() * W, rx = 10 + rng() * 34, ry = 2.5 + rng() * 6;
      blob(x, x0, y, rx, ry, (rng() - .5) * .25, cls === 'Toxic Greenhouse' ? '#e2d06a' : cloud, cls === 'Toxic Greenhouse' ? 0.25 : 0.2 + rng() * 0.26, W);
    }
    // fine grain
    for (let i = 0; i < 800; i++) { x.globalAlpha = 0.05 + rng() * 0.05; x.fillStyle = rng() < .5 ? '#fff' : '#000'; x.fillRect(rng() * W, rng() * H, 1 + rng() * 2, 1); } x.globalAlpha = 1;
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4; return t;
}

export function makeCloudTexture(seed = 3) {
  const W = 256, H = 128, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); const rng = mulberry32(seed);
  for (let i = 0; i < 70; i++) blob(x, rng() * W, (0.18 + rng() * 0.64) * H, 8 + rng() * 26, 3 + rng() * 8, (rng() - .5) * .3, '#ffffff', 0.12 + rng() * 0.3, W);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; return t;
}

export function makeRingTexture(p) {
  // Returns a ring helper group with concentric built-in RingGeometry bands.
  const g = new THREE.Group();
  const base = p.kind === 'gas' ? '#e3c79a' : '#9bd4e8';
  const inner = 1.42, outer = p.kind === 'gas' ? 2.45 : 1.95;
  const bands = [[inner, inner + (outer - inner) * 0.28, 0.42, base], [inner + (outer - inner) * 0.33, inner + (outer - inner) * 0.68, 0.24, shade(base, 0.3)], [inner + (outer - inner) * 0.73, outer, 0.36, shade(base, -0.18)], [inner + (outer - inner) * 0.52, inner + (outer - inner) * 0.58, 0.5, '#fff5e0']];
  for (const [a, b, o, col] of bands) {
    const geo = new THREE.RingGeometry(a, b, 84, 1); geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide, transparent: true, opacity: o, depthWrite: false });
    g.add(new THREE.Mesh(geo, mat));
  }
  g.userData.kind = 'rings'; return g;
}

// True double-helix crown built from two intertwined helical strands + base-pair rungs.
export function buildHelixCrown(gold = 0xffd36b, teal = 0x72ffe3) {
  const group = new THREE.Group(); group.userData.kind = 'genesis-helix-crown';
  const turns = 2.35, height = 2.15, radius = 0.36, steps = 72;
  const strandPtsA = [], strandPtsB = [];
  for (let i = 0; i <= 28; i++) {
    const t = i / 28, a = t * turns * TAU, taper = 1 - 0.14 * Math.abs(t - 0.5) * 2, y = -height / 2 + t * height;
    strandPtsA.push(new THREE.Vector3(Math.cos(a) * radius * taper, y, Math.sin(a) * radius * taper));
    strandPtsB.push(new THREE.Vector3(Math.cos(a + Math.PI) * radius * taper, y, Math.sin(a + Math.PI) * radius * taper));
  }
  const mats = {
    gold: new THREE.MeshStandardMaterial({ color: gold, emissive: gold, emissiveIntensity: 1.15, metalness: 0.55, roughness: 0.26 }),
    teal: new THREE.MeshStandardMaterial({ color: teal, emissive: teal, emissiveIntensity: 1.15, metalness: 0.45, roughness: 0.28 }),
    rungA: new THREE.MeshStandardMaterial({ color: 0xfff0c2, emissive: 0xffc66b, emissiveIntensity: 0.75, metalness: 0.4, roughness: 0.35 }),
    rungB: new THREE.MeshStandardMaterial({ color: 0xc7fff5, emissive: 0x4de8cf, emissiveIntensity: 0.75, metalness: 0.4, roughness: 0.35 })
  };
  for (const [pts, mat] of [[strandPtsA, mats.gold], [strandPtsB, mats.teal]]) {
    const curve = new THREE.CatmullRomCurve3(pts);
    const tube = new THREE.TubeGeometry(curve, 68, 0.04, 6, false);
    const mesh = new THREE.Mesh(tube, mat); group.add(mesh);
  }
  const rungCount = 15;
  for (let i = 0; i <= rungCount; i++) {
    const t = i / rungCount, a = t * turns * TAU, taper = 1 - 0.14 * Math.abs(t - 0.5) * 2, y = -height / 2 + t * height;
    const p1 = new THREE.Vector3(Math.cos(a) * radius * taper, y, Math.sin(a) * radius * taper);
    const p2 = new THREE.Vector3(Math.cos(a + Math.PI) * radius * taper, y, Math.sin(a + Math.PI) * radius * taper);
    const dir = p2.clone().sub(p1), len = dir.length();
    const geo = new THREE.CylinderGeometry(0.018, 0.018, len, 5, 1);
    const rung = new THREE.Mesh(geo, i % 2 ? mats.rungA : mats.rungB);
    rung.position.copy(p1).add(p2).multiplyScalar(0.5);
    rung.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()); group.add(rung);
  }
  // twin luminous end-caps binding the strands
  for (const y of [-height / 2 - 0.02, height / 2 + 0.02]) {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), mats.rungA); cap.position.y = y; group.add(cap);
  }
  group.userData.mats = mats;
  return group;
}

// Builds a full 3D creature from the shared genome. Facing +X.
export function buildCreature(THREE_IGNORED, species, opts = {}) {
  const sp = species; const env = opts.environment || sp.environment || 'land';
  const aquatic = env === 'aquatic';
  const cr = Object.assign({ spine: 3, bulk: 1, limbs: 2, fins: 1, crest: 1 }, sp.creature || {});
  const bulk = cr.bulk || 1, len = 0.9 + (cr.spine || 3) * 0.105;
  const g = new THREE.Group(); g.userData.kind = 'creature';
  const primary = sp.color || '#45e0c0', accent = sp.accent || '#ffc65c', dark = shade(primary, -0.32);
  const matBody = new THREE.MeshStandardMaterial({ color: primary, roughness: 0.52, metalness: 0.06 });
  const matBelly = new THREE.MeshStandardMaterial({ color: mixHex(primary, '#fff1d6', 0.55), roughness: 0.62, metalness: 0.02 });
  const matAccent = new THREE.MeshStandardMaterial({ color: accent, roughness: 0.45, metalness: 0.1, emissive: accent, emissiveIntensity: sp.biolum ? 0.18 : 0.03, side: THREE.DoubleSide });
  const matDark = new THREE.MeshStandardMaterial({ color: dark, roughness: 0.6 });
  const matEye = new THREE.MeshStandardMaterial({ color: 0xf8fbff, roughness: 0.25 });
  const matPupil = new THREE.MeshStandardMaterial({ color: 0x081018, roughness: 0.2 });
  const matMouth = new THREE.MeshStandardMaterial({ color: 0x3a1220, roughness: 0.7 });
  const matTooth = new THREE.MeshStandardMaterial({ color: 0xfff4df, roughness: 0.35 });
  const rig = { legs: { 1: [], [-1]: [] }, wings: [], crown: [], tail: null, body: null, head: null };

  // torso
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), matBody);
  body.scale.set(1.32 * bulk * len, 0.82 * bulk, 0.86 * bulk); body.position.set(0, 0.98, 0); g.add(body); rig.body = body;
  const belly = new THREE.Mesh(new THREE.SphereGeometry(1, 22, 14), matBelly);
  belly.scale.set(1.05 * bulk * len, 0.52 * bulk, 0.68 * bulk); belly.position.set(0.08, 0.7, 0); g.add(belly);
  // neck + head
  const head = new THREE.Group(); head.position.set(1.42 * len, 1.28, 0); g.add(head); rig.head = head;
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.62, 22, 16), matBody); skull.scale.set(1.06, 0.94, 0.94); head.add(skull);
  const snout = new THREE.Mesh(new THREE.SphereGeometry(0.42, 18, 12), matBelly); snout.scale.set(1.1, 0.62, 0.86); snout.position.set(0.48, -0.2, 0); head.add(snout);
  // jaw / mouth by diet
  const diet = sp.diet || 'Omnivore';
  const jaw = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), matMouth); jaw.scale.set(0.32, 0.11, 0.28); jaw.position.set(0.66, -0.36, 0); head.add(jaw);
  if (diet === 'Carnivore' || diet === 'Omnivore') {
    for (const side of [-1, 1]) for (let i = 0; i < (diet === 'Carnivore' ? 3 : 2); i++) {
      const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.18, 6), matTooth); tooth.position.set(0.78 - i * 0.16, -0.28, side * (0.2 - i * 0.015)); tooth.rotation.z = Math.PI; head.add(tooth);
    }
  }
  if (diet === 'Herbivore') { const beak = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.38, 8), matAccent); beak.rotation.z = -Math.PI / 2; beak.position.set(0.98, -0.24, 0); head.add(beak); }
  // eyes — base pair plus purchased extra pairs
  const eyePairs = 1 + Math.min(2, sp.creatorInvest?.eyes || 0);
  for (let p = 0; p < eyePairs; p++) for (const side of [-1, 1]) {
    const ex = 0.28 - p * 0.24, ey = 0.12 + (p ? 0.24 : 0), ez = side * (0.45 + p * 0.08);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(p ? 0.12 : 0.155, 12, 10), matEye); eye.position.set(ex, ey, ez); head.add(eye);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(p ? 0.062 : 0.08, 10, 8), matPupil); pupil.position.set(ex + 0.105, ey, ez + side * 0.035); head.add(pupil);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 5), matEye); glint.position.set(ex + 0.155, ey + 0.035, ez + side * 0.03 + side * 0.015); head.add(glint);
  }
  // horns / antennae from crest on the head
  for (let i = 0; i < Math.min(2, cr.crest || 0); i++) for (const side of [-1, 1]) {
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.55, 7), matAccent); horn.position.set(0.05 - i * 0.22, 0.58, side * (0.26 + i * 0.1)); horn.rotation.z = 0.35 + i * 0.18; horn.rotation.x = side * -0.28; head.add(horn);
  }
  // pattern
  const pat = sp.pattern || 'spots';
  if (pat === 'spots') {
    const r = mulberry32((sp.color || '#abc').length * 991 + 17);
    for (let i = 0; i < 10; i++) {
      const u = (r() - 0.5) * 1.7 * len, a = r() * TAU, rad = 0.62 + r() * 0.1;
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.14 + r() * 0.1, 8, 6), matAccent);
      s.scale.set(1, 0.28, 1); s.position.set(u, 0.98 + Math.cos(a) * 0.78 * bulk * rad, Math.sin(a) * 0.82 * bulk * rad);
      s.rotation.x = -a + Math.PI / 2; g.add(s);
    }
  } else if (pat === 'stripes') {
    for (let i = -1; i <= 1; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.065, 6, 26), matAccent);
      ring.rotation.y = Math.PI / 2; ring.scale.set(1, 0.94 * bulk, 0.98 * bulk); ring.position.set(i * 0.56 * len, 0.98, 0); g.add(ring);
    }
  } else if (pat === 'veins') {
    for (let i = 0; i < 6; i++) for (const side of [-1, 1]) {
      const v = new THREE.Mesh(new THREE.SphereGeometry(0.09, 7, 5), matAccent); v.scale.set(2.6, 0.24, 0.42); v.position.set(-0.9 * len + i * 0.36 * len, 1.3 + (i % 2) * 0.15, side * 0.66 * bulk); v.rotation.x = side * 0.7; g.add(v);
    }
  }
  // tail
  const tail = new THREE.Group(); tail.position.set(-1.2 * len, 0.92, 0); g.add(tail); rig.tail = tail;
  const t1 = new THREE.Mesh(new THREE.ConeGeometry(0.42 * bulk, 1.55, 9), matBody); t1.rotation.z = Math.PI / 2; t1.position.x = -0.7; tail.add(t1);
  const stripe = new THREE.Mesh(new THREE.TorusGeometry(0.31 * bulk, 0.05, 6, 16), matAccent); stripe.rotation.y = Math.PI / 2; stripe.position.x = -0.52; tail.add(stripe);
  if (aquatic) {
    const fluke = new THREE.Mesh(new THREE.SphereGeometry(0.72, 12, 8), matAccent); fluke.scale.set(1.5, 0.92, 0.09); fluke.position.x = -1.6; tail.add(fluke);
    const fluke2 = fluke.clone(); fluke2.rotation.x = 0.5; fluke2.scale.set(1.05, 0.7, 0.07); fluke2.position.x = -1.48; tail.add(fluke2);
  } else {
    const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.3 * bulk, 10, 8), matAccent); tuft.scale.set(1.5, 0.9, 0.9); tuft.position.x = -1.5; tail.add(tuft);
  }
  // limbs (pairs: left/right in 3D z-axis; both cost one DNA pair)
  const limbX = [0.6, -0.55, 0.12, -1.02];
  for (let i = 0; i < Math.min(4, cr.limbs || 0); i++) for (const side of [-1, 1]) {
    const lg = new THREE.Group(); lg.position.set(limbX[i] * len, 0.64, side * 0.66 * bulk); g.add(lg);
    if (aquatic) {
      const flip = new THREE.Mesh(new THREE.SphereGeometry(0.62, 12, 8), matAccent); flip.scale.set(1.05, 0.12, 0.52); flip.position.set(0.12, -0.1, side * 0.34); flip.rotation.y = side * 0.42; flip.rotation.x = side * 0.35; lg.add(flip);
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.3, 8), matBody); arm.position.y = -0.05; lg.add(arm);
    } else {
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.19 * bulk, 0.15 * bulk, 0.62, 9), matBody); upper.position.set(0, -0.3, side * 0.08); upper.rotation.x = side * 0.16; lg.add(upper);
      const foot = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), matAccent); foot.scale.set(1.35, 0.55, 0.9); foot.position.set(0.1, -0.64, side * 0.15); lg.add(foot);
    }
    rig.legs[side].push(lg);
  }
  // fins / wings
  if (aquatic) {
    for (let i = 0; i < Math.min(2, cr.fins || 0); i++) {
      const fin = new THREE.Mesh(new THREE.ConeGeometry(0.42 - i * 0.09, 1.1 - i * 0.22, 3), matAccent); fin.scale.z = 0.2; fin.position.set(-0.25 - i * 0.75, 1.78 - i * 0.04, 0); fin.rotation.z = -0.42; g.add(fin);
    }
    // side pectoral fins always add to the silhouette
    for (const side of [-1, 1]) { const fin = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.95, 4), matAccent); fin.scale.x = 0.22; fin.position.set(0.2, 0.86, side * 0.9 * bulk); fin.rotation.x = side * -1.15; fin.rotation.z = 0.3; g.add(fin); }
  } else {
    for (let i = 0; i < Math.min(2, cr.fins || 0); i++) for (const side of [-1, 1]) {
      const wg = new THREE.Group(); wg.position.set(0.05 - i * 0.36, 1.62 + i * 0.05, side * 0.4); g.add(wg);
      const shape = new THREE.Shape(); shape.moveTo(0, 0); shape.quadraticCurveTo(0.45, 0.45, 0.25, 0.95); shape.quadraticCurveTo(-0.3, 1.55, -1.15, 1.78); shape.quadraticCurveTo(-0.92, 1.05, -1.35, 0.7); shape.quadraticCurveTo(-0.75, 0.45, -0.85, 0.05); shape.closePath();
      const geo = new THREE.ShapeGeometry(shape, 8); geo.rotateX(-Math.PI / 2);
      const mem = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: accent, roughness: 0.55, metalness: 0.05, side: THREE.DoubleSide, transparent: true, opacity: 0.93 }));
      mem.scale.set(1 - i * 0.2, 1, side * (1 - i * 0.2)); wg.add(mem);
      const bone = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.035, 1.7, 6), matDark); bone.rotation.x = Math.PI / 2; bone.rotation.z = side * 0; bone.position.z = side * 0.86; bone.rotation.y = -side * 0.12; bone.rotation.z = 0; wg.add(bone);
      rig.wings.push(wg);
    }
  }
  // dorsal crests
  for (let i = 0; i < Math.min(5, cr.crest || 0); i++) {
    const h = 0.46 - i * 0.04;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.15, h, 5), matAccent); cone.position.set(0.72 * len - i * 0.42 * len, 1.82 * bulk + (i === 0 ? 0.02 : 0), 0); cone.rotation.z = 0.35; g.add(cone);
  }
  // Genesis Helix Crown — center merge / split pair
  if (sp.genesis) {
    const cpart = (sp.parts || []).find(p => p.type === 'crown' && !p.isMirror);
    const split = !!cpart?.split;
    const positions = split ? [[0.28, 2.28, -0.42, 0.7], [0.28, 2.28, 0.42, 0.7]] : [[0.28, 2.34, 0, 0.95]];
    for (const [cx, cy, cz, sc] of positions) {
      const c = buildHelixCrown(); c.position.set(cx, cy, cz); c.scale.setScalar(sc); c.rotation.z = -0.12; g.add(c); rig.crown.push(c);
    }
  }
  g.userData.rig = rig; g.userData.materials = [matBody, matBelly, matAccent, matDark, matEye, matPupil, matMouth, matTooth];
  return g;
}

export function disposeObject(obj) {
  if (!obj) return;
  obj.traverse(o => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) { const mats = Array.isArray(o.material) ? o.material : [o.material]; for (const m of mats) { for (const k of ['map', 'emissiveMap', 'alphaMap']) if (m[k] && !m[k].userData?.shared) { try { m[k].dispose(); } catch {} } m.dispose(); } }
  });
}
