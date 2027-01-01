import * as THREE from 'three';
import { HeroRig } from './hero.js';
import { buildWorld } from './world.js';
import { buildForm } from './forms/index.js';
import { FORMS, FORM_BY_ID, WORLD, districtAt, fxColors, POWER_BY_ID, DEFAULT_HERO } from './data/index.js';
import { resolveSlot, computePassives } from './powerkit.js';

const { half: HALF } = WORLD;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const TAU = Math.PI * 2;

function glowTex() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const gr = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.85)'); gr.addColorStop(0.6, 'rgba(255,255,255,0.25)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gr; ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

export class Game {
  constructor(container, hooks = {}) {
    this.container = container; this.hooks = hooks;
    this.active = false;
    this.clock = new THREE.Clock();
    this.time = 0;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(this.renderer.domElement);
    this.canvas = this.renderer.domElement;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(58, container.clientWidth / Math.max(1, container.clientHeight), 0.05, 2400);
    this.world = buildWorld(this.scene, { time: 'golden' });

    // ── player state ──
    this.pos = new THREE.Vector3(-9, 0, 8);
    this.vel = new THREE.Vector3();
    this.yaw = 0.4; this.targetYaw = 0.4;
    this.onGround = true; this.flying = false; this.speedNow = 0;
    this.camYaw = 0.55; this.camPitch = 0.3; this.camDist = 6.5; this.camZoom = 1;
    this.camPos = new THREE.Vector3(); this.camLook = new THREE.Vector3();
    this.shake = 0; this.casting = 0; this.timeSinceCast = 9;

    this.maxHp = 100; this.hp = 100; this.maxEnergy = 100; this.energy = 100;
    this.shield = 0; this.shieldT = 0; this.invuln = 0; this.stealthT = 0; this.slowT = 0; this.speedBuff = 0; this.regenBonus = 0;
    this.passives = computePassives([]);
    this.score = 0; this.defeated = 0; this.level = 1;

    // ── hero & form ──
    this.heroConfig = { ...DEFAULT_HERO };
    this.loadout = [{ powerId: 'kinetic_barrage', stacks: 2, potency: 6 }, { powerId: 'flight', stacks: 1, potency: 5 }];
    this.selected = 0; this.cooldowns = [];
    this.formDef = null; this.formHandle = null; this.formScale = 1; this.height = 1.88; this.radius = 0.5;
    this.disguiseMax = 0; this.disguise = 0;
    this.rig = new HeroRig(this.heroConfig);
    this.scene.add(this.rig.group);
    this.shieldBubble = null; this._makeShieldBubble();

    // ── pools & fx ──
    this._initFx();
    this._initEnemies();
    this.enemies = []; this.enemyProjectiles = []; this.projectiles = [];
    this.effects = []; // beams, vortexes, echo groups
    this.spawnTimer = 5; this.district = districtAt(this.pos.x, this.pos.z); this._districtCheck = 0;

    // ── input ──
    this.keys = {};
    this.touch = { x: 0, y: 0, active: false };
    this._bindInput();
    this._applyLoadout();
    this._resize();
    window.addEventListener('resize', () => this._resize());
    this._loop = this._loop.bind(this);
    requestAnimationFrame(this._loop);
  }

  // ═══════════════════════════════════════════════════════════════════════════
  //  SETUP
  // ═══════════════════════════════════════════════════════════════════════════
  _resize() {
    const w = this.container.clientWidth || window.innerWidth, h = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = w / Math.max(1, h); this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  _makeShieldBubble() {
    const geo = new THREE.SphereGeometry(1, 24, 16);
    const mat = new THREE.MeshBasicMaterial({ color: '#4fd8ff', transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, wireframe: false });
    this.shieldBubble = new THREE.Mesh(geo, mat); this.shieldBubble.visible = false; this.scene.add(this.shieldBubble);
    const wire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.02, 1), new THREE.MeshBasicMaterial({ color: '#9ff0ff', transparent: true, opacity: 0.35, wireframe: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.shieldBubble.add(wire);
  }

  _initFx() {
    this.glowMap = glowTex();
    const spriteMat = () => new THREE.SpriteMaterial({ map: this.glowMap, color: '#ffffff', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    this.flashes = [];
    for (let i = 0; i < 22; i++) { const s = new THREE.Sprite(spriteMat()); s.visible = false; this.scene.add(s); this.flashes.push({ s, life: 0, max: 1, size: 1 }); }
    this.rings = [];
    const ringGeo = new THREE.RingGeometry(0.86, 1.0, 40);
    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0.8, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
      m.rotation.x = -Math.PI / 2; m.visible = false; this.scene.add(m);
      this.rings.push({ m, life: 0, max: 1, r0: 1, r1: 5, vertical: false });
    }
    this.sparkGeo = new THREE.OctahedronGeometry(0.17, 0);
    this.sparks = [];
    for (let i = 0; i < 110; i++) {
      const m = new THREE.Mesh(this.sparkGeo, new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
      m.visible = false; this.scene.add(m);
      this.sparks.push({ m, v: new THREE.Vector3(), life: 0, max: 1, grav: 12 });
    }
    this.beams = [];
    const beamGeo = new THREE.CylinderGeometry(1, 1, 1, 10, 1, true); beamGeo.rotateX(Math.PI / 2); beamGeo.translate(0, 0, -0.5);
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
      m.visible = false; this.scene.add(m); this.beams.push({ m, life: 0, max: 1 });
    }
    // projectile meshes
    const pGeo = new THREE.SphereGeometry(0.32, 12, 9);
    this.projPool = [];
    for (let i = 0; i < 48; i++) {
      const m = new THREE.Mesh(pGeo, new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
      m.visible = false; this.scene.add(m); this.projPool.push(m);
    }
    this.projActive = [];
    // lightning lines
    this.bolts = [];
    const lineGeo = new THREE.BufferGeometry(); lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(10 * 3), 3));
    for (let i = 0; i < 10; i++) {
      const l = new THREE.Line(lineGeo.clone(), new THREE.LineBasicMaterial({ color: '#fff', transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
      l.visible = false; l.frustumCulled = false; this.scene.add(l); this.bolts.push({ l, life: 0, max: 0.3 });
    }
  }

  _spawnFlash(pos, color, size, life = 0.3) {
    const f = this.flashes.find(x => x.life <= 0) || this.flashes[0];
    f.life = f.max = life; f.size = size; f.s.material.color.set(color); f.s.position.copy(pos); f.s.scale.setScalar(size); f.s.visible = true; f.s.material.opacity = 1;
  }
  _spawnRing(pos, color, r0, r1, life = 0.45, vertical = false, height = 0.3) {
    const r = this.rings.find(x => x.life <= 0) || this.rings[0];
    r.life = r.max = life; r.r0 = r0; r.r1 = r1; r.vertical = vertical;
    r.m.material.color.set(color); r.m.position.copy(pos); r.m.position.y += vertical ? 0 : height; r.m.visible = true;
    r.m.rotation.set(vertical ? 0 : -Math.PI / 2, 0, 0);
    r.m.scale.setScalar(r0);
  }
  _spawnSparks(pos, color, n = 10, speed = 9, size = 1, spread = 1) {
    for (let i = 0; i < n; i++) {
      const sp = this.sparks.find(x => x.life <= 0); if (!sp) return;
      const a = Math.random() * TAU, e = (Math.random() - 0.3) * 1.5;
      sp.v.set(Math.cos(a) * speed * (0.4 + Math.random() * 0.7), (0.4 + Math.random()) * speed * 0.8 + e, Math.sin(a) * speed * (0.4 + Math.random() * 0.7));
      sp.life = sp.max = 0.45 + Math.random() * 0.5; sp.grav = 14;
      sp.m.material.color.set(color); sp.m.position.copy(pos); sp.m.position.x += (Math.random() - 0.5) * spread; sp.m.position.z += (Math.random() - 0.5) * spread; sp.m.position.y += Math.random() * spread * 0.5;
      sp.m.scale.setScalar(size * (0.6 + Math.random() * 0.9)); sp.m.visible = true; sp.m.material.opacity = 1;
    }
  }
  _spawnBeam(from, to, color, width, life = 0.28) {
    const b = this.beams.find(x => x.life <= 0) || this.beams[0];
    b.life = b.max = life; b.m.position.copy(from);
    b.m.lookAt(to);
    const len = from.distanceTo(to);
    b.m.scale.set(width, width, len);
    b.m.material.color.set(color); b.m.material.opacity = 0.9; b.m.visible = true;
  }
  _spawnLightning(a, b, color) {
    const bo = this.bolts.find(x => x.life <= 0) || this.bolts[0];
    bo.life = bo.max = 0.28; bo.l.material.color.set(color); bo.l.visible = true;
    const arr = bo.l.geometry.attributes.position.array; const N = 10;
    for (let i = 0; i < N; i++) {
      const t = i / (N - 1);
      const w = Math.sin(t * Math.PI) * 1.6;
      arr[i * 3] = lerp(a.x, b.x, t) + (Math.random() - 0.5) * w;
      arr[i * 3 + 1] = lerp(a.y, b.y, t) + (Math.random() - 0.5) * w * 0.4;
      arr[i * 3 + 2] = lerp(a.z, b.z, t) + (Math.random() - 0.5) * w;
    }
    bo.l.geometry.attributes.position.needsUpdate = true;
  }
  _explode(pos, color, radius = 4, damage = 0, opts = {}) {
    this._spawnFlash(pos, '#ffffff', radius * 1.5, 0.22);
    this._spawnFlash(pos, color, radius * 2.4, 0.32);
    this._spawnRing(pos, color, radius * 0.25, radius, 0.42);
    this._spawnSparks(pos, color, 14, radius * 2.6, 1.15, radius * 0.3);
    this._spawnSparks(pos, '#ffffff', 5, radius * 1.8, 0.8, radius * 0.2);
    if (this.camDist < radius * 5) this.shake = Math.max(this.shake, clamp(radius * 0.14, 0.12, 1.1));
    this.world.scareCivilians(pos.x, pos.z, radius * 3);
    if (damage > 0) this._damageEnemies(pos, radius, damage, opts);
  }
  _updateFx(dt) {
    for (const f of this.flashes) {
      if (f.life <= 0) continue;
      f.life -= dt; const k = Math.max(0, f.life / f.max);
      f.s.scale.setScalar(f.size * (1.6 - k * 0.7)); f.s.material.opacity = k;
      if (f.life <= 0) f.s.visible = false;
    }
    for (const r of this.rings) {
      if (r.life <= 0) continue;
      r.life -= dt; const k = 1 - Math.max(0, r.life / r.max);
      const rad = lerp(r.r0, r.r1, 1 - (1 - k) * (1 - k));
      r.m.scale.setScalar(rad); r.m.material.opacity = 0.85 * (1 - k);
      if (r.life <= 0) r.m.visible = false;
    }
    for (const sp of this.sparks) {
      if (sp.life <= 0) continue;
      sp.life -= dt; sp.v.y -= sp.grav * dt; sp.m.position.addScaledVector(sp.v, dt);
      if (sp.m.position.y < 0.05) { sp.m.position.y = 0.05; sp.v.y *= -0.35; sp.v.x *= 0.6; sp.v.z *= 0.6; }
      sp.m.rotation.x += dt * 7; sp.m.rotation.y += dt * 5;
      sp.m.material.opacity = Math.max(0, sp.life / sp.max);
      if (sp.life <= 0) sp.m.visible = false;
    }
    for (const b of this.beams) {
      if (b.life <= 0) continue;
      b.life -= dt; const k = Math.max(0, b.life / b.max);
      b.m.material.opacity = k * 0.9; b.m.scale.x = b.m.scale.y = b.m.scale.x * (0.97 + 0.03);
      if (b.life <= 0) b.m.visible = false;
    }
    for (const bo of this.bolts) {
      if (bo.life <= 0) continue;
      bo.life -= dt; bo.l.material.opacity = Math.max(0, bo.life / bo.max);
      if (bo.life <= 0) bo.l.visible = false;
    }
  }

  // ═══════════════════════════════════════════════════════════════════════════
  //  ENEMY MODELS
  // ═══════════════════════════════════════════════════════════════════════════
  _initEnemies() {
    this.enemyMats = {
      dark: new THREE.MeshStandardMaterial({ color: '#232733', roughness: 0.45, metalness: 0.75 }),
      mid: new THREE.MeshStandardMaterial({ color: '#3b4254', roughness: 0.5, metalness: 0.6 }),
      red: new THREE.MeshStandardMaterial({ color: '#ff2d3d', emissive: '#ff2d3d', emissiveIntensity: 2.6, roughness: 0.3 }),
      purple: new THREE.MeshStandardMaterial({ color: '#7d3bff', roughness: 0.4, metalness: 0.5, emissive: '#5a1fd0', emissiveIntensity: 0.8 }),
      robe: new THREE.MeshStandardMaterial({ color: '#2a1a4a', roughness: 0.85, metalness: 0.1, emissive: '#3b156e', emissiveIntensity: 0.45, side: THREE.DoubleSide }),
      glowP: new THREE.MeshStandardMaterial({ color: '#ff5ad9', emissive: '#ff5ad9', emissiveIntensity: 2.8, roughness: 0.3 }),
    };
  }

  _buildEnemyModel(type) {
    const g = new THREE.Group(); const M = this.enemyMats;
    const add = (geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) => { const m = new THREE.Mesh(geo, mat); m.position.set(...pos); m.rotation.set(...rot); m.scale.set(...scale); m.castShadow = true; g.add(m); return m; };
    const parts = {};
    if (type === 'drone') {
      add(new THREE.SphereGeometry(0.75, 16, 12), M.dark, [0, 0.0, 0], [0, 0, 0], [1.15, 0.72, 1.15]);
      add(new THREE.SphereGeometry(0.42, 14, 10), M.red, [0, -0.05, 0.62], [0, 0, 0], [1, 0.62, 0.5]);
      add(new THREE.TorusGeometry(1.25, 0.09, 8, 28), M.mid, [0, 0.25, 0], [Math.PI / 2, 0, 0]);
      add(new THREE.TorusGeometry(0.9, 0.06, 6, 24), M.mid, [0, -0.1, 0], [Math.PI / 2, 0, 0]);
      // thrusters
      for (const [x, z] of [[-1.05, 0], [1.05, 0], [0, -1.05], [0, 1.05]]) { add(new THREE.CylinderGeometry(0.22, 0.3, 0.45, 10), M.mid, [x, -0.3, z]); add(new THREE.SphereGeometry(0.2, 8, 6), M.glowP, [x, -0.56, z], [0, 0, 0], [1, 0.5, 1]); }
      parts.rotor = add(new THREE.TorusGeometry(0.6, 0.05, 6, 20), M.red, [0, 0.62, 0], [Math.PI / 2, 0, 0], [1, 1, 1]);
      return { group: g, height: 2.2, hover: 2.6, radius: 1.2, parts };
    }
    if (type === 'brute') {
      add(new THREE.BoxGeometry(1.9, 1.7, 1.35), M.mid, [0, 2.15, 0]);
      add(new THREE.BoxGeometry(2.5, 0.85, 1.6), M.dark, [0, 2.85, 0]);
      add(new THREE.BoxGeometry(0.9, 0.55, 0.3), M.red, [0, 2.2, 0.7]);
      add(new THREE.BoxGeometry(0.95, 0.7, 0.95), M.dark, [0, 3.5, 0.1]);
      add(new THREE.BoxGeometry(0.62, 0.16, 0.2), M.red, [0, 3.55, 0.55]);
      for (const s of [-1, 1]) {
        add(new THREE.BoxGeometry(1.0, 0.9, 1.1), M.dark, [s * 1.65, 2.72, 0]);
        add(new THREE.BoxGeometry(0.55, 1.5, 0.55), M.mid, [s * 1.85, 1.75, 0.3], [0.35, 0, 0]);
        add(new THREE.BoxGeometry(0.8, 0.7, 0.9), M.dark, [s * 1.85, 0.95, 0.85]);
        parts['arm' + (s > 0 ? 'R' : 'L')] = g.children[g.children.length - 3];
        add(new THREE.BoxGeometry(0.62, 1.25, 0.7), M.mid, [s * 0.62, 0.75, 0]);
        add(new THREE.BoxGeometry(0.78, 0.45, 1.25), M.dark, [s * 0.62, 0.23, 0.2]);
      }
      return { group: g, height: 4.0, hover: 0, radius: 1.5, parts };
    }
    // cultist
    add(new THREE.ConeGeometry(1.0, 2.3, 12, 1, true), M.robe, [0, 1.15, 0]);
    add(new THREE.SphereGeometry(0.55, 14, 10), M.robe, [0, 2.35, 0], [0, 0, 0], [1, 1.05, 1]);
    add(new THREE.ConeGeometry(0.5, 0.85, 10, 1, true), M.robe, [0, 2.85, -0.05], [-0.15, 0, 0]);
    add(new THREE.SphereGeometry(0.42, 12, 9), new THREE.MeshBasicMaterial({ color: '#07030f' }), [0, 2.32, 0.15], [0, 0, 0], [0.9, 1, 0.7]);
    for (const s of [-1, 1]) add(new THREE.SphereGeometry(0.085, 8, 6), M.glowP, [s * 0.16, 2.36, 0.42], [0, 0, 0], [1.3, 0.7, 0.5]);
    parts.orbL = add(new THREE.SphereGeometry(0.22, 10, 8), M.glowP, [-0.72, 1.65, 0.5]);
    parts.orbR = add(new THREE.SphereGeometry(0.22, 10, 8), M.glowP, [0.72, 1.65, 0.5]);
    add(new THREE.TorusGeometry(0.72, 0.05, 6, 24), M.glowP, [0, 1.9, 0], [Math.PI / 2, 0, 0]);
    return { group: g, height: 3.2, hover: 0.55, radius: 0.9, parts };
  }

  spawnEnemy(type, atPos) {
    type = type || (Math.random() < 0.45 ? 'drone' : Math.random() < 0.55 ? 'cultist' : 'brute');
    const m = this._buildEnemyModel(type);
    const angle = Math.random() * TAU, dist = 24 + Math.random() * 18;
    const p = atPos ? atPos.clone() : new THREE.Vector3(this.pos.x + Math.cos(angle) * dist * (this.scale > 2 ? 0.5 : 1), 0, this.pos.z + Math.sin(angle) * dist * (this.scale > 2 ? 0.5 : 1));
    p.x = clamp(p.x, -HALF + 8, HALF - 8); p.z = clamp(p.z, -HALF + 8, HALF - 8); p.y = m.hover;
    m.group.position.copy(p); this.scene.add(m.group);
    const level = this.level;
    const base = { drone: 46, brute: 150, cultist: 68 }[type];
    const e = {
      type, group: m.group, parts: m.parts, pos: p, height: m.height, hover: m.hover, radius: m.radius,
      hp: base * (1 + (level - 1) * 0.35), maxHp: base * (1 + (level - 1) * 0.35), speed: { drone: 6.4, brute: 3.2, cultist: 4.4 }[type],
      attackCd: 1.2 + Math.random() * 1.8, attackRate: { drone: 1.9, brute: 1.5, cultist: 2.5 }[type],
      dmg: { drone: 7, brute: 15, cultist: 9 }[type] * (1 + (level - 1) * 0.2),
      pref: { drone: 15, brute: 2.8, cultist: 20 }[type],
      stun: 0, burn: 0, burnDps: 0, slow: 0, dead: false, ph: Math.random() * 6, hitFlash: 0, strafe: Math.random() < 0.5 ? 1 : -1, strafeT: 1 + Math.random() * 2,
      barBg: null, barFill: null, selected: false,
    };
    // hp bar sprites
    const bg = new THREE.Sprite(new THREE.SpriteMaterial({ color: '#12060a', transparent: true, opacity: 0.75, depthTest: false })); bg.scale.set(2.1, 0.16, 1); bg.renderOrder = 20; this.scene.add(bg);
    const fill = new THREE.Sprite(new THREE.SpriteMaterial({ color: type === 'brute' ? '#ff8a2a' : '#ff3d55', transparent: true, opacity: 0.95, depthTest: false })); fill.scale.set(2.0, 0.11, 1); fill.renderOrder = 21; this.scene.add(fill);
    e.barBg = bg; e.barFill = fill; e.barW = type === 'brute' ? 3.0 : 2.0;
    this.enemies.push(e);
    this._spawnRing(p, '#ff3d55', 0.5, 3.2, 0.5, false);
    return e;
  }

  spawnWave(n = 3) {
    n = Math.round(n);
    for (let i = 0; i < n; i++) this.spawnEnemy();
    this.hooks.onEvent?.('wave', { count: n });
  }

  spawnBoss() {
    const e = this.spawnEnemy('brute');
    e.maxHp = e.hp = 520 + this.level * 80; e.dmg *= 1.5; e.group.scale.setScalar(1.7); e.height *= 1.7; e.radius *= 1.6; e.barW = 5;
    this.hooks.onEvent?.('boss', { name: 'Titan Mech' });
  }

  _damageEnemies(center, radius, dmg, opts = {}) {
    let hits = 0;
    for (const e of this.enemies) {
      if (e.dead) continue;
      const dx = e.pos.x - center.x, dz = e.pos.z - center.z, dy = (e.pos.y + e.height * 0.5) - center.y;
      const rr = radius + e.radius;
      if (dx * dx + dz * dz < rr * rr && Math.abs(dy) < radius + e.height * 0.7) {
        this._hitEnemy(e, dmg, opts); hits++;
      }
    }
    return hits;
  }

  _hitEnemy(e, dmg, opts = {}) {
    if (e.dead) return;
    e.hp -= dmg; e.hitFlash = 0.18;
    if (opts.burn) { e.burn = Math.max(e.burn, opts.burn); e.burnDps = Math.max(e.burnDps, dmg * 0.16); }
    if (opts.slow) e.slow = Math.max(e.slow, opts.slow);
    if (opts.stun) e.stun = Math.max(e.stun, opts.stun);
    if (opts.knockback || opts.launch) {
      const dir = new THREE.Vector3(e.pos.x - (opts.origin?.x ?? this.pos.x), 0, e.pos.z - (opts.origin?.z ?? this.pos.z));
      if (dir.lengthSq() < 0.01) dir.set(Math.random() - 0.5, 0, Math.random() - 0.5);
      dir.normalize();
      e.kb = e.kb || new THREE.Vector3(); e.kb.addScaledVector(dir, (opts.knockback || 0) * 0.6);
      e.kb.y += (opts.launch || 0) * 0.45;
    }
    if (opts.lifesteal && opts.lifesteal > 0) { this.hp = Math.min(this.maxHp, this.hp + dmg * opts.lifesteal); }
    if (e.hp <= 0) this._killEnemy(e);
  }

  _killEnemy(e) {
    if (e.dead) return; e.dead = true;
    const c = e.type === 'cultist' ? '#b46bff' : '#ff5a3a';
    this._explode(new THREE.Vector3(e.pos.x, e.pos.y + e.height * 0.45, e.pos.z), c, e.type === 'brute' ? 5.5 : 3.2, 0);
    this._spawnSparks(new THREE.Vector3(e.pos.x, e.pos.y + e.height * 0.5, e.pos.z), '#2b2f3a', 8, 8, 1.4, 1.2);
    this.scene.remove(e.group, e.barBg, e.barFill); e.barBg.material.dispose(); e.barFill.material.dispose();
    this.score += e.type === 'brute' ? 250 : 100; this.defeated++;
    if (this.defeated % 6 === 0) { this.level++; this.hooks.onEvent?.('level', { level: this.level }); }
    this.hooks.onEvent?.('defeat', { type: e.type, score: this.score });
  }

  _updateEnemies(dtIn, t) {
    const dt = dtIn * (this.slowT > 0 ? 0.3 : 1);
    const targetable = this.stealthT <= 0 && this.disguise <= 0;
    for (const e of this.enemies) {
      if (e.dead) continue;
      const dx = this.pos.x - e.pos.x, dz = this.pos.z - e.pos.z; const dist = Math.hypot(dx, dz) || 0.001;
      e.attackCd -= dt; e.hitFlash = Math.max(0, e.hitFlash - dt); e.slow = Math.max(0, e.slow - dt);
      if (e.burn > 0) { e.burn -= dt; e.hp -= e.burnDps * dt * (e.slow > 0 ? 0.5 : 1); if (Math.random() < dt * 9) this._spawnSparks(new THREE.Vector3(e.pos.x, e.pos.y + e.height * 0.5, e.pos.z), '#ff8a2a', 1, 3, 0.7, 0.8); if (e.hp <= 0) { this._killEnemy(e); continue; } }
      if (e.stun > 0) { e.stun -= dt; e.pos.y = e.hover + Math.sin(t * 2 + e.ph) * 0.15; this._syncEnemy(e, t, 0); continue; }
      if (e.kb) {
        e.pos.addScaledVector(e.kb, dt); e.kb.y -= 26 * dt; e.pos.y += e.kb.y * dt;
        if (e.pos.y < e.hover) { e.pos.y = e.hover; e.kb.y = 0; }
        e.kb.multiplyScalar(Math.max(0, 1 - dt * 4)); if (e.kb.lengthSq() < 0.05) e.kb = null;
      }
      let mx = 0, mz = 0, moving = 0;
      if (targetable) {
        const sp = e.speed * (e.slow > 0 ? 0.35 : 1) * (this.scale > 3 ? 1.15 : 1);
        e.strafeT -= dt; if (e.strafeT <= 0) { e.strafe = -e.strafe; e.strafeT = 1.5 + Math.random() * 2.5; }
        if (dist > e.pref) { mx = (dx / dist) * sp; mz = (dz / dist) * sp; moving = 1; }
        else if (e.type !== 'brute') { mx = (-dz / dist) * sp * 0.45 * e.strafe; mz = (dx / dist) * sp * 0.45 * e.strafe; moving = 1; if (dist < e.pref * 0.55) { mx -= (dx / dist) * sp * 0.6; mz -= (dz / dist) * sp * 0.6; } }
        // attack
        if (e.attackCd <= 0 && dist < e.pref * 1.35 + 4) {
          e.attackCd = e.attackRate * (0.8 + Math.random() * 0.5);
          if (e.type === 'brute') {
            if (dist < 4.2 + this.radius) { this._damagePlayer(e.dmg, new THREE.Vector3(e.pos.x, e.pos.y + 1, e.pos.z)); this._spawnRing(new THREE.Vector3((e.pos.x + this.pos.x) / 2, 0, (e.pos.z + this.pos.z) / 2), '#ff8a2a', 0.5, 4, 0.35); }
          } else {
            const from = new THREE.Vector3(e.pos.x, e.pos.y + e.height * 0.6, e.pos.z);
            const to = new THREE.Vector3(this.pos.x, this.pos.y + this.height * 0.55, this.pos.z);
            this._fireEnemyProjectile(from, to, e.type === 'cultist' ? '#c26bff' : '#ff4a3a', 17 + this.level, e.dmg);
            this._spawnFlash(from, e.type === 'cultist' ? '#c26bff' : '#ff4a3a', 1.6, 0.2);
          }
        }
      } else {
        // idle wander
        e.strafeT -= dt; if (e.strafeT <= 0) { e.strafe = -e.strafe; e.strafeT = 2 + Math.random() * 3; }
        mx = Math.cos(t * 0.3 + e.ph) * e.speed * 0.18; mz = Math.sin(t * 0.27 + e.ph) * e.speed * 0.18; moving = 0.3;
      }
      // separation from other enemies
      for (const o of this.enemies) { if (o === e || o.dead) continue; const ox = e.pos.x - o.pos.x, oz = e.pos.z - o.pos.z, od = Math.hypot(ox, oz); if (od > 0.01 && od < e.radius + o.radius) { mx += (ox / od) * 6; mz += (oz / od) * 6; } }
      // avoid river? enemies hover, fine. Avoid player overlap unless brute
      e.pos.x = clamp(e.pos.x + mx * dt, -HALF + 4, HALF - 4); e.pos.z = clamp(e.pos.z + mz * dt, -HALF + 4, HALF - 4);
      if (e.type === 'brute') e.pos.y = 0;
      else {
        const desired = e.hover + Math.sin(t * 2 + e.ph) * 0.22 + (this.scale > 3 ? 2.5 : 0);
        e.pos.y += (desired - e.pos.y) * Math.min(1, dt * 2.5);
      }
      e.moving = moving;
      this._syncEnemy(e, t, dt);
    }
    // remove dead
    if (this.enemies.some(e => e.dead)) this.enemies = this.enemies.filter(e => !e.dead);
    // enemy projectiles
    for (let i = this.enemyProjectiles.length - 1; i >= 0; i--) {
      const p = this.enemyProjectiles[i]; p.life -= dtIn;
      p.mesh.position.addScaledVector(p.vel, dt);
      if (p.homing && this.stealthT <= 0) { const to = new THREE.Vector3(this.pos.x, this.pos.y + this.height * 0.5, this.pos.z).sub(p.mesh.position).normalize(); p.vel.lerp(to.multiplyScalar(p.vel.length()), Math.min(1, dt * 1.4)); }
      const dp = p.mesh.position.distanceTo(new THREE.Vector3(this.pos.x, this.pos.y + this.height * 0.5, this.pos.z));
      if (dp < 0.7 + Math.min(2.5, this.radius) || p.life <= 0 || p.mesh.position.y < 0.05) {
        if (dp < 0.7 + Math.min(2.5, this.radius) && p.life > 0 && this.disguise <= 0) this._damagePlayer(p.dmg, p.mesh.position);
        this._spawnFlash(p.mesh.position, p.color, 2.2, 0.22); this._spawnSparks(p.mesh.position, p.color, 5, 5, 0.8, 0.4); this._releaseProj(p.mesh);
        this.enemyProjectiles.splice(i, 1);
      }
    }
  }

  _syncEnemy(e, t, dt) {
    const g = e.group;
    let lookYaw = Math.atan2(this.pos.x - e.pos.x, this.pos.z - e.pos.z);
    g.position.copy(e.pos);
    if (e.type === 'brute') {
      const targetY = lookYaw; g.rotation.y += ((targetY - g.rotation.y + Math.PI * 3) % TAU - Math.PI) * Math.min(1, dt * 5);
      const ph = t * 6 + e.ph; const moving = e.moving && e.moving > 0.5;
      g.position.y = moving ? Math.abs(Math.sin(ph)) * 0.12 : 0;
      g.rotation.z = moving ? Math.sin(ph) * 0.04 : 0;
      const swing = moving ? Math.sin(ph) * 0.5 : Math.sin(t * 2 + e.ph) * 0.08;
      if (e.parts.armL) e.parts.armL.rotation.x = swing; if (e.parts.armR) e.parts.armR.rotation.x = -swing;
    } else {
      g.rotation.y = lookYaw + Math.sin(t * 1.2 + e.ph) * 0.2;
      if (e.type === 'drone') {
        g.rotation.z = Math.sin(t * 2 + e.ph) * 0.08; g.rotation.x = 0.12;
        if (e.parts.rotor) e.parts.rotor.rotation.z = t * 9;
      } else {
        g.position.y += Math.sin(t * 1.8 + e.ph) * 0.12;
        if (e.parts.orbL) e.parts.orbL.position.y = 1.65 + Math.sin(t * 3 + e.ph) * 0.14;
        if (e.parts.orbR) e.parts.orbR.position.y = 1.65 + Math.cos(t * 3 + e.ph) * 0.14;
      }
    }
    // hit flash
    if (e.hitFlash > 0) g.scale.setScalar(1 + e.hitFlash * 0.9); else g.scale.setScalar(e.scale || (e.group.userData.baseScale || 1));
    const c = Math.cos(g.rotation.y), s = Math.sin(g.rotation.y);
    const topY = e.pos.y + e.height + 0.7;
    e.barBg.position.set(e.pos.x, topY, e.pos.z); e.barBg.scale.set(e.barW * 1.05, 0.2, 1);
    const frac = clamp(e.hp / e.maxHp, 0, 1);
    e.barFill.position.set(e.pos.x - (e.barW * (1 - frac)) / 2, topY, e.pos.z); e.barFill.scale.set(Math.max(0.02, e.barW * frac), 0.13, 1);
    void c; void s;
  }

  _fireEnemyProjectile(from, to, color, speed, dmg) {
    const mesh = this._acquireProj(); if (!mesh) return;
    mesh.material.color.set(color); mesh.position.copy(from); mesh.scale.setScalar(1.1); mesh.visible = true;
    const vel = to.clone().sub(from).normalize().multiplyScalar(speed);
    this.enemyProjectiles.push({ mesh, vel, life: 4.5, dmg, color, homing: Math.random() < 0.25 });
  }

  _acquireProj() {
    for (const m of this.projPool) if (!m.visible) return m;
    return null;
  }
  _releaseProj(mesh) { mesh.visible = false; }

  // ═══════════════════════════════════════════════════════════════════════════
  //  PLAYER
  // ═══════════════════════════════════════════════════════════════════════════
  _damagePlayer(dmg, fromPos) {
    if (this.invuln > 0 || this.stealthT > 0) return;
    const arm = 1 - Math.min(0.65, this.passives.armor || 0);
    dmg *= arm;
    if (this.shield > 0) { const abs = Math.min(this.shield, dmg); this.shield -= abs; dmg -= abs; this._spawnFlash(new THREE.Vector3(this.pos.x, this.pos.y + this.height * 0.6, this.pos.z), '#5fd8ff', 3, 0.25); }
    if (dmg > 0) { this.hp -= dmg; this.shake = Math.max(this.shake, 0.35); this.hooks.onEvent?.('hurt', { dmg }); }
    if (this.hp <= 0) this._defeatPlayer();
    void fromPos;
  }

  _defeatPlayer() {
    this._explode(new THREE.Vector3(this.pos.x, this.pos.y + this.height * 0.5, this.pos.z), '#38d8ff', Math.max(3, this.height * 0.8), 0);
    this.hp = this.maxHp; this.energy = this.maxEnergy; this.invuln = 2.5; this.shield = 0;
    this.pos.set(-9, 0, 8); this.vel.set(0, 0, 0); this.flying = false; this.enemyProjectiles.forEach(p => this._releaseProj(p.mesh)); this.enemyProjectiles = [];
    this.hooks.onEvent?.('respawn', {});
  }

  _applyLoadout() {
    this.passives = computePassives(this.loadout);
    this.maxHp = Math.round(100 + (this.passives.hp || 0));
    this.hp = Math.min(this.hp, this.maxHp);
    this.cooldowns = this.loadout.map(() => 0);
    if (this.selected >= this.loadout.length) this.selected = 0;
  }

  applyHero(config, loadout) {
    const changed = JSON.stringify(config) !== JSON.stringify(this.heroConfig);
    this.heroConfig = { ...config };
    if (changed || !this.rig) this.rig.setConfig(this.heroConfig);
    if (loadout) { this.loadout = loadout.map(e => ({ ...e })); this._applyLoadout(); }
    if (this.formDef) this._refreshGiantHeight();
  }

  _refreshGiantHeight() {
    const baseH = (this.heroConfig.height || 1.88) * 1.05;
    if (this.formDef && this.formDef.builder === 'giant') { this.height = baseH * this.formScale; this.radius = 0.5 * this.formScale; }
    else if (!this.formDef) { this.height = baseH; this.radius = 0.5; }
  }

  get scale() { return this.formScale; }

  setForm(formId, customDef = null) {
    // clear old
    if (this.formHandle) { this.scene.remove(this.formHandle.group); this.formHandle.dispose(); this.formHandle = null; }
    if (!formId) {
      this.formDef = null; this.formScale = 1; this.rig.group.visible = true; this.rig.group.scale.setScalar(1);
      this._refreshGiantHeight(); this.disguise = 0; this.disguiseMax = 0;
      this._spawnRing(new THREE.Vector3(this.pos.x, this.pos.y, this.pos.z), '#38d8ff', 0.4, 3.2, 0.4);
      this._spawnFlash(new THREE.Vector3(this.pos.x, this.pos.y + 1, this.pos.z), '#38d8ff', 3, 0.3);
      this.hooks.onFormChange?.(null);
      return;
    }
    const def = customDef || FORM_BY_ID[formId]; if (!def) return;
    this.formDef = def; this.formScale = def.scale || 1;
    this.disguiseMax = def.disguise || 0; this.disguise = this.disguiseMax;
    const baseH = (this.heroConfig.height || 1.88) * 1.05;
    if (def.builder === 'giant') {
      this.rig.group.visible = true; this.rig.group.scale.setScalar(this.formScale);
      this.height = baseH * this.formScale; this.radius = 0.5 * this.formScale;
    } else {
      this.rig.group.visible = false;
      const h = buildForm(def); this.formHandle = h; h.group.scale.setScalar(this.formScale); h.group.position.copy(this.pos); this.scene.add(h.group);
      this.height = (h.height || 1.9) * this.formScale; this.radius = Math.max(0.12, (h.radius || 0.8) * this.formScale * 0.7);
    }
    // pop fx
    const col = def.palette?.[2] || '#7c5cff';
    const p = new THREE.Vector3(this.pos.x, this.pos.y + Math.min(this.height * 0.4, 2), this.pos.z);
    this._spawnRing(p, col, Math.max(0.3, this.height * 0.12), Math.max(3, this.height * 1.15), 0.55);
    this._spawnFlash(p, col, Math.max(2.5, this.height * 1.3), 0.38);
    this._spawnSparks(p, col, 12, Math.max(5, this.height * 1.6), 1, Math.max(0.5, this.height * 0.3));
    if (this.formScale > 3) this.shake = 0.8;
    this.flying = !!def.flight && !this.onGround ? this.flying : this.flying;
    this.hooks.onFormChange?.(def);
  }

  setFormCustom(customForm) {
    // custom forms are stored as form-like defs with id 'custom_*'
    this.setForm(null);
    this.setForm(customForm.id, customForm);
    this.hooks.onFormChange?.(customForm);
  }

  get canFly() { return this.passives.flight || !!(this.formDef && this.formDef.flight) || this.formDef?.builder === 'giant'; }

  _updatePlayer(dt, t) {
    // cooldowns & status
    for (let i = 0; i < this.cooldowns.length; i++) this.cooldowns[i] = Math.max(0, this.cooldowns[i] - dt);
    this.invuln = Math.max(0, this.invuln - dt); this.stealthT = Math.max(0, this.stealthT - dt); this.slowT = Math.max(0, this.slowT - dt);
    this.speedBuff = Math.max(0, this.speedBuff - dt); this.shieldT = Math.max(0, this.shieldT - dt); this.casting = Math.max(0, this.casting - dt);
    this.timeSinceCast += dt;
    if (this.shieldT <= 0) this.shield = 0;
    this.energy = Math.min(this.maxEnergy, this.energy + (11 + (this.passives.regen || 0) * 6) * dt * (this.timeSinceCast > 1.2 ? 1 : 0.55));
    if (this.passives.regen) this.hp = Math.min(this.maxHp, this.hp + this.passives.regen * 0.55 * dt);
    // disguise decays when moving or casting
    if (this.disguiseMax > 0) {
      const moving = this.speedNow > 0.4;
      this.disguise = Math.max(0, this.disguise - dt * (moving ? 0.55 : 0.04) - (this.timeSinceCast < 0.4 ? dt * 3 : 0));
    }
    // input vector
    let ix = (this.keys.KeyD ? 1 : 0) - (this.keys.KeyA ? 1 : 0) + this.touch.x;
    let iy = (this.keys.KeyW ? 1 : 0) - (this.keys.KeyS ? 1 : 0) + this.touch.y;
    const il = Math.hypot(ix, iy); if (il > 1) { ix /= il; iy /= il; }
    const fx = -Math.sin(this.camYaw), fz = -Math.cos(this.camYaw);
    const rx = -fz, rz = fx;
    let mx = fx * iy + rx * ix, mz = fz * iy + rz * ix;
    const mlen = Math.hypot(mx, mz);
    const sprint = this.keys.ShiftLeft || this.keys.ShiftRight;
    const def = this.formDef;
    const fSpeed = def?.speed ?? 1;
    const scaleMove = clamp(Math.pow(this.formScale, 0.6), 0.18, 4.6);
    let sp = 7.2 * (1 + (this.passives.speed || 0)) * fSpeed * scaleMove;
    if (sprint) sp *= 1.55;
    if (this.speedBuff > 0) sp *= 1.35;
    if (this.flying) sp *= 1.45;
    if (this.disguiseMax > 0 && this.disguise > 0) sp *= 0.62;
    const targetVx = mx * sp * Math.min(1, mlen || 0), targetVz = mz * sp * Math.min(1, mlen || 0);
    const accel = this.onGround || this.flying ? 12 : 5;
    this.vel.x += (targetVx - this.vel.x) * Math.min(1, dt * accel);
    this.vel.z += (targetVz - this.vel.z) * Math.min(1, dt * accel);
    if (mlen > 0.1) this.targetYaw = Math.atan2(mx, mz);
    let dy = ((this.targetYaw - this.yaw + Math.PI * 3) % TAU) - Math.PI;
    this.yaw += dy * Math.min(1, dt * (this.formScale > 3 ? 6 : 11));

    // vertical
    const jumpHeld = this.keys.Space || this.touch.jump;
    const downHeld = this.keys.KeyC || this.keys.ControlLeft || this.touch.down;
    if (this.flying) {
      const ascend = (jumpHeld ? 1 : 0) - (downHeld ? 1 : 0);
      const fv = 9 * clamp(Math.pow(this.formScale, 0.45), 0.35, 3.4) * (sprint ? 1.5 : 1);
      this.vel.y += (ascend * fv - this.vel.y) * Math.min(1, dt * 4);
      this.pos.y += this.vel.y * dt;
      const minY = this.formScale > 3 ? 0 : 0.02;
      if (this.pos.y <= minY) { this.pos.y = minY; if (downHeld || ascend <= 0) { this.flying = false; this.onGround = true; this.vel.y = 0; } }
    } else {
      this.vel.y -= 27 * dt;
      if (this.keys.Space && !this._jumpLatch) {
        this._jumpLatch = true;
        if (this.onGround) { this.vel.y = 10.5 * (1 + (this.passives.jump || 0) * 0.5) * clamp(Math.pow(this.formScale, 0.42), 0.5, 2.6); this.onGround = false; this._airJumps = 1; }
        else if (this._airJumps > 0) { this._airJumps--; this.vel.y = 9.6 * (1 + (this.passives.jump || 0) * 0.5) * clamp(Math.pow(this.formScale, 0.42), 0.5, 2.6); this._spawnRing(new THREE.Vector3(this.pos.x, this.pos.y, this.pos.z), '#9fe8ff', 0.4, 2.2, 0.3); }
      }
      if (!this.keys.Space) this._jumpLatch = false;
      // hold jump in air to start flying
      if (this.canFly && jumpHeld && !this.onGround && this.vel.y < 1.5 && this._airJumps < 1) { this.flying = true; this.vel.y = 3; this._spawnRing(new THREE.Vector3(this.pos.x, this.pos.y, this.pos.z), '#ffd15c', 0.5, 3.2, 0.35); }
      this.pos.y += this.vel.y * dt;
      if (this.pos.y <= 0) {
        const impact = -this.vel.y;
        this.pos.y = 0; if (!this.onGround && impact > 12 && this.formScale > 1.5) this._footstep(impact);
        this.vel.y = 0; this.onGround = true;
      } else if (this.pos.y > 0.05) this.onGround = false;
    }
    // move horizontal
    const prevX = this.pos.x, prevZ = this.pos.z;
    this.pos.x += this.vel.x * dt; this.pos.z += this.vel.z * dt;
    this.pos.x = clamp(this.pos.x, -HALF + 6, HALF - 6); this.pos.z = clamp(this.pos.z, -HALF + 6, HALF - 6);
    // collisions (small & medium forms only)
    if (this.formScale < 2.4) {
      const r = Math.min(1.2, Math.max(0.32, this.radius + 0.15));
      for (const c of this.world.colliders) {
        if (this.pos.y > c.top - 0.2) continue;
        const dx = this.pos.x - c.x, dz = this.pos.z - c.z;
        const ox = c.hw + r - Math.abs(dx), oz = c.hd + r - Math.abs(dz);
        if (ox > 0 && oz > 0) {
          if (ox < oz) this.pos.x += Math.sign(dx || 1) * ox; else this.pos.z += Math.sign(dz || 1) * oz;
        }
      }
    }
    this.speedNow = Math.hypot(this.pos.x - prevX, this.pos.z - prevZ) / Math.max(dt, 0.0001);
    const strideDist = Math.hypot(this.pos.x - prevX, this.pos.z - prevZ);
    if (this.formScale > 2 && strideDist > 0.2) { this._stepAcc = (this._stepAcc || 0) + strideDist; const stepLen = 1.4 * this.formScale; if (this._stepAcc > stepLen) { this._stepAcc = 0; this._footstep(8); } }

    // transform models
    if (this.rig.group.visible) {
      this.rig.group.position.copy(this.pos); this.rig.group.rotation.y = this.yaw;
      const mode = this.flying ? 'fly' : this.onGround ? (this.speedNow > 0.6 ? 'run' : 'idle') : 'idle';
      this.rig.update(dt, t, { mode, speed: this.speedNow });
    }
    if (this.formHandle) {
      const g = this.formHandle.group; g.position.copy(this.pos); g.rotation.y = this.yaw;
      const mode = this.flying ? 'fly' : this.onGround ? (this.speedNow > 0.6 ? 'run' : 'idle') : 'idle';
      this.formHandle.update(dt, t, { speed: this.speedNow, mode, casting: this.casting > 0, grounded: this.onGround });
    }
    // shield bubble
    const sb = this.shieldBubble;
    if (this.shield > 0 && this.shieldT > 0) {
      sb.visible = true; const rr = Math.max(1.0, this.height * 0.72);
      sb.position.set(this.pos.x, this.pos.y + this.height * 0.5, this.pos.z); sb.scale.setScalar(rr);
      sb.material.opacity = 0.14 + 0.06 * Math.sin(t * 5); sb.rotation.y = t * 0.4;
    } else sb.visible = false;

    // district check
    this._districtCheck -= dt;
    if (this._districtCheck <= 0) {
      this._districtCheck = 0.4; const d = districtAt(this.pos.x, this.pos.z);
      if (d !== this.district) { this.district = d; this.hooks.onEvent?.('district', { name: d }); }
    }
  }

  _footstep(force = 8) {
    const s = this.formScale;
    const radius = clamp(2.2 * s, 3, 26);
    const col = this.formDef?.palette?.[2] || '#ffd9a0';
    this._spawnRing(this.pos, col, radius * 0.15, radius, 0.5, false);
    this._spawnSparks(new THREE.Vector3(this.pos.x, 0.2, this.pos.z), '#c9c2b2', Math.round(clamp(s * 2, 4, 16)), 4 + s, 1.3, radius * 0.25);
    this.shake = Math.max(this.shake, clamp(s * 0.12, 0.1, 1.2));
    this.world.scareCivilians(this.pos.x, this.pos.z, radius * 1.5);
    const dmg = (10 + s * 7) * (force / 8);
    this._damageEnemies(new THREE.Vector3(this.pos.x, 0.5, this.pos.z), radius, dmg, { knockback: 8 + s * 2, launch: 4 + s, origin: this.pos });
  }

  _updateCamera(dt) {
    const h = Math.max(0.12, this.height);
    const baseDist = clamp(2.4 + h * 2.15, 0.85, 160);
    const wantDist = baseDist * this.camZoom;
    this.camDist += (wantDist - this.camDist) * Math.min(1, dt * 4);
    const pitch = clamp(this.camPitch, -0.25, 1.25);
    const target = new THREE.Vector3(this.pos.x, this.pos.y + h * 0.62 + Math.min(1.2, h * 0.12), this.pos.z);
    const cd = this.camDist;
    const desired = new THREE.Vector3(
      target.x + Math.sin(this.camYaw) * Math.cos(pitch) * cd,
      target.y + Math.sin(pitch) * cd,
      target.z + Math.cos(this.camYaw) * Math.cos(pitch) * cd
    );
    const minY = Math.max(0.12, h * 0.12 + 0.08);
    if (desired.y < minY) desired.y = minY;
    if (this.camPos.lengthSq() === 0) this.camPos.copy(desired);
    this.camPos.lerp(desired, Math.min(1, dt * 9));
    this.camLook.lerp(target, Math.min(1, dt * 14));
    this.camera.position.copy(this.camPos);
    if (this.shake > 0.001) {
      const k = this.shake * Math.min(1.2, h * 0.25);
      this.camera.position.x += (Math.random() - 0.5) * k; this.camera.position.y += (Math.random() - 0.5) * k; this.camera.position.z += (Math.random() - 0.5) * k;
      this.shake = Math.max(0, this.shake - dt * 2.6);
    }
    this.camera.lookAt(this.camLook);
    const n = this.camera.near; void n;
  }

  aimVectors() {
    const dir = new THREE.Vector3(); this.camera.getWorldDirection(dir);
    const fwd = dir.clone(); fwd.y = 0; if (fwd.lengthSq() < 0.001) fwd.set(-Math.sin(this.camYaw), 0, -Math.cos(this.camYaw)); fwd.normalize();
    const hand = new THREE.Vector3(this.pos.x + fwd.x * Math.min(1.2, this.radius * 2), this.pos.y + this.height * 0.68, this.pos.z + fwd.z * Math.min(1.2, this.radius * 2));
    const aimDir = dir.clone();
    const minY = this.onGround ? -0.02 : -0.6, maxY = 0.55;
    aimDir.y = clamp(aimDir.y, minY, maxY); aimDir.normalize();
    // aim point: intersect with ground or 28m ahead
    const reach = clamp(30 * Math.pow(this.formScale, 0.5), 8, 90);
    let aimPoint;
    if (aimDir.y < -0.02) { const tt = (0.6 - hand.y) / aimDir.y; aimPoint = hand.clone().addScaledVector(aimDir, clamp(tt, 4, reach)); }
    else aimPoint = hand.clone().addScaledVector(aimDir, reach * 0.75);
    const flat = new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw)); // facing
    return { dir, fwd, hand, aimDir, aimPoint, facing: flat, camDir: dir };
  }

  // ═══════════════════════════════════════════════════════════════════════════
  //  POWERS
  // ═══════════════════════════════════════════════════════════════════════════
  castPower(slot = this.selected) {
    const entry = this.loadout[slot]; if (!entry) return false;
    const resolved = resolveSlot(entry, this.passives); if (!resolved) return false;
    if ((this.cooldowns[slot] || 0) > 0.001) return false;
    if (this.energy < resolved.cost) { this.hooks.onEvent?.('noenergy', {}); return false; }
    const a = this.aimVectors();
    const pal = fxColors(resolved.fx);
    this.fxPal = pal;
    if (this.rig.group.visible) this.rig.triggerCast();
    this.casting = 0.35; this.timeSinceCast = 0; this.selected = slot;
    this.cooldowns[slot] = resolved.cd; this.energy -= resolved.cost;
    const r = resolved;
    const scale = clamp(Math.pow(this.formScale, 0.35), 0.6, 3.2);
    const origin = a.hand;
    const color = pal.main;
    const originEnemyBoost = 1;
    switch (r.kind) {
      case 'projectile': this._castProjectile(r, a, origin, pal, 1, scale); break;
      case 'rapid': this._castRapid(r, a, origin, pal, scale); break;
      case 'beam': this._castBeam(r, a, origin, pal, scale); break;
      case 'nova': this._castNova(r, a, origin, pal, scale); break;
      case 'dash': this._castDash(r, a, origin, pal, scale); break;
      case 'lift': this._castLift(r, a, origin, pal, scale); break;
      case 'storm': this._castStorm(r, a, origin, pal, scale); break;
      case 'vortex': this._castVortex(r, a, origin, pal, scale); break;
      case 'stun': this._castStun(r, a, origin, pal, scale); break;
      case 'shield': this._castShield(r, origin, pal); break;
      case 'heal': this._castHeal(r, origin, pal); break;
      case 'summon': this._castSummon(r, origin, pal, scale); break;
      case 'slow': this._castSlow(r, origin, pal, scale); break;
      case 'stealth': this._castStealth(r, origin, pal); break;
      case 'tech': this._castStun(r, a, origin, pal, scale, true); break;
      case 'flight': {
        this.flying = true; this.vel.y = Math.max(this.vel.y, (r.params.launch || 14) * clamp(this.formScale, 0.3, 1.6));
        this._spawnRing(new THREE.Vector3(this.pos.x, this.pos.y, this.pos.z), color, 0.4, 4, 0.4); this._spawnSparks(new THREE.Vector3(this.pos.x, this.pos.y + 0.3, this.pos.z), color, 12, 12, 1.1, 0.6);
        break;
      }
      default: this._castProjectile(r, a, origin, pal, 1, scale);
    }
    if (r.params.aegis) { this.shield = Math.max(this.shield, r.params.aegis * (1 + (this.passives.shield || 0))); this.shieldT = Math.max(this.shieldT, 8); }
    void originEnemyBoost;
    this.hooks.onEvent?.('cast', { name: r.def.name, icon: r.def.icon, slot });
    return true;
  }

  _projCount(params, mult = 1) { return Math.max(1, Math.round((params.count || 1) * mult)); }
  _castProjectile(r, a, origin, pal, mult, scale) {
    const n = this._projCount(r.params, mult);
    const speed = (r.params.speed || 38) * (1 + (this.formScale - 1) * 0.02);
    for (let i = 0; i < n; i++) {
      const mesh = this._acquireProj(); if (!mesh) break;
      const spread = n > 1 ? (i - (n - 1) / 2) * 0.1 : 0;
      const dir = a.aimDir.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), spread);
      const p = origin.clone().addScaledVector(dir, 0.8 + (i % 2) * 0.2);
      const radius = (r.params.radius || 1.8) * Math.max(0.8, Math.min(2.6, scale));
      mesh.material.color.set(r.params.pierce ? pal.hot : pal.main); mesh.position.copy(p); mesh.scale.setScalar(Math.max(0.35, radius * 0.72)); mesh.visible = true;
      this.projectiles.push({ mesh, pos: p, vel: dir.multiplyScalar(speed), life: 2.6, r, pal, radius, pierce: r.params.pierce || 0, homing: r.params.homing || 0, speed, hitSet: new Set(), color: pal.main });
    }
    this._spawnFlash(origin.clone().addScaledVector(a.aimDir, 0.9), pal.main, 2.6 * Math.min(2, scale), 0.2);
    this.shake = Math.max(this.shake, 0.18);
  }
  _castRapid(r, a, origin, pal, scale) {
    const n = this._projCount(r.params, 1);
    const speed = r.params.speed || 48;
    for (let i = 0; i < n; i++) {
      const mesh = this._acquireProj(); if (!mesh) break;
      const jitter = (Math.random() - 0.5) * (r.params.spread || 0.2) * 2 + (n > 1 ? (i - (n - 1) / 2) * (r.params.spread || 0.15) * 0.6 : 0);
      const dir = a.aimDir.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), jitter);
      dir.y += (Math.random() - 0.5) * 0.03;
      const p = origin.clone().addScaledVector(dir, 0.7);
      const radius = (r.params.radius || 1.1) * Math.max(0.75, Math.min(2.4, scale));
      mesh.material.color.set(pal.main); mesh.position.copy(p); mesh.scale.setScalar(Math.max(0.24, radius * 0.62)); mesh.visible = true;
      this.projectiles.push({ mesh, pos: p, vel: dir.normalize().multiplyScalar(speed), life: 2.2, r, pal, radius, pierce: r.params.pierce || 0, homing: r.params.homing || 0, speed, hitSet: new Set(), color: pal.main });
    }
    this._spawnFlash(origin.clone().addScaledVector(a.aimDir, 0.9), pal.main, 2.2 * Math.min(2, scale), 0.18);
  }
  _castBeam(r, a, origin, pal, scale) {
    const len = (r.params.length || 70) * (1 + (this.formScale - 1) * 0.04);
    const from = origin.clone(), to = origin.clone().addScaledVector(a.aimDir, len);
    this._spawnBeam(from, to, pal.main, Math.max(0.5, (r.params.width || 1.6) * Math.max(0.8, Math.min(2.4, scale)) * 0.75), 0.32);
    this._spawnBeam(from, to, '#ffffff', Math.max(0.2, (r.params.width || 1.6) * 0.3), 0.2);
    this._spawnFlash(from, pal.main, 3.5 * Math.min(2, scale), 0.25);
    // hit test along ray
    const hitR = (r.params.width || 1.6) * Math.max(0.8, Math.min(2.2, scale)) + 0.6; let hits = 0; const hitList = [];
    for (const e of this.enemies) {
      if (e.dead) continue;
      const c = new THREE.Vector3(e.pos.x, e.pos.y + e.height * 0.5, e.pos.z);
      const rel = c.clone().sub(from); const proj = rel.dot(a.aimDir);
      if (proj < 0 || proj > len) continue;
      const closest = from.clone().addScaledVector(a.aimDir, proj);
      if (closest.distanceTo(c) < hitR + e.radius) { hitList.push(e); }
    }
    hitList.sort((x, y) => x.pos.distanceTo(from) - y.pos.distanceTo(from));
    for (const e of hitList) { if (hits > 6 && !r.params.pierce) break; this._hitEnemy(e, r.params.dmg || 30, { burn: r.params.burn, slow: r.params.slow, knockback: r.params.knockback, origin: from, lifesteal: r.params.lifesteal, stun: r.params.stun }); hits++; this._spawnSparks(new THREE.Vector3(e.pos.x, e.pos.y + e.height * 0.5, e.pos.z), pal.hot, 5, 9, 1, 0.5); }
    if (r.params.chain && hitList.length) { this._chainFrom(hitList[0], r, pal, a); }
    this.shake = Math.max(this.shake, 0.32);
  }
  _chainFrom(first, r, pal, a) {
    let prev = first; const used = new Set([first]);
    for (let k = 0; k < (r.params.chain || 0); k++) {
      let best = null, bd = 16 * 16;
      for (const e of this.enemies) { if (e.dead || used.has(e)) continue; const d = (e.pos.x - prev.pos.x) ** 2 + (e.pos.z - prev.pos.z) ** 2; if (d < bd) { bd = d; best = e; } }
      if (!best) break;
      this._spawnLightning(new THREE.Vector3(prev.pos.x, prev.pos.y + prev.height * 0.5, prev.pos.z), new THREE.Vector3(best.pos.x, best.pos.y + best.height * 0.5, best.pos.z), pal.main);
      this._hitEnemy(best, (r.params.dmg || 24) * 0.55, { origin: prev.pos, stun: 0.4 });
      used.add(best); prev = best;
    }
    void a;
  }
  _castNova(r, a, origin, pal, scale) {
    const center = new THREE.Vector3(this.pos.x, this.pos.y + Math.min(0.8, this.height * 0.4), this.pos.z);
    const rad = (r.params.radius || 8) * Math.max(0.85, Math.min(2.6, scale));
    const dmg = r.params.dmg || 30;
    this._explode(center, pal.main, rad, dmg, { origin: this.pos, burn: r.params.burn, slow: r.params.slow, stun: r.params.stun, launch: (r.params.launch || 0) * 0.55, knockback: r.params.knockback || 4, lifesteal: r.params.lifesteal });
    this._spawnRing(center, pal.hot, rad * 0.2, rad * 1.35, 0.6);
    this._spawnRing(center, '#ffffff', rad * 0.1, rad * 0.9, 0.35);
    if (r.params.healPct) { this.hp = Math.min(this.maxHp, this.hp + this.maxHp * r.params.healPct); this.hooks.onEvent?.('heal', { amount: Math.round(this.maxHp * r.params.healPct) }); }
    if (r.params.shield) { this.shield = Math.max(this.shield, r.params.shield * (1 + (this.passives.shield || 0))); this.shieldT = Math.max(this.shieldT, 7); }
    if (r.params.selfLaunch) { this.vel.y = Math.max(this.vel.y, r.params.selfLaunch * clamp(this.formScale, 0.4, 1.5)); this.onGround = false; }
    if (r.params.chain) this._chainFrom(this._nearestEnemy(center, rad), r, pal, a);
    this.shake = Math.max(this.shake, clamp(rad * 0.05, 0.25, 0.9));
  }
  _nearestEnemy(pos, maxDist = 60) {
    let best = null, bd = maxDist * maxDist;
    for (const e of this.enemies) { if (e.dead) continue; const d = (e.pos.x - pos.x) ** 2 + (e.pos.z - pos.z) ** 2; if (d < bd) { bd = d; best = e; } }
    return best;
  }
  _castDash(r, a, origin, pal, scale) {
    const dist = (r.params.distance || 16) * clamp(this.formScale, 0.45, 1.4);
    const flatDir = a.aimDir.clone(); flatDir.y = 0; if (flatDir.lengthSq() < 0.01) flatDir.copy(a.fwd); flatDir.normalize();
    if (r.params.jump) {
      this.vel.y = r.params.jump * clamp(Math.pow(this.formScale, 0.42), 0.5, 2.4); this.onGround = false; this.flying = false;
      this._spawnRing(new THREE.Vector3(this.pos.x, 0.2, this.pos.z), pal.main, 0.5, 4.5, 0.4);
      this._spawnSparks(new THREE.Vector3(this.pos.x, 0.3, this.pos.z), pal.main, 10, 12, 1.1, 0.5);
      this._dashSlamPending = { dmg: r.params.landSlam || 30, radius: 7 * Math.max(0.8, Math.min(2, scale)) };
      return;
    }
    // ray-march dash to avoid clipping through buildings for small forms
    const steps = 16; let moved = 0; const startX = this.pos.x, startZ = this.pos.z;
    const prev = new THREE.Vector3(this.pos.x, this.pos.y, this.pos.z);
    for (let i = 0; i < steps; i++) {
      const nx = this.pos.x + flatDir.x * dist / steps, nz = this.pos.z + flatDir.z * dist / steps;
      if (this.formScale < 2.4) {
        let blocked = false; const rr = Math.max(0.35, this.radius);
        for (const c of this.world.colliders) { if (this.pos.y > c.top - 0.3) continue; if (Math.abs(nx - c.x) < c.hw + rr && Math.abs(nz - c.z) < c.hd + rr) { blocked = true; break; } }
        if (blocked) break;
      }
      this.pos.x = nx; this.pos.z = nz; moved += dist / steps;
    }
    this.pos.x = clamp(this.pos.x, -HALF + 6, HALF + 0 - 6); this.pos.z = clamp(this.pos.z, -HALF + 6, HALF - 6);
    const p0 = new THREE.Vector3(startX, this.pos.y + this.height * 0.5, startZ), p1 = new THREE.Vector3(this.pos.x, this.pos.y + this.height * 0.5, this.pos.z);
    if (r.params.blink) { this._spawnRing(prev, pal.main, 0.4, 3.2, 0.35, true); this._spawnFlash(prev, pal.main, 3.4, 0.28); }
    this._spawnBeam(p1, p0, pal.main, Math.max(0.35, 0.55 * Math.min(2, scale)), 0.26);
    this._spawnRing(new THREE.Vector3(this.pos.x, this.pos.y, this.pos.z), pal.hot, 0.4, 3.4, 0.4);
    this._spawnSparks(p1, pal.main, 10, 8, 1, 0.6);
    if (r.params.speedBuff) this.speedBuff = Math.max(this.speedBuff, 3.5 + (r.params.speedBuff || 0) * 0.2);
    const dmg = r.params.alongDamage || r.params.alongDmg || 0;
    if (dmg > 0) {
      const seg = p1.clone().sub(p0); const segLen = seg.length() || 0.01; seg.normalize();
      for (const e of this.enemies) {
        if (e.dead) continue; const c = new THREE.Vector3(e.pos.x, e.pos.y + e.height * 0.5, e.pos.z);
        const t = clamp(c.clone().sub(p0).dot(seg), 0, segLen); const closest = p0.clone().addScaledVector(seg, t);
        if (closest.distanceTo(c) < 2.4 + e.radius) this._hitEnemy(e, dmg, { knockback: 6, launch: 4, origin: p0 });
      }
    }
    if (r.params.launch && r.kind === 'flight') { this.vel.y += r.params.launch; this.flying = true; }
    this.shake = Math.max(this.shake, 0.22);
    void origin; void moved;
  }
  _castLift(r, a, origin, pal, scale) {
    const rad = (r.params.radius || 16) * Math.max(0.9, Math.min(2.4, scale));
    const center = a.aimPoint.clone();
    this._spawnRing(new THREE.Vector3(center.x, 0.2, center.z), pal.main, rad * 0.9, rad * 0.15, 0.5);
    this._spawnRing(new THREE.Vector3(center.x, 0.25, center.z), pal.hot, rad * 0.2, rad, 0.45);
    this._spawnFlash(new THREE.Vector3(center.x, center.y + 1, center.z), pal.main, rad * 0.9, 0.4);
    for (const e of this.enemies) {
      if (e.dead) continue;
      const d = Math.hypot(e.pos.x - center.x, e.pos.z - center.z);
      if (d < rad) {
        this._spawnBeam(new THREE.Vector3(e.pos.x, e.pos.y + e.height * 0.5, e.pos.z), new THREE.Vector3(center.x, Math.min(14, center.y + 6 + Math.random() * 5), center.z), pal.main, 0.22, 0.4);
        this._hitEnemy(e, r.params.dmg || 50, { launch: 14, knockback: 6, origin: center, lifesteal: r.params.lifesteal });
      }
    }
    // also affect nearby enemies around player if none in aim point
    this.shake = Math.max(this.shake, 0.4);
  }
  _castStorm(r, a, origin, pal, scale) {
    const rad = (r.params.radius || 18) * Math.max(0.9, Math.min(2.4, scale));
    const strikes = Math.max(1, Math.round(r.params.strikes || 5));
    const center = new THREE.Vector3(a.aimPoint.x, 0, a.aimPoint.z);
    const targets = this.enemies.filter(e => !e.dead && Math.hypot(e.pos.x - center.x, e.pos.z - center.z) < rad * 1.15);
    for (let i = 0; i < strikes; i++) {
      const target = targets[i % Math.max(1, targets.length)];
      let tx, tz;
      if (target) { tx = target.pos.x + (Math.random() - 0.5) * 2; tz = target.pos.z + (Math.random() - 0.5) * 2; }
      else { const ang = Math.random() * TAU, rr = Math.random() * rad; tx = center.x + Math.cos(ang) * rr; tz = center.z + Math.sin(ang) * rr; }
      this._delayed(0.12 + i * 0.11, () => {
        const top = new THREE.Vector3(tx, 46, tz), bot = new THREE.Vector3(tx, 0.2, tz);
        this._spawnLightning(top, bot, pal.hot);
        this._spawnFlash(bot, pal.main, 5.5, 0.3);
        this._spawnRing(bot, pal.main, 0.5, 3.6, 0.4);
        this._spawnSparks(bot, pal.main, 8, 10, 1.1, 0.8);
        this.shake = Math.max(this.shake, 0.24);
        this.world.scareCivilians(tx, tz, 10);
        for (const e of this.enemies) { if (e.dead) continue; if (Math.hypot(e.pos.x - tx, e.pos.z - tz) < 3.4 + e.radius) this._hitEnemy(e, r.params.dmg || 30, { burn: r.params.burn, stun: r.params.stun, origin: bot, lifesteal: r.params.lifesteal }); }
      });
    }
  }
  _castVortex(r, a, origin, pal, scale) {
    const p = new THREE.Vector3(a.aimPoint.x, Math.max(1.6, a.aimPoint.y + 1.2), a.aimPoint.z);
    // keep within usable range
    const maxR = 34 * Math.max(0.8, Math.min(2, scale));
    const dv = p.clone().sub(origin); if (dv.length() > maxR) p.copy(origin).addScaledVector(dv.normalize(), maxR);
    p.y = Math.max(1.8, p.y);
    const rad = (r.params.radius || 9) * Math.max(0.9, Math.min(2.4, scale));
    const g = new THREE.Group(); g.position.copy(p); this.scene.add(g);
    const core = new THREE.Mesh(new THREE.SphereGeometry(1.05, 20, 14), new THREE.MeshBasicMaterial({ color: '#05020c' })); g.add(core);
    const halo = new THREE.Mesh(new THREE.SphereGeometry(1.5, 20, 14), new THREE.MeshBasicMaterial({ color: pal.main, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false })); g.add(halo);
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.14, 8, 40), new THREE.MeshBasicMaterial({ color: pal.hot, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); g.add(ring1);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.1, 8, 40), new THREE.MeshBasicMaterial({ color: pal.main, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); g.add(ring2);
    this.effects.push({ type: 'vortex', g, core, halo, ring1, ring2, pos: p, life: r.params.duration || 4, max: r.params.duration || 4, tick: 0, tickRate: r.params.tick || 0.45, radius: rad, pull: r.params.pull || 12, r, pal, scale });
    this._spawnFlash(p, pal.main, 7, 0.4); this._spawnRing(new THREE.Vector3(p.x, 0.2, p.z), pal.main, rad, rad * 0.1, 0.6);
    this.shake = Math.max(this.shake, 0.35);
  }
  _castStun(r, a, origin, pal, scale, tech = false) {
    const center = new THREE.Vector3(a.aimPoint.x, 0, a.aimPoint.z);
    const rad = (r.params.radius || 13) * Math.max(0.9, Math.min(2.4, scale));
    const c3 = new THREE.Vector3(center.x, 1.2, center.z);
    this._spawnRing(c3, pal.main, rad * 0.15, rad, 0.6);
    this._spawnRing(c3, pal.hot, rad * 0.1, rad * 0.8, 0.45);
    this._spawnFlash(c3, pal.main, rad * 0.8, 0.45);
    this._spawnSparks(c3, pal.main, 14, rad * 0.8, 1, rad * 0.2);
    for (const e of this.enemies) {
      if (e.dead) continue;
      if (Math.hypot(e.pos.x - center.x, e.pos.z - center.z) < rad + e.radius) {
        this._hitEnemy(e, r.params.dmg || 12, { stun: r.params.duration || 5, slow: r.params.slow, origin: center, lifesteal: r.params.lifesteal });
        this._spawnRing(new THREE.Vector3(e.pos.x, e.pos.y + e.height * 0.6, e.pos.z), pal.hot, 0.3, 2.4, 0.5, true);
        if (tech) this._spawnLightning(new THREE.Vector3(e.pos.x, e.pos.y + e.height + 2, e.pos.z), new THREE.Vector3(e.pos.x, e.pos.y + e.height * 0.5, e.pos.z), pal.hot);
      }
    }
    this.shake = Math.max(this.shake, 0.3);
  }
  _castShield(r, origin, pal) {
    const sh = (r.params.shield || 40) * (1 + (this.passives.shield || 0));
    this.shield = Math.max(this.shield, sh); this.shieldT = Math.max(this.shieldT, r.params.duration || 8);
    if (r.params.speedBuff) this.speedBuff = Math.max(this.speedBuff, 3 + r.params.speedBuff * 0.25);
    const p = new THREE.Vector3(this.pos.x, this.pos.y + this.height * 0.5, this.pos.z);
    const rr = Math.max(1.2, this.height * 0.8);
    this._spawnRing(p, pal.main, rr * 1.3, rr * 0.2, 0.45, true);
    this._spawnRing(new THREE.Vector3(this.pos.x, this.pos.y + 0.2, this.pos.z), pal.main, rr * 0.3, rr * 1.5, 0.5);
    this._spawnFlash(p, pal.main, rr * 2.2, 0.35);
    this.hooks.onEvent?.('shield', { amount: Math.round(sh) });
    void origin;
  }
  _castHeal(r, origin, pal) {
    const amt = this.maxHp * (r.params.healPct || 0.4);
    this.hp = Math.min(this.maxHp, this.hp + amt);
    const p = new THREE.Vector3(this.pos.x, this.pos.y, this.pos.z);
    const rr = Math.max(1.5, this.height * 0.9);
    this._spawnRing(p, pal.main, rr * 0.3, rr * 1.3, 0.6);
    this._spawnRing(p, '#b8ffd0', rr * 0.2, rr * 0.9, 0.45);
    for (let i = 0; i < 12; i++) { const sp = this._spawnSparks(new THREE.Vector3(this.pos.x + (Math.random() - 0.5) * rr, this.pos.y + 0.2, this.pos.z + (Math.random() - 0.5) * rr), '#8dffb0', 1, 2.2, 0.9, 0); }
    this.hooks.onEvent?.('heal', { amount: Math.round(amt) });
    void origin; void sp;
  }
  _castSummon(r, origin, pal, scale) {
    const n = clamp(Math.round(r.params.count || 2), 1, 8);
    const mat = new THREE.MeshStandardMaterial({ color: pal.main, emissive: pal.main, emissiveIntensity: 1.3, roughness: 0.3, metalness: 0.3, transparent: true, opacity: 0.82 });
    for (let i = 0; i < n; i++) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.72, 6, 10), mat); body.position.y = 1.0; g.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 9), mat); head.position.y = 1.82; g.add(head);
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false })); core.position.y = 1.3; g.add(core);
      const a0 = (i / n) * TAU + Math.random(); const rr = Math.max(2.4, this.radius * 3 + 1.6);
      const pos = new THREE.Vector3(this.pos.x + Math.cos(a0) * rr, this.pos.y, this.pos.z + Math.sin(a0) * rr);
      g.position.copy(pos); this.scene.add(g);
      this._spawnFlash(new THREE.Vector3(pos.x, pos.y + 1, pos.z), pal.main, 3.4, 0.35);
      this.effects.push({ type: 'echo', g, pos, life: r.params.duration || 12, max: r.params.duration || 12, fireCd: 0.4 + Math.random() * 0.5, rate: Math.max(0.35, r.params.fireRate || 0.8), dmg: (r.params.dmg || 14) * Math.max(0.8, Math.min(2.4, scale)), r, pal, mat, angle: a0, matReal: mat });
    }
  }
  _castSlow(r, origin, pal, scale) {
    this.slowT = Math.max(this.slowT, r.params.duration || 6);
    const rr = Math.max(3, this.height);
    const p = new THREE.Vector3(this.pos.x, this.pos.y + 0.3, this.pos.z);
    this._spawnRing(p, pal.main, rr * 0.4, rr * 4, 0.8); this._spawnRing(p, pal.hot, rr * 0.2, rr * 2.4, 0.6);
    this._spawnFlash(new THREE.Vector3(this.pos.x, this.pos.y + this.height * 0.5, this.pos.z), pal.main, rr * 2, 0.45);
    this.hooks.onEvent?.('slow', { duration: r.params.duration || 6 });
    void origin; void scale;
  }
  _castStealth(r, origin, pal) {
    this.stealthT = Math.max(this.stealthT, r.params.duration || 5);
    if (r.params.invuln) this.invuln = Math.max(this.invuln, r.params.duration || 4);
    this.disguise = this.disguiseMax; // drop enemy targeting
    const p = new THREE.Vector3(this.pos.x, this.pos.y + this.height * 0.5, this.pos.z);
    this._spawnRing(p, pal.main, 2.6, 0.3, 0.5, true); this._spawnFlash(p, pal.main, 4, 0.35);
    this.hooks.onEvent?.('stealth', { duration: r.params.duration || 5 });
    void origin;
  }

  _delayed(t, fn) { this.delayed = this.delayed || []; this.delayed.push({ t, fn }); }

  _updateProjectiles(dt, t) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i]; p.life -= dt;
      // homing
      if (p.homing > 0) {
        const target = this._nearestEnemy(p.pos, 26);
        if (target) {
          const desired = new THREE.Vector3(target.pos.x, target.pos.y + target.height * 0.5, target.pos.z).sub(p.pos).normalize().multiplyScalar(p.speed);
          p.vel.lerp(desired, Math.min(1, dt * (2 + p.homing * 5)));
        }
      }
      p.pos.addScaledVector(p.vel, dt);
      p.mesh.position.copy(p.pos);
      const pulse = 1 + Math.sin(t * 26 + i) * 0.12; p.mesh.scale.setScalar(Math.max(0.2, p.radius * 0.72 * pulse));
      let hit = null;
      for (const e of this.enemies) {
        if (e.dead || p.hitSet.has(e)) continue;
        const dx = e.pos.x - p.pos.x, dz = e.pos.z - p.pos.z, dy = (e.pos.y + e.height * 0.5) - p.pos.y;
        if (dx * dx + dz * dz < (p.radius + e.radius) ** 2 && Math.abs(dy) < e.height * 0.65 + p.radius) { hit = e; break; }
      }
      let explode = false;
      if (hit) {
        const opts = { origin: p.pos.clone().addScaledVector(p.vel, -0.05), burn: p.r.params.burn, slow: p.r.params.slow, stun: p.r.params.stun, knockback: p.r.params.knockback || 3, lifesteal: p.r.params.lifesteal };
        this._hitEnemy(hit, p.r.params.dmg || 24, opts);
        this._spawnFlash(p.pos, p.pal.main, Math.max(1.6, p.radius * 1.6), 0.2); this._spawnSparks(p.pos, p.pal.hot, 4, 6, 0.9, 0.4);
        p.hitSet.add(hit);
        if (p.r.params.chain) this._chainFrom(hit, p.r, p.pal, null);
        if (p.pierce > 0) { p.pierce--; if (p.pierce <= 0) explode = !!p.r.params.explodeRadius; }
        else explode = true;
        if (!explode && p.pierce <= 0) explode = true;
      } else if (p.pos.y <= 0.25 || p.life <= 0) explode = true;
      if (p.pos.y < 0.1) { p.pos.y = 0.1; p.mesh.position.y = 0.1; }
      if (explode) {
        if (p.r.params.explodeRadius) this._explode(new THREE.Vector3(p.pos.x, Math.max(0.6, p.pos.y), p.pos.z), p.pal.main, p.r.params.explodeRadius, (p.r.params.dmg || 24) * 0.6, { origin: p.pos, burn: p.r.params.burn, slow: p.r.params.slow, stun: p.r.params.stun, knockback: p.r.params.knockback || 4, lifesteal: p.r.params.lifesteal });
        else if (p.r.params.chain && hit) { /* chain handled */ }
        else if (!hit) { this._spawnFlash(p.pos, p.pal.main, 1.6, 0.16); this._spawnSparks(p.pos, p.pal.main, 3, 4, 0.7, 0.3); }
        this._releaseProj(p.mesh); this.projectiles.splice(i, 1);
      }
    }
  }

  _updateEffects(dt, t) {
    // delayed callbacks
    if (this.delayed && this.delayed.length) {
      for (let i = this.delayed.length - 1; i >= 0; i--) { const d = this.delayed[i]; d.t -= dt; if (d.t <= 0) { this.delayed.splice(i, 1); try { d.fn(); } catch (err) { console.error(err); } } }
    }
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const fx = this.effects[i]; fx.life -= dt;
      if (fx.type === 'vortex') {
        fx.g.rotation.y += dt * 3.2; fx.ring1.rotation.x = t * 2.6; fx.ring1.rotation.y = t * 1.8; fx.ring2.rotation.x = -t * 2.1; fx.ring2.rotation.y = -t * 1.4;
        const k = Math.max(0, fx.life / fx.max); const sc = Math.min(1, (1 - k) * 8) * (0.6 + k * 0.4);
        fx.core.scale.setScalar(sc * 1.0); fx.halo.scale.setScalar(sc * (1 + Math.sin(t * 8) * 0.08)); fx.ring1.scale.setScalar(sc * (0.8 + k * 0.4)); fx.ring2.scale.setScalar(sc);
        fx.g.position.y = fx.pos.y + Math.sin(t * 2.4) * 0.25;
        fx.tick -= dt;
        // pull enemies
        for (const e of this.enemies) {
          if (e.dead) continue; const dx = fx.pos.x - e.pos.x, dz = fx.pos.z - e.pos.z, d = Math.hypot(dx, dz) || 0.01;
          if (d < fx.radius) {
            const pull = fx.pull * (1 - d / fx.radius * 0.45);
            e.pos.x += (dx / d) * pull * dt; e.pos.z += (dz / d) * pull * dt;
            const targetY = clamp(fx.pos.y - 0.8, 0.5, 2.2) + Math.sin(t * 4 + e.ph) * 0.4;
            if (d < 2.2 + e.radius) { e.pos.y += (fx.pos.y - e.height * 0.4 - e.pos.y) * Math.min(1, dt * 2.2); }
            if (fx.tick <= 0) { this._hitEnemy(e, fx.r.params.dmg || 14, { origin: fx.pos, slow: 0.8, lifesteal: fx.r.params.lifesteal }); }
            if (Math.random() < dt * 16) { const a = Math.random() * TAU; this._spawnFlash(new THREE.Vector3(fx.pos.x + Math.cos(a) * 2.5, fx.pos.y + (Math.random() - 0.5) * 1.5, fx.pos.z + Math.sin(a) * 2.5), fx.pal.main, 1.5, 0.25); }
          }
        }
        if (fx.tick <= 0) fx.tick = fx.tickRate;
        if (fx.life <= 0) {
          this._explode(fx.pos.clone(), fx.pal.main, fx.radius * 0.9, (fx.r.params.dmg || 14) * 2.2, { origin: fx.pos, knockback: 6, launch: 6 });
          this.scene.remove(fx.g); fx.g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
          this.effects.splice(i, 1);
        }
      } else if (fx.type === 'echo') {
        // orbit around player
        fx.angle += dt * 1.1;
        const rr = Math.max(2.6, this.radius * 3 + 1.8);
        const tx = this.pos.x + Math.cos(fx.angle) * rr, tz = this.pos.z + Math.sin(fx.angle) * rr;
        fx.pos.x += (tx - fx.pos.x) * Math.min(1, dt * 4); fx.pos.z += (tz - fx.pos.z) * Math.min(1, dt * 4); fx.pos.y = this.pos.y + 0.05 + Math.sin(t * 3 + fx.angle) * 0.25;
        fx.g.position.copy(fx.pos); fx.g.rotation.y = fx.angle + Math.PI;
        fx.g.scale.setScalar(clamp(this.formScale * 0.8, 0.6, 2.6));
        fx.fireCd -= dt;
        if (fx.fireCd <= 0) {
          const target = this._nearestEnemy(fx.pos, 40);
          if (target && this.enemies.length) {
            fx.fireCd = fx.rate;
            const from = new THREE.Vector3(fx.pos.x, fx.pos.y + 1.4, fx.pos.z);
            const to = new THREE.Vector3(target.pos.x, target.pos.y + target.height * 0.5, target.pos.z);
            this._spawnBeam(from, to, fx.pal.main, 0.18, 0.22);
            const mesh = this._acquireProj();
            if (mesh) { mesh.material.color.set(fx.pal.main); mesh.position.copy(from); mesh.scale.setScalar(0.5); mesh.visible = true; this.projectiles.push({ mesh, pos: from.clone(), vel: to.clone().sub(from).normalize().multiplyScalar(46), life: 2.4, r: { params: { dmg: fx.dmg, knockback: 2 }, pal: fx.pal }, pal: fx.pal, radius: 0.9, pierce: 0, homing: 0.6, speed: 46, hitSet: new Set(), color: fx.pal.main, echo: true }); }
          } else fx.fireCd = 0.4;
        }
        if (fx.life <= 0) { this._spawnFlash(fx.pos.clone().setY(fx.pos.y + 1), fx.pal.main, 2.4, 0.3); this._spawnSparks(fx.pos.clone().setY(fx.pos.y + 1), fx.pal.main, 6, 6, 0.9, 0.5); this.scene.remove(fx.g); fx.g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); this.effects.splice(i, 1); }
      }
    }
  }

  // ═══════════════════════════════════════════════════════════════════════════
  //  INPUT
  // ═══════════════════════════════════════════════════════════════════════════
  _bindInput() {
    window.addEventListener('keydown', (e) => {
      if (!this.active) return;
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) e.preventDefault();
      if (e.repeat) return;
      this.keys[e.code] = true;
      if (e.code === 'KeyF') { if (this.canFly) { this.flying = !this.flying; if (this.flying) { this.onGround = false; this.vel.y = Math.max(this.vel.y, 3); } } }
      if (e.code === 'KeyR') { this.setForm(null); }
      if (e.code === 'KeyX') { if (this.formDef) this.setForm(null); else { const f = FORMS[Math.floor(Math.random() * FORMS.length)]; this.setForm(f.id); } }
      if (/^Digit[1-8]$/.test(e.code)) { const i = parseInt(e.code.slice(5), 10) - 1; if (i < this.loadout.length && i !== this.selected) { this.selected = i; this.hooks.onSelect?.(i); } else if (i === this.selected) this.castPower(i); }
      if (e.code === 'KeyQ') this.castPower(this.selected);
      if (e.code === 'KeyE') { this.selected = (this.selected + 1) % Math.max(1, this.loadout.length); this.hooks.onSelect?.(this.selected); }
    });
    window.addEventListener('keyup', (e) => { this.keys[e.code] = false; });
    window.addEventListener('blur', () => { this.keys = {}; });
    const c = this.canvas;
    let dragging = false, moved = 0, lx = 0, ly = 0, downT = 0;
    c.addEventListener('pointerdown', (e) => { if (!this.active) return; dragging = true; moved = 0; lx = e.clientX; ly = e.clientY; downT = performance.now(); c.setPointerCapture?.(e.pointerId); });
    c.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
      this.camYaw -= dx * 0.0052; this.camPitch = clamp(this.camPitch + dy * 0.0036, -0.2, 1.2);
    });
    c.addEventListener('pointerup', (e) => {
      if (!dragging) return; dragging = false;
      if (moved < 8 && performance.now() - downT < 450 && e.button === 0) { this.castPower(this.selected); }
    });
    c.addEventListener('pointercancel', () => { dragging = false; });
    c.addEventListener('wheel', (e) => { e.preventDefault(); this.camZoom = clamp(this.camZoom * (1 + Math.sign(e.deltaY) * 0.09), 0.45, 2.4); }, { passive: false });
    c.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  setTouch(t) { this.touch = { ...this.touch, ...t }; }
  rotateCamera(dx, dy) { this.camYaw -= dx * 0.006; this.camPitch = clamp(this.camPitch + dy * 0.004, -0.2, 1.2); }
  zoomCamera(d) { this.camZoom = clamp(this.camZoom * (1 + d), 0.45, 2.4); }
  selectSlot(i) { if (i >= 0 && i < this.loadout.length) { this.selected = i; this.hooks.onSelect?.(i); } }

  // ═══════════════════════════════════════════════════════════════════════════
  //  PUBLIC CONTROLS
  // ═══════════════════════════════════════════════════════════════════════════
  setActive(v) { this.active = v; if (v) { this.clock.getDelta(); this._lastHud = 0; } }
  setTime(id) { this.world.setTime(id); }
  teleport(x, z) {
    this.pos.set(x, this.formScale > 3 ? 0 : 0, z); this.vel.set(0, 0, 0); this.flying = false; this.onGround = true;
    this.camPos.set(0, 0, 0);
    this._spawnRing(new THREE.Vector3(x, 0.3, z), '#38d8ff', 0.5, 6, 0.5);
  }
  clearEnemies() {
    for (const e of this.enemies) { this.scene.remove(e.group, e.barBg, e.barFill); e.dead = true; }
    this.enemies = [];
    for (const p of this.enemyProjectiles) this._releaseProj(p.mesh); this.enemyProjectiles = [];
  }
  snapshot() {
    return {
      hp: Math.max(0, Math.round(this.hp)), maxHp: this.maxHp, energy: Math.round(this.energy), maxEnergy: this.maxEnergy, shield: Math.round(this.shield),
      form: this.formDef ? { id: this.formDef.id, name: this.formDef.name, icon: this.formDef.icon, scale: this.formScale, disguise: this.disguise, disguiseMax: this.disguiseMax, cat: this.formDef.cat } : null,
      slot: this.selected,
      cooldowns: this.cooldowns.slice(), loadout: this.loadout.map((e, i) => {
        const r = resolveSlot(e, this.passives);
        return { name: r?.def.name || '?', icon: r?.def.icon || '✨', cd: r?.cd || 1, cost: r?.cost || 0, kind: r?.kind, fx: r?.fx, custom: !!e.custom };
      }),
      district: this.district, time: this.world.getTime(), flying: this.flying, enemies: this.enemies.length, score: this.score, defeated: this.defeated, level: this.level,
      stealth: this.stealthT, slow: this.slowT, paused: !this.active, height: this.height, canFly: this.canFly,
    };
  }

  // ═══════════════════════════════════════════════════════════════════════════
  //  LOOP
  // ═══════════════════════════════════════════════════════════════════════════
  _loop() {
    requestAnimationFrame(this._loop);
    if (!this.active) return;
    const dt = Math.min(0.05, this.clock.getDelta());
    this.time += dt; const t = this.time;
    this._updatePlayer(dt, t);
    this._updateCamera(dt);
    this._updateProjectiles(dt, t);
    this._updateEffects(dt, t);
    this._updateEnemies(dt, t);
    this._updateFx(dt);
    this.world.update(dt, t, this.pos);
    // dash land slam
    if (this._dashSlamPending && this.onGround) { const d = this._dashSlamPending; this._dashSlamPending = null; this._explode(new THREE.Vector3(this.pos.x, 0.4, this.pos.z), this.fxPal?.main || '#ffd36a', d.radius, d.dmg, { origin: this.pos, launch: 8, knockback: 8 }); }
    // ambient enemy spawning
    const maxEnemies = 16;
    if (this.enemies.length < maxEnemies) {
      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0) { this.spawnTimer = Math.max(2.6, 6.5 - this.level * 0.35); if (this.enemies.length < 3) this.spawnWave(2); else this.spawnEnemy(); }
    }
    // HUD throttle
    if (t - (this._lastHud || 0) > 0.08) { this._lastHud = t; this.hooks.onHud?.(this.snapshot()); }
    this.renderer.render(this.scene, this.camera);
  }
}
