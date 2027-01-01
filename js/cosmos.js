// PRIMORDIA — Three.js cosmos: the Milky Way, deep sectors and star systems
import * as THREE from '../vendor/three.module.min.js';
import {
  makeStarTexture, makeCoronaTexture, makePlasmaTexture, makePlanetTexture, makeCloudTexture,
  makeRingTexture, makeChromosphereTexture, disposeObject
} from './three-helpers.js';
import { STAR_TYPES, orbitRadius, habitableZone, classifyPlanet, solSystem, sectorSystemList, sectorDensity } from './data.js';
import { TAU, clamp, smooth, mulberry32, hashInts, hashStr } from './util.js';

export const GALAXY_STARS = 54644;
const HALF_FOV = THREE.MathUtils.degToRad(24);
const ORBIT_BY = 20; // radians of orbital animation per "billion years" scrubbed

export function orbitVis(au, lum = 1) {
  const a = Math.max(0.06, au || 1) / Math.max(0.25, Math.pow(lum || 1, 0.25));
  return 5.4 + 4.6 * Math.log2(1 + a);
}
function starRadius(st) { return 1.25 + (st?.radius || 1) * 0.9; }

export class Cosmos {
  constructor(app) {
    this.app = app;
    this.canvas = document.getElementById('cosmic-canvas');
    this.markersEl = document.getElementById('markers');
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    this.renderer.setClearColor(0x010207, 1);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(48, 1, 0.1, 4000);
    this.view = 'galaxy';
    this.quality = app.quality;
    this.lowPower = this.quality === 'mobile';
    this.w = window.innerWidth; this.h = window.innerHeight;
    this.orbit = { yaw: 0.6, pitch: 0.92, dist: 150, tyaw: 0.6, tpitch: 0.92, tdist: 150, idle: 0 };
    this.ptr = new Map();
    this.drag = null; this.pinch = null;
    this.markers = []; this.markerEls = [];
    this._secretTier = app.secret ? 2 : 0;
    this._secretEffect = null;
    this._secretSamples = [];
    this._secretLastSample = 0;
    this._secretRevealTimer = 0;
    this.sim = { playing: true, reverse: false, speed: 1, time: 0, animT: 0, hz: false, era: 'Present Day' };
    this.sector = null; this.system = null;
    this._lastFrame = performance.now();
    this._buildTextures();
    this._buildLights();
    this._buildBackground();
    this._buildGalaxy();
    this._bind();
    this.resize();
    this._last = performance.now();
  }

  // ───────────────────────────── setup ─────────────────────────────
  _buildTextures() {
    const shared = (t, key) => { t.userData.shared = true; this._shared = this._shared || new Map(); this._shared.set(key, t); return t; };
    this.tex = {
      star: shared(makeStarTexture(), 'star'),
      glowW: shared(makeCoronaTexture('#ffffff'), 'glowW'),
      glow: {}
    };
    this._shared = this._shared || new Map();
    this._shared.set('star', this.tex.star); this._shared.set('glowW', this.tex.glowW);
  }
  corona(color) {
    if (!this.tex.glow[color]) this.tex.glow[color] = makeCoronaTexture(color);
    return this.tex.glow[color];
  }
  _buildLights() {
    this.ambient = new THREE.AmbientLight(0xcfe0ff, 1.15);
    this.scene.add(this.ambient);
    this.sunLight = new THREE.PointLight(0xfff0d8, 0, 0, 0.0);
    this.scene.add(this.sunLight);
    this.rim = new THREE.DirectionalLight(0x8fb8ff, 0.25);
    this.rim.position.set(-1, 1.2, 1.4);
    this.scene.add(this.rim);
  }

  _buildBackground() {
    // far-field stars, visible in every cosmic view
    const rng = mulberry32(99173);
    const N = this.lowPower ? 1400 : 3200;
    const pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
    const palette = ['#ffffff', '#cfe0ff', '#ffe6c8', '#b9d4ff', '#fff2dd', '#ffd7c2', '#e4e9ff'];
    const c = new THREE.Color();
    for (let i = 0; i < N; i++) {
      const a = rng() * TAU, z = rng() * 2 - 1, r = 420 + rng() * 520, s = Math.sqrt(1 - z * z);
      pos[i * 3] = Math.cos(a) * s * r; pos[i * 3 + 1] = z * r; pos[i * 3 + 2] = Math.sin(a) * s * r;
      c.set(palette[Math.floor(rng() * palette.length)]).multiplyScalar(0.25 + rng() * 0.55);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const m = new THREE.PointsMaterial({ size: 2.6, map: this.tex.star, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: false, opacity: 0.85 });
    this.farStars = new THREE.Points(g, m);
    this.scene.add(this.farStars);
  }

  _buildGalaxy() {
    this.galaxyGroup = new THREE.Group();
    this.scene.add(this.galaxyGroup);
    const rng = mulberry32(0x9a1a7);
    const N = this.lowPower ? 32000 : GALAXY_STARS;
    const R = 64;
    const pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
    const c = new THREE.Color();
    const warm = ['#ffe2b4', '#ffd290', '#fff0d4', '#ffbf7c', '#ffd9a2'];
    const cool = ['#d6e4ff', '#eef5ff', '#a9c8ff', '#ffffff', '#bcd6ff', '#c3dcff'];
    const pink = ['#ff9db8', '#ff86a8', '#ffc0d2'];
    const heroes = [];
    const randn = () => (rng() + rng() + rng() + rng() - 2) * 0.92;
    for (let i = 0; i < N; i++) {
      const bulge = rng() < 0.3;
      let x, y, z;
      if (bulge) {
        const rad = Math.pow(rng(), 1.55) * 15.5, a = rng() * TAU, zz = rng() * 2 - 1, s = Math.sqrt(1 - zz * zz);
        x = Math.cos(a) * s * rad; z = Math.sin(a) * s * rad; y = zz * rad * 0.62;
        const k = Math.floor(rng() * warm.length); c.set(rng() < 0.12 ? '#ffffff' : warm[k]);
      } else {
        const arm = i % 4;
        const t = Math.pow(rng(), 0.68);
        const rad = 7.5 + t * 56.5;
        const base = arm * TAU / 4 + Math.log(rad / 6.5) * 1.62;
        const scatter = 0.1 + 0.2 * (1 - t);
        const ang = base + randn() * scatter;
        const rr = rad + randn() * (2.6 + rad * 0.055);
        x = Math.cos(ang) * rr; z = Math.sin(ang) * rr;
        y = randn() * (0.9 + 2.4 * Math.exp(-rad / 20));
        const pickc = rng();
        c.set(pickc < 0.1 ? pink[Math.floor(rng() * pink.length)] : pickc < 0.24 ? warm[Math.floor(rng() * warm.length)] : cool[Math.floor(rng() * cool.length)]);
        if (!this.lowPower && i % 19 === 0 && rad > 12) heroes.push({ x, y, z, id: heroes.length, seed: (rng() * 1e9) | 0, starClass: null, rad });
      }
      c.multiplyScalar(0.5 + rng() * 0.7);
      pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const mat = new THREE.PointsMaterial({ size: this.lowPower ? 1.0 : 0.86, map: this.tex.star, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.95 });
    this.galaxyPoints = new THREE.Points(g, mat);
    this.galaxyGroup.add(this.galaxyPoints);
    this.heroes = heroes;

    // large soft glow for the bulge
    const coreTex = this.corona('#ffd7a0'); coreTex.userData.shared = false; this._shared.delete('__core');
    const core = new THREE.Sprite(new THREE.SpriteMaterial({ map: coreTex, color: 0xffffff, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending }));
    core.scale.set(56, 56, 1); core.position.set(0, 0, 0); this.galaxyGroup.add(core);
    const core2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.tex.glowW, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending }));
    core2.scale.set(18, 18, 1); core2.position.set(0, 0, 0); this.galaxyGroup.add(core2);
    this._galaxyCore = core;
    this._galaxyCore2 = core2;

    // nebular clouds scattered along the arms
    const nebCols = ['#ff6f9f', '#5ac8ff', '#9b7bff', '#ffb061', '#45e0c0', '#ff7e6b', '#6f8cff'];
    for (let i = 0; i < 9; i++) {
      const arm = i % 4, rad = 21 + rng() * 36;
      const ang = arm * TAU / 4 + Math.log(rad / 6.5) * 1.62 + (rng() - 0.5) * 0.3;
      const colr = nebCols[i % nebCols.length];
      const tex = this.corona(colr); tex.userData.shared = false;
      const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0.16 + rng() * 0.13, depthWrite: false, blending: THREE.AdditiveBlending }));
      const sc = 12 + rng() * 13; spr.scale.set(sc, sc * 0.72, 1);
      spr.position.set(Math.cos(ang) * rad, (rng() - 0.5) * 1.4, Math.sin(ang) * rad);
      this.galaxyGroup.add(spr);
    }
    // dark dust lanes for depth
    for (let i = 0; i < 5; i++) {
      const arm = i % 4, rad = 25 + rng() * 27;
      const ang = arm * TAU / 4 + Math.log(rad / 6.5) * 1.62 + 0.24;
      const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.corona('#05070d'), transparent: true, opacity: 0.5, depthWrite: false }));
      spr.scale.set(24, 10, 1); spr.position.set(Math.cos(ang) * rad, 0, Math.sin(ang) * rad);
      this.galaxyGroup.add(spr);
    }
  }

  _bind() {
    const c = this.canvas;
    c.addEventListener('pointerdown', e => {
      if (e.button !== undefined && e.button > 0) return;
      this.app.audio.unlock();
      c.setPointerCapture(e.pointerId);
      this.ptr.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.ptr.size === 1) this.drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, x: e.clientX, y: e.clientY, moved: 0, t: performance.now(), yaw: this.orbit.tyaw, pitch: this.orbit.tpitch };
      else if (this.ptr.size === 2) { const a = [...this.ptr.values()]; this.pinch = { d: Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y), dist: this.orbit.tdist }; this.drag = null; }
    });
    c.addEventListener('pointermove', e => {
      if (!this.ptr.has(e.pointerId)) return;
      this.ptr.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.ptr.size === 2 && this.pinch) {
        const a = [...this.ptr.values()]; const d = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y);
        this.orbit.tdist = clamp(this.pinch.dist * this.pinch.d / Math.max(1, d), this.limits().min, this.limits().max);
        this.orbit.idle = 0; return;
      }
      if (!this.drag || this.drag.id !== e.pointerId) return;
      const dx = e.clientX - this.drag.x, dy = e.clientY - this.drag.y;
      this.drag.moved += Math.abs(dx) + Math.abs(dy);
      this.drag.x = e.clientX; this.drag.y = e.clientY;
      const k = this.view === 'galaxy' ? 0.0052 : 0.0056;
      this.orbit.tyaw = this.drag.yaw - (e.clientX - this.drag.sx) * k;
      this.orbit.tpitch = clamp(this.drag.pitch - (e.clientY - this.drag.sy) * k, 0.1, 1.52);
      this.orbit.idle = 0;
      if (this.view === 'galaxy') this._secretSpinSample(e.clientX, e.clientY);
      if (this.view === 'galaxy') { const ro = document.getElementById('spin-readout'); if (ro) { ro.style.opacity = '1'; ro.textContent = `ROTATING · ${(Math.abs(e.clientX - this.drag.sx) * k).toFixed(2)} RAD`; } }
    });
    const end = e => {
      if (!this.ptr.has(e.pointerId)) return;
      const wasDrag = this.drag && this.drag.id === e.pointerId ? this.drag : null;
      this.ptr.delete(e.pointerId);
      if (this.ptr.size < 2) this.pinch = null;
      if (wasDrag) {
        this.drag = null;
        const dur = performance.now() - wasDrag.t;
        if (wasDrag.moved < 7 && dur < 700) this._click(e.clientX, e.clientY);
        this.orbit.idle = 0;
        const ro = document.getElementById('spin-readout'); if (ro) ro.style.opacity = '0';
      }
    };
    c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end);
    c.addEventListener('wheel', e => { e.preventDefault(); this.app.audio.unlock(); const l = this.limits(); this.orbit.tdist = clamp(this.orbit.tdist * Math.exp(e.deltaY * 0.0011), l.min, l.max); this.orbit.idle = 0; }, { passive: false });
    c.addEventListener('contextmenu', e => e.preventDefault());
  }

  _secretSpinSample(x, y) {
    if (this._secretTier >= 2) return;
    const now = performance.now();
    this._secretSamples.push({ x, y, t: now });
    this._secretSamples = this._secretSamples.filter(s => now - s.t < 260);
    if (now - this._secretLastSample < 20) return;
    this._secretLastSample = now;
    if (this._secretSamples.length < 2) return;
    let travel = 0, elapsed = 0;
    for (let i = 1; i < this._secretSamples.length; i++) {
      const a = this._secretSamples[i - 1], b = this._secretSamples[i];
      travel += Math.abs(b.x - a.x) + Math.abs(b.y - a.y);
    }
    elapsed = now - this._secretSamples[0].t;
    const speed = elapsed > 0 ? travel / elapsed : 0;

    // Phone flicks of roughly 45–65 px/sustain in ~200 ms reach Tier 1.
    // A stronger 150 px/s Sustainable burst reaches Tier 2.
    if (speed > 1.9 && this._secretTier < 1) this._triggerSecretTier1();
    if (speed > 3.8 && this._secretTier >= 1) this._triggerSecretTier2();
  }

  _triggerSecretTier1() {
    if (this._secretTier >= 1) return;
    this._secretTier = 1;
    this._secretEffect = { tier: 1, t: 0, duration: 1.8, rings: [], sparkles: [] };
    this.app.audio.sfx('ui');
  }

  _triggerSecretTier2() {
    if (this._secretTier >= 2) return;
    this._secretTier = 2;
    this._secretEffect = { tier: 2, t: 0, duration: 5.8, phase: 'collapse' };
    this.app.audio.sfx('success');
    import('./util.js').then(({ writeSecret }) => {
      writeSecret();
      this.app.secret = true;
      this.app.buildGalaxyMarkers?.();
      this.app.refreshGalaxyUi?.();
      this._secretRevealTimer = 0.15;
    }).catch(() => {});
  }

  limits() {
    if (this.view === 'galaxy') return { min: 72, max: 300, minPitch: 0.12, maxPitch: 1.5 };
    if (this.view === 'sector') return { min: 11, max: 70, minPitch: 0.12, maxPitch: 1.48 };
    const base = this.system?.baseDist || 60;
    return { min: base * 0.42, max: base * 2.6, minPitch: 0.12, maxPitch: 1.5 };
  }
  zoomBy(f) { const l = this.limits(); this.orbit.tdist = clamp(this.orbit.tdist * f, l.min, l.max); }

  resize() {
    this.w = window.innerWidth; this.h = window.innerHeight;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.quality === 'ultra' ? 2 : this.quality === 'balanced' ? 1.5 : 1.15));
    this.renderer.setSize(this.w, this.h, false);
    this.camera.aspect = this.w / this.h;
    this._applyViewOffset();
    this.camera.updateProjectionMatrix();
  }
  _applyViewOffset() {
    const w = this.w, h = this.h;
    if (this.view === 'system') {
      if (w < 760) this.camera.setViewOffset(w, h, -w * 0.0, h * 0.1, w, h);
      else this.camera.setViewOffset(w, h, -w * 0.045, h * 0.055, w, h);
    } else if (this.view === 'sector' && w >= 760) this.camera.setViewOffset(w, h, -w * 0.035, 0, w, h);
    else this.camera.clearViewOffset();
  }

  // ───────────────────────────── views ─────────────────────────────
  showGalaxy(reset = false) {
    this.view = 'galaxy';
    if (this.sectorGroup) this.sectorGroup.visible = false;
    if (this.systemGroup) this.systemGroup.visible = false;
    this.galaxyGroup.visible = true; this.farStars.visible = true;
    this.sunLight.intensity = 0; this.ambient.intensity = 1.15;
    if (reset) { const o = this.orbit; o.tyaw = 0.6; o.tpitch = 0.92; o.tdist = 150; }
    this.orbit.tdist = clamp(this.orbit.tdist, 72, 300);
    this._applyViewOffset(); this.camera.updateProjectionMatrix();
  }

  showSector(coord, stars) {
    this.view = 'sector';
    this.galaxyGroup.visible = false; this.farStars.visible = true;
    if (this.systemGroup) this.systemGroup.visible = false;
    if (this.sectorGroup) { this.scene.remove(this.sectorGroup); disposeObject(this.sectorGroup); }
    this.sunLight.intensity = 0; this.ambient.intensity = 1.15;
    this.sector = { coord, stars, pick: [] };
    const g = new THREE.Group(); this.sectorGroup = g; this.scene.add(g);
    // containment box
    const box = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(20, 18, 20)), new THREE.LineBasicMaterial({ color: 0x35587a, transparent: true, opacity: 0.28 }));
    box.position.y = -0.6; g.add(box);
    const grid = new THREE.GridHelper(20, 10, 0x28425c, 0x1a2c40); grid.material.transparent = true; grid.material.opacity = 0.32; grid.position.y = -9.6; g.add(grid);
    // background dust
    const rng = mulberry32(hashInts(...coord, 77));
    const N = 520, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), c = new THREE.Color();
    for (let i = 0; i < N; i++) { pos[i * 3] = (rng() - 0.5) * 74; pos[i * 3 + 1] = (rng() - 0.5) * 58; pos[i * 3 + 2] = (rng() - 0.5) * 74; c.set(rng() < 0.3 ? '#ffe1b8' : '#bcd6ff').multiplyScalar(0.18 + rng() * 0.35); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
    const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); dg.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.add(new THREE.Points(dg, new THREE.PointsMaterial({ size: 1.3, map: this.tex.star, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.7 })));
    // stars as individual sprites
    for (const s of stars) {
      const st = STAR_TYPES[s.starClass] || STAR_TYPES.G;
      const sc = 1.15 + st.radius * 1.0;
      const mat = new THREE.SpriteMaterial({ map: this.corona(st.glow), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.95 });
      const spr = new THREE.Sprite(mat); spr.position.set(s.pos.x, s.pos.y, s.pos.z); spr.scale.set(sc, sc, 1); g.add(spr);
      if (s.starClass === 'BlackHole') {
        const bh = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 14), new THREE.MeshBasicMaterial({ color: 0x000000 }));
        bh.position.copy(spr.position); g.add(bh);
        const ring = new THREE.Mesh(new THREE.RingGeometry(0.48, 0.72, 40), new THREE.MeshBasicMaterial({ color: 0xffb060, transparent: true, opacity: 0.85, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
        ring.position.copy(spr.position); ring.rotation.x = 1.0; ring.userData.spin = true; g.add(ring);
        mat.opacity = 0.75;
      } else if (s.starClass === 'Pulsar') {
        const beamMat = new THREE.MeshBasicMaterial({ color: 0xbfeaff, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
        for (const sgn of [1, -1]) { const beam = new THREE.Mesh(new THREE.ConeGeometry(0.22, 3.2, 12, 1, true), beamMat); beam.position.copy(spr.position).add(new THREE.Vector3(0, sgn * 1.9, 0)); if (sgn < 0) beam.rotation.x = Math.PI; beam.userData.beam = true; g.add(beam); }
        const core = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10), new THREE.MeshBasicMaterial({ color: 0xe6f7ff })); core.position.copy(spr.position); g.add(core);
      } else {
        const core = new THREE.Mesh(new THREE.SphereGeometry(0.1 + st.radius * 0.1, 12, 8), new THREE.MeshBasicMaterial({ color: st.color })); core.position.copy(spr.position); g.add(core);
      }
      this.sector.pick.push({ star: s, spr });
    }
    // selection ring & scan pulse
    const sel = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.74, 42), new THREE.MeshBasicMaterial({ color: 0x6fffe6, transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
    sel.visible = false; g.add(sel); this.sector.selRing = sel;
    this.sectorPing = null;
    const o = this.orbit; o.tyaw = 0.6; o.tpitch = 0.92; o.tdist = 31; o.idle = 0;
    this.system = null;
    this._applyViewOffset(); this.camera.updateProjectionMatrix();
  }
  selectSectorStar(star) {
    if (!this.sector) return;
    const ring = this.sector.selRing;
    if (!star) { ring.visible = false; return; }
    const s = this.sector.stars.find(x => x.id === star.id); if (!s) return;
    ring.visible = true; ring.position.set(s.pos.x, s.pos.y, s.pos.z); ring.userData.starId = s.id;
  }
  scanPing() {
    if (this.view !== 'sector' || !this.sectorGroup) return;
    if (this.sectorPing) { this.sectorGroup.remove(this.sectorPing.mesh); this.sectorPing.mesh.geometry.dispose(); this.sectorPing.mesh.material.dispose(); }
    const m = new THREE.Mesh(new THREE.RingGeometry(0.96, 1.0, 72), new THREE.MeshBasicMaterial({ color: 0x6fffe6, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
    m.rotation.x = -Math.PI / 2; m.position.y = -8.8; this.sectorGroup.add(m);
    this.sectorPing = { mesh: m, t: 0 };
  }

  showSystem(sys, opts = {}) {
    this.view = 'system';
    this.galaxyGroup.visible = false; this.farStars.visible = true;
    if (this.sectorGroup) this.sectorGroup.visible = false;
    if (this.systemGroup) { this.scene.remove(this.systemGroup); disposeObject(this.systemGroup); }
    this.ambient.intensity = 0.95;
    const g = new THREE.Group(); this.systemGroup = g; this.scene.add(g);
    const st = STAR_TYPES[sys.starClass] || STAR_TYPES.G;
    const lum = sys.star.lum || st.lum || 1;
    const sr = starRadius(st);
    const isBH = sys.starClass === 'BlackHole', isPulsar = sys.starClass === 'Pulsar';
    const data = { sys, planets: [], moons: [], pick: [], star: null, baseDist: 60, maxOrbit: 20 };

    // star
    let starObj;
    if (isBH) {
      starObj = new THREE.Mesh(new THREE.SphereGeometry(sr, 36, 24), new THREE.MeshBasicMaterial({ color: 0x000000 }));
      g.add(starObj);
      const diskCols = ['#ffd9a0', '#ff9a4a', '#ff5a2a', '#ffbe6b'];
      for (let i = 0; i < 4; i++) {
        const r0 = sr * (1.55 + i * 0.42), r1 = r0 + sr * (0.34 - i * 0.04);
        const ring = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 72), new THREE.MeshBasicMaterial({ color: diskCols[i], transparent: true, opacity: 0.62 - i * 0.1, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
        ring.rotation.x = Math.PI / 2 - 0.32; ring.rotation.z = 0.2; g.add(ring); if (i === 0) data.disk = ring;
      }
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.corona(st.glow), transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending })); glow.scale.setScalar(sr * 8); g.add(glow);
      const jetMat = new THREE.MeshBasicMaterial({ color: 0xffc27a, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
      for (const sgn of [1, -1]) { const jet = new THREE.Mesh(new THREE.ConeGeometry(sr * 0.35, sr * 5, 16, 1, true), jetMat); jet.position.y = sgn * sr * 3; if (sgn < 0) jet.rotation.x = Math.PI; g.add(jet); }
      this.sunLight.color.set(0xffa860); this.sunLight.intensity = 0.7;
    } else {
      const tex = makePlasmaTexture(st.color, sys.seed || 1);
      starObj = new THREE.Mesh(new THREE.SphereGeometry(sr, 44, 28), new THREE.MeshBasicMaterial({ map: tex, color: 0xffffff }));
      g.add(starObj);
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.corona(st.glow), transparent: true, opacity: isPulsar ? 0.55 : 0.95, depthWrite: false, blending: THREE.AdditiveBlending }));
      glow.scale.setScalar(sr * (isPulsar ? 4 : 6.4)); g.add(glow);
      const glow2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.corona(st.color), transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }));
      glow2.scale.setScalar(sr * 3.1); g.add(glow2);
      const chromo = new THREE.Mesh(new THREE.SphereGeometry(sr * 1.045, 36, 22), new THREE.MeshBasicMaterial({ map: makeChromosphereTexture(st.glow), transparent: true, opacity: isPulsar ? 0.35 : 0.7, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      g.add(chromo); data.chromo = chromo;
      if (isPulsar) {
        for (const sgn of [1, -1]) { const beam = new THREE.Mesh(new THREE.ConeGeometry(sr * 0.42, sr * 6, 18, 1, true), new THREE.MeshBasicMaterial({ color: 0xbfeaff, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); beam.position.y = sgn * sr * 3.2; if (sgn < 0) beam.rotation.x = Math.PI; g.add(beam); }
      }
      this.sunLight.color.set(st.glow); this.sunLight.intensity = 2.2;
    }
    this.sunLight.position.set(0, 0, 0);
    data.star = { id: '__star', kind: 'star', name: sys.star.name || sys.name, obj: starObj, mesh: starObj };
    data.pick.push({ id: '__star', obj: starObj, r: sr });

    // habitable zone
    const hz0 = orbitVis(0.88 * Math.sqrt(lum), lum), hz1 = orbitVis(1.24 * Math.sqrt(lum), lum);
    const hzRing = new THREE.Mesh(new THREE.RingGeometry(hz0, hz1, 96), new THREE.MeshBasicMaterial({ color: 0x5fffc4, transparent: true, opacity: 0.075, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
    hzRing.rotation.x = -Math.PI / 2; hzRing.visible = !!this.sim.hz; g.add(hzRing); data.hz = hzRing;

    // companions
    (sys.companions || []).forEach((cp, i) => {
      const cst = STAR_TYPES[cp.starClass] || STAR_TYPES.K; const cr = 0.9 + cst.radius * 0.6;
      const sep = 9 + i * 4;
      const pivot = new THREE.Group(); pivot.rotation.y = cp.angle || 0.7; g.add(pivot);
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(cr, 24, 16), new THREE.MeshBasicMaterial({ map: makePlasmaTexture(cst.color, 5 + i), color: 0xffffff })); mesh.position.set(sep + sr * 2, 1.5, 0); pivot.add(mesh);
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.corona(cst.glow), transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending })); glow.scale.setScalar(cr * 6); glow.position.copy(mesh.position); pivot.add(glow);
      const orb = new THREE.Mesh(new THREE.RingGeometry(sep + sr * 2 - 0.03, sep + sr * 2 + 0.03, 96), new THREE.MeshBasicMaterial({ color: 0x7fa8c8, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false })); orb.rotation.x = -Math.PI / 2; g.add(orb);
      data.pick.push({ id: '__comp' + i, obj: mesh, r: cr, companion: cp });
    });

    // planets
    const list = [...(sys.planets || [])];
    if (sys.hiddenBody) list.push(sys.hiddenBody);
    let idx = 0;
    for (const p of list) {
      idx++;
      if (p.hidden && !(opts.revealedHidden)) continue;
      const orbR = orbitVis(p.orbitAU || 1, lum) + (p.inclination ? p.inclination * 3 : 0);
      data.maxOrbit = Math.max(data.maxOrbit, orbR);
      const pr = p.kind === 'gas' || p.kind === 'ice' ? 0.52 + Math.min(2.2, p.size || 1) * 0.42 : 0.34 + Math.min(2.2, p.size || 1) * 0.38;
      // orbit line
      const line = new THREE.Mesh(new THREE.RingGeometry(orbR - 0.022, orbR + 0.022, 128), new THREE.MeshBasicMaterial({ color: p.isHabitable ? 0x66ffd0 : 0x7ea8c8, transparent: true, opacity: p.isHabitable ? 0.26 : 0.13, side: THREE.DoubleSide, depthWrite: false }));
      line.rotation.x = -Math.PI / 2; g.add(line);
      const pivot = new THREE.Group(); g.add(pivot);
      const angle0 = p.phase ?? Math.random() * TAU;
      pivot.rotation.y = -angle0;
      const anchor = new THREE.Group(); anchor.position.set(orbR, 0, 0); pivot.add(anchor);
      const tilt = new THREE.Group(); tilt.rotation.z = (p.inclination || 0.12) + 0.08; anchor.add(tilt);
      const isLush = ['Lush Biosphere', 'Ocean World', 'Garden World'].includes(p.cls);
      const tex = makePlanetTexture(p, lum);
      const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.88, metalness: 0.02 });
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(pr, 40, 28), mat); tilt.add(mesh);
      let clouds = null;
      if (isLush || p.kind === 'gas' || p.kind === 'ice' || p.cls === 'Toxic Greenhouse') {
        const cmap = makeCloudTexture((p.seed || 1) % 97 + 3);
        clouds = new THREE.Mesh(new THREE.SphereGeometry(pr * 1.018, 32, 20), new THREE.MeshStandardMaterial({ map: cmap, transparent: true, opacity: p.kind === 'gas' ? 0.32 : 0.55, depthWrite: false, roughness: 1, metalness: 0, color: p.kind === 'gas' ? p.color : 0xffffff }));
        tilt.add(clouds);
      }
      if (p.ring) { const rings = makeRingTexture(p); rings.scale.setScalar(pr); rings.rotation.z = 0.18; tilt.add(rings); }
      if (p.kind === 'gas' || p.kind === 'ice') mesh.rotation.z = p.kind === 'ice' ? 0.45 : 0.05;
      // atmosphere halo
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.corona(isLush ? '#7fe9ff' : p.isHabitable ? '#8fffd8' : '#9fc3e8'), transparent: true, opacity: isLush || p.isHabitable ? 0.42 : 0.16, depthWrite: false, blending: THREE.AdditiveBlending }));
      halo.scale.setScalar(pr * 4.2); anchor.add(halo);
      mesh.rotation.y = (p.seed || 1) * 0.0001;
      const planetData = { p, mesh, clouds, halo, pivot, anchor, orbR, pr, angle0, orbitSpeed: p.orbitSpeed || (0.46 / Math.pow(p.orbitAU || 1, 0.52)), moons: [] };
      // moons
      (p.moons || []).forEach((m, mi) => {
        const md = pr * (1.95 + mi * 0.5) + 0.16 + (m.dist ? Math.min(0.5, m.dist * 0.06) : 0);
        const mm = new THREE.Mesh(new THREE.SphereGeometry(Math.max(0.07, 0.09 + (m.size || 0.25) * 0.28), 18, 12), new THREE.MeshStandardMaterial({ color: m.color || '#cfd3d8', roughness: 0.95 }));
        const mp = new THREE.Group(); mp.rotation.y = m.phase || mi * 1.3; anchor.add(mp);
        mm.position.set(md, 0, 0.02); mp.add(mm);
        const ml = new THREE.Mesh(new THREE.RingGeometry(md - 0.012, md + 0.012, 64), new THREE.MeshBasicMaterial({ color: 0x9fc3d8, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false })); ml.rotation.x = -Math.PI / 2; anchor.add(ml);
        planetData.moons.push({ m, mesh: mm, pivot: mp, orbR: md, speed: 0.9 + (m.speed || 0.6) });
        data.pick.push({ id: m.id, obj: mm, r: 0.14, planet: p, moon: m, planetData });
      });
      data.planets.push(planetData);
      data.pick.push({ id: p.id, obj: mesh, r: pr, planet: p, planetData });
      data.pick.push({ id: '__anchor:' + p.id, obj: anchor, r: pr, planet: p, planetData, anchorOnly: true });
    }
    // update initial positions
    this._layoutSystem(0);
    data.baseDist = Math.max(46, data.maxOrbit * 2.02 + 9);
    this.system = data;
    this.orbit.tyaw = 0.42; this.orbit.tpitch = 0.98; this.orbit.tdist = data.baseDist; this.orbit.idle = 0;
    this._applyViewOffset(); this.camera.updateProjectionMatrix();
    this.selectSystemBody(null);
  }

  _layoutSystem(dt) {
    const d = this.system; if (!d) return;
    const sim = this.sim;
    for (const pd of d.planets) {
      pd.pivot.rotation.y = -(pd.angle0 + sim.animT * pd.orbitSpeed);
      pd.mesh.rotation.y += dt * 0.16; if (pd.clouds) pd.clouds.rotation.y += dt * 0.06;
      for (const mo of pd.moons) mo.pivot.rotation.y = (mo.m.phase || 0) + sim.animT * mo.speed * 0.8;
    }
    if (d.disk) d.disk.rotation.z += dt * 0.05;
    if (d.star?.mesh && !['BlackHole', 'Pulsar'].includes(d.sys.starClass)) { d.star.mesh.rotation.y += dt * 0.05; if (d.chromo) d.chromo.rotation.y -= dt * 0.03; }
  }

  selectSystemBody(id) {
    if (!this.system) return;
    if (this.sysSel) { this.sysSel.visible = false; this.sysSel = null; }
    if (!id) return;
    const d = this.system; let obj = d.star.obj, r = starRadius(STAR_TYPES[d.sys.starClass] || STAR_TYPES.G);
    if (id !== '__star') {
      const hit = d.pick.find(k => k.id === id); if (!hit) return;
      obj = hit.obj; r = hit.r || 0.5;
      if (hit.anchorOnly) { this.sysSel = this._makeSelRing(hit.planetData.pr * 1.7, 0x6fffe6); hit.planetData.anchor.add(this.sysSel); this.sysSel.position.set(0, 0, 0); this.sysSel.rotation.x = -Math.PI / 2; return; }
    }
    this.sysSel = this._makeSelRing(r * 1.55 + 0.16, 0x6fffe6);
    obj.parent.add(this.sysSel); this.sysSel.position.copy(obj.position); this.sysSel.rotation.x = -Math.PI / 2;
    if (obj === d.star.obj) { this.sysSel.position.set(0, 0, 0); this.sysSel.rotation.x = -Math.PI / 2; }
    this.sysSel.userData.follow = obj;
  }
  _makeSelRing(r, color) {
    const m = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.06, 64), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
    return m;
  }

  updateSystemBody(id) {
    const d = this.system; if (!d) return;
    const pd = d.planets.find(x => x.p.id === id); if (!pd) return;
    const p = pd.p;
    if (pd.mesh.material.map) pd.mesh.material.map.dispose();
    pd.mesh.material.map = makePlanetTexture(p, d.sys.star.lum || 1);
    pd.mesh.material.needsUpdate = true;
    const isLush = ['Lush Biosphere', 'Ocean World', 'Garden World'].includes(p.cls);
    pd.halo.material.map = this.corona(isLush ? '#7fe9ff' : p.isHabitable ? '#8fffd8' : '#9fc3e8');
    pd.halo.material.opacity = isLush || p.isHabitable ? 0.42 : 0.16;
    pd.halo.material.needsUpdate = true;
  }

  worldPosOf(entry, out) {
    // entry: {kind:'star'|'planet'|'moon', planetId, moonId}
    const d = this.system; out = out || new THREE.Vector3();
    if (!d) return out.set(0, 0, 0);
    if (entry.kind === 'star') return d.star.mesh.getWorldPosition(out);
    if (entry.kind === 'companion') { const c = d.pick.find(k => k.id === entry.id); return c ? c.obj.getWorldPosition(out) : out.set(0, 0, 0); }
    if (entry.kind === 'moon') { const pd = d.planets.find(x => x.p.id === entry.planetId); const mo = pd?.moons.find(x => x.m.id === entry.moonId); return mo ? mo.mesh.getWorldPosition(out) : out.set(0, 0, 0); }
    const pd = d.planets.find(x => x.p.id === entry.planetId);
    return pd ? pd.mesh.getWorldPosition(out) : out.set(0, 0, 0);
  }

  // time engine controls
  setTime(t) { const d = this.sim; const nt = clamp(t, -4.6, 7.5); d.animT += (nt - d.time) * ORBIT_BY; d.time = nt; d.era = eraFor(nt); }
  setPlaying(v) { this.sim.playing = v; }
  setSpeed(v) { this.sim.speed = v; }
  setReverse(v) { this.sim.reverse = v; }
  toggleHZ(v) { this.sim.hz = v ?? !this.sim.hz; if (this.system) this.system.hz.visible = this.sim.hz; return this.sim.hz; }

  // ───────────────────────────── picking ─────────────────────────────
  _screenOf(v3, w, h) {
    const v = this._v || (this._v = new THREE.Vector3());
    v.copy(v3).project(this.camera);
    return { x: (v.x * 0.5 + 0.5) * w, y: (-v.y * 0.5 + 0.5) * h, behind: v.z > 1 };
  }
  _click(cx, cy) {
    const r = this.canvas.getBoundingClientRect(); const x = cx - r.left, y = cy - r.top;
    if (this.view === 'galaxy') {
      const v = this._v || (this._v = new THREE.Vector3()); let best = null, bd = 22 * 22;
      for (const hs of this.heroes) {
        v.set(hs.x, hs.y, hs.z).project(this.camera); if (v.z > 1) continue;
        const sx = (v.x * 0.5 + 0.5) * this.w, sy = (-v.y * 0.5 + 0.5) * this.h, dx = sx - x, dy = sy - y, d = dx * dx + dy * dy;
        if (d < bd) { bd = d; best = hs; }
      }
      if (best) this.app.onGalaxyStarPick(best); else this.app.toast('Empty space — click a bright star or a pulsing world marker.', 'info');
    } else if (this.view === 'sector') {
      const v = this._v || (this._v = new THREE.Vector3()); let best = null, bd = 24 * 24;
      for (const k of this.sector.pick) {
        v.copy(k.spr.position).project(this.camera); if (v.z > 1) continue;
        const sx = (v.x * 0.5 + 0.5) * this.w, sy = (-v.y * 0.5 + 0.5) * this.h, dx = sx - x, dy = sy - y, d = dx * dx + dy * dy;
        if (d < bd) { bd = d; best = k.star; }
      }
      this.app.onSectorStarPick(best);
    } else if (this.view === 'system') {
      const v = this._v || (this._v = new THREE.Vector3()); let best = null, bd = 26 * 26;
      for (const k of this.system.pick) {
        if (k.anchorOnly) continue;
        k.obj.getWorldPosition(v); v.project(this.camera); if (v.z > 1) continue;
        const sx = (v.x * 0.5 + 0.5) * this.w, sy = (-v.y * 0.5 + 0.5) * this.h, dx = sx - x, dy = sy - y;
        // closer bodies (smaller radius) win ties
        const d = dx * dx + dy * dy - (k.r || 0.3) * 0.4;
        if (d < bd) { bd = d; best = k; }
      }
      if (best) {
        if (best.id === '__star') this.app.onSystemBodyPick('__star', { kind: 'star' });
        else if (best.id.startsWith('__comp')) this.app.onSystemBodyPick(best.id, { kind: 'companion', companion: best.companion, id: best.id });
        else if (best.moon) this.app.onSystemBodyPick(best.id, { kind: 'moon', planet: best.planet, moon: best.moon });
        else this.app.onSystemBodyPick(best.id, { kind: 'planet', planet: best.planet });
      }
    }
  }

  // ───────────────────────────── markers ─────────────────────────────
  setMarkers(list) {
    this.markers = list || [];
    this.markersEl.innerHTML = '';
    this.markerEls = this.markers.map(m => {
      const b = document.createElement('button');
      b.className = `marker ${m.cls || ''}`;
      b.style.color = m.color || '';
      b.innerHTML = `<span class="m-pin"><i class="m-ring"></i><i class="m-ring r2"></i><i class="m-core"></i></span><span class="m-tag">${m.label}${m.sub ? `<small>${m.sub}</small>` : ''}</span>`;
      b.title = m.title || m.label;
      b.addEventListener('click', ev => { ev.stopPropagation(); this.app.audio.unlock(); m.onClick?.(); });
      this.markersEl.appendChild(b);
      return b;
    });
    this._updateMarkers();
  }
  _updateMarkers() {
    if (this.view !== 'galaxy') { if (this.markersEl.style.display !== 'none') this.markersEl.style.display = 'none'; return; }
    if (this.markersEl.style.display === 'none') this.markersEl.style.display = '';
    const v = this._v || (this._v = new THREE.Vector3());
    for (let i = 0; i < this.markers.length; i++) {
      const m = this.markers[i], el = this.markerEls[i]; if (!el) continue;
      v.set(m.x, m.y ?? 0.8, m.z).project(this.camera);
      const vis = v.z < 1 && Math.abs(v.x) < 1.04 && Math.abs(v.y) < 1.04;
      el.style.display = vis ? '' : 'none';
      if (!vis) continue;
      el.style.left = ((v.x * 0.5 + 0.5) * this.w).toFixed(1) + 'px';
      el.style.top = ((-v.y * 0.5 + 0.5) * this.h).toFixed(1) + 'px';
    }
  }

  // ───────────────────────────── frame ─────────────────────────────
  frame(dt) {
    const now = performance.now(); dt = Math.min(0.05, dt || 0.016);
    const o = this.orbit;
    // auto-rotate camera when idle in galaxy view
    if (this.view === 'galaxy' && !this.drag && this.app.prefs.autoRotate !== false && !this.app.modalOpen) { o.tyaw += dt * 0.028; }
    const l = this.limits();
    o.tpitch = clamp(o.tpitch, l.minPitch, l.maxPitch);
    // smoothing
    const k = this.drag ? 1 : 1 - Math.exp(-7 * dt);
    o.yaw = o.tyaw; o.pitch = o.tpitch;
    // distance smoothing only when not pinching
    if (!this.pinch) o.dist += (o.tdist - o.dist) * (1 - Math.exp(-6 * dt)); else o.dist = o.tdist;
    this._applyCamera();
    if (this.view === 'system' && this.system) {
      const sim = this.sim;
      if (sim.playing && !this.app.modalOpen) {
        const dir = sim.reverse ? -1 : 1;
        sim.time = clamp(sim.time + dir * dt * sim.speed * 0.04, -4.6, 7.5);
        sim.animT += dir * dt * sim.speed * 0.55; sim.era = eraFor(sim.time);
      }
      this._layoutSystem(sim.playing && !this.app.modalOpen ? dt : 0);
      if (this.sysSel && this.sysSel.userData.follow && this.sysSel.parent) {
        const fo = this.sysSel.userData.follow; this.sysSel.position.copy(fo.position); this.sysSel.rotation.x = -Math.PI / 2;
        this.sysSel.lookAt(this.camera.position); // billboard ring
      }
    } else if (this.view === 'sector' && this.sectorGroup) {
      if (this.sector.selRing?.visible) { const st = this.sector.pick.find(k => k.star.id === this.sector.selRing.userData.starId); if (st) this.sector.selRing.lookAt(this.camera.position); }
      this.sectorGroup.children.forEach(c => { if (c.userData.spin) c.rotation.z += dt * 0.6; if (c.userData.beam) c.rotation.y += dt * 2.2; });
      if (this.sectorPing) {
        const p = this.sectorPing; p.t += dt; const u = p.t / 1.9;
        p.mesh.scale.setScalar(1 + u * 16); p.mesh.material.opacity = Math.max(0, 0.8 * (1 - u));
        if (u >= 1) { this.sectorGroup.remove(p.mesh); p.mesh.geometry.dispose(); p.mesh.material.dispose(); this.sectorPing = null; }
      }
    }
    if (this.view === 'galaxy') {
      this.galaxyGroup.rotation.y += dt * 0.004;
      this._updateSecretEffect(dt);
      this._updateMarkers();
    }
    this.renderer.render(this.scene, this.camera);
  }
  _updateSecretEffect(dt) {
    if (!this._secretEffect) return;
    const e = this._secretEffect;
    e.t += dt;
    if (e.tier === 1) {
      const u = clamp(e.t / e.duration, 0, 1);
      if (this._galaxyCore) {
        const s = 56 * (1 + u * 0.42);
        this._galaxyCore.scale.set(s, s, 1);
        this._galaxyCore.material.opacity = 0.8 * (1 - u * 0.28);
      }
      if (this._galaxyCore2) {
        const s = 18 * (1 + u * 0.75);
        this._galaxyCore2.scale.set(s, s, 1);
        this._galaxyCore2.material.opacity = 0.85 * (1 - u * 0.45);
      }
      if (e.t > e.duration) {
        this._secretEffect = null;
        if (this._galaxyCore) { this._galaxyCore.scale.set(56, 56, 1); this._galaxyCore.material.opacity = 0.8; }
        if (this._galaxyCore2) { this._galaxyCore2.scale.set(18, 18, 1); this._galaxyCore2.material.opacity = 0.85; }
      }
    } else if (e.tier === 2) {
      const u = clamp(e.t / e.duration, 0, 1);
      const collapse = clamp(e.t / 2.0, 0, 1);
      if (this._galaxyCore) {
        const s = 56 * (1 - collapse * 0.88);
        this._galaxyCore.scale.set(s, s, 1);
        this._galaxyCore.material.opacity = 0.8 * (1 - collapse * 0.92);
      }
      if (this._galaxyCore2) {
        const s = 18 * (1 - collapse * 0.9);
        this._galaxyCore2.scale.set(s, s, 1);
        this._galaxyCore2.material.opacity = 0.85 * (1 - collapse * 0.9);
      }
      if (this.galaxyPoints) {
        if (e.t < 2.2) this.galaxyPoints.rotation.z += dt * (0.8 + collapse * 2.4);
        if (e.t >= 2.2 && e.t < 3.5) {
          this.galaxyPoints.scale.setScalar(Math.max(0.08, 1 - (e.t - 2.2) * 0.7));
        } else if (e.t >= 3.5) {
          const rebirth = clamp((e.t - 3.5) / 1.7, 0, 1);
          this.galaxyPoints.scale.setScalar(0.08 + rebirth * 0.92);
          if (this._galaxyCore) {
            const s = 56 * rebirth;
            this._galaxyCore.scale.set(s, s, 1); this._galaxyCore.material.opacity = rebirth;
          }
          if (this._galaxyCore2) {
            const s = 18 * rebirth;
            this._galaxyCore2.scale.set(s, s, 1); this._galaxyCore2.material.opacity = rebirth * 0.85;
          }
        }
      }
      if (u >= 1) {
        this._secretEffect = null;
        if (this.galaxyPoints) this.galaxyPoints.scale.set(1, 1, 1);
        if (this._galaxyCore) { this._galaxyCore.scale.set(56, 56, 1); this._galaxyCore.material.opacity = 0.8; }
        if (this._galaxyCore2) { this._galaxyCore2.scale.set(18, 18, 1); this._galaxyCore2.material.opacity = 0.85; }
      }
    }
  }

  _applyCamera() {
    const o = this.orbit; const sp = Math.sin(o.pitch), cp = Math.cos(o.pitch);
    this.camera.position.set(sp * Math.sin(o.yaw) * o.dist, cp * o.dist, sp * Math.cos(o.yaw) * o.dist);
    this.camera.lookAt(0, 0, 0);
    this.camera.updateMatrixWorld();
  }
}

export function eraFor(t) {
  if (t < -4) return 'Hadean Eon'; if (t < -2.4) return 'Archean Eon'; if (t < -0.6) return 'Paleozoic Dawn'; if (t < -0.05) return 'Prehistoric Past'; if (t <= 0.08) return 'Present Day';
  if (t < 1.5) return 'Near Future'; if (t < 4) return 'Stellar Age'; if (t < 6) return 'Red Giant Era'; return 'Deep Time';
}
