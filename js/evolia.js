// PRIMORDIA — Stage 2: EVOLIA (Age of Creatures)
import { computeCellStats, pathDef } from './data.js';
import { TAU, clamp, lerp, mulberry32, pick, escapeHtml, fmt } from './util.js';
import { fitCanvas, TouchJoystick, keyVector, rgba, glow, bar, text, rr } from './stage-kit.js';

const W = 2600, H = 1800;
const TRAITS = [
  { k: 'limbs', name: 'Limbs', glyph: '⚘', desc: '+14 speed · +5 attack · pack bites harder', max: 4, cost: i => 25 + 15 * i },
  { k: 'fins', name: 'Fins & Frills', glyph: '≈', desc: 'Aquatic: +16 speed. Land: +5 speed. +dash power', max: 4, cost: i => 20 + 12 * i },
  { k: 'bulk', name: 'Bulk', glyph: '⬢', desc: '+28 vitality · +4 pack bite · −9 speed', max: 4, cost: i => 30 + 16 * i },
  { k: 'crest', name: 'Crest', glyph: '♛', desc: '+charisma & larger pack · +attack', max: 4, cost: i => 22 + 12 * i },
  { k: 'eyes', name: 'Eyespots', glyph: '◉', desc: '+62 senses · stronger nutrient magnetism', max: 4, cost: i => 15 + 10 * i }
];
const COLORS = [['#45e0c0', '#ffc65c'], ['#6f9cff', '#ffd27a'], ['#ff8b6b', '#ffe08a'], ['#c28bff', '#7fffe6'], ['#7be06a', '#ffd36b'], ['#ff7e9d', '#8fdcff']];

export class Evolia {
  constructor(app) {
    this.app = app; this.active = false; this.keys = new Set(); this.joy = { x: 0, y: 0 };
    this.view = { w: 0, h: 0, dpr: 1 };
    this._kd = e => this.onKeyDown(e); this._ku = e => this.keys.delete(e.code);
    this.uiCache = {}; this.time = 0; this.uiTimer = 0;
  }

  // ───────────── lifecycle ─────────────
  start(save) {
    this.save = save; this.active = true;
    const sp = save.species; sp.creatorInvest ||= { limbs: 0, fins: 0, crest: 0, eyes: 0 };
    sp.creature ||= { spine: 3, bulk: 1, limbs: 2, fins: 1, crest: 1, wingsLand: true };
    const env = this.env = sp.environment === 'aquatic' ? 'aquatic' : 'land';
    this.prog = save.progress.evol;
    this.app.audio.setAmbient(env === 'aquatic' ? 'aquatic' : 'land');
    const canvas = document.getElementById('stage-canvas'); canvas.classList.remove('hidden');
    this.canvas = canvas; this.ctx = canvas.getContext('2d');
    this.rng = mulberry32(((save.seed || 1) ^ 0x3e0a11) >>> 0);
    this.stats = this.deriveStats();
    this.tier = clamp(1 + Math.floor((this.prog.brain || 0) / 25), 1, 5);
    this.player = {
      x: W * 0.42, y: H * 0.55, vx: 0, vy: 0, angle: 0, hp: this.stats.maxHp, r: this.radius(), dashCd: 0, dashT: 0, invuln: 0, flash: 0,
      brain: this.prog.brain || 0, biomass: 0, atkCd: 0, rallyCd: 0, hitSet: new Set(), walk: 0
    };
    // restore biomass across sessions as a fraction of brain progress
    this.prog.pack = this.prog.pack || 0;
    this.packCap = this.stats.packCap;
    this.time = 0; this.social = this.prog.social || 0; this.petsCount = this.prog.pets || 0; this.nestLevel = this.prog.nest || 0; this.migrations = this.prog.migrations || 0;
    this.buildTerrain();
    this.initEntities();
    this.buildUI();
    window.addEventListener('keydown', this._kd); window.addEventListener('keyup', this._ku);
    this.resize();
    this.syncUI(true);
    this.app.toast(env === 'aquatic' ? 'Evolia — the age of creatures begins in the ancient sea.' : 'Evolia — the age of creatures begins on land.', 'teal', 3200);
  }

  stop() {
    this.active = false;
    window.removeEventListener('keydown', this._kd); window.removeEventListener('keyup', this._ku);
    this.joy = { x: 0, y: 0 }; this.joystick = null;
    this.app.stageUI.innerHTML = '';
    if (this.save) this.saveCurrent();
  }

  saveCurrent() {
    if (!this.save) return;
    const p = this.player, prog = this.prog;
    prog.brain = clamp(p.brain, 0, 100); prog.pack = this.joinedKin(); prog.social = Math.round(this.social); prog.pets = this.petsCount; prog.nest = this.nestLevel; prog.migrations = this.migrations;
    this.save.updatedAt = Date.now();
    this.app.saveCurrent();
  }

  resize() {
    if (!this.canvas) return;
    fitCanvas(this.canvas, this.app, this.view);
  }

  // ───────────── stats & genome ─────────────
  deriveStats() {
    const sp = this.save.species; const inv = sp.creatorInvest; const c = sp.creature; const path = sp.path || 'grazer'; const env = this.env || sp.environment || 'land';
    const limbs = inv.limbs || 0, fins = inv.fins || 0, crest = inv.crest || 0, eyes = inv.eyes || 0, bulk = inv.bulk || 0;
    c.limbs = 2 + limbs; c.fins = 1 + fins; c.crest = 1 + crest; c.bulk = 1 + bulk * 0.3; c.spine = 3 + Math.floor(limbs / 2);
    const base = computeCellStats(sp);
    const size = 1 + bulk * 0.15;
    const maxHp = Math.round(105 + base.health * 0.55 + bulk * 28 + (path === 'filter' ? 30 : 0) + (path === 'armored' ? 16 : 0));
    const speed = 250 + limbs * 13 + (env === 'aquatic' ? fins * 16 + 14 : fins * 5) - bulk * 9 + (path === 'swift' ? 42 : 0) + (path === 'ambusher' ? 10 : 0);
    const attack = 17 + limbs * 5 + crest * 2 + (path === 'predator' ? 9 : 0) + (path === 'ambusher' ? 6 : 0);
    const sense = 250 + eyes * 62 + (path === 'mystic' ? 55 : 0);
    const charisma = 1 + crest * 0.18 + (path === 'symbiont' ? 0.35 : 0);
    return { maxHp, speed, attack, sense, charisma, size, packCap: 3 + Math.floor(crest * 0.8) + (path === 'symbiont' ? 1 : 0), magnet: 62 + eyes * 12 };
  }
  radius() { return 27 * this.stats.size * (1 + clamp(this.player.brain / 100, 0, 1) * 0.34); }
  joinedKin() { return this.kin ? this.kin.filter(k => k.joined).length : 0; }
  brainTier() { return clamp(1 + Math.floor(this.player.brain / 25), 1, 5); }

  addBrain(v, label, x, y, col = '#7fffe6') {
    const p = this.player; const before = this.brainTier();
    p.brain = clamp(p.brain + v, 0, 100);
    if (label) this.float(p.x, p.y - p.r - 12, `+${v >= 2 ? Math.round(v) : v.toFixed(1)} ${label}`, col);
    const after = this.brainTier();
    if (after > before) {
      this.tier = after; p.r = this.radius(); p.hp = Math.min(this.stats.maxHp, p.hp + 18);
      this.app.audio.sfx('level'); this.ring(p.x, p.y, 40, 260, '#7fffe6', 0.9);
      this.app.toast(`Neural tier ${after} reached — you are growing larger and stronger.`, 'teal');
    }
    if (p.brain >= 100 && !this._hit100) { this._hit100 = true; this.app.audio.sfx('success'); this.app.toast('Neural threshold reached. Defeat the Apex to complete Evolia.', 'gold', 4200); }
  }
  addDNA(v) { this.save.dna = Math.max(0, (this.save.dna || 0) + v); this.float(this.player.x, this.player.y - this.player.r - 28, `+${Math.round(v)} DNA`, '#ffd27a'); }

  // ───────────── world construction ─────────────
  buildTerrain() {
    const env = this.env, rng = mulberry32(((this.save.seed || 1) ^ 0x7e44a1) >>> 0);
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
    if (env === 'aquatic') {
      const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#052334'); g.addColorStop(0.45, '#0a3d55'); g.addColorStop(1, '#04182e'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      // deep trenches and light caustic patches
      for (let i = 0; i < 26; i++) { const x = rng() * W, y = rng() * H, r = 180 + rng() * 420; const rg = c.createRadialGradient(x, y, 0, x, y, r); const col = rng() < 0.5 ? '#0f5a73' : '#031b2d'; rg.addColorStop(0, rgba(col, 0.34)); rg.addColorStop(1, rgba(col, 0)); c.fillStyle = rg; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
      for (let i = 0; i < 70; i++) { const x = rng() * W, y = rng() * H, l = 60 + rng() * 160; c.strokeStyle = rgba('#9fe8ff', 0.03 + rng() * 0.04); c.lineWidth = 6 + rng() * 18; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + l * 0.4, y - 30 + rng() * 60, x + l * 0.7, y - 30 + rng() * 60, x + l, y + (rng() - 0.5) * 40); c.stroke(); }
      // coral gardens & kelp
      for (let i = 0; i < 44; i++) {
        const x = 140 + rng() * (W - 280), y = 140 + rng() * (H - 280); const kind = rng();
        if (kind < 0.5) { // coral cluster
          const n = 4 + Math.floor(rng() * 5), hue = pick(rng, ['#ff8f9f', '#ffbe7a', '#9b8cff', '#6fffe0', '#ff7c5c']);
          for (let k = 0; k < n; k++) { const a = rng() * TAU, d = rng() * 24; c.fillStyle = rgba(hue, 0.5 + rng() * 0.3); c.beginPath(); c.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, 4 + rng() * 9, 0, TAU); c.fill(); c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.arc(x + Math.cos(a) * d + 2, y + Math.sin(a) * d + 2, 3 + rng() * 5, 0, TAU); c.fill(); }
        } else { // kelp strands
          for (let k = 0; k < 5; k++) { const bx = x + (rng() - 0.5) * 50, hgt = 50 + rng() * 90; c.strokeStyle = rgba('#3fd39a', 0.22 + rng() * 0.2); c.lineWidth = 3 + rng() * 3; c.beginPath(); c.moveTo(bx, y + 20); c.bezierCurveTo(bx + 18, y - hgt * 0.3, bx - 18, y - hgt * 0.6, bx + 8, y - hgt); c.stroke(); }
        }
      }
      // vents
      for (let i = 0; i < 12; i++) { const x = rng() * W, y = rng() * H; const rg = c.createRadialGradient(x, y, 0, x, y, 50); rg.addColorStop(0, 'rgba(255,150,90,.28)'); rg.addColorStop(1, 'rgba(255,150,90,0)'); c.fillStyle = rg; c.beginPath(); c.arc(x, y, 50, 0, TAU); c.fill(); }
    } else {
      const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#0f2a22'); g.addColorStop(0.45, '#1b3a28'); g.addColorStop(1, '#152a20'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 38; i++) { const x = rng() * W, y = rng() * H, r = 170 + rng() * 420; const rg = c.createRadialGradient(x, y, 0, x, y, r); const col = pick(rng, ['#2c5433', '#3a5e32', '#173a31', '#4a5a2c', '#263f22']); rg.addColorStop(0, rgba(col, 0.5)); rg.addColorStop(1, rgba(col, 0)); c.fillStyle = rg; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
      // a winding river and lake
      c.lineCap = 'round'; c.strokeStyle = '#154657'; c.lineWidth = 86; c.beginPath(); c.moveTo(W * 0.72, -20); c.bezierCurveTo(W * 0.62, H * 0.22, W * 0.86, H * 0.42, W * 0.7, H * 0.62); c.bezierCurveTo(W * 0.58, H * 0.78, W * 0.68, H * 0.92, W * 0.6, H + 30); c.stroke();
      c.strokeStyle = 'rgba(120,220,235,.16)'; c.lineWidth = 48; c.stroke();
      c.fillStyle = '#134253'; c.beginPath(); c.ellipse(W * 0.14, H * 0.24, 210, 150, -0.4, 0, TAU); c.fill();
      c.fillStyle = 'rgba(120,220,235,.1)'; c.beginPath(); c.ellipse(W * 0.14, H * 0.24, 160, 110, -0.4, 0, TAU); c.fill();
      // dirt clearing at the heart
      const cg = c.createRadialGradient(W * 0.42, H * 0.55, 0, W * 0.42, H * 0.55, 280); cg.addColorStop(0, 'rgba(120,110,70,.35)'); cg.addColorStop(1, 'rgba(120,110,70,0)'); c.fillStyle = cg; c.beginPath(); c.arc(W * 0.42, H * 0.55, 280, 0, TAU); c.fill();
      // grass tufts
      for (let i = 0; i < 2600; i++) { const x = rng() * W, y = rng() * H; c.strokeStyle = rng() < 0.5 ? 'rgba(120,185,105,.22)' : 'rgba(40,90,55,.4)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (rng() - 0.5) * 6, y - 5 - rng() * 9); c.stroke(); }
      // flowers
      for (let i = 0; i < 150; i++) { const x = rng() * W, y = rng() * H; c.fillStyle = pick(rng, ['rgba(255,210,120,.5)', 'rgba(255,150,180,.45)', 'rgba(150,220,255,.4)']); c.beginPath(); c.arc(x, y, 1.6 + rng() * 1.8, 0, TAU); c.fill(); }
      // trees drawn as canopies with shadows
      for (let i = 0; i < 130; i++) {
        const x = 80 + rng() * (W - 160), y = 80 + rng() * (H - 160); const d = Math.hypot(x - W * 0.42, y - H * 0.55); if (d < 250) continue;
        const r = 20 + rng() * 26;
        c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(x + 10, y + 14, r * 1.05, r * 0.68, 0, 0, TAU); c.fill();
        c.fillStyle = pick(rng, ['#1f5a3a', '#2b6b3d', '#1a4f37', '#34703f', '#255c45']); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
        c.fillStyle = 'rgba(150,215,130,.16)'; c.beginPath(); c.arc(x - r * 0.25, y - r * 0.3, r * 0.56, 0, TAU); c.fill();
        c.fillStyle = pick(rng, ['rgba(255,190,110,.65)', 'rgba(255,130,150,.55)', 'rgba(255,235,160,.5)']); for (let k = 0; k < 4; k++) { c.beginPath(); c.arc(x + (rng() - 0.5) * r, y + (rng() - 0.5) * r, 2.2, 0, TAU); c.fill(); }
      }
      // warm boulders
      for (let i = 0; i < 46; i++) { const x = rng() * W, y = rng() * H, r = 10 + rng() * 26; c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(x + 5, y + 6, r, r * 0.6, 0, 0, TAU); c.fill(); c.fillStyle = '#5c615a'; c.beginPath(); c.ellipse(x, y, r, r * 0.72, rng() * 3, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.ellipse(x - r * 0.25, y - r * 0.2, r * 0.45, r * 0.25, 0, 0, TAU); c.fill(); }
    }
    // world edge vignette
    const eg = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.32, W / 2, H / 2, Math.max(W, H) * 0.62); eg.addColorStop(0, 'rgba(0,0,0,0)'); eg.addColorStop(1, 'rgba(0,8,12,.62)'); c.fillStyle = eg; c.fillRect(0, 0, W, H);
    this.terrain = cv;
  }

  randPos(margin = 120, avoid = null, minD = 0) {
    for (let i = 0; i < 30; i++) { const x = margin + this.rng() * (W - margin * 2), y = margin + this.rng() * (H - margin * 2); if (!avoid || Math.hypot(x - avoid.x, y - avoid.y) > minD) return { x, y }; }
    return { x: W / 2, y: H / 2 };
  }

  initEntities() {
    const rng = this.rng, p = this.player, prog = this.prog;
    this.foods = []; this.critters = []; this.beasts = []; this.particles = []; this.floats = []; this.rings = [];
    for (let i = 0; i < 66; i++) this.spawnFood();
    for (let i = 0; i < 26; i++) { const pos = this.randPos(100, p, 180); this.critters.push(this.makeCritter(pos.x, pos.y, i % 5 === 0)); }
    for (let i = 0; i < 10; i++) { const pos = this.randPos(160, p, 520); this.beasts.push(this.makeBeast(pos.x, pos.y)); }
    this.kin = [];
    for (let i = 0; i < 9; i++) { const pos = this.randPos(220, p, 300); this.kin.push({ x: pos.x, y: pos.y, hx: pos.x, hy: pos.y, angle: rng() * TAU, phase: rng() * TAU, joined: false, cd: 0, tx: pos.x, ty: pos.y, wait: rng() * 3, walk: 0 }); }
    for (let i = 0; i < Math.min(4, prog.pets || 0); i++) { const k = this.critters[i]; if (k) { k.joined = true; k.pet = true; k.spawnT = 999; } }
    // nest site & migration beacons & apex arena
    this.nestSite = { x: p.x + 150, y: p.y - 70 };
    this.beacons = [{ x: W * 0.14, y: H * 0.24, used: false, name: 'Sunken Grotto' }, { x: W * 0.86, y: H * 0.2, used: false, name: 'Highland Spire' }, { x: W * 0.82, y: H * 0.84, used: false, name: 'Elder Shore' }];
    this.apex = { x: W - 330, y: H - 320, hx: W - 330, hy: H - 320, hp: 540, maxHp: 540, r: 66, angle: Math.PI, phase: 0, aggro: false, hitCd: 0, flash: 0, alive: true, walk: 0, stun: 0 };
    if (prog.epicDefeated) { this.apex.alive = false; this.apex.hp = 0; }
    for (let i = 0; i < this.nestLevel; i++) this.particles.push({ x: this.nestSite.x + (i - 1) * 26, y: this.nestSite.y, vx: 0, vy: 0, life: 99, max: 99, col: '#ffc66b', size: 0 });
  }
  spawnFood() { const pos = this.randPos(90, this.player, 100); this.foods.push({ x: pos.x, y: pos.y, r: 6 + this.rng() * 3.5, phase: this.rng() * TAU, kind: 'mote', grow: 0 }); }
  makeCritter(x, y, pet = false) {
    const rng = this.rng;
    return { x, y, vx: 0, vy: 0, angle: rng() * TAU, phase: rng() * TAU, r: pet ? 15 + rng() * 4 : 11 + rng() * 5, hp: 1, kind: 'critter', pet, joined: false, body: pet ? '#ffd27a' : pick(rng, ['#e8c078', '#cfe0a0', '#e7a0a8', '#b5c8ee', '#d8b4f0']), accent: pet ? '#fff2c8' : '#fff1cf', spd: 60 + rng() * 60, tx: x, ty: y, wait: rng() * 2, spawnT: rng() * 6, walk: 0 };
  }
  makeBeast(x, y) {
    const rng = this.rng;
    return { x, y, vx: 0, vy: 0, hx: x, hy: y, angle: rng() * TAU, phase: rng() * TAU, r: 24 + rng() * 7, hp: 36, maxHp: 36, kind: 'beast', body: pick(rng, ['#8e6b5a', '#7b5c86', '#9a5c4a', '#5e6d86']), accent: '#ffb27a', spd: 112 + rng() * 26, atk: 9, hitCd: 0, tx: x, ty: y, wait: rng() * 3, aggro: false, flash: 0, walk: 0, growl: 0 };
  }

  // ───────────── UI ─────────────
  buildUI() {
    const sp = this.save.species, pd = pathDef(sp.path), env = this.env;
    const chips = [['ev-dna', 'DNA', 0, 'gold'], ['ev-biomass', 'Biomass', 0, ''], ['ev-pack', 'Pack', 0, 'teal'], ['ev-pets', 'Pets', 0, 'violet']];
    this.app.stageUI.innerHTML = `
      <div class="stage-hud ev-hud">
        <div class="stage-top hud-hideable"><div class="stage-objective glass">
          <div class="stage-badge">II</div>
          <div class="so-main"><span class="kicker">STAGE 02 · EVOLIA · ${env === 'aquatic' ? 'AQUATIC' : 'LAND'} AGE</span><b id="ev-objective">Grow neural mass — feed, hunt, bond and nest</b><div class="obj-bar"><i id="ev-obj-bar"></i></div></div>
          <span class="obj-num" id="ev-obj-num">0 / 100</span>
        </div></div>
        <div class="st-chips hud-hideable">${chips.map(([id, lab, , cls]) => `<div class="chip ${cls}"><i></i>${lab} <b id="${id}">0</b></div>`).join('')}</div>
        <aside class="st-left glass stage-panel hud-hideable ev-panel">
          <div class="ev-name-row"><div class="ev-orb" style="--c1:${sp.color};--c2:${sp.accent}"></div><div><span class="kicker">${escapeHtml(pd.name)} · ${escapeHtml(pd.trait)}</span><h3>${escapeHtml(sp.name || 'Primus')}</h3></div><span class="pill amber" id="ev-lvl">TIER 1</span></div>
          <div class="ev-hp"><div class="ev-hp-top"><span>Vitality</span><b id="ev-hp-txt">0 / 0</b></div><div class="hp-bar"><i id="ev-hp-bar" style="width:100%"></i></div></div>
          <div class="ev-stats" id="ev-stats"></div>
          <div class="ev-pack-row"><span class="kicker">PACK</span><div class="ev-pips" id="ev-pips"></div></div>
        </aside>
        <div class="st-actionbar hud-hideable ev-actions" id="ev-actions">
          <button class="st-abtn" data-act="evolve"><span class="sa-ic">✦</span><b>EVOLVE</b><small>V · <span id="ev-dna-btn">0</span> DNA</small></button>
          <button class="st-abtn" data-act="interact" id="ev-interact"><span class="sa-ic">◉</span><b id="ev-interact-label">EXPLORE</b><small>E</small></button>
          <button class="st-abtn" data-act="rally" id="ev-rally"><span class="sa-ic">♫</span><b>RALLY</b><small>Q</small></button>
          <button class="st-abtn" data-act="dash" id="ev-dashbtn"><span class="sa-ic">≋</span><b>DASH</b><small>SPACE</small></button>
          <button class="st-abtn primary" data-act="ascend" id="ev-ascend" disabled><span class="sa-ic">➤</span><b>ASCEND</b><small>TO SPAWNIA</small></button>
        </div>
        <div class="st-joy" id="ev-joy"><div class="st-joy-base"><div class="st-joy-knob" id="ev-knob"></div></div><span class="st-joy-label">MOVE</span></div>
        <div class="stage-hint desktop-hint"><kbd>WASD</kbd> move · <kbd>SPACE</kbd> dash · <kbd>E</kbd> interact · <kbd>Q</kbd> rally · <kbd>V</kbd> evolve</div>
        <div id="ev-finale"></div>
      </div>`;
    const q = id => this.app.stageUI.querySelector(id);
    this.els = { objective: q('#ev-objective'), objBar: q('#ev-obj-bar'), objNum: q('#ev-obj-num'), dna: q('#ev-dna'), biomass: q('#ev-biomass'), pack: q('#ev-pack'), pets: q('#ev-pets'), hpTxt: q('#ev-hp-txt'), hpBar: q('#ev-hp-bar'), stats: q('#ev-stats'), pips: q('#ev-pips'), lvl: q('#ev-lvl'), interact: q('#ev-interact'), interactLabel: q('#ev-interact-label'), ascend: q('#ev-ascend'), dashBtn: q('#ev-dashbtn'), rally: q('#ev-rally'), actions: q('#ev-actions') };
    this.joystick = new TouchJoystick(q('#ev-joy'), q('#ev-knob'));
    q('#ev-actions').addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b || b.disabled) return; this.doAction(b.dataset.act); });
    this.uiCache = {};
  }
  doAction(act) {
    this.app.audio.unlock();
    if (act === 'evolve') this.openEvolve();
    else if (act === 'interact') this.interact();
    else if (act === 'rally') this.rally();
    else if (act === 'dash') this.dash();
    else if (act === 'ascend') this.tryAscend();
  }
  onKeyDown(e) {
    if (!this.active || this.app.modalOpen) return;
    if (e.target?.matches?.('input, textarea, select')) return;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
    this.keys.add(e.code);
    if (e.repeat) return;
    if (e.code === 'Space') this.dash();
    else if (e.code === 'KeyE') this.interact();
    else if (e.code === 'KeyQ') this.rally();
    else if (e.code === 'KeyV') this.openEvolve();
  }
  setText(el, key, val) { if (el && this.uiCache[key] !== val) { this.uiCache[key] = val; el.textContent = val; } }
  setHtml(el, key, val) { if (el && this.uiCache[key] !== val) { this.uiCache[key] = val; el.innerHTML = val; } }
  syncUI(force = false) {
    if (!this.els) return; if (force) this.uiCache = {};
    const p = this.player, prog = this.prog, e = this.els, st = this.stats, lvl = this.brainTier();
    this.setText(e.dna, 'dna', String(this.save.dna || 0));
    this.setText(e.biomass, 'bio', String(Math.floor(p.biomass)));
    this.setText(e.pack, 'pack', `${this.joinedKin()} / ${this.packCap}`);
    this.setText(e.pets, 'pets', String(this.petsCount));
    this.setText(e.objNum, 'objNum', `${Math.floor(p.brain)} / 100`);
    if (this.uiCache.objBar !== Math.floor(p.brain)) { this.uiCache.objBar = Math.floor(p.brain); e.objBar.style.width = clamp(p.brain, 0, 100) + '%'; }
    this.setText(e.hpTxt, 'hpTxt', `${Math.max(0, Math.ceil(p.hp))} / ${st.maxHp}`);
    if (this.uiCache.hpBar !== Math.ceil(p.hp)) { this.uiCache.hpBar = Math.ceil(p.hp); e.hpBar.style.width = clamp(p.hp / st.maxHp, 0, 1) * 100 + '%'; e.hpBar.style.background = p.hp / st.maxHp < 0.32 ? 'linear-gradient(90deg,#e24c64,#ff9a8a)' : ''; }
    this.setText(e.lvl, 'lvl', `TIER ${lvl}`);
    this.setText(this.app.stageUI.querySelector('#ev-dna-btn') || document.getElementById('ev-dna-btn'), 'dnaBtn', String(this.save.dna || 0));
    const statHtml = `<div><span>Speed</span><b>${Math.round(st.speed)}</b></div><div><span>Attack</span><b>${Math.round(st.attack)}</b></div><div><span>Vitality</span><b>${st.maxHp}</b></div><div><span>Senses</span><b>${Math.round(st.sense)}</b></div><div><span>Charisma</span><b>${st.charisma.toFixed(1)}×</b></div><div><span>Hunts</span><b>${prog.hunts || 0}</b></div>`;
    this.setHtml(e.stats, 'stats', statHtml);
    const joined = this.joinedKin(); let pips = '';
    for (let i = 0; i < Math.max(this.packCap, joined); i++) pips += `<i class="${i < joined ? 'on' : ''}"></i>`;
    this.setHtml(e.pips, 'pips', pips);
    const ready = p.brain >= 100 && prog.epicDefeated;
    if (this.uiCache.ready !== ready) { this.uiCache.ready = ready; e.ascend.disabled = !ready; }
    let obj;
    if (p.brain >= 100 && prog.epicDefeated) obj = 'Neural apex reached — ascend to Spawnia';
    else if (prog.epicDefeated) obj = 'The Apex has fallen — finish growing to 100 neural mass';
    else if (p.brain >= 100) obj = 'Defeat the horned Apex at the world\'s edge';
    else if (p.brain >= 30) obj = 'Bond your pack, build a nest, and challenge the Apex';
    else obj = 'Feed, hunt, bond with kin and grow neural mass';
    this.setText(e.objective, 'objective', obj);
    const prompt = this.prompt;
    this.setText(e.interactLabel, 'interactLabel', prompt ? prompt.verb : 'EXPLORE');
    if (this.uiCache.promptKey !== (prompt ? prompt.verb : '')) { this.uiCache.promptKey = prompt ? prompt.verb : ''; e.interact.classList.toggle('ready', !!prompt && prompt.enabled !== false); e.interact.disabled = !prompt || prompt.enabled === false; }
    if (this.uiCache.rallyCd !== Math.floor(p.rallyCd * 10)) { this.uiCache.rallyCd = Math.floor(p.rallyCd * 10); e.rally.classList.toggle('cooling', p.rallyCd > 0); }
  }

  // ───────────── gameplay helpers ─────────────
  float(x, y, str, col = '#7fffe6') { this.floats.push({ x: x + (Math.random() - 0.5) * 20, y, str, col, life: 0, max: 1.35 }); }
  ring(x, y, r, max, col, dur = 0.6) { this.rings.push({ x, y, r, max, col, life: 0, dur }); }
  burst(x, y, col, n = 8, spd = 130) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, s = spd * (0.35 + Math.random() * 0.75); this.particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0, max: 0.45 + Math.random() * 0.45, col, size: 2 + Math.random() * 3 }); } }
  dash() {
    const p = this.player; if (p.dashCd > 0) return;
    let inp = this.inputVec(); if (Math.hypot(inp.x, inp.y) < 0.1) { inp = { x: Math.cos(p.angle), y: Math.sin(p.angle) }; }
    const l = Math.hypot(inp.x, inp.y) || 1; p.dashDir = { x: inp.x / l, y: inp.y / l }; p.dashT = 0.2; p.dashCd = Math.max(0.65, 1.05 - (this.save.species.creatorInvest.fins || 0) * 0.04 - (this.save.species.path === 'swift' ? 0.12 : 0)); p.hitSet = new Set();
    this.app.audio.sfx('dash'); this.ring(p.x, p.y, p.r, p.r + 90, this.save.species.color, 0.4);
  }
  inputVec() {
    const k = keyVector(this.keys), j = this.joystick;
    let x = k.x + (j ? j.x : 0), y = k.y + (j ? j.y : 0); const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; }
    return { x, y };
  }
  rally() {
    const p = this.player; if (p.rallyCd > 0) { this.app.toast('Your call is still echoing — rally again in a moment.', 'info', 1500); return; }
    p.rallyCd = 6;
    this.app.audio.sfx('charm'); this.ring(p.x, p.y, p.r, 240, '#ffd27a', 0.7); this.ring(p.x, p.y, p.r, 430, '#7fffe6', 1.0);
    let recruited = 0;
    for (const k of this.kin) {
      if (k.joined || Math.hypot(k.x - p.x, k.y - p.y) > 460) continue;
      if (this.joinedKin() >= this.packCap) break;
      k.joined = true; recruited++;
    }
    for (const c of this.critters) { if (!c.pet || c.joined) continue; if (Math.hypot(c.x - p.x, c.y - p.y) < 360) { c.joined = true; } }
    if (recruited) { this.social += recruited * 2; this.addBrain(recruited * 3, 'pack', p.x, p.y, '#7fffe6'); this.addDNA(recruited * 3); this.app.sfx?.('charm'); this.app.toast(`${recruited} kin answered your call and joined the pack.`, 'teal'); }
    else if (this.joinedKin() >= this.packCap) this.app.toast('Your pack is full — evolve a Crest to bond more kin.', 'info', 2200);
    else this.app.toast('No unbound kin are close enough to hear you. Seek out kin among the wilds.', 'info', 2400);
    this.syncUI();
  }
  findPrompt() {
    const p = this.player, prog = this.prog; let best = null, bd = 1e9;
    const consider = (d, radius, item) => { if (d < radius && d < bd) { bd = d; best = item; } };
    for (const k of this.kin) { const d = Math.hypot(k.x - p.x, k.y - p.y); if (k.joined) { if (k.cd <= 0) consider(d, 95, { kind: 'greet', kin: k, verb: 'GREET', x: k.x, y: k.y, enabled: true }); } else consider(d, 105, { kind: 'bond', kin: k, verb: this.joinedKin() >= this.packCap ? 'PACK FULL' : 'BOND', x: k.x, y: k.y, enabled: this.joinedKin() < this.packCap }); }
    for (const c of this.critters) { if (!c.pet || c.joined || c.dead) continue; const d = Math.hypot(c.x - p.x, c.y - p.y); consider(d, 100, { kind: 'pet', critter: c, verb: 'TAME', x: c.x, y: c.y, enabled: true }); }
    const dn = Math.hypot(this.nestSite.x - p.x, this.nestSite.y - p.y);
    if (this.nestLevel < 3 && p.biomass >= 20) consider(dn, 140, { kind: 'nest', verb: 'BUILD NEST', x: this.nestSite.x, y: this.nestSite.y, enabled: true });
    else consider(dn, 140, { kind: 'rest', verb: 'REST & HEAL', x: this.nestSite.x, y: this.nestSite.y, enabled: p.hp < this.stats.maxHp - 2 });
    for (const b of this.beacons) { if (b.used) continue; const d = Math.hypot(b.x - p.x, b.y - p.y); consider(d, 150, { kind: 'migrate', beacon: b, verb: 'MIGRATE', x: b.x, y: b.y, enabled: true }); }
    if (this.apex.alive) { const d = Math.hypot(this.apex.x - p.x, this.apex.y - p.y); consider(d, 300, { kind: 'apex', verb: 'CHALLENGE APEX', x: this.apex.x, y: this.apex.y, enabled: true }); }
    return best;
  }
  interact() {
    const pr = this.prompt || (this.prompt = this.findPrompt()); if (!pr) return;
    if (pr.enabled === false) { this.app.toast(pr.kind === 'bond' ? 'Your pack is full — evolve a Crest to bond more kin.' : 'You are already at full strength.', 'info', 2200); this.app.audio.sfx('ui'); return; }
    const p = this.player, prog = this.prog;
    if (pr.kind === 'bond') {
      pr.kin.joined = true; pr.kin.cd = 2; this.social += 4; prog.pack = this.joinedKin();
      this.addBrain(4, 'bond', pr.kin.x, pr.kin.y - 20, '#ffd27a'); this.addDNA(4); this.app.audio.sfx('charm'); this.ring(pr.kin.x, pr.kin.y, 20, 90, '#ffd27a', 0.5);
      this.float(pr.kin.x, pr.kin.y - 38, 'JOINED PACK', '#ffd27a');
    } else if (pr.kind === 'greet') {
      pr.kin.cd = 6; this.addBrain(1.2, 'social', pr.kin.x, pr.kin.y - 20, '#7fffe6'); this.social += 1; this.app.audio.sfx('charm'); this.ring(pr.kin.x, pr.kin.y, 14, 60, '#7fffe6', 0.45);
    } else if (pr.kind === 'pet') {
      const c = pr.critter; c.joined = true; this.petsCount++; this.addBrain(2.5, 'pet', c.x, c.y - 20, '#c9a8ff'); this.addDNA(5); this.app.audio.sfx('charm'); this.app.toast(`You tamed a wild ${this.env === 'aquatic' ? 'glider' : 'puff-paw'}! It will follow and help you fight.`, 'teal'); this.ring(c.x, c.y, 16, 80, '#c9a8ff', 0.5);
    } else if (pr.kind === 'nest') {
      p.biomass -= 20; this.nestLevel++; this.addBrain(5, 'nest', this.nestSite.x, this.nestSite.y - 30, '#ffc66b'); this.addDNA(6); p.hp = this.stats.maxHp;
      this.app.audio.sfx('chime'); this.ring(this.nestSite.x, this.nestSite.y, 30, 170, '#ffc66b', 0.8); this.app.toast(`Nest woven (${this.nestLevel}/3). Your pack rests here and recovers.`, 'gold');
    } else if (pr.kind === 'rest') {
      if (p.hp < this.stats.maxHp) { p.hp = this.stats.maxHp; this.app.audio.sfx('heart'); this.ring(p.x, p.y, p.r, 120, '#7fffe6', 0.6); this.float(p.x, p.y - p.r - 16, 'RESTORED', '#7fffe6'); }
    } else if (pr.kind === 'migrate') {
      pr.beacon.used = true; this.migrations++; this.addBrain(5, 'migration', pr.beacon.x, pr.beacon.y - 40, '#ffd27a'); this.addDNA(12); this.app.audio.sfx('level'); this.ring(pr.beacon.x, pr.beacon.y, 24, 220, '#ffd27a', 0.9); this.app.toast(`Migration complete — your lineage reaches ${pr.beacon.name}.`, 'gold');
      for (const k of this.kin) if (k.joined) { k.x = p.x + (Math.random() - 0.5) * 90; k.y = p.y + (Math.random() - 0.5) * 90; }
    } else if (pr.kind === 'apex') {
      if (!this.apex.alive) return;
      if (!this.apex.aggro) { this.apex.aggro = true; this.app.audio.sfx('rumble'); this.app.toast('The Apex turns toward you. Dash through it to strike — avoid its horns!', 'warn', 4200); }
    }
    this.prompt = null; this.syncUI();
  }
  tryAscend() {
    const p = this.player, prog = this.prog;
    if (p.brain < 100 || !prog.epicDefeated) { this.app.toast(!prog.epicDefeated ? 'Defeat the Apex and reach 100 neural mass before ascending.' : 'Grow to 100 neural mass before ascending.', 'warn'); return; }
    const already = !!prog.completed;
    this.saveCurrent();
    this.app.completeStage(2, { bonus: already ? 0 : 50, title: 'The age of creatures matures', text: 'Your species now rules land and sea. Packs follow your calls, and the Apex no longer troubles the valley. A new age of tribes and fire awaits.' });
  }
  syncUI() { this.syncUI(false); }

  // ───────────── update ─────────────
  update(dt) {
    this.time += dt;
    const p = this.player, prog = this.prog, st = this.stats;
    // cooldowns
    p.dashCd = Math.max(0, p.dashCd - dt); p.invuln = Math.max(0, p.invuln - dt); p.flash = Math.max(0, p.flash - dt); p.rallyCd = Math.max(0, p.rallyCd - dt); p.atkCd = Math.max(0, p.atkCd - dt);
    if (p.dashT > 0) p.dashT -= dt;
    // movement
    const inp = this.inputVec(); const speed = st.speed * (p.dashT > 0 ? 3.0 : 1);
    let vx, vy;
    if (p.dashT > 0) { vx = p.dashDir.x * speed; vy = p.dashDir.y * speed; }
    else { vx = inp.x * speed; vy = inp.y * speed; }
    const drag = Math.pow(0.0008, dt);
    p.vx = p.vx * drag + vx * (1 - drag); p.vy = p.vy * drag + vy * (1 - drag);
    p.x = clamp(p.x + p.vx * dt, 50, W - 50); p.y = clamp(p.y + p.vy * dt, 50, H - 50);
    if (Math.hypot(p.vx, p.vy) > 25) { p.angle = Math.atan2(p.vy, p.vx); p.walk += dt * (2 + Math.hypot(p.vx, p.vy) * 0.018); }
    // dash trails
    if (p.dashT > 0) { this.particles.push({ x: p.x - Math.cos(p.angle) * p.r * 0.6, y: p.y - Math.sin(p.angle) * p.r * 0.6, vx: -p.vx * 0.1 + (Math.random() - 0.5) * 40, vy: -p.vy * 0.1 + (Math.random() - 0.5) * 40, life: 0, max: 0.32, col: this.save.species.color, size: 3 + Math.random() * 3 }); }
    // food magnetism & eating
    const mag = st.magnet + (this.brainTier() - 1) * 10;
    for (const f of this.foods) {
      if (f.eaten) { f.respawn = (f.respawn || 0) - dt; if (f.respawn <= 0) { const pos = this.randPos(90, p, 320); f.x = pos.x; f.y = pos.y; f.eaten = false; } continue; }
      const dx = p.x - f.x, dy = p.y - f.y, d = Math.hypot(dx, dy);
      if (d < mag) { const k = 1 - d / mag; f.x += dx * k * Math.min(1, dt * 5.2); f.y += dy * k * Math.min(1, dt * 5.2); }
      if (d < p.r + f.r + 12) {
        f.eaten = true; f.respawn = 7 + this.rng() * 8; p.biomass += 6; this.addBrain(1.05, 'nutrients', f.x, f.y - 8, '#7fffe6'); if (Math.random() < 0.35) this.addDNA(1);
        this.burst(f.x, f.y, this.env === 'aquatic' ? '#9fe8ff' : '#ffd27a', 6, 90); this.app.audio.sfx('pop', 0.7);
      }
    }
    p.biomass = Math.min(999, p.biomass);
    // critters
    for (const c of this.critters) {
      if (c.dead) { c.spawnT -= dt; if (c.spawnT <= 0) { const pos = this.randPos(100, p, 380); c.dead = false; c.x = pos.x; c.y = pos.y; c.vx = c.vy = 0; c.hp = 1; } continue; }
      const dx = c.x - p.x, dy = c.y - p.y, d = Math.hypot(dx, dy) || 1;
      if (c.joined) {
        // pet follows player / attacks nearest beast
        let tx = p.x - Math.cos(p.angle) * 66 + Math.cos(c.phase) * 36, ty = p.y - Math.sin(p.angle) * 66 + Math.sin(c.phase) * 36;
        const foe = this.nearestFoe(c.x, c.y, 210);
        if (foe) { tx = foe.x + Math.cos(c.phase + this.time) * 30; ty = foe.y + Math.sin(c.phase + this.time) * 30; if (Math.hypot(foe.x - c.x, foe.y - c.y) < foe.r + 26 + c.r) { this.hurtFoe(foe, 12 * dt, false); } }
        if (Math.hypot(p.x - c.x, p.y - c.y) > 620) { c.x = p.x + 40; c.y = p.y + 40; }
        const ax = tx - c.x, ay = ty - c.y, ad = Math.hypot(ax, ay);
        if (ad > 6) { c.x += (ax / ad) * Math.min(ad, c.spd * 2.1 * dt); c.y += (ay / ad) * Math.min(ad, c.spd * 2.1 * dt); c.angle = Math.atan2(ay, ax); c.walk += dt * 8; }
        continue;
      }
      // wild critter: flee when player near
      c.wait -= dt; c.spawnT -= dt;
      const flee = d < 250 && p.dashT <= 0 ? 1 : d < 200 ? 1 : 0;
      if (flee) { const tx = c.x + dx / d * 60, ty = c.y + dy / d * 60; c.x = clamp(c.x + (dx / d) * c.spd * 1.35 * dt, 40, W - 40); c.y = clamp(c.y + (dy / d) * c.spd * 1.35 * dt, 40, H - 40); c.angle = Math.atan2(dy, dx); c.walk += dt * 9; c.wait = 0.8; }
      else {
        if (c.wait <= 0) { c.tx = clamp(c.x + (this.rng() - 0.5) * 260, 60, W - 60); c.ty = clamp(c.y + (this.rng() - 0.5) * 260, 60, H - 60); c.wait = 1.5 + this.rng() * 2.5; }
        const ax = c.tx - c.x, ay = c.ty - c.y, ad = Math.hypot(ax, ay); if (ad > 8) { c.x += (ax / ad) * c.spd * 0.55 * dt; c.y += (ay / ad) * c.spd * 0.55 * dt; c.angle = Math.atan2(ay, ax); c.walk += dt * 5; }
      }
      // dash kill
      if (p.dashT > 0 && d < p.r + c.r + 18 && !p.hitSet.has(c)) {
        p.hitSet.add(c); c.dead = true; c.spawnT = 7 + this.rng() * 8; prog.hunts = (prog.hunts || 0) + 1;
        p.biomass += 10; this.addBrain(2.2, 'hunt', c.x, c.y - 10, '#ffb27a'); this.addDNA(3); this.app.audio.sfx('eat');
        this.burst(c.x, c.y, c.body, 12, 140); this.ring(c.x, c.y, c.r, c.r + 60, '#ffd27a', 0.45);
        this.foods.push({ x: c.x, y: c.y, r: 8, phase: Math.random() * TAU, kind: 'meat', eaten: false, big: true, respawn: 0 });
      }
    }
    // beasts
    for (const b of this.beasts) {
      b.flash = Math.max(0, b.flash - dt); b.hitCd = Math.max(0, b.hitCd - dt); b.growl = Math.max(0, b.growl - dt);
      const dx = p.x - b.x, dy = p.y - b.y, d = Math.hypot(dx, dy) || 1;
      const ally = this.nearestAlly(b.x, b.y, 170);
      if (d < 430 || b.aggro || ally) b.aggro = d < 760;
      let tx, ty, spd = b.spd;
      if (b.aggro) {
        const tgt = d < 430 ? p : (ally || p); tx = tgt.x; ty = tgt.y; spd *= 1.35;
        if (d < b.r + p.r - 4 && b.hitCd <= 0) { b.hitCd = 1.05; this.hurtPlayer(b.atk + this.brainTier() * 0.8, b); }
      } else {
        b.wait -= dt; if (b.wait <= 0) { b.tx = clamp(b.hx + (this.rng() - 0.5) * 420, 80, W - 80); b.ty = clamp(b.hy + (this.rng() - 0.5) * 420, 80, H - 80); b.wait = 2 + this.rng() * 3; }
        tx = b.tx; ty = b.ty; spd *= 0.45;
      }
      const ax = tx - b.x, ay = ty - b.y, ad = Math.hypot(ax, ay);
      if (ad > 8) { b.x += (ax / ad) * Math.min(ad, spd * dt); b.y += (ay / ad) * Math.min(ad, spd * dt); b.angle = Math.atan2(ay, ax); b.walk += dt * 6; }
      if (p.dashT > 0 && d < p.r + b.r + 14 && !p.hitSet.has(b)) {
        p.hitSet.add(b); const dmg = st.attack + 10; this.hurtFoe(b, dmg, true); b.aggro = true;
        b.x += (dx / d) * 26; b.y += (dy / d) * 26; p.vx *= 0.55; p.vy *= 0.55;
        this.app.audio.sfx('hit', 0.8); this.burst(b.x, b.y, '#ffb27a', 8, 170); this.float(b.x, b.y - b.r - 10, `-${Math.round(dmg)}`, '#ffd27a');
      }
    }
    // apex
    const a = this.apex;
    a.flash = Math.max(0, a.flash - dt); a.hitCd = Math.max(0, a.hitCd - dt); a.stun = Math.max(0, a.stun - dt);
    if (a.alive) {
      const dx = p.x - a.x, dy = p.y - a.y, d = Math.hypot(dx, dy) || 1;
      if (d < 560) a.aggro = true;
      if (a.aggro) {
        const spd = a.stun > 0 ? 0 : 150;
        if (d > a.r + p.r - 10) { a.x += (dx / d) * spd * dt; a.y += (dy / d) * spd * dt; a.angle = Math.atan2(dy, dx); a.walk += dt * 4.2; }
        if (d < a.r + p.r + 2 && a.hitCd <= 0) { a.hitCd = 1.1; this.hurtPlayer(19 + this.brainTier() * 1.5, a); p.vx += (dx / d) * 340; p.vy += (dy / d) * 340; }
        if (d > 760) { a.aggro = false; }
      }
      if (p.dashT > 0 && d < p.r + a.r + 12 && !p.hitSet.has(a)) {
        p.hitSet.add(a); const dmg = st.attack + 12; this.hurtFoe(a, dmg, true); a.stun = 0.28; this.app.audio.sfx('hit', 1);
        this.burst(a.x, a.y, '#ff8a5c', 14, 200); this.float(a.x, a.y - a.r - 12, `-${Math.round(dmg)}`, '#ffb27a');
      }
      if (a.hp <= 0) {
        a.alive = false; a.aggro = false; prog.epicDefeated = true; this.app.audio.sfx('bang'); this.ring(a.x, a.y, 60, 420, '#ffc66b', 1.3); this.burst(a.x, a.y, '#ffc66b', 30, 280);
        this.addBrain(22, 'APEX SLAIN', a.x, a.y - 80, '#ffd27a'); this.addDNA(90);
        this.app.toast('The Apex falls! Its territory is yours. Finish growing to 100 neural mass, then ascend.', 'gold', 5200);
        p.hp = st.maxHp; this.saveCurrent();
      }
    }
    // kin AI
    let idx = 0;
    for (const k of this.kin) {
      k.cd = Math.max(0, k.cd - dt); k.phase += dt;
      if (k.joined) {
        idx++;
        const foe = this.nearestFoe(k.x, k.y, 190);
        let tx = p.x - Math.cos(p.angle - 0.6) * (52 + idx * 12) - Math.sin(p.angle - 0.6) * ((idx % 2 ? 1 : -1) * 34 + idx * 8), ty = p.y - Math.sin(p.angle - 0.6) * (52 + idx * 12) + Math.cos(p.angle - 0.6) * ((idx % 2 ? 1 : -1) * 34 + idx * 8);
        if (foe && Math.hypot(foe.x - p.x, foe.y - p.y) < 420) { tx = foe.x + Math.cos(k.phase * 1.7 + idx) * (foe.r + 18); ty = foe.y + Math.sin(k.phase * 1.7 + idx) * (foe.r + 18); if (Math.hypot(foe.x - k.x, foe.y - k.y) < foe.r + 34) { this.hurtFoe(foe, (7 + (this.save.species.creatorInvest.limbs || 0) * 2 + (this.save.species.creatorInvest.bulk || 0) * 3) * dt, false); } }
        if (Math.hypot(p.x - k.x, p.y - k.y) > 650) { k.x = p.x + (Math.random() - 0.5) * 80; k.y = p.y + (Math.random() - 0.5) * 80; }
        const ax = tx - k.x, ay = ty - k.y, ad = Math.hypot(ax, ay);
        if (ad > 6) { k.x += (ax / ad) * Math.min(ad, st.speed * 1.22 * dt); k.y += (ay / ad) * Math.min(ad, st.speed * 1.22 * dt); k.angle = Math.atan2(ay, ax); k.walk += dt * 8; }
      } else {
        k.wait -= dt;
        if (k.wait <= 0) { k.tx = clamp(k.hx + (this.rng() - 0.5) * 300, 80, W - 80); k.ty = clamp(k.hy + (this.rng() - 0.5) * 300, 80, H - 80); k.wait = 2 + this.rng() * 3; }
        const ax = k.tx - k.x, ay = k.ty - k.y, ad = Math.hypot(ax, ay); if (ad > 8) { k.x += (ax / ad) * 58 * dt; k.y += (ay / ad) * 58 * dt; k.angle = Math.atan2(ay, ax); k.walk += dt * 5; }
      }
    }
    // particles / floats / rings
    for (let i = this.particles.length - 1; i >= 0; i--) { const q = this.particles[i]; if (q.max < 3) { q.life += dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= 0.94; q.vy *= 0.94; if (q.life >= q.max) this.particles.splice(i, 1); } }
    for (let i = this.floats.length - 1; i >= 0; i--) { const f = this.floats[i]; f.life += dt; f.y -= 28 * dt; if (f.life >= f.max) this.floats.splice(i, 1); }
    for (let i = this.rings.length - 1; i >= 0; i--) { const r = this.rings[i]; r.life += dt; r.r = lerp(r.r, r.max, 1 - Math.exp(-6 * dt)); if (r.life >= r.dur) this.rings.splice(i, 1); }
    // ambient particles (screen-space-ish spawn around player)
    if (Math.random() < dt * 7) { const a2 = Math.random() * TAU, rad = 200 + Math.random() * 380; this.particles.push({ x: p.x + Math.cos(a2) * rad, y: p.y + Math.sin(a2) * rad, vx: (Math.random() - 0.5) * 16, vy: -10 - Math.random() * 18, life: 0, max: 2.2 + Math.random() * 1.6, col: this.env === 'aquatic' ? '#bff3ff' : '#fff0b8', size: 1.2 + Math.random() * 1.8, soft: true }); }
    // prompt + UI
    this.prompt = this.findPrompt();
    this.uiTimer -= dt; if (this.uiTimer <= 0) { this.uiTimer = 0.12; this.syncUI(); }
    // camera
    const zoom = clamp(Math.min(this.view.w / 1280, this.view.h / 800), 0.62, 1.15);
    this.zoom = zoom; const vw = this.view.w / zoom, vh = this.view.h / zoom;
    this.cam = this.cam || { x: p.x, y: p.y, shake: 0 };
    this.cam.x = clamp(lerp(this.cam.x, p.x + p.vx * 0.12, 1 - Math.exp(-4 * dt)), Math.min(vw / 2, W / 2), Math.max(W - vw / 2, W / 2));
    this.cam.y = clamp(lerp(this.cam.y, p.y + p.vy * 0.12, 1 - Math.exp(-4 * dt)), Math.min(vh / 2, H / 2), Math.max(H - vh / 2, H / 2));
    this.cam.shake = Math.max(0, this.cam.shake - dt * 3);
  }

  nearestFoe(x, y, range) {
    let best = null, bd = range;
    for (const b of this.beasts) { if (b.hp <= 0) continue; const d = Math.hypot(b.x - x, b.y - y); if (d < bd) { bd = d; best = b; } }
    if (this.apex.alive) { const d = Math.hypot(this.apex.x - x, this.apex.y - y); if (d < bd + 60) { if (d < range) return this.apex; } }
    return best;
  }
  nearestAlly(x, y, range) {
    let best = null, bd = range;
    for (const k of this.kin) if (k.joined) { const d = Math.hypot(k.x - x, k.y - y); if (d < bd) { bd = d; best = k; } }
    for (const c of this.critters) if (c.joined && !c.dead) { const d = Math.hypot(c.x - x, c.y - y); if (d < bd) { bd = d; best = c; } }
    return best;
  }
  hurtFoe(foe, dmg, showFlash) {
    if (foe === this.apex) { foe.hp = Math.max(0, foe.hp - dmg); if (showFlash) foe.flash = 0.16; }
    else {
      foe.hp -= dmg; if (showFlash) foe.flash = 0.16; foe.aggro = true;
      if (foe.hp <= 0 && foe.dead !== true) {
        foe.dead = true; foe.respawnT = 9 + this.rng() * 8; // reuse beasts list: hide dead
        const prog = this.prog; prog.hunts = (prog.hunts || 0) + 2;
        this.player.biomass += 14; this.addBrain(3.5 + this.brainTier() * 0.3, 'beast', foe.x, foe.y - 16, '#ffb27a'); this.addDNA(8);
        this.app.audio.sfx('eat'); this.burst(foe.x, foe.y, foe.body, 16, 190); this.ring(foe.x, foe.y, foe.r, foe.r + 90, '#ffd27a', 0.6);
        this.foods.push({ x: foe.x + 22, y: foe.y, r: 9, phase: Math.random() * TAU, kind: 'meat', eaten: false, big: true, respawn: 0 });
        foe.x = -9999; foe.hp = 0; foe.deadAt = this.time;
      }
    }
  }
  // revive dead beasts after a while
  updateBeastRespawns() {
    for (const b of this.beasts) {
      if (b.dead && this.time - b.deadAt > 16) { const pos = this.randPos(180, this.player, 620); b.x = pos.x; b.y = pos.y; b.hx = pos.x; b.hy = pos.y; b.hp = b.maxHp; b.dead = false; b.aggro = false; b.tx = pos.x; b.ty = pos.y; b.wait = 1; }
    }
  }
  hurtPlayer(dmg, source) {
    const p = this.player, st = this.stats; if (p.invuln > 0) return;
    const armor = (this.save.species.creatorInvest.bulk || 0) * 0.9 + (this.save.species.path === 'armored' ? 4 : 0);
    const real = Math.max(1, dmg - armor);
    p.hp -= real; p.invuln = 0.75; p.flash = 0.25; this.cam.shake = 1; this.app.audio.sfx('hurt');
    this.float(p.x, p.y - p.r - 14, `-${Math.round(real)}`, '#ff8b8b'); this.burst(p.x, p.y, '#ff7e9d', 8, 130);
    if (source) { const dx = p.x - source.x, dy = p.y - source.y, d = Math.hypot(dx, dy) || 1; p.vx += (dx / d) * 280; p.vy += (dy / d) * 280; }
    if (p.hp <= 0) {
      // never game over: the species regrows at its nest, losing a little biomass
      p.hp = st.maxHp; p.invuln = 2.2; p.biomass = Math.floor(p.biomass * 0.75);
      this.app.toast('Your creature falls — but the lineage survives. It regrows at the nest.', 'warn', 3600);
      this.ring(p.x, p.y, p.r, 300, '#ff8b8b', 0.9);
      // respawn at the nest site
      p.x = this.nestSite.x; p.y = this.nestSite.y + 40; p.vx = p.vy = 0;
      if (this.apex.alive) this.apex.aggro = false;
    }
    this.syncUI();
  }

  // ───────────── editor ─────────────
  openEvolve() {
    if (this.app.modalOpen) return;
    const save = this.save, sp = save.species, app = this.app;
    const inv = sp.creatorInvest;
    const traitHtml = () => TRAITS.map(tr => {
      const lvl = tr.k === 'bulk' ? (inv.bulk || 0) : (inv[tr.k] || 0), maxed = lvl >= tr.max, cost = tr.cost(lvl), afford = (save.dna || 0) >= cost;
      return `<div class="ev-trait ${maxed ? 'maxed' : ''}"><span class="et-glyph">${tr.glyph}</span><div class="et-info"><b>${tr.name} <em>${lvl} / ${tr.max}</em></b><span>${tr.desc}</span></div><button class="btn ${maxed ? 'btn-ghost' : 'btn-primary'} btn-sm" data-trait="${tr.k}" ${maxed || !afford ? 'disabled' : ''}>${maxed ? 'MAX' : `+ ${cost} DNA`}</button></div>`;
    }).join('');
    const statHtml = () => { const st = this.stats; return `<div class="et-stat"><span>Vitality</span><b>${st.maxHp}</b></div><div class="et-stat"><span>Speed</span><b>${Math.round(st.speed)}</b></div><div class="et-stat"><span>Attack</span><b>${Math.round(st.attack)}</b></div><div class="et-stat"><span>Senses</span><b>${Math.round(st.sense)}</b></div><div class="et-stat"><span>Charisma</span><b>${st.charisma.toFixed(1)}×</b></div><div class="et-stat"><span>Pack capacity</span><b>${st.packCap}</b></div>`; };
    const html = `<div class="evolve-grid">
      <div class="evolve-stage-wrap"><div class="evolve-stage"><canvas id="ev-preview"></canvas><div class="evolve-stage-tag"><span class="kicker">LIVE GENOME</span><b>${escapeHtml(sp.name || 'Primus')}</b></div></div>
        <div class="evolve-colors"><span class="kicker">SKIN</span><div class="ec-row" id="ev-colors">${COLORS.map(([c, a], i) => `<button class="swatch ${sp.color === c ? 'active' : ''}" data-ci="${i}" style="background:linear-gradient(135deg, ${c} 55%, ${a} 55%)" aria-label="Colour ${c}"></button>`).join('')}</div></div>
        <p class="birth-note">Traits are inherited by every descendant. Spend DNA earned from feeding, hunts, bonding and nests. Palette changes are free.</p></div>
      <div class="evolve-traits"><div class="drawer-label">ADAPTATIONS</div><div id="ev-traits">${traitHtml()}</div>
        <div class="drawer-label">CURRENT FORM</div><div class="et-stats" id="ev-et-stats">${statHtml()}</div>
        <div class="evolve-dna">DNA RESERVE <b id="ev-evolve-dna">${save.dna || 0}</b></div></div>
    </div>`;
    const modal = app.openModal({ kicker: 'EVOLIA · EVOLUTION', title: 'Shape the creature', subtitle: 'Spend DNA to rewrite your body. Changes apply instantly to your living species.', html, className: 'wide evolve-modal' });
    const root = modal.el, cv = root.querySelector('#ev-preview'), pc = cv.getContext('2d');
    const refresh = () => {
      root.querySelector('#ev-traits').innerHTML = traitHtml(); root.querySelector('#ev-et-stats').innerHTML = statHtml(); root.querySelector('#ev-evolve-dna').textContent = save.dna || 0;
      root.querySelectorAll('#ev-colors .swatch').forEach(b => b.classList.toggle('active', COLORS[+b.dataset.ci][0] === sp.color));
    };
    root.querySelector('#ev-traits').addEventListener('click', e => {
      const b = e.target.closest('[data-trait]'); if (!b || b.disabled) return;
      const tr = TRAITS.find(x => x.k === b.dataset.trait), lvl = inv[tr.k] || 0, cost = tr.cost(lvl);
      if (lvl >= tr.max || (save.dna || 0) < cost) return;
      save.dna -= cost; inv[tr.k] = lvl + 1; this.stats = this.deriveStats(); this.packCap = this.stats.packCap;
      this.player.r = this.radius(); this.player.hp = Math.min(this.stats.maxHp, this.player.hp + 14);
      app.audio.sfx('chime'); refresh(); this.syncUI(true); app.saveCurrent();
    });
    root.querySelector('#ev-colors').addEventListener('click', e => {
      const b = e.target.closest('[data-ci]'); if (!b) return; const [c, a] = COLORS[+b.dataset.ci]; sp.color = c; sp.accent = a;
      app.audio.sfx('ui'); refresh(); this.syncUI(true); app.saveCurrent();
    });
    let raf = 0, open = true;
    const oldClose = modal.close; modal.close = () => { open = false; cancelAnimationFrame(raf); oldClose(); };
    const loop = () => { if (!open) return; const w = cv.clientWidth || 320, h = cv.clientHeight || 360; const dpr = Math.min(2, devicePixelRatio || 1); if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); } pc.setTransform(dpr, 0, 0, dpr, 0, 0); pc.clearRect(0, 0, w, h);
      // pedestal glow
      const g = pc.createRadialGradient(w / 2, h * 0.56, 10, w / 2, h * 0.56, Math.min(w, h) * 0.5); g.addColorStop(0, rgba(sp.color, 0.22)); g.addColorStop(1, rgba(sp.color, 0)); pc.fillStyle = g; pc.fillRect(0, 0, w, h);
      const s = Math.min(w, h) * 0.18 * (1 + (inv.bulk || 0) * 0.05);
      this.paintCreature(pc, { x: w / 2, y: h * 0.56, angle: 0, r: s, t: performance.now() / 500, env: this.env, body: sp.color, accent: sp.accent, kind: 'player', isPlayer: true, flash: 0, walk: performance.now() / 150, inv, genesis: sp.genesis });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
  }

  // ───────────── painting ─────────────
  paintCreature(ctx, o) {
    const { x, y, r, angle, t, env, body, accent, kind, flash, isPlayer, walk = t * 4 } = o;
    const isApex = kind === 'apex', isBeast = kind === 'beast', isFish = env === 'aquatic';
    ctx.save(); ctx.translate(x, y);
    const bodyCol = flash > 0 ? '#ffffff' : body, accCol = accent || '#ffd27a';
    // shadow
    ctx.save(); ctx.rotate(angle); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(r * 0.06, r * 0.3, r * 1.22, r * 0.78, 0, 0, TAU); ctx.fill(); ctx.restore();
    if (isPlayer) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, 0, 0, r * 2.5, body, 0.22); ctx.restore(); }
    ctx.rotate(angle);
    const swing = Math.sin(walk * 2.3) * 0.5;
    // legs (land) or fins (aquatic)
    ctx.lineCap = 'round';
    if (!isFish) {
      ctx.strokeStyle = rgba(body, 0.95); ctx.lineWidth = Math.max(3, r * 0.26);
      const legs = isBeast || isApex ? [[0.55, 0.62], [-0.42, 0.62], [0.55, -0.62], [-0.42, -0.62]] : [[0.55, 0.58], [-0.5, 0.58]];
      for (let i = 0; i < legs.length; i++) { const [lx, ly] = legs[i]; const sw = Math.sin(walk * 2.3 + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI * 0.5 : 0)) * 0.34; ctx.strokeStyle = i === 2 ? rgba(body, 0.55) : rgba(body, 0.92); ctx.beginPath(); ctx.moveTo(lx * r, ly * r * 0.62); ctx.lineTo(lx * r + sw * r * 0.8, ly * r * 1.2); ctx.stroke(); }
      if (isBeast || isApex) { ctx.strokeStyle = rgba(body, 0.55); ctx.lineWidth = Math.max(3, r * 0.24); for (const [lx, ly] of [[-0.42, -0.62], [0.55, -0.62]]) { ctx.beginPath(); ctx.moveTo(lx * r, ly * r * 0.62); ctx.lineTo(lx * r + Math.sin(walk * 2.3 + Math.PI) * r * 0.3, -ly * r * 1.2); ctx.stroke(); } }
    } else {
      // side fins
      ctx.fillStyle = rgba(accCol, 0.8);
      for (const sgn of [1, -1]) { ctx.save(); ctx.translate(r * 0.05, sgn * r * 0.6); ctx.rotate(sgn * (0.4 + Math.sin(walk * 2.2) * 0.2)); ctx.beginPath(); ctx.ellipse(0, sgn * r * 0.42, r * 0.46, r * 0.7, 0, 0, TAU); ctx.fill(); ctx.restore(); }
    }
    // tail
    const tailSwing = Math.sin(t * 4 + (o.phase || 0)) * 0.5;
    ctx.strokeStyle = rgba(body, 0.95); ctx.lineWidth = Math.max(4, r * (isFish ? 0.42 : 0.26)); ctx.beginPath(); ctx.moveTo(-r * 0.95, 0); ctx.quadraticCurveTo(-r * 1.5, tailSwing * r * 0.5, -r * (isFish ? 2.05 : 1.75) + (isApex ? -r * 0.5 : 0), tailSwing * r * 0.95); ctx.stroke();
    if (isFish) { ctx.fillStyle = rgba(accCol, 0.85); ctx.save(); ctx.translate(-r * 1.9, tailSwing * r * 0.8); ctx.rotate(tailSwing * 0.6); ctx.beginPath(); ctx.moveTo(0, -r * 0.62); ctx.lineTo(-r * 0.72, 0); ctx.lineTo(0, r * 0.62); ctx.closePath(); ctx.fill(); ctx.restore(); }
    // body
    const gr = ctx.createRadialGradient(-r * 0.2, -r * 0.35, r * 0.1, 0, 0, r * 1.35);
    gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.16, rgba(lighten(body, 0.35), 1)); gr.addColorStop(0.62, bodyCol); gr.addColorStop(1, rgba(darken(body, 0.42), 1));
    ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(0, 0, r * 1.2, r * 0.86, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = rgba(darken(body, 0.55), 0.8); ctx.lineWidth = Math.max(1.5, r * 0.06); ctx.stroke();
    // belly
    ctx.fillStyle = rgba(accCol, 0.3); ctx.beginPath(); ctx.ellipse(r * 0.05, r * 0.24, r * 0.72, r * 0.4, 0, 0, TAU); ctx.fill();
    // spine crest / spikes
    const spikes = isApex ? 5 : isBeast ? 3 : (o.inv?.crest || 0) + 1 + (o.genesis ? 1 : 0);
    ctx.fillStyle = rgba(accCol, 0.9);
    for (let i = 0; i < spikes; i++) { const u = spikes === 1 ? 0 : i / (spikes - 1); const sx = lerp(r * 0.45, -r * 0.85, u), sh = r * (isApex ? 0.58 : 0.34) * (0.7 + Math.sin(u * Math.PI) * 0.5); ctx.beginPath(); ctx.moveTo(sx + r * 0.18, -r * 0.5); ctx.lineTo(sx - r * 0.04, -r * 0.9 - sh); ctx.lineTo(sx - r * 0.22, -r * 0.5); ctx.closePath(); ctx.fill(); }
    if (!isFish && (isPlayer || isBeast || isApex)) {
      // back legs on top of body edge for readability
      ctx.strokeStyle = rgba(darken(body, 0.15), 0.85); ctx.lineWidth = Math.max(3, r * 0.2);
      for (const sgn of [1, -1]) { const sw = Math.sin(walk * 2.3 + (sgn > 0 ? 0 : Math.PI)) * 0.3; ctx.beginPath(); ctx.moveTo(-r * 0.5, sgn * r * 0.55); ctx.lineTo(-r * 0.5 + sw * r * 0.7, sgn * r * 1.14); ctx.stroke(); }
    }
    // pattern spots
    ctx.fillStyle = rgba(accCol, 0.38);
    for (let i = 0; i < 4; i++) { const px = -r * (0.5 + i * 0.16), py = Math.sin(i * 2.1 + (o.phase || 0)) * r * 0.4; ctx.beginPath(); ctx.arc(px, py, r * (0.12 - i * 0.012), 0, TAU); ctx.fill(); }
    // head
    const hr = r * (isApex ? 0.72 : 0.62);
    const hg = ctx.createRadialGradient(r * 0.95, -r * 0.2, 1, r * 1.1, 0, hr * 1.3); hg.addColorStop(0, rgba(lighten(body, 0.3), 1)); hg.addColorStop(0.7, bodyCol); hg.addColorStop(1, rgba(darken(body, 0.35), 1));
    ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(r * 1.08, 0, hr, 0, TAU); ctx.fill();
    ctx.strokeStyle = rgba(darken(body, 0.5), 0.7); ctx.lineWidth = Math.max(1.3, r * 0.05); ctx.stroke();
    // horns / crest for apex
    if (isApex) {
      ctx.fillStyle = '#f3e3c8';
      for (const sgn of [1, -1]) { ctx.beginPath(); ctx.moveTo(r * 1.0, sgn * hr * 0.62); ctx.quadraticCurveTo(r * 1.75, sgn * hr * 1.5, r * 2.05, sgn * hr * 1.05); ctx.quadraticCurveTo(r * 1.5, sgn * hr * 0.85, r * 1.34, sgn * hr * 0.42); ctx.closePath(); ctx.fill(); }
    }
    // eyes
    const eyeR = Math.max(2, r * (isApex ? 0.14 : 0.16));
    for (const sgn of [1, -1]) {
      ctx.fillStyle = isBeast || isApex ? '#1a0b0b' : '#ffffff'; ctx.beginPath(); ctx.ellipse(r * 1.24, sgn * hr * 0.48, eyeR * 1.1, eyeR, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = isBeast || isApex ? '#ff5a3c' : (isPlayer ? '#0b1a2b' : '#1a1a22'); ctx.beginPath(); ctx.arc(r * 1.33, sgn * hr * 0.46, eyeR * 0.64, 0, TAU); ctx.fill();
      if (isPlayer) { ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(r * 1.24, sgn * hr * 0.4, eyeR * 0.26, 0, TAU); ctx.fill(); }
    }
    // mouth / fangs for predators
    if (isBeast || isApex || o.fierce) {
      ctx.fillStyle = '#fff5e6'; const my = r * 1.42;
      ctx.beginPath(); ctx.moveTo(r * 1.26, hr * 0.34); ctx.lineTo(r * 1.5, hr * 0.1); ctx.lineTo(r * 1.38, hr * 0.52); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(r * 1.26, -hr * 0.34); ctx.lineTo(r * 1.5, -hr * 0.1); ctx.lineTo(r * 1.38, -hr * 0.52); ctx.closePath(); ctx.fill();
    }
    // bioluminescent dots on player
    if (isPlayer) { ctx.fillStyle = rgba(accCol, 0.95); for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(-r * (0.25 + i * 0.28), -r * 0.42 + i * 4, r * 0.07, 0, TAU); ctx.fill(); } }
    ctx.restore();
  }

  render() {
    const { ctx, view, cam, zoom } = this; if (!ctx) return;
    const dpr = view.dpr, w = view.w, h = view.h;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
    const t = this.time, p = this.player, sp = this.save.species;
    const vw = w / zoom, vh = h / zoom, sx = cam.x - vw / 2, sy = cam.y - vh / 2;
    const shx = (Math.random() - 0.5) * 10 * cam.shake, shy = (Math.random() - 0.5) * 10 * cam.shake;
    ctx.save(); ctx.translate(shx, shy);
    ctx.drawImage(this.terrain, sx, sy, vw, vh, 0, 0, w, h);
    const toX = x => (x - sx) * zoom, toY = y => (y - sy) * zoom;
    ctx.save(); ctx.scale(zoom, zoom); ctx.translate(-sx, -sy);
    // nest
    this.paintNest(ctx, t);
    // beacons
    for (const b of this.beacons) this.paintBeacon(ctx, b, t);
    // food motes
    for (const f of this.foods) {
      if (f.eaten) continue; const pulse = 0.8 + 0.2 * Math.sin(t * 3 + f.phase);
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, f.x, f.y, f.big ? 34 : 24, f.big ? '#ff9b6b' : (this.env === 'aquatic' ? '#7fe8ff' : '#ffd27a'), 0.5); ctx.restore();
      if (f.big) { ctx.fillStyle = '#ffb07a'; ctx.beginPath(); ctx.ellipse(f.x, f.y, 8, 5.5, f.phase, 0, TAU); ctx.fill(); ctx.fillStyle = '#ffe6c8'; ctx.beginPath(); ctx.ellipse(f.x - 2, f.y - 1.5, 2.2, 1.4, 0, 0, TAU); ctx.fill(); }
      else if (this.env === 'aquatic') { ctx.fillStyle = `rgba(150,235,255,${0.7 * pulse})`; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * pulse, 0, TAU); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.arc(f.x - f.r * 0.25, f.y - f.r * 0.25, f.r * 0.3, 0, TAU); ctx.fill(); }
      else { ctx.fillStyle = `rgba(255,205,110,${0.85 * pulse})`; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * pulse, 0, TAU); ctx.fill(); ctx.fillStyle = `rgba(140,240,150,${0.8})`; ctx.beginPath(); ctx.ellipse(f.x + f.r * 0.8, f.y + f.r * 0.2, f.r * 0.7, f.r * 0.34, 0.5, 0, TAU); ctx.fill(); }
    }
    // apex
    if (this.apex.alive) this.paintCreature(ctx, { x: this.apex.x, y: this.apex.y, r: this.apex.r, angle: this.apex.angle, t, env: this.env, body: '#7a3b34', accent: '#ffcf6b', kind: 'apex', flash: this.apex.flash, walk: this.apex.walk, phase: 1 });
    // critters
    for (const c of this.critters) { if (c.dead) continue; this.paintCreature(ctx, { x: c.x, y: c.y, r: c.r, angle: c.angle, t, env: this.env, body: c.pet ? '#ffd27a' : c.body, accent: c.pet ? '#fff3cf' : '#fff1cf', kind: 'critter', flash: 0, walk: c.walk, phase: c.phase }); if (c.pet && !c.joined) { ctx.fillStyle = 'rgba(255,230,160,.95)'; ctx.font = '600 13px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('♥', c.x, c.y - c.r - 16); } }
    // beasts
    for (const b of this.beasts) { if (b.dead) continue; this.paintCreature(ctx, { x: b.x, y: b.y, r: b.r, angle: b.angle, t, env: this.env, body: b.body, accent: b.accent, kind: 'beast', flash: b.flash, walk: b.walk, phase: b.phase }); }
    // kin
    for (const k of this.kin) this.paintCreature(ctx, { x: k.x, y: k.y, r: 25 * this.stats.size, angle: k.angle, t, env: this.env, body: sp.color, accent: sp.accent, kind: 'kin', flash: 0, walk: k.walk, phase: k.phase, inv: { crest: Math.max(0, (sp.creatorInvest.crest || 0) - 1) } });
    // player
    if (p.invuln > 0 && Math.floor(t * 14) % 2 === 0) ctx.globalAlpha = 0.55;
    this.paintCreature(ctx, { x: p.x, y: p.y, r: p.r, angle: p.angle, t, env: this.env, body: p.flash > 0 ? '#ffffff' : sp.color, accent: sp.accent, kind: 'player', isPlayer: true, flash: 0, walk: p.walk, inv: sp.creatorInvest, genesis: sp.genesis });
    ctx.globalAlpha = 1;
    // particles
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const q of this.particles) { const a = 1 - q.life / q.max; ctx.globalAlpha = Math.max(0, a) * (q.soft ? 0.45 : 0.85); ctx.fillStyle = q.col; ctx.beginPath(); ctx.arc(q.x, q.y, q.size * (q.soft ? 1 : (0.4 + a * 0.8)), 0, TAU); ctx.fill(); }
    ctx.restore();
    for (const r of this.rings) { ctx.strokeStyle = rgba(r.col, Math.max(0, 1 - r.life / r.dur) * 0.85); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, TAU); ctx.stroke(); }
    for (const f of this.floats) { ctx.globalAlpha = clamp(1 - (f.life - 0.75) / 0.6, 0, 1); ctx.font = '700 15px Inter, system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillText(f.str, f.x + 1, f.y + 1.5); ctx.fillStyle = f.col; ctx.fillText(f.str, f.x, f.y); }
    ctx.globalAlpha = 1;
    ctx.restore(); // end camera space

    // ── screen-space overlays ──
    // entity labels & bars
    const barW = 86;
    if (this.apex.alive && Math.hypot(this.apex.x - cam.x, this.apex.y - cam.y) < 1300) {
      const ax = toX(this.apex.x), ay = toY(this.apex.y) - this.apex.r * zoom - 22;
      if (ax > -80 && ax < w + 80 && ay > 40 && ay < h - 40) {
        ctx.fillStyle = 'rgba(6,10,18,.72)'; rr(ctx, ax - 96, ay - 20, 192, 36, 10); ctx.fill();
        text(ctx, '◈ THE HORNED APEX', ax, ay - 8, { size: 10, color: '#ffc66b', weight: 700 });
        bar(ctx, ax - barW, ay + 2, barW * 2, 7, this.apex.hp / this.apex.maxHp, 'linear-gradient(90deg,#ff6a4a,#ffd27a)', 'rgba(255,255,255,.14)');
      }
    }
    for (const b of this.beasts) {
      if (b.dead || b.hp >= b.maxHp) continue; const bx = toX(b.x), by = toY(b.y) - b.r * zoom - 14;
      if (bx < -40 || bx > w + 40 || by < 0 || by > h) continue;
      bar(ctx, bx - 22, by, 44, 5, b.hp / b.maxHp, '#ff8b6b', 'rgba(0,0,0,.6)');
    }
    // beacons & nest labels
    for (const b of this.beacons) { const bx = toX(b.x), by = toY(b.y); if (bx < -60 || bx > w + 60 || by < 0 || by > h) continue; text(ctx, b.used ? b.name : `✦ ${b.name}`, bx, by - 76 * zoom, { size: 10, color: b.used ? 'rgba(160,185,200,.5)' : '#ffd27a', weight: 600 }); if (!b.used) text(ctx, 'MIGRATION SITE', bx, by - 62 * zoom, { size: 8, color: 'rgba(200,220,235,.65)', font: 'SFMono-Regular, Consolas, monospace' }); }
    { const nx = toX(this.nestSite.x), ny = toY(this.nestSite.y); if (nx > -80 && nx < w + 80 && ny > 0 && ny < h) text(ctx, `NEST ${this.nestLevel}/3`, nx, ny + 34 * zoom, { size: 9, color: '#ffc66b', font: 'SFMono-Regular, Consolas, monospace' }); }
    // prompt label above target
    if (this.prompt) {
      const px = clamp(toX(this.prompt.x), 70, w - 70), py = clamp(toY(this.prompt.y) - 46 * zoom, 90, h - 120);
      const label = (this.prompt.enabled === false ? '' : 'E · ') + this.prompt.verb;
      ctx.font = '700 11px Inter, system-ui, sans-serif'; const tw = ctx.measureText(label).width + 26;
      ctx.fillStyle = 'rgba(6,12,20,.86)'; rr(ctx, px - tw / 2, py - 13, tw, 26, 13); ctx.fill(); ctx.strokeStyle = rgba('#5cf2d6', 0.5); ctx.lineWidth = 1; ctx.stroke();
      text(ctx, label, px, py, { size: 11, weight: 700, color: this.prompt.enabled === false ? '#ffc66b' : '#eafff9', shadow: false });
    }
    // compass arrows to apex / nest
    this.paintCompass(ctx, w, h, sx, sy, zoom);
    // food floating label reminder near start (only early)
    if (this.player.brain < 6 && !this._tipShown) { this._tipShown = true; }
    ctx.restore(); // shake
    // vignette
    const vg = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.36, w / 2, h / 2, Math.max(w, h) * 0.72); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, this.env === 'aquatic' ? 'rgba(1,8,18,.62)' : 'rgba(2,10,8,.55)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, w, h);
    // low health edge pulse
    if (p.hp / this.stats.maxHp < 0.32) { const a = 0.12 + 0.08 * Math.sin(t * 6); const eg = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.38, w / 2, h / 2, Math.max(w, h) * 0.7); eg.addColorStop(0, 'rgba(255,60,80,0)'); eg.addColorStop(1, `rgba(255,60,80,${a})`); ctx.fillStyle = eg; ctx.fillRect(0, 0, w, h); }
  }

  paintNest(ctx, t) {
    const n = this.nestSite, lvl = this.nestLevel;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,.32)'; ctx.beginPath(); ctx.ellipse(n.x + 5, n.y + 9, 54, 34, 0, 0, TAU); ctx.fill();
    // woven ring
    for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; const rx = 46 + Math.sin(i * 3.1) * 4, ry = 28 + Math.cos(i * 2.3) * 3; ctx.strokeStyle = i % 2 ? '#a37a45' : '#7d5c34'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(n.x + Math.cos(a) * rx, n.y + Math.sin(a) * ry); ctx.lineTo(n.x + Math.cos(a + 0.34) * (rx - 7), n.y + Math.sin(a + 0.34) * (ry - 5)); ctx.stroke(); }
    ctx.fillStyle = '#2c2018'; ctx.beginPath(); ctx.ellipse(n.x, n.y, 38, 22, 0, 0, TAU); ctx.fill();
    if (lvl >= 1) { ctx.fillStyle = '#d7b06e'; for (const [dx, dy, r] of [[-18, -6, 17], [16, -4, 18], [0, 10, 20]]) { ctx.beginPath(); ctx.ellipse(n.x + dx, n.y + dy, r, r * 0.62, 0.2, 0, TAU); ctx.fill(); } }
    if (lvl >= 2) { ctx.fillStyle = '#f3ddb0'; for (const [dx, dy, r] of [[-14, -4, 12], [13, -2, 13]]) { ctx.beginPath(); ctx.ellipse(n.x + dx, n.y + dy, r, r * 0.5, 0.3, 0, TAU); ctx.fill(); } }
    if (lvl >= 3) { ctx.fillStyle = '#fff5dc'; for (const dx of [-18, -8, 3, 14]) { ctx.beginPath(); ctx.ellipse(n.x + dx, n.y + (dx % 2 ? 2 : -3), 7, 4.5, dx * 0.05, 0, TAU); ctx.fill(); } ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, n.x, n.y, 70, '#ffd27a', 0.22 + 0.06 * Math.sin(t * 2)); ctx.restore(); }
    ctx.restore();
  }
  paintBeacon(ctx, b, t) {
    ctx.save(); ctx.translate(b.x, b.y);
    const col = b.used ? '#51616e' : '#ffd27a';
    if (!b.used) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glow(ctx, 0, -10, 120, col, 0.25 + 0.07 * Math.sin(t * 2.4)); ctx.restore(); }
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(4, 14, 46, 22, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#26313f'; ctx.beginPath(); ctx.ellipse(0, 6, 42, 22, 0, 0, TAU); ctx.fill();
    for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + 0.3, h = (i % 2 ? 54 : 76) * (b.used ? 0.75 : 1); ctx.fillStyle = i % 2 ? '#3c4b5e' : '#4c5d72'; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 24 - 11, 6 + Math.sin(a) * 11); ctx.lineTo(Math.cos(a) * 24, 6 - h + Math.sin(a) * 8); ctx.lineTo(Math.cos(a) * 24 + 11, 6 + Math.sin(a) * 11); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = col; ctx.globalAlpha = b.used ? 0.5 : 0.9; ctx.beginPath(); ctx.arc(0, -52, 7, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
    if (!b.used) { ctx.save(); ctx.translate(0, -52); ctx.rotate(t * 0.9); ctx.strokeStyle = rgba(col, 0.7); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, 0, 20, 8, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
    ctx.restore();
  }
  paintCompass(ctx, w, h, sx, sy, zoom) {
    const p = this.player, items = [];
    if (this.apex.alive) items.push({ x: this.apex.x, y: this.apex.y, col: '#ff8a6b', label: 'APEX' });
    if (this.prompt && false) items.push();
    if (this.brainTier() < 3) items.push({ x: this.nestSite.x, y: this.nestSite.y, col: '#ffc66b', label: 'NEST' });
    for (const it of items) {
      const dx = (it.x - p.x) * zoom, dy = (it.y - p.y) * zoom; const d = Math.hypot(dx, dy); if (d < Math.min(w, h) * 0.38) continue;
      const a = Math.atan2(dy, dx), rx = w / 2 - 70, ry = h / 2 - 100; const k = Math.min(rx / Math.abs(Math.cos(a) || 1e-4), ry / Math.abs(Math.sin(a) || 1e-4));
      const x = w / 2 + Math.cos(a) * k, y = h / 2 + Math.sin(a) * k;
      ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = rgba(it.col, 0.85); ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(-6, -7); ctx.lineTo(-3, 0); ctx.lineTo(-6, 7); ctx.closePath(); ctx.fill(); ctx.restore();
      text(ctx, `${it.label} ${Math.round(Math.hypot(it.x - p.x, it.y - p.y) / 10)}m`, x, y + 18, { size: 8, color: it.col, font: 'SFMono-Regular, Consolas, monospace', weight: 600 });
    }
  }

  frame(dt) {
    if (!this.active) return;
    if (!this.app.modalOpen) { this.update(dt); this.updateBeastRespawns(); }
    this.render();
  }
}

function lighten(hex, amt) { return mix(hex, '#ffffff', amt); }
function darken(hex, amt) { return mix(hex, '#000000', amt); }
function mix(a, b, t) {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const r = Math.round(lerp((pa >> 16) & 255, (pb >> 16) & 255, t)), g = Math.round(lerp((pa >> 8) & 255, (pb >> 8) & 255, t)), bl = Math.round(lerp(pa & 255, pb & 255, t));
  return `rgb(${r},${g},${bl})`;
}
