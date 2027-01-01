import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { WORLD, TIME_PRESETS, FORMS } from './data/index.js';

const { half: HALF, roadHalf: ROAD_HALF, roadCoords: ROAD_COORDS, blockCenters: BLOCK_CENTERS, riverX, riverHalf: RIVER_HALF, waterY } = WORLD;
const TILE = 12;

export const TIME_CONFIGS = {
  golden: {
    skyTop: '#27427e', skyHorizon: '#ffa65e', skyBottom: '#3a2a3e', sunColor: '#ffd6a6', sunI: 2.7,
    hemiSky: '#bcd2ff', hemiGround: '#6e4a38', hemiI: 0.95, fog: '#e6a273', fogD: 0.0029, night: 0.22,
    exposure: 1.02, sunDir: [-0.62, 0.34, 0.52], water: '#3f6f9e', ambient: 0.28,
  },
  night: {
    skyTop: '#07102a', skyHorizon: '#243a7c', skyBottom: '#0b1226', sunColor: '#b9cdff', sunI: 1.55,
    hemiSky: '#5a72c8', hemiGround: '#1a2038', hemiI: 0.95, fog: '#101a3a', fogD: 0.0028, night: 1.0,
    exposure: 1.22, sunDir: [0.42, 0.62, -0.5], water: '#1b3d75', ambient: 0.5,
  },
  dawn: {
    skyTop: '#243369', skyHorizon: '#ff7d86', skyBottom: '#3a2742', sunColor: '#ffb07e', sunI: 2.2,
    hemiSky: '#ffc2cc', hemiGround: '#4c3a46', hemiI: 0.86, fog: '#dd8b95', fogD: 0.0033, night: 0.4,
    exposure: 1.0, sunDir: [0.62, 0.24, 0.56], water: '#4b5f96', ambient: 0.28,
  },
};

// ── texture generators ───────────────────────────────────────────────────────
function canvasTex(w, h, draw, opts = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d'); draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  if (opts.srgb !== false) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const FACADE_STYLES = [
  { wall: '#2c3442', win: '#16202f', frame: '#3a4658', margin: 5, sill: 0 },
  { wall: '#5a4b3e', win: '#16202c', frame: '#6d5c4c', margin: 15, sill: 4 },
  { wall: '#6a3f34', win: '#1a222e', frame: '#7d4c3e', margin: 17, sill: 5 },
  { wall: '#4a4f58', win: '#141c28', frame: '#5b616c', margin: 13, sill: 3 },
  { wall: '#8b8f98', win: '#1b2635', frame: '#a2a7b2', margin: 12, sill: 0 },
  { wall: '#1d2838', win: '#122638', frame: '#2c3d54', margin: 3, sill: 0 },
];

function makeFacadeSet(style, seed) {
  const wallCanvas = document.createElement('canvas'); wallCanvas.width = wallCanvas.height = 256;
  const glowCanvas = document.createElement('canvas'); glowCanvas.width = glowCanvas.height = 256;
  const w = wallCanvas.getContext('2d'), g = glowCanvas.getContext('2d');
  const S = 64;
  w.fillStyle = style.wall; w.fillRect(0, 0, 256, 256);
  g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256);
  // subtle panel lines
  w.fillStyle = 'rgba(0,0,0,0.16)';
  for (let i = 0; i <= 4; i++) { w.fillRect(0, i * S - 1, 256, 2); }
  for (let i = 0; i <= 4; i++) { w.fillRect(i * S - 1, 0, 2, 256); }
  let s = seed;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const litColor = ['#ffd694', '#ffe6b8', '#bfe3ff', '#ffc47a', '#9fd8ff', '#fff1d0'];
  for (let cy = 0; cy < 4; cy++) for (let cx = 0; cx < 4; cx++) {
    const m = style.margin, x = cx * S + m, y = cy * S + m, ww = S - m * 2, hh = S - m * 2;
    // frame
    w.fillStyle = style.frame; w.fillRect(x - 2, y - 2, ww + 4, hh + 4);
    // glass gradient
    const gr = w.createLinearGradient(x, y, x + ww, y + hh);
    gr.addColorStop(0, style.win); gr.addColorStop(0.55, '#243247'); gr.addColorStop(1, '#0d141e');
    w.fillStyle = gr; w.fillRect(x, y, ww, hh);
    // mullions
    w.fillStyle = style.frame; w.fillRect(x + ww / 2 - 1, y, 2, hh);
    if (style.margin > 10) w.fillRect(x, y + hh * 0.42, ww, 2);
    // sill
    if (style.sill) { w.fillStyle = 'rgba(255,255,255,0.14)'; w.fillRect(x - 3, y + hh + 2, ww + 6, style.sill); }
    // random lit window
    const r = rnd();
    if (r < 0.42) {
      const col = litColor[Math.floor(rnd() * litColor.length)];
      const alpha = 0.55 + rnd() * 0.45;
      g.globalAlpha = alpha;
      const lg = g.createLinearGradient(x, y, x, y + hh);
      lg.addColorStop(0, col); lg.addColorStop(1, '#c98a3a');
      g.fillStyle = lg; g.fillRect(x, y, ww, hh);
      g.globalAlpha = 1;
      g.fillStyle = '#000'; g.fillRect(x + ww / 2 - 1, y, 2, hh);
      if (style.margin > 10) g.fillRect(x, y + hh * 0.42, ww, 2);
      // silhouette
      if (rnd() < 0.3) { g.fillStyle = 'rgba(0,0,0,0.55)'; const bx = x + (ww / 2) + (rnd() - 0.5) * (ww * 0.5); g.fillRect(bx - ww * 0.12, y + hh * 0.45, ww * 0.24, hh * 0.55); g.beginPath(); g.arc(bx, y + hh * 0.42, ww * 0.1, 0, Math.PI * 2); g.fill(); }
    } else if (r < 0.5) {
      g.fillStyle = 'rgba(90,120,180,0.25)'; g.fillRect(x, y, ww, hh);
    }
  }
  const map = new THREE.CanvasTexture(wallCanvas); map.colorSpace = THREE.SRGBColorSpace;
  const emissiveMap = new THREE.CanvasTexture(glowCanvas); emissiveMap.colorSpace = THREE.SRGBColorSpace;
  for (const t of [map, emissiveMap]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; }
  return { map, emissiveMap };
}

function makeGroundTexture() {
  const SIZE = 2048;
  return canvasTex(SIZE, SIZE, (ctx) => {
    const sc = SIZE / (HALF * 2);
    const px = (x) => (x + HALF) * sc;
    ctx.fillStyle = '#1d222b'; ctx.fillRect(0, 0, SIZE, SIZE);
    // subtle noise
    let s = 91; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 9000; i++) { ctx.fillStyle = `rgba(${rnd() < 0.5 ? '255,255,255' : '0,0,0'},${0.02 + rnd() * 0.035})`; const r = 2 + rnd() * 12; ctx.fillRect(rnd() * SIZE, rnd() * SIZE, r, r); }
    // block pads (sidewalks)
    for (const bx of BLOCK_CENTERS) for (const bz of BLOCK_CENTERS) {
      if (bx === 21) continue;
      const x0 = px(bx - 17), y0 = px(bz - 17), w = 34 * sc;
      ctx.fillStyle = '#3b424d'; ctx.fillRect(x0, y0, w, w);
      ctx.strokeStyle = '#4d5664'; ctx.lineWidth = 3; ctx.strokeRect(x0 + 2, y0 + 2, w - 4, w - 4);
      // tiles
      ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = 1;
      for (let k = 1; k < 6; k++) { const o = x0 + (w / 6) * k; ctx.beginPath(); ctx.moveTo(o, y0); ctx.lineTo(o, y0 + w); ctx.moveTo(x0, o); ctx.lineTo(x0 + w, o); ctx.stroke(); }
    }
    // parks (green patches in several blocks)
    for (const bx of BLOCK_CENTERS) for (const bz of BLOCK_CENTERS) {
      if (bx === 21) continue;
      const h = Math.abs(Math.sin(bx * 12.9898 + bz * 78.233) * 43758.5453) % 1;
      if (h < 0.16) {
        const x0 = px(bx - 15), y0 = px(bz - 15), w = 30 * sc;
        ctx.fillStyle = '#274a35'; ctx.fillRect(x0, y0, w, w);
        ctx.fillStyle = '#2f5a40';
        for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.arc(x0 + rnd() * w, y0 + rnd() * w, 8 + rnd() * 22, 0, Math.PI * 2); ctx.fill(); }
        ctx.strokeStyle = '#8a7a5c'; ctx.lineWidth = 8; ctx.strokeRect(x0 + w * 0.28, y0 + w * 0.24, w * 0.44, w * 0.52);
      }
    }
    // river bed
    ctx.beginPath();
    for (let z = -HALF; z <= HALF; z += 4) { const x = riverX(z) - RIVER_HALF - 5; z === -HALF ? ctx.moveTo(px(x), px(z)) : ctx.lineTo(px(x), px(z)); }
    for (let z = HALF; z >= -HALF; z -= 4) { const x = riverX(z) + RIVER_HALF + 5; ctx.lineTo(px(x), px(z)); }
    ctx.closePath(); ctx.fillStyle = '#26303c'; ctx.fill();
    // roads
    ctx.fillStyle = '#14171d';
    for (const c of ROAD_COORDS) {
      ctx.fillRect(px(c - ROAD_HALF), 0, ROAD_HALF * 2 * sc, SIZE);
      ctx.fillRect(0, px(c - ROAD_HALF), SIZE, ROAD_HALF * 2 * sc);
    }
    // lane dashes
    ctx.fillStyle = '#d9b64a';
    for (const c of ROAD_COORDS) {
      for (let z = -HALF; z < HALF; z += 9) {
        if (ROAD_COORDS.some(r => Math.abs(z - r) < ROAD_HALF + 2)) continue;
        ctx.fillRect(px(c) - 2, px(z), 4, 5 * sc);
        ctx.fillRect(px(z), px(c) - 2, 5 * sc, 4);
      }
    }
    // edge lines
    ctx.fillStyle = 'rgba(230,235,245,0.5)';
    for (const c of ROAD_COORDS) {
      for (const off of [-ROAD_HALF + 0.5, ROAD_HALF - 0.5]) {
        ctx.fillRect(px(c + off) - 1, 0, 2, SIZE);
        ctx.fillRect(0, px(c + off) - 1, SIZE, 2);
      }
    }
    // crosswalks
    ctx.fillStyle = 'rgba(235,240,248,0.75)';
    for (const cx of ROAD_COORDS) for (const cz of ROAD_COORDS) {
      for (let k = -3; k <= 3; k++) {
        const o = k * 1.15;
        ctx.fillRect(px(cx + o) - 2, px(cz - ROAD_HALF - 2.2), 4, 2.2 * sc);
        ctx.fillRect(px(cx + o) - 2, px(cz + ROAD_HALF), 4, 2.2 * sc);
        ctx.fillRect(px(cx - ROAD_HALF - 2.2), px(cz + o) - 2, 2.2 * sc, 4);
        ctx.fillRect(px(cx + ROAD_HALF), px(cz + o) - 2, 2.2 * sc, 4);
      }
    }
  });
}

// ── geometry bucket for merged city meshes ──────────────────────────────────
class Bucket {
  constructor() { this.pos = []; this.nor = []; this.uv = []; this.idx = []; this.n = 0; }
  quad(a, b, c, d, n, uvs) {
    this.pos.push(...a, ...b, ...c, ...d);
    for (let i = 0; i < 4; i++) this.nor.push(...n);
    this.uv.push(...uvs);
    this.idx.push(this.n, this.n + 1, this.n + 2, this.n, this.n + 2, this.n + 3);
    this.n += 4;
  }
  build() {
    if (!this.n) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setIndex(this.idx);
    g.computeBoundingSphere();
    return g;
  }
}

function addBuildingToBuckets(buckets, cx, cz, w, d, h, styleIdx, uOff, vOff) {
  const x0 = cx - w / 2, x1 = cx + w / 2, z0 = cz - d / 2, z1 = cz + d / 2;
  const b = buckets.walls[styleIdx];
  const uo = uOff, vo = vOff;
  const U = (s) => (s / TILE) + uo, V0 = vo, V1 = (h / TILE) + vo;
  // +z
  b.quad([x0, 0, z1], [x1, 0, z1], [x1, h, z1], [x0, h, z1], [0, 0, 1], [U(0), V0, U(w), V0, U(w), V1, U(0), V1]);
  // -z
  b.quad([x1, 0, z0], [x0, 0, z0], [x0, h, z0], [x1, h, z0], [0, 0, -1], [U(0), V0, U(w), V0, U(w), V1, U(0), V1]);
  // +x
  b.quad([x1, 0, z1], [x1, 0, z0], [x1, h, z0], [x1, h, z1], [1, 0, 0], [U(0), V0, U(d), V0, U(d), V1, U(0), V1]);
  // -x
  b.quad([x0, 0, z0], [x0, 0, z1], [x0, h, z1], [x0, h, z0], [-1, 0, 0], [U(0), V0, U(d), V0, U(d), V1, U(0), V1]);
  // roof
  buckets.roof.quad([x0, h, z0], [x0, h, z1], [x1, h, z1], [x1, h, z0], [0, 1, 0], [0, 0, 1, 0, 1, 1, 0, 1]);
  // roof parapet lip
  const lip = 0.5; const c2 = 0.02;
  const roofBox = (bx, by, bz, bw, bh, bd) => addBoxQuads(buckets.roof, bx, by, bz, bw, bh, bd, [c2, c2, c2]);
  roofBox(cx, h + 0.35, z0 + 0.15, w, 0.7, 0.3); roofBox(cx, h + 0.35, z1 - 0.15, w, 0.7, 0.3);
  roofBox(x0 + 0.15, h + 0.35, cz, 0.3, 0.7, d); roofBox(x1 - 0.15, h + 0.35, cz, 0.3, 0.7, d);
  return { x0, x1, z0, z1 };
}

function addBoxQuads(bucket, cx, cy, cz, w, h, d, uv = [0, 0], color = null) {
  const x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2, z0 = cz - d / 2, z1 = cz + d / 2;
  const u = uv[0], v = uv[1];
  if (color) bucket.colors = bucket.colors || [];
  const push = (arr) => bucket.pos.push(...arr);
  const quad = (a, b, c, dd, n) => {
    bucket.quad(a, b, c, dd, n, [u, v, u, v, u, v, u, v]);
    if (color) for (let i = 0; i < 4; i++) bucket.colors.push(...color);
  };
  quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1]);
  quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1]);
  quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0]);
  quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0]);
  quad([x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [0, 1, 0]);
  quad([x0, y0, z1], [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [0, -1, 0]);
}

// ── world builder ───────────────────────────────────────────────────────────
export function buildWorld(scene, opts = {}) {
  const group = new THREE.Group(); group.name = 'world'; scene.add(group);
  const colliders = [];
  const disposables = [];

  // simple deterministic RNG
  let seed = 1337;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const rrange = (a, b) => a + rnd() * (b - a);

  // ── ground ──
  const groundTex = makeGroundTexture();
  const groundMat = new THREE.MeshStandardMaterial({ map: groundTex, roughness: 0.92, metalness: 0.05 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(HALF * 2, HALF * 2), groundMat);
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; group.add(ground);
  disposables.push(groundTex, groundMat);

  // ── river ──
  const waterTex = canvasTex(256, 256, (ctx) => {
    ctx.fillStyle = '#3a6ea8'; ctx.fillRect(0, 0, 256, 256);
    let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 90; i++) {
      const y = r() * 256, x = r() * 256, len = 20 + r() * 70;
      ctx.strokeStyle = `rgba(${r() < 0.5 ? '200,235,255' : '20,50,90'},${0.12 + r() * 0.25})`;
      ctx.lineWidth = 1 + r() * 3; ctx.beginPath(); ctx.moveTo(x, y);
      ctx.bezierCurveTo(x + len * 0.3, y - 8, x + len * 0.6, y + 8, x + len, y);
      ctx.stroke();
    }
  });
  waterTex.repeat.set(2, 18);
  const waterMat = new THREE.MeshStandardMaterial({ map: waterTex, color: '#7fb2e6', roughness: 0.12, metalness: 0.55, transparent: true, opacity: 0.93, emissive: '#12335e', emissiveIntensity: 0.5 });
  const riverGeo = new THREE.BufferGeometry();
  {
    const pos = [], uv = [], idx = []; const N = 96;
    for (let i = 0; i <= N; i++) {
      const z = -HALF + (i / N) * HALF * 2, cx = riverX(z), w = RIVER_HALF + Math.sin(z * 0.08) * 0.8;
      pos.push(cx - w, waterY, z, cx + w, waterY, z);
      uv.push(0, (z + HALF) / (HALF * 2), 1, (z + HALF) / (HALF * 2));
      if (i < N) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    }
    riverGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    riverGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    riverGeo.setIndex(idx); riverGeo.computeVertexNormals();
  }
  const river = new THREE.Mesh(riverGeo, waterMat); river.receiveShadow = true; group.add(river);
  disposables.push(waterTex, waterMat, riverGeo);
  // river embankment walls
  const bankMat = new THREE.MeshStandardMaterial({ color: '#4a5361', roughness: 0.9 });
  const bankGeo = new THREE.BufferGeometry();
  {
    const pos = [], idx = []; const N = 96; let base = 0;
    for (const side of [-1, 1]) {
      for (let i = 0; i <= N; i++) {
        const z = -HALF + (i / N) * HALF * 2, cx = riverX(z), w = RIVER_HALF + 0.9, x = cx + side * w;
        pos.push(x, waterY - 0.1, z, x, 0.12, z);
        if (i < N) { const a = base + i * 2; if (side > 0) idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); else idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      }
      base += (N + 1) * 2;
    }
    bankGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); bankGeo.setIndex(idx); bankGeo.computeVertexNormals();
  }
  const banks = new THREE.Mesh(bankGeo, bankMat); banks.receiveShadow = true; group.add(banks);
  disposables.push(bankGeo, bankMat);

  // ── sky dome ──
  const skyUniforms = {
    topColor: { value: new THREE.Color('#27427e') }, horizonColor: { value: new THREE.Color('#ffa65e') }, bottomColor: { value: new THREE.Color('#3a2a3e') },
    sunDir: { value: new THREE.Vector3(-0.62, 0.34, 0.52).normalize() }, sunColor: { value: new THREE.Color('#ffd6a6') }, night: { value: 0.22 },
  };
  const skyMat = new THREE.ShaderMaterial({
    uniforms: skyUniforms, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      uniform vec3 topColor; uniform vec3 horizonColor; uniform vec3 bottomColor; uniform vec3 sunColor; uniform vec3 sunDir; uniform float night;
      varying vec3 vDir;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main(){
        vec3 d = normalize(vDir);
        float h = clamp(d.y, -1.0, 1.0);
        vec3 col = mix(horizonColor, topColor, pow(clamp(h, 0.0, 1.0), 0.55));
        col = mix(col, bottomColor, smoothstep(0.0, -0.25, h));
        float sd = max(dot(d, normalize(sunDir)), 0.0);
        col += sunColor * (pow(sd, 900.0) * 3.2 + pow(sd, 22.0) * 0.5 + pow(sd, 4.0) * 0.16);
        // stars
        vec2 suv = vec2(atan(d.z, d.x) * 12.0, d.y * 44.0);
        vec2 cell = floor(suv);
        float r = hash(cell);
        float star = step(0.985, r) * smoothstep(0.0, 0.12, h) * (0.5 + 0.5 * hash(cell + 7.0));
        float tw = 0.75 + 0.25 * sin(suv.x * 20.0 + r * 90.0);
        col += vec3(0.85, 0.92, 1.0) * star * tw * night * 1.6;
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1100, 32, 20), skyMat);
  sky.renderOrder = -10; sky.frustumCulled = false; group.add(sky);
  disposables.push(skyMat, sky.geometry);

  // ── lights ──
  const hemi = new THREE.HemisphereLight('#bcd2ff', '#6e4a38', 0.95); scene.add(hemi);
  const ambient = new THREE.AmbientLight('#ffffff', 0.28); scene.add(ambient);
  const sun = new THREE.DirectionalLight('#ffd6a6', 2.7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -75; sun.shadow.camera.right = 75; sun.shadow.camera.top = 75; sun.shadow.camera.bottom = -75;
  sun.shadow.camera.near = 1; sun.shadow.camera.far = 420; sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.6;
  scene.add(sun); scene.add(sun.target);
  scene.fog = new THREE.FogExp2('#e6a273', 0.0029);

  // ── building generation ──
  const landmarkBlocks = new Set(['-105,-63', '-63,-105', '105,-63', '189,63', '-147,189']);
  const buckets = { walls: FACADE_STYLES.map(() => new Bucket()), roof: new Bucket(), neon: new Bucket() };
  const { walls: wallBuckets } = buckets;
  const parkBlocks = [];
  const neonColors = [[0.1, 0.95, 1.0], [1.0, 0.25, 0.8], [1.0, 0.8, 0.25], [0.55, 0.4, 1.0], [0.3, 1.0, 0.55]];

  const centers = [
    { x: -100, z: -70, s: 1.0, sig: 62 },
    { x: 108, z: -66, s: 0.92, sig: 58 },
    { x: -150, z: -170, s: 0.42, sig: 45 },
    { x: 150, z: 150, s: 0.38, sig: 48 },
    { x: -160, z: 170, s: 0.34, sig: 44 },
    { x: 30, z: 70, s: 0.36, sig: 42 },
  ];
  const density = (x, z) => {
    let f = 0;
    for (const c of centers) { const dx = x - c.x, dz = z - c.z; f = Math.max(f, c.s * Math.exp(-(dx * dx + dz * dz) / (2 * c.sig * c.sig))); }
    return f;
  };

  function isRiverLot(cx, cz, w, d) {
    for (const zz of [cz - d / 2, cz, cz + d / 2]) {
      const rx = riverX(zz);
      if (cx + w / 2 > rx - RIVER_HALF - 4.5 && cx - w / 2 < rx + RIVER_HALF + 4.5) return true;
    }
    return false;
  }

  for (const bx of BLOCK_CENTERS) for (const bz of BLOCK_CENTERS) {
    if (bx === 21) continue;
    if (landmarkBlocks.has(`${bx},${bz}`)) continue;
    const hash = Math.abs(Math.sin(bx * 12.9898 + bz * 78.233) * 43758.5453) % 1;
    if (hash < 0.09) { parkBlocks.push([bx, bz]); continue; }
    const dens = density(bx, bz);
    for (let lx = -1; lx <= 1; lx += 2) for (let lz = -1; lz <= 1; lz += 2) {
      const cx = bx + lx * 7.4, cz = bz + lz * 7.4;
      if (rnd() < 0.07 + (1 - dens) * 0.05) continue;
      const w = rrange(9.4, 12.6), d = rrange(9.4, 12.6);
      if (isRiverLot(cx, cz, w, d)) continue;
      let h = 7 + rnd() * 9 + dens * (14 + Math.pow(rnd(), 2.2) * 150);
      h = Math.min(168, h);
      if (dens > 0.55 && rnd() < 0.5) h = Math.max(h, 34 + rnd() * 95);
      if (h > 95) h *= rrange(0.85, 1.15);
      const style = Math.floor(rnd() * FACADE_STYLES.length);
      const uo = Math.floor(rnd() * 4) * 0.25, vo = Math.floor(rnd() * 8) * 0.25;
      addBuildingToBuckets(buckets, cx, cz, w, d, h, style, uo, vo);
      colliders.push({ x: cx, z: cz, hw: w / 2, hd: d / 2, top: h });
      // rooftop extras: antenna / AC units
      if (h > 40) {
        const ah = rrange(4, 12);
        addBoxQuads(buckets.roof, cx + rrange(-2, 2), h + 0.7 + ah / 2, cz + rrange(-2, 2), 0.35, ah, 0.35);
      }
      // neon crown on tallest towers
      if (h > 88) {
        const nc = neonColors[Math.floor(rnd() * neonColors.length)];
        const y = h + 0.9;
        addBoxQuads(buckets.neon, cx, y, cz - d / 2, w + 0.3, 0.55, 0.3, [0, 0], nc);
        addBoxQuads(buckets.neon, cx, y, cz + d / 2, w + 0.3, 0.55, 0.3, [0, 0], nc);
        addBoxQuads(buckets.neon, cx - w / 2, y, cz, 0.3, 0.55, d + 0.3, [0, 0], nc);
        addBoxQuads(buckets.neon, cx + w / 2, y, cz, 0.3, 0.55, d + 0.3, [0, 0], nc);
      }
    }
  }

  // build merged facade meshes
  const facadeMaterials = [];
  FACADE_STYLES.forEach((style, i) => {
    const set = makeFacadeSet(style, 101 + i * 37);
    const mat = new THREE.MeshStandardMaterial({ map: set.map, emissiveMap: set.emissiveMap, emissive: '#ffffff', emissiveIntensity: 0.3, roughness: 0.78 - (i === 5 ? 0.4 : 0), metalness: i === 5 ? 0.5 : 0.12 });
    mat.userData.nightBase = 0.3;
    facadeMaterials.push(mat);
    const geo = wallBuckets[i].build();
    if (geo) { const mesh = new THREE.Mesh(geo, mat); mesh.castShadow = true; mesh.receiveShadow = true; group.add(mesh); disposables.push(geo); }
    disposables.push(set.map, set.emissiveMap, mat);
  });
  const roofMat = new THREE.MeshStandardMaterial({ color: '#2a2f39', roughness: 0.95, metalness: 0.05 });
  {
    const geo = buckets.roof.build();
    if (geo) { const mesh = new THREE.Mesh(geo, roofMat); mesh.castShadow = true; mesh.receiveShadow = true; group.add(mesh); disposables.push(geo); }
  }
  disposables.push(roofMat);
  const neonMat = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  {
    const geo = buckets.neon.build();
    if (geo) {
      geo.setAttribute('color', new THREE.Float32BufferAttribute(buckets.neon.colors, 3));
      const mesh = new THREE.Mesh(geo, neonMat); group.add(mesh); disposables.push(geo);
    }
  }
  disposables.push(neonMat);

  // ── rooftop beacon lights (pulsing sprites at tall towers) ──
  const beaconMat = new THREE.SpriteMaterial({ map: makeGlowTexture('#ff5a5a'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.9 });
  const beacons = [];
  for (let i = 0; i < 14; i++) {
    const b = colliders[Math.floor(rnd() * colliders.length)];
    if (!b || b.top < 80) continue;
    const sp = new THREE.Sprite(beaconMat); sp.position.set(b.x, b.top + 6, b.z); sp.scale.setScalar(7); group.add(sp); beacons.push({ sp, ph: rnd() * 6 });
  }
  disposables.push(beaconMat);

  // ── landmarks ──
  const addCollider = (x, z, hw, hd, top) => colliders.push({ x, z, hw, hd, top });

  // 1) Reunion Spire (Dallas) at (-105, -63)
  {
    const g = new THREE.Group(); g.position.set(-105, 0, -63); group.add(g);
    const baseM = new THREE.MeshStandardMaterial({ color: '#3b4250', roughness: 0.6, metalness: 0.3, emissive: '#0a1626', emissiveIntensity: 0.4 });
    const conc = new THREE.MeshStandardMaterial({ color: '#b8b2a6', roughness: 0.8, metalness: 0.1 });
    const glassM = new THREE.MeshStandardMaterial({ color: '#1a2a44', roughness: 0.12, metalness: 0.75, emissive: '#3a66a8', emissiveIntensity: 0.5 });
    const tower = new THREE.Mesh(new THREE.BoxGeometry(24, 18, 24), baseM); tower.position.y = 9; tower.castShadow = tower.receiveShadow = true; g.add(tower);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(24.3, 12, 24.3), glassM); glass.position.y = 7; g.add(glass);
    const podium = new THREE.Mesh(new THREE.CylinderGeometry(11, 12.5, 26, 24), conc); podium.position.y = 31; podium.castShadow = true; g.add(podium);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.4, 46, 20), conc); shaft.position.y = 64; shaft.castShadow = true; g.add(shaft);
    const sphereM = new THREE.MeshStandardMaterial({ color: '#e8e4da', roughness: 0.3, metalness: 0.7, emissive: '#ffd58a', emissiveIntensity: 0.45 });
    const sph = new THREE.Mesh(new THREE.IcosahedronGeometry(11, 2), sphereM); sph.position.y = 90; sph.castShadow = true; g.add(sph);
    const latticeM = new THREE.MeshBasicMaterial({ color: '#ffe6a8', wireframe: true, transparent: true, opacity: 0.85, toneMapped: false });
    const lat = new THREE.Mesh(new THREE.IcosahedronGeometry(11.25, 1), latticeM); lat.position.y = 90; g.add(lat);
    for (const [ox, oy, oz, r] of [[-15, 86, 2, 6], [15, 88, -2, 5.4], [1, 84, 15, 5.6]]) {
      const s2 = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), sphereM); s2.position.set(ox, oy, oz); s2.castShadow = true; g.add(s2);
      const l2 = new THREE.Mesh(new THREE.SphereGeometry(r + 0.15, 10, 7), latticeM); l2.position.set(ox, oy, oz); g.add(l2);
    }
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.5, 26, 8), conc); mast.position.y = 114; g.add(mast);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.8, 12, 8), new THREE.MeshBasicMaterial({ color: '#ff4a4a', toneMapped: false })); tip.position.y = 127; g.add(tip);
    addCollider(-105, -63, 12, 12, 22); addCollider(-105, -63, 9, 9, 46); addCollider(-105, -63, 2.8, 2.8, 64);
    beacons.push({ sp: (() => { const sp = new THREE.Sprite(beaconMat); sp.position.set(-105, 128, -63); sp.scale.setScalar(9); group.add(sp); return sp; })(), ph: 0 });
  }

  // 2) Lone Star Tower (Dallas) at (-63, -105)
  {
    const g = new THREE.Group(); g.position.set(-63, 0, -105); group.add(g);
    const darkM = new THREE.MeshStandardMaterial({ color: '#182233', roughness: 0.3, metalness: 0.6, emissive: '#0c1c34', emissiveIntensity: 0.6 });
    const greenM = new THREE.MeshBasicMaterial({ color: '#3dffb0', toneMapped: false });
    const tie = new THREE.Mesh(new THREE.BoxGeometry(19, 10, 19), new THREE.MeshStandardMaterial({ color: '#3a4150', roughness: 0.7, metalness: 0.2 })); tie.position.y = 5; tie.castShadow = tie.receiveShadow = true; g.add(tie);
    const bodyM = new THREE.Mesh(new THREE.BoxGeometry(15, 122, 15), darkM); bodyM.position.y = 10 + 61; bodyM.castShadow = true; g.add(bodyM);
    for (const [sx, sz] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
      const edge = new THREE.Mesh(new THREE.BoxGeometry(0.5, 122, 0.5), greenM); edge.position.set(sx * 7.6, 10 + 61, sz * 7.6); g.add(edge);
    }
    for (let i = 0; i < 7; i++) { const band = new THREE.Mesh(new THREE.BoxGeometry(15.4, 0.45, 15.4), greenM); band.position.y = 24 + i * 16; g.add(band); }
    const pyrM = new THREE.MeshStandardMaterial({ color: '#182233', roughness: 0.3, metalness: 0.6, emissive: '#0c1c34', emissiveIntensity: 0.6 });
    const pyr = new THREE.Mesh(new THREE.ConeGeometry(10.6, 30, 4), pyrM); pyr.position.y = 147; pyr.rotation.y = Math.PI / 4; pyr.castShadow = true; g.add(pyr);
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.6, 26, 6), darkM); spire.position.y = 175; g.add(spire);
    for (const [sx, sz] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) { const e = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 31, 5), greenM); e.position.set(sx * 4.6, 147, sz * 4.6); e.rotation.z = sx * 0.24; e.rotation.x = -sz * 0.24; g.add(e); }
    addCollider(-63, -105, 7.6, 7.6, 132);
    const sp = new THREE.Sprite(beaconMat); sp.position.set(-63, 189, -105); sp.scale.setScalar(10); group.add(sp); beacons.push({ sp, ph: 2 });
  }

  // 3) BOK Spire (Tulsa) at (105, -63)
  {
    const g = new THREE.Group(); g.position.set(105, 0, -63); group.add(g);
    const glassM = new THREE.MeshStandardMaterial({ color: '#1c2634', roughness: 0.22, metalness: 0.7, emissive: '#16283e', emissiveIntensity: 0.7 });
    const goldM = new THREE.MeshStandardMaterial({ color: '#e7c069', roughness: 0.25, metalness: 0.85, emissive: '#ffcf6a', emissiveIntensity: 1.3 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(22, 12, 22), new THREE.MeshStandardMaterial({ color: '#3a4250', roughness: 0.65, metalness: 0.2 })); base.position.y = 6; base.castShadow = base.receiveShadow = true; g.add(base);
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(15, 98, 15), glassM); shaft.position.y = 12 + 49; shaft.castShadow = true; g.add(shaft);
    // vertical light strips
    for (const [sx, sz] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.4, 98, 0.4), goldM); s.position.set(sx * 7.6, 61, sz * 7.6); g.add(s); }
    // lantern crown: stacked lit tiers
    for (let i = 0; i < 4; i++) {
      const w = 13 - i * 2.6, h = 7;
      const tier = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), i % 2 ? goldM : glassM); tier.position.y = 110 + 2 + i * 8.2; tier.castShadow = true; g.add(tier);
      const rim = new THREE.Mesh(new THREE.BoxGeometry(w + 1.2, 0.7, w + 1.2), goldM); rim.position.y = 110 + 5.5 + i * 8.2; g.add(rim);
    }
    const cap = new THREE.Mesh(new THREE.ConeGeometry(3.2, 9, 4), goldM); cap.position.y = 148; cap.rotation.y = Math.PI / 4; g.add(cap);
    addCollider(105, -63, 7.6, 7.6, 114);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeGlowTexture('#ffd27a'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.85 })); sp.position.set(105, 128, -63); sp.scale.setScalar(34); group.add(sp);
  }

  // 4) Golden Driller (Tulsa) at (189, 63)
  {
    const g = new THREE.Group(); g.position.set(189, 0, 63); g.rotation.y = -Math.PI / 2; group.add(g);
    const gold = new THREE.MeshStandardMaterial({ color: '#c9932e', roughness: 0.42, metalness: 0.72, emissive: '#5a3a08', emissiveIntensity: 0.4 });
    const goldDark = new THREE.MeshStandardMaterial({ color: '#8f6a22', roughness: 0.5, metalness: 0.65 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(15, 2.6, 13), new THREE.MeshStandardMaterial({ color: '#7a756c', roughness: 0.85 })); base.position.y = 1.3; base.castShadow = base.receiveShadow = true; g.add(base);
    const mk = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.scale.set(sx, sy, sz); m.castShadow = true; g.add(m); return m; };
    // boots + legs
    for (const s of [-1, 1]) {
      mk(new THREE.BoxGeometry(2.6, 1.8, 4.4), goldDark, s * 2.1, 3.4, 0.6);
      mk(new THREE.CylinderGeometry(1.25, 1.45, 8.6, 12), gold, s * 2.0, 8.6, 0);
      mk(new THREE.SphereGeometry(1.4, 12, 9), gold, s * 2.0, 12.9, 0);
    }
    mk(new THREE.CylinderGeometry(3.3, 2.8, 7.6, 14), gold, 0, 16.2, 0, 0, 0, 0, 1, 1, 0.78);
    mk(new THREE.SphereGeometry(3.6, 16, 12), gold, 0, 20.2, 0, 0, 0, 0, 1.08, 0.82, 0.8);
    mk(new THREE.BoxGeometry(6.8, 1.0, 5.2), goldDark, 0, 13.0, 0); // belt
    // arms: right arm raised to rest on a derrick, left arm down
    mk(new THREE.SphereGeometry(1.9, 12, 9), gold, 3.7, 20.6, 0);
    mk(new THREE.CapsuleGeometry(1.25, 5.6, 6, 12), gold, 4.4, 21.6, 0.2, 0, 0, -0.42);
    mk(new THREE.SphereGeometry(1.25, 12, 9), gold, 5.5, 24.6, 0.4);
    mk(new THREE.CapsuleGeometry(1.05, 5.0, 6, 12), gold, 5.3, 27.6, 0.4, 0, 0, 0.25);
    mk(new THREE.SphereGeometry(1.4, 12, 9), gold, 4.9, 30.6, 0.4);
    mk(new THREE.SphereGeometry(1.9, 12, 9), gold, -3.7, 20.6, 0);
    mk(new THREE.CapsuleGeometry(1.25, 6.4, 6, 12), gold, -4.5, 17.6, 0.2, 0, 0, 0.2);
    mk(new THREE.SphereGeometry(1.35, 12, 9), gold, -4.4, 13.4, 0.4);
    // head + hard hat
    mk(new THREE.SphereGeometry(1.7, 16, 12), gold, 0, 24.6, 0, 0, 0, 0, 1, 1.12, 1);
    mk(new THREE.CylinderGeometry(2.3, 2.5, 0.45, 16), goldDark, 0, 25.7, 0);
    mk(new THREE.SphereGeometry(1.85, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), goldDark, 0, 25.7, 0, 0, 0, 0, 1, 0.95, 1);
    mk(new THREE.BoxGeometry(0.5, 1.9, 0.3), goldDark, 0, 26.6, 2.0);
    // derrick behind
    const derrickM = new THREE.MeshStandardMaterial({ color: '#6b5a3a', roughness: 0.7, metalness: 0.4 });
    for (const [x, z] of [[-2.4, -3.4], [2.4, -3.4], [-2.4, -5.4], [2.4, -5.4]]) mk(new THREE.CylinderGeometry(0.28, 0.34, 32, 6), derrickM, x, 18.6, z);
    for (let i = 0; i < 6; i++) mk(new THREE.BoxGeometry(5.4, 0.24, 0.24), derrickM, 0, 5 + i * 5.2, -3.4);
    for (let i = 0; i < 6; i++) mk(new THREE.BoxGeometry(0.24, 0.24, 2.4), derrickM, -2.4, 5 + i * 5.2, -4.4);
    for (let i = 0; i < 6; i++) mk(new THREE.BoxGeometry(0.24, 0.24, 2.4), derrickM, 2.4, 5 + i * 5.2, -4.4);
    addCollider(189, 63, 7, 7, 22);
  }

  // 5) Margaret Hunt Hill-inspired arch bridge over the Trinity at road z=0
  {
    const g = new THREE.Group(); group.add(g);
    const whiteM = new THREE.MeshStandardMaterial({ color: '#eceff4', roughness: 0.4, metalness: 0.35, emissive: '#cfd8ea', emissiveIntensity: 0.25 });
    const cableM = new THREE.MeshStandardMaterial({ color: '#c8ced8', roughness: 0.35, metalness: 0.7 });
    for (const side of [-1, 1]) {
      const zz = side * 5.4;
      const pts = []; for (let i = 0; i <= 16; i++) { const t = i / 16, x = -4 + t * 50; pts.push(new THREE.Vector3(x, 0.5 + Math.sin(t * Math.PI) * 24, zz + Math.sin(t * Math.PI) * side * 2.0)); }
      const arch = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 1.05, 8, false), whiteM); arch.castShadow = true; g.add(arch);
      for (let i = 2; i <= 14; i += 2) {
        const t = i / 16, x = -4 + t * 50, h = Math.sin(t * Math.PI) * 24;
        const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, h, 5), cableM);
        cable.position.set(x, 0.4 + h / 2, zz + Math.sin(t * Math.PI) * side * 2.0); g.add(cable);
      }
      // railing
      const rail = new THREE.Mesh(new THREE.BoxGeometry(46, 0.9, 0.3), whiteM); rail.position.set(21, 1.0, zz); g.add(rail);
    }
    // second bridge at z=42: simple suspension pylons + cables
    for (const side of [-1, 1]) {
      const zz = 42 + side * 5.2;
      const rail = new THREE.Mesh(new THREE.BoxGeometry(46, 1.1, 0.45), whiteM); rail.position.set(21, 0.9, zz); g.add(rail);
    }
    for (const x of [6, 36]) for (const zz of [42 - 5.2, 42 + 5.2]) {
      const pylon = new THREE.Mesh(new THREE.BoxGeometry(1.2, 16, 1.2), whiteM); pylon.position.set(x, 8, zz); pylon.castShadow = true; g.add(pylon);
    }
  }

  // 6) State Fair Ferris wheel (South Dallas) at (-147, 189)
  let ferris;
  {
    const g = new THREE.Group(); g.position.set(-147, 0, 189); group.add(g);
    const steelM = new THREE.MeshStandardMaterial({ color: '#d9dde6', roughness: 0.4, metalness: 0.6 });
    for (const s of [-1, 1]) {
      for (const a of [-0.42, 0.42]) { const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 22, 8), steelM); leg.position.set(s * 5.5, 9, Math.sin(a) * 7); leg.rotation.x = a; leg.rotation.z = 0; leg.castShadow = true; g.add(leg); }
    }
    ferris = new THREE.Group(); ferris.position.set(0, 17.5, 0); g.add(ferris);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(13, 0.42, 8, 48), steelM); ferris.add(rim);
    const rim2 = new THREE.Mesh(new THREE.TorusGeometry(9.5, 0.26, 8, 40), steelM); ferris.add(rim2);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 3, 12), steelM); hub.rotation.x = Math.PI / 2; ferris.add(hub);
    const cols = ['#ff4d6d', '#ffd23f', '#3ddcff', '#7cff6b', '#b07cff', '#ff9a3d'];
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 13, 5), steelM); spoke.position.set(Math.cos(a) * 6.5, Math.sin(a) * 6.5, 0); spoke.rotation.z = a - Math.PI / 2; ferris.add(spoke);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.0, 2.2), new THREE.MeshStandardMaterial({ color: cols[i % cols.length], roughness: 0.4, metalness: 0.2, emissive: cols[i % cols.length], emissiveIntensity: 0.35 }));
      const holder = new THREE.Group(); holder.position.set(Math.cos(a) * 13, Math.sin(a) * 13, 0); ferris.add(holder);
      const swing = new THREE.Group(); holder.add(swing); cab.position.y = -1.4; swing.add(cab); swing.userData.i = i;
      ferris.userData.cabs = ferris.userData.cabs || []; ferris.userData.cabs.push(swing);
    }
    addCollider(-147, 189, 7, 2.2, 14);
  }

  // ── parks & trees (instanced) ──
  const treePositions = [];
  for (const [bx, bz] of parkBlocks) {
    for (let i = 0; i < 10; i++) {
      const x = bx + rrange(-13, 13), z = bz + rrange(-13, 13);
      if (Math.abs(x - bx) < 4 && Math.abs(z - bz) < 4) continue;
      treePositions.push([x, z, rrange(0.8, 1.5)]);
    }
  }
  for (const bx of BLOCK_CENTERS) for (const bz of BLOCK_CENTERS) {
    if (bx === 21) continue;
    // street trees along block edges
    if (rnd() < 0.75) for (let k = -1; k <= 1; k++) if (rnd() < 0.6 && !isRiverLot(bx + k * 10, bz + 14.6, 1, 1)) treePositions.push([bx + k * 10 + rrange(-1.5, 1.5), bz + 14.8 * (rnd() < 0.5 ? 1 : -1), rrange(0.65, 1.05)]);
    if (rnd() < 0.75) for (let k = -1; k <= 1; k++) if (rnd() < 0.6 && !isRiverLot(bx + 14.6, bz + k * 10, 1, 1)) treePositions.push([bx + 14.8 * (rnd() < 0.5 ? 1 : -1), bz + k * 10 + rrange(-1.5, 1.5), rrange(0.65, 1.05)]);
  }
  {
    const n = treePositions.length;
    const trunkGeo = new THREE.CylinderGeometry(0.16, 0.28, 2.6, 6); trunkGeo.translate(0, 1.3, 0);
    const trunkMat = new THREE.MeshStandardMaterial({ color: '#4a3524', roughness: 0.95 });
    const leavesGeo = new THREE.IcosahedronGeometry(1.9, 1);
    const leavesMat = new THREE.MeshStandardMaterial({ color: '#2f6b3f', roughness: 0.9, metalness: 0.02, flatShading: true });
    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, n), leaves = new THREE.InstancedMesh(leavesGeo, leavesMat, n);
    const d = new THREE.Object3D(); const col = new THREE.Color();
    treePositions.forEach(([x, z, s], i) => {
      d.position.set(x, 0, z); d.scale.set(s, s, s); d.rotation.set(0, rnd() * 6.28, 0); d.updateMatrix(); trunks.setMatrixAt(i, d.matrix);
      d.position.set(x, 3.5 * s + rrange(-0.2, 0.4), z); d.scale.set(s * rrange(0.85, 1.15), s * rrange(0.9, 1.25), s * rrange(0.85, 1.15)); d.updateMatrix(); leaves.setMatrixAt(i, d.matrix);
      col.setHSL(0.30 + rnd() * 0.08, 0.42 + rnd() * 0.18, 0.22 + rnd() * 0.14); leaves.setColorAt(i, col);
    });
    trunks.castShadow = true; leaves.castShadow = true; leaves.receiveShadow = true;
    trunks.frustumCulled = false; leaves.frustumCulled = false;
    group.add(trunks, leaves);
    disposables.push(trunkGeo, trunkMat, leavesGeo, leavesMat);
  }
  // park lawns
  {
    const lawnGeo = new THREE.BoxGeometry(29, 0.12, 29);
    const lawnMat = new THREE.MeshStandardMaterial({ color: '#2e5a3f', roughness: 0.95 });
    const lawn = new THREE.InstancedMesh(lawnGeo, lawnMat, Math.max(1, parkBlocks.length));
    const d = new THREE.Object3D();
    parkBlocks.forEach(([bx, bz], i) => { d.position.set(bx, 0.06, bz); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1); d.updateMatrix(); lawn.setMatrixAt(i, d.matrix); });
    lawn.receiveShadow = true; lawn.frustumCulled = false; group.add(lawn);
    disposables.push(lawnGeo, lawnMat);
  }

  // ── street lamps (instanced poles + glowing heads) ──
  let lampHeadMat = null;
  const lampPositions = [];
  for (const c of ROAD_COORDS) {
    for (let k = 0; k < ROAD_COORDS.length - 1; k++) {
      const mid = (ROAD_COORDS[k] + ROAD_COORDS[k + 1]) / 2;
      for (const side of [-1, 1]) {
        const off = side * (ROAD_HALF + 1.2);
        if (!isRiverLot(c + off, mid, 0.5, 0.5)) lampPositions.push([c + off, mid, 0, 0]);
        if (!isRiverLot(mid, c + off, 0.5, 0.5)) lampPositions.push([mid, c + off, 0, 1]);
      }
    }
  }
  {
    const n = lampPositions.length;
    const poleGeo = new THREE.CylinderGeometry(0.09, 0.14, 6.8, 6); poleGeo.translate(0, 3.4, 0);
    const poleMat = new THREE.MeshStandardMaterial({ color: '#30363f', roughness: 0.6, metalness: 0.6 });
    const poles = new THREE.InstancedMesh(poleGeo, poleMat, n);
    const armGeo = new THREE.CylinderGeometry(0.06, 0.06, 1.6, 5); armGeo.rotateZ(Math.PI / 2); armGeo.translate(0.8, 6.7, 0);
    const arms = new THREE.InstancedMesh(armGeo, poleMat, n);
    const headGeo = new THREE.SphereGeometry(0.32, 10, 8); headGeo.scale(1.5, 0.5, 0.8); headGeo.translate(1.5, 6.62, 0);
    const headMat = new THREE.MeshBasicMaterial({ color: '#fff2c8', toneMapped: false });
    lampHeadMat = headMat;
    const heads = new THREE.InstancedMesh(headGeo, headMat, n);
    const d = new THREE.Object3D();
    lampPositions.forEach(([x, z, , rot], i) => {
      d.position.set(x, 0, z); d.rotation.set(0, rot ? -Math.PI / 2 : 0, 0); d.updateMatrix();
      poles.setMatrixAt(i, d.matrix); arms.setMatrixAt(i, d.matrix); heads.setMatrixAt(i, d.matrix);
    });
    poles.castShadow = false; poles.frustumCulled = false; arms.frustumCulled = false; heads.frustumCulled = false;
    group.add(poles, arms, heads);
    disposables.push(poleGeo, poleMat, armGeo, headGeo, headMat);
  }

  // ── cars ──
  const cars = [];
  {
    const carColors = ['#d93a3a', '#2f6fd8', '#e8e8ea', '#1d1f26', '#e7b93a', '#2fae72', '#8d4fd8', '#e87a2f', '#5a6270', '#f0efe6'];
    const glassM = new THREE.MeshStandardMaterial({ color: '#1b2a3e', roughness: 0.1, metalness: 0.8, emissive: '#2a4a7a', emissiveIntensity: 0.3 });
    const tireM = new THREE.MeshStandardMaterial({ color: '#111216', roughness: 0.9 });
    const lampFrontM = new THREE.MeshBasicMaterial({ color: '#fff6d8', toneMapped: false });
    const lampBackM = new THREE.MeshBasicMaterial({ color: '#ff3a2a', toneMapped: false });
    const bodyGeo = new THREE.BoxGeometry(1.9, 0.62, 4.4); bodyGeo.translate(0, 0.66, 0);
    const cabinGeo = new THREE.BoxGeometry(1.66, 0.56, 2.2); cabinGeo.translate(0, 1.22, -0.16);
    const parts = [];
    const cg = new THREE.BoxGeometry(1.7, 0.5, 2.26); cg.translate(0, 1.24, -0.16); parts.push(cg);
    for (const [wx, wz] of [[-0.95, 1.35], [0.95, 1.35], [-0.95, -1.35], [0.95, -1.35]]) { const wg = new THREE.CylinderGeometry(0.36, 0.36, 0.26, 10); wg.rotateZ(Math.PI / 2); wg.translate(wx, 0.36, wz); parts.push(wg); }
    for (const sx of [-0.6, 0.6]) { const fg = new THREE.BoxGeometry(0.38, 0.18, 0.08); fg.translate(sx, 0.7, 2.2); parts.push(fg); }
    const mergedParts = mergeGeometries(parts, true); // 0 glass, 1 tires, 2 headlights
    parts.forEach(p => p.dispose());
    for (let i = 0; i < 22; i++) {
      const g = new THREE.Group();
      const col = carColors[i % carColors.length];
      const bm = new THREE.MeshStandardMaterial({ color: col, roughness: 0.32, metalness: 0.55, emissive: col, emissiveIntensity: 0.06 });
      const bmMesh = new THREE.Mesh(bodyGeo, bm); bmMesh.castShadow = true; bmMesh.position.y = 0; g.add(bmMesh);
      const cabin = new THREE.Mesh(cabinGeo, bm); cabin.castShadow = true; g.add(cabin);
      const pm = new THREE.Mesh(mergedParts, [glassM, tireM, lampFrontM]); pm.position.y = 0.02; g.add(pm);
      // tail lights
      for (const sx of [-0.62, 0.62]) { const tl = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, 0.08), lampBackM); tl.position.set(sx, 0.72, -2.22); g.add(tl); }
      const axis = i % 2 === 0 ? 'x' : 'z';
      const laneCoord = ROAD_COORDS[1 + Math.floor(rnd() * (ROAD_COORDS.length - 2))];
      const dir = rnd() < 0.5 ? 1 : -1;
      const lane = dir * 2.1;
      const car = { g, axis, road: laneCoord, lane, t: rrange(-HALF, HALF), dir, speed: rrange(7, 13), mat: bm };
      g.position.set(axis === 'x' ? car.t : laneCoord + lane, 0, axis === 'x' ? laneCoord + lane : car.t);
      g.rotation.y = axis === 'x' ? (dir > 0 ? Math.PI / 2 : -Math.PI / 2) : (dir > 0 ? 0 : Math.PI);
      // avoid spawning on river bridge conflict none; avoid overlapping other cars roughly ok
      group.add(g); cars.push(car);
      disposables.push(bm);
    }
    disposables.push(bodyGeo, cabinGeo, mergedParts, glassM, tireM, lampFrontM, lampBackM);
  }

  // ── civilians (instanced) ──
  const CIV_COUNT = 46;
  const civs = [];
  let civBodies, civHeads;
  {
    const bodyGeo = new THREE.CapsuleGeometry(0.24, 0.72, 5, 8); bodyGeo.translate(0, 0.82, 0);
    const headGeo = new THREE.SphereGeometry(0.19, 10, 8); headGeo.translate(0, 1.52, 0);
    const bMat = new THREE.MeshStandardMaterial({ roughness: 0.8, metalness: 0.05 });
    const hMat = new THREE.MeshStandardMaterial({ roughness: 0.7, metalness: 0.05 });
    civBodies = new THREE.InstancedMesh(bodyGeo, bMat, CIV_COUNT);
    civHeads = new THREE.InstancedMesh(headGeo, hMat, CIV_COUNT);
    civBodies.castShadow = true; civHeads.castShadow = true;
    civBodies.frustumCulled = false; civHeads.frustumCulled = false;
    const shirt = ['#d94a4a', '#3a78d9', '#e8e2d2', '#3aa36a', '#d9a13a', '#8a56c9', '#e87ab0', '#4a4f5a', '#2fb3b8'];
    const skin = ['#f0cfb6', '#d9a47c', '#b07a52', '#7d4f33', '#5a3823', '#e8bfa0'];
    const c = new THREE.Color();
    for (let i = 0; i < CIV_COUNT; i++) {
      const axis = i % 2 ? 'x' : 'z';
      const road = ROAD_COORDS[Math.floor(rnd() * ROAD_COORDS.length)];
      const side = rnd() < 0.5 ? -1 : 1;
      const dir = rnd() < 0.5 ? 1 : -1;
      civs.push({ axis, road, lateral: side * (ROAD_HALF + 1.9 + rnd() * 1.3), t: rrange(-HALF, HALF), dir, speed: rrange(1.2, 2.2), ph: rnd() * 6, flee: 0, scale: rrange(0.9, 1.08) });
      c.set(shirt[Math.floor(rnd() * shirt.length)]); civBodies.setColorAt(i, c);
      c.set(skin[Math.floor(rnd() * skin.length)]); civHeads.setColorAt(i, c);
    }
    civBodies.instanceColor.needsUpdate = true; civHeads.instanceColor.needsUpdate = true;
    group.add(civBodies, civHeads);
    disposables.push(bodyGeo, headGeo, bMat, hMat);
  }

  // ── clouds ──
  const cloudSprites = [];
  {
    const cloudTex = canvasTex(256, 128, (ctx) => {
      ctx.clearRect(0, 0, 256, 128);
      let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 16; i++) {
        const x = 40 + r() * 176, y = 50 + r() * 40, rad = 22 + r() * 34;
        const gr = ctx.createRadialGradient(x, y, 0, x, y, rad);
        gr.addColorStop(0, 'rgba(255,255,255,0.85)'); gr.addColorStop(0.6, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
      }
    });
    for (let i = 0; i < 16; i++) {
      const m = new THREE.SpriteMaterial({ map: cloudTex, transparent: true, opacity: 0.55, depthWrite: false, fog: false });
      const sp = new THREE.Sprite(m); const a = rnd() * Math.PI * 2, rr = 300 + rnd() * 420;
      sp.position.set(Math.cos(a) * rr, 150 + rnd() * 110, Math.sin(a) * rr);
      sp.scale.set(140 + rnd() * 140, 55 + rnd() * 45, 1);
      group.add(sp); cloudSprites.push({ sp, m, a, rr, sp2: 0.004 + rnd() * 0.006 });
      disposables.push(m);
    }
    disposables.push(cloudTex);
  }

  // ── time of day ──
  let timeId = opts.time || 'golden';
  const sunVec = new THREE.Vector3();
  function setTime(id) {
    if (!TIME_CONFIGS[id]) id = 'golden';
    timeId = id;
    const c = TIME_CONFIGS[id];
    skyUniforms.topColor.value.set(c.skyTop); skyUniforms.horizonColor.value.set(c.skyHorizon); skyUniforms.bottomColor.value.set(c.skyBottom);
    skyUniforms.sunColor.value.set(c.sunColor); skyUniforms.night.value = c.night;
    sunVec.set(...c.sunDir).normalize(); skyUniforms.sunDir.value.copy(sunVec);
    sun.color.set(c.sunColor); sun.intensity = c.sunI;
    hemi.color.set(c.hemiSky); hemi.groundColor.set(c.hemiGround); hemi.intensity = c.hemiI;
    ambient.intensity = c.ambient;
    scene.fog.color.set(c.fog); scene.fog.density = c.fogD;
    waterMat.emissiveIntensity = 0.2 + c.night * 0.9;
    waterMat.color.set(id === 'night' ? '#4a6ea8' : '#9fc6f0');
    for (const m of facadeMaterials) m.emissiveIntensity = 0.22 + c.night * 1.55;
    if (lampHeadMat) lampHeadMat.color.set(id === 'night' ? '#fff6dc' : '#d8d2c0');
    for (const cl of cloudSprites) { const col = new THREE.Color(c.skyHorizon).lerp(new THREE.Color('#ffffff'), 0.55); cl.m.color.copy(col); cl.m.opacity = 0.3 + (1 - c.night) * 0.35; }
    if (typeof opts.onTime === 'function') opts.onTime(id);
  }
  // ── update ──
  const tmp = new THREE.Object3D();
  function update(dt, t, focus) {
    // water scroll
    waterTex.offset.y = -t * 0.035; waterTex.offset.x = Math.sin(t * 0.2) * 0.02;
    // sun follows focus
    const fx = focus ? focus.x : 0, fz = focus ? focus.z : 0;
    sun.position.set(fx + sunVec.x * 160, Math.max(30, sunVec.y * 160), fz + sunVec.z * 160);
    sun.target.position.set(fx, 0, fz); sun.target.updateMatrixWorld();
    sky.position.set(fx, 0, fz);
    // cars
    for (const c of cars) {
      c.t += c.dir * c.speed * dt;
      if (c.t > HALF) c.t = -HALF; else if (c.t < -HALF) c.t = HALF;
      if (c.axis === 'x') c.g.position.set(c.t, 0, c.road + c.lane); else c.g.position.set(c.road + c.lane, 0, c.t);
    }
    // civilians
    for (let i = 0; i < civs.length; i++) {
      const cv = civs[i];
      if (cv.flee > 0) {
        cv.flee -= dt;
        cv.t += cv.dir * cv.speed * 3.4 * dt;
      } else cv.t += cv.dir * cv.speed * dt;
      if (cv.t > HALF) cv.t = -HALF; else if (cv.t < -HALF) cv.t = HALF;
      const x = cv.axis === 'x' ? cv.t : cv.road + cv.lateral, z = cv.axis === 'x' ? cv.road + cv.lateral : cv.t;
      const bob = Math.abs(Math.sin(t * (cv.flee > 0 ? 14 : 6) * cv.speed * 0.5 + cv.ph)) * 0.07 * cv.scale;
      tmp.position.set(x, bob, z);
      tmp.rotation.set(0, cv.axis === 'x' ? (cv.dir > 0 ? Math.PI / 2 : -Math.PI / 2) : (cv.dir > 0 ? 0 : Math.PI), cv.flee > 0 ? Math.sin(t * 12 + cv.ph) * 0.12 : 0);
      tmp.scale.setScalar(cv.scale); tmp.updateMatrix();
      civBodies.setMatrixAt(i, tmp.matrix); civHeads.setMatrixAt(i, tmp.matrix);
    }
    civBodies.instanceMatrix.needsUpdate = true; civHeads.instanceMatrix.needsUpdate = true;
    // beacons pulse
    for (const b of beacons) { const k = 0.55 + 0.45 * Math.max(0, Math.sin(t * 2.2 + b.ph)); b.sp.material.opacity = 0.75; b.sp.scale.setScalar((b.sp.userData.base || (b.sp.userData.base = b.sp.scale.x)) * (0.75 + k * 0.35)); }
    // ferris wheel
    if (ferris) {
      ferris.rotation.z = t * 0.12;
      if (ferris.userData.cabs) for (const cab of ferris.userData.cabs) cab.rotation.z = -ferris.rotation.z;
    }
    // clouds drift
    for (const cl of cloudSprites) { cl.a += cl.sp2 * dt; cl.sp.position.x = Math.cos(cl.a) * cl.rr; cl.sp.position.z = Math.sin(cl.a) * cl.rr; }
  }

  function scareCivilians(x, z, radius) {
    for (const cv of civs) {
      const cx = cv.axis === 'x' ? cv.t : cv.road + cv.lateral, cz = cv.axis === 'x' ? cv.road + cv.lateral : cv.t;
      if ((cx - x) ** 2 + (cz - z) ** 2 < radius * radius) { cv.flee = 4.5; cv.dir = Math.sign(cx - x || 1) * (cv.axis === 'x' ? 1 : 1); if (cv.axis !== 'x') cv.dir = Math.sign(cz - z || 1); }
    }
  }

  setTime(timeId);

  return {
    group, colliders, update, setTime, getTime: () => timeId, scareCivilians, sun, hemi, ambient, sky,
    dispose() { scene.remove(group); for (const d of disposables) { try { d.dispose && d.dispose(); } catch (e) { /* noop */ } } scene.remove(hemi, ambient, sun, sun.target); },
  };
}

function makeGlowTexture(color) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const gr = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, color); gr.addColorStop(0.3, color); gr.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gr; ctx.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
