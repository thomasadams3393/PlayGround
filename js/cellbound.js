// PRIMORDIA — Stage 1: CELLBOUND (2D high-DPI microscopic primordial soup)
import { CELL_PARTS, addCellPart, computeCellStats, PATHS } from './data.js';
import { drawCell } from './cell-render.js';
import { openCellCreator } from './cell-creator.js';
import { TAU, clamp, lerp, smooth, mulberry32, pick, angleLerp, wrapAngle, shade, mixHex, escapeHtml, hexToRgb } from './util.js';

const WORLD = { w: 2300, h: 1600 };
const SOUP = {
  lush: { bg0: '#03161a', bg1: '#0a3440', bg2: '#125260', glow: '#5fffe0', blob: '#1d7b7e', accent: '#ffd28a', label: 'PRIMORDIAL OCEAN' },
  ocean: { bg0: '#020c1b', bg1: '#072a46', bg2: '#0e4563', glow: '#66dcff', blob: '#146997', accent: '#a4f0ff', label: 'ABYSSAL SOUP' },
  toxic: { bg0: '#111405', bg1: '#28320c', bg2: '#3c4a12', glow: '#d8ff66', blob: '#66741e', accent: '#ffe36e', label: 'ACIDIC SOUP' },
  snow: { bg0: '#07111e', bg1: '#132d47', bg2: '#1d4662', glow: '#b8e8ff', blob: '#3e7a9b', accent: '#e7f7ff', label: 'GLACIAL MELTWATER' },
  volcanic: { bg0: '#140504', bg1: '#2e0b08', bg2: '#4a130c', glow: '#ff9d55', blob: '#7a2a16', accent: '#ffcc66', label: 'HYDROTHERMAL VENT' },
  land: { bg0: '#061414', bg1: '#0c2e2c', bg2: '#164943', glow: '#7bf0cf', blob: '#236e5f', accent: '#ffd28a', label: 'PRIMORDIAL OCEAN' }
};

export class Cellbound {
  constructor(app) {
    this.app = app; this.active = false; this.keys = new Set();
    this.joy = { id: null, x: 0, y: 0, ox: 0, oy: 0 };
    this.tuner = { speed: 1, dash: 470, cooldown: 1.7, magnet: 160, elasticity: 0.85, particles: 1, zoom: 1 };
    this.els = {};
    this._keyDown = e => this.onKeyDown(e); this._keyUp = e => this.keys.delete(e.code);
    this._padPrev = [];
  }
  get save() { return this._save; }

  start(save) {
    this._save = save; this.active = true; this.app.audio.setAmbient('soup');
    const c = this.els.canvas || document.getElementById('cell-canvas');
    this.els.canvas = c; c.classList.remove('hidden');
    this.ctx = c.getContext('2d');
    const prog = save.progress.cell;
    const pal = SOUP[save.planet?.biome] || SOUP.lush;
    this.pal = pal;
    const stats = computeCellStats(save.species);
    this.stats = stats;
    this.time = 0; this.simTime = 0;
    this.player = {
      x: 0, y: 0, vx: 0, vy: 0, heading: 0, hp: 100 + stats.health, maxHp: 100 + stats.health,
      brain: prog.brain || 0, biomass: prog.biomass || 0, dashCd: 0, dashTime: 0, invuln: 0, hitFlash: 0,
      radius: this.radiusFor(prog.brain || 0), lastHurt: -10, stun: 0
    };
    this.kills = prog.kills || 0;
    const rng = mulberry32((save.seed || 1) ^ 0x00c311);
    this.rng = rng;
    this.cam = { x: 0, y: 0, shake: 0, zoom: 1 };
    this.motes = []; this.enemies = []; this.particles = []; this.floats = []; this.rings = [];
    this.gels = [];
    for (let i = 0; i < 5; i++) this.gels.push({ x: (rng() - 0.5) * 1500, y: (rng() - 0.5) * 1000, r: 58 + rng() * 62, hue: rng(), phase: rng() * TAU, used: 0 });
    this.bgBlobs = Array.from({ length: 15 }, () => ({ x: (rng() - 0.5) * 1800, y: (rng() - 0.5) * 1300, r: 150 + rng() * 290, a: 0.025 + rng() * 0.045, col: rng() < 0.35 ? pal.glow : pal.blob }));
    this.bgDust = Array.from({ length: 80 }, () => ({ x: rng(), y: rng(), s: 0.7 + rng() * 2.2, a: 0.12 + rng() * 0.3, ph: rng() * TAU }));
    this.fgBubbles = Array.from({ length: 15 }, () => ({ x: rng(), y: rng(), r: 8 + rng() * 28, v: 0.012 + rng() * 0.022, ph: rng() * TAU }));
    this.finaleShown = false;
    this.copy = { }; this.lastUi = {};
    for (let i = 0; i < 36; i++) this.spawnMote(true);
    for (let i = 0; i < 6; i++) this.spawnEnemy(true);
    this.buildUI();
    window.addEventListener('keydown', this._keyDown);
    window.addEventListener('keyup', this._keyUp);
    this.resize();
    this.syncAllUI();
    if (this.player.brain >= 100 && !save.species.path) setTimeout(() => { if (this.active && !save.species.path) this.openFinale(); }, 800);
  }

  stop() {
    this.active = false;
    window.removeEventListener('keydown', this._keyDown); window.removeEventListener('keyup', this._keyUp);
    this.app.stageUI.innerHTML = ''; this.els = {};
    if (this._creator) { this._creator.close(); this._creator = null; }
    this.app.saveCurrent();
  }
  radiusFor(brain) { const tier = Math.min(5, 1 + Math.floor(brain / 20)); return 23 + tier * 4.9 + (this.stats?.health ? (this.stats.health - 68) * 0.025 : 0); }
  get tier() { return Math.min(5, 1 + Math.floor(this.player.brain / 20)); }

  resize() {
    if (!this.els.canvas) return;
    const dprCap = this.app.quality === 'ultra' ? 2 : this.app.quality === 'balanced' ? 1.5 : 1.15;
    const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
    const w = window.innerWidth, h = window.innerHeight;
    this.view = { w, h, dpr };
    this.els.canvas.width = Math.round(w * dpr); this.els.canvas.height = Math.round(h * dpr);
    this.els.canvas.style.width = w + 'px'; this.els.canvas.style.height = h + 'px';
  }

  // ── UI ──
  buildUI() {
    const s = this.save, pal = this.pal;
    const genesis = s.genesis;
    this.app.stageUI.innerHTML = `
      <div class="cell-hud">
        <div class="stage-top hud-hideable"><div class="stage-objective glass">
          <div class="stage-badge">I</div>
          <div class="so-main"><span class="kicker">STAGE 01 · CELLBOUND · ${escapeHtml(pal.label)}</span><b id="cb-objective">Grow neural mass · Call a mate to evolve your genome</b><div class="obj-bar"><i id="cb-obj-bar"></i></div></div>
          <span class="obj-num" id="cb-obj-num">0 / 100</span>
        </div></div>
        <div class="cell-health glass hud-hideable">
          <div class="ch-top"><span>Membrane integrity</span><b id="cb-hp-txt">100</b></div>
          <div class="hp-bar"><i id="cb-hp-bar" style="width:100%"></i></div>
          <div class="tier-row"><span id="cb-tier-txt">TIER 1 · ${escapeHtml(s.species.name)}</span><div class="tier-dots" id="cb-tier-dots">${[1,2,3,4,5].map(i => `<i class="${i <= 1 ? 'on' : ''}"></i>`).join('')}</div></div>
        </div>
        <div class="cell-buffs hud-hideable">${genesis ? `<div class="genesis-badge">✦ GENESIS LINEAGE · +500 DNA CLAIMED</div>` : ''}<div class="chip hud-hideable" style="display:none"></div></div>
        <div class="cell-chips hud-hideable">
          <div class="chip gold"><i></i>DNA <b id="cb-dna">${s.dna}</b></div>
          <div class="chip"><i></i>Biomass <b id="cb-biomass">0</b></div>
          <div class="chip teal"><i></i>Diet <b id="cb-diet">${this.stats.diet}</b></div>
        </div>
        <div class="cell-tuner glass hud-hideable min" id="cb-tuner">
          <div class="tuner-head"><b>⌁ FEEL TUNER</b><button id="cb-tuner-toggle">ADJUST</button></div>
          <div class="tuner-body">
            ${[['speed', 'Swim speed', 0.6, 1.6, 0.05, v => v.toFixed(2) + '×'], ['dash', 'Dash power', 300, 720, 10, v => Math.round(v)], ['cooldown', 'Dash cooldown', 0.6, 2.6, 0.1, v => v.toFixed(1) + 's'], ['magnet', 'Magnetism', 60, 300, 10, v => Math.round(v)], ['elasticity', 'Gel elasticity', 0.2, 1.2, 0.05, v => v.toFixed(2)], ['particles', 'Particle density', 0.3, 1.6, 0.1, v => v.toFixed(1) + '×'], ['zoom', 'Camera zoom', 0.75, 1.35, 0.05, v => v.toFixed(2) + '×']].map(([k, l, a, b, st, f]) => `
              <div class="tuner-row"><div class="tr-top"><span>${l}</span><b data-tuner-val="${k}">${f(this.tuner[k])}</b></div><input type="range" data-tuner="${k}" min="${a}" max="${b}" step="${st}" value="${this.tuner[k]}" data-fmt="${k}"></div>`).join('')}
          </div>
        </div>
        <div class="joy-zone" id="cb-joy"><div class="joy-base"><div class="joy-knob" id="cb-knob"></div><div class="joy-arrows"><span>▲</span><span>▼</span><span>◀</span><span>▶</span></div><div class="joy-label">DRIFT</div></div></div>
        <div class="cell-actions">
          <button class="act-btn mate" id="cb-mate" title="Call a mate to open the Cell Creator (M)"><span class="ab-ic">♡</span><b>CALL MATE</b><small>EDIT GENOME</small></button>
          <button class="act-btn dash" id="cb-dash" title="Pulse dash (Space)"><svg class="act-arc" viewBox="0 0 100 100"><circle class="arc-bg" cx="50" cy="50" r="47"/><circle class="arc-fg" id="cb-dash-arc" cx="50" cy="50" r="47"/></svg><span class="ab-ic">≋</span><b>PULSE</b><small>DASH</small></button>
        </div>
        <div class="stage-hint desktop-hint"><kbd>WASD</kbd> / <kbd>ARROWS</kbd> swim &nbsp;·&nbsp; <kbd>SPACE</kbd> / <kbd>R2</kbd> pulse dash &nbsp;·&nbsp; <kbd>M</kbd> call mate &nbsp;·&nbsp; <kbd>H</kbd> hide HUD</div>
        <div id="cb-finale"></div>
      </div>`;
    const q = id => this.app.stageUI.querySelector(id);
    this.els.dna = q('#cb-dna'); this.els.biomass = q('#cb-biomass'); this.els.hpBar = q('#cb-hp-bar'); this.els.hpTxt = q('#cb-hp-txt');
    this.els.objBar = q('#cb-obj-bar'); this.els.objNum = q('#cb-obj-num'); this.els.objTxt = q('#cb-objective');
    this.els.tierTxt = q('#cb-tier-txt'); this.els.tierDots = q('#cb-tier-dots'); this.els.diet = q('#cb-diet');
    this.els.dashArc = q('#cb-dash-arc'); this.els.dashBtn = q('#cb-dash'); this.els.mate = q('#cb-mate');
    this.els.tuner = q('#cb-tuner'); this.els.finale = q('#cb-finale'); this.els.knob = q('#cb-knob');
    q('#cb-dash').addEventListener('pointerdown', e => { e.preventDefault(); this.dash(); });
    q('#cb-mate').addEventListener('click', () => this.openCreator());
    q('#cb-tuner-toggle').addEventListener('click', () => { this.els.tuner.classList.toggle('min'); q('#cb-tuner-toggle').textContent = this.els.tuner.classList.contains('min') ? 'ADJUST' : 'HIDE'; });
    this.app.stageUI.querySelectorAll('[data-tuner]').forEach(inp => inp.addEventListener('input', () => {
      const k = inp.dataset.tuner; this.tuner[k] = Number(inp.value);
      const val = this.app.stageUI.querySelector(`[data-tuner-val="${k}"]`);
      const fmt = { speed: v => v.toFixed(2) + '×', dash: v => Math.round(v), cooldown: v => v.toFixed(1) + 's', magnet: v => Math.round(v), elasticity: v => v.toFixed(2), particles: v => v.toFixed(1) + '×', zoom: v => v.toFixed(2) + '×' }[k];
      if (val) val.textContent = fmt(this.tuner[k]);
    }));
    this.bindJoystick(q('#cb-joy'), this.els.knob);
    const circ = 2 * Math.PI * 47; this.els.dashArc.style.strokeDasharray = circ; this.els.dashArc.style.strokeDashoffset = 0;
  }

  bindJoystick(zone, knob) {
    const setKnob = (dx, dy) => { knob.style.transform = `translate(${dx * 34}px, ${dy * 34}px)`; };
    zone.addEventListener('pointerdown', e => {
      if (this.joy.id !== null) return;
      e.preventDefault(); zone.setPointerCapture(e.pointerId);
      const base = zone.querySelector('.joy-base').getBoundingClientRect();
      this.joy.id = e.pointerId; this.joy.ox = base.left + base.width / 2; this.joy.oy = base.top + base.height / 2;
      this.joy.startX = e.clientX; this.joy.startY = e.clientY; this.updateJoy(e.clientX, e.clientY); setKnob(this.joy.x, this.joy.y);
    });
    zone.addEventListener('pointermove', e => {
      if (e.pointerId !== this.joy.id) return; e.preventDefault(); this.updateJoy(e.clientX, e.clientY); setKnob(this.joy.x, this.joy.y);
    });
    const end = e => { if (e.pointerId !== this.joy.id) return; this.joy.id = null; this.joy.x = 0; this.joy.y = 0; setKnob(0, 0); };
    zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);
  }
  updateJoy(cx, cy) {
    // Floating origin: relative to where the thumb landed, with the visual base fixed. Fall back to base center.
    let dx = (cx - this.joy.ox) / 46, dy = (cy - this.joy.oy) / 46;
    const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; }
    if (m < 0.12) { dx = 0; dy = 0; }
    this.joy.x = dx; this.joy.y = dy;
  }

  onKeyDown(e) {
    if (!this.active || e.target.matches?.('input, textarea, select')) return;
    if (this.app.modalOpen) return;
    this.keys.add(e.code);
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
    if (e.repeat) return;
    if (e.code === 'Space') this.dash();
    if (e.code === 'KeyM') this.openCreator();
  }

  rebuildFromGenome() {
    this.stats = computeCellStats(this.save.species);
    const st = this.stats; this.player.maxHp = 100 + st.health; this.player.hp = Math.min(this.player.maxHp, this.player.hp + 12);
    this.player.radius = this.radiusFor(this.player.brain);
    this.syncAllUI();
  }

  syncAllUI() {
    if (!this.els.dna) return;
    const p = this.player, l = this.lastUi;
    if (l.dna !== this.save.dna) { l.dna = this.save.dna; this.els.dna.textContent = this.save.dna; }
    if (l.bio !== Math.floor(p.biomass)) { l.bio = Math.floor(p.biomass); this.els.biomass.textContent = l.bio; }
    if (l.brain !== Math.floor(p.brain)) {
      l.brain = Math.floor(p.brain);
      this.els.objBar.style.width = clamp(p.brain, 0, 100) + '%'; this.els.objNum.textContent = `${Math.floor(p.brain)} / 100`;
    }
    if (l.tier !== this.tier) {
      l.tier = this.tier; this.els.tierTxt.textContent = `TIER ${this.tier} · ${this.save.species.name}`;
      this.els.tierDots.innerHTML = [1, 2, 3, 4, 5].map(i => `<i class="${i <= this.tier ? 'on' : ''}"></i>`).join('');
    }
    if (l.diet !== this.stats.diet) { l.diet = this.stats.diet; this.els.diet.textContent = l.diet; }
  }

  openCreator() {
    if (this._creator) return;
    if (this.player.brain < 12) { this.app.toast('Grow to 12 brain mass before calling a mate — keep feeding on nutrient motes.', 'warn'); this.app.audio.sfx('ui'); return; }
    const prog = this.save.progress.cell; prog.mateCalls = (prog.mateCalls || 0) + 1;
    this.app.audio.sfx('charm');
    this.app.saveCurrent();
    this._creator = openCellCreator(this.app, this);
    const oldClose = this._creator.close; // modal handles cleanup via onClose
    this._creator = new Proxy(this._creator, { get: (t, k) => k === 'close' ? () => { t.close(); this._creator = null; this.app.audio.setAmbient('soup'); this.rings.push({ x: this.player.x, y: this.player.y, r: this.player.radius, max: 160, life: 0, dur: 0.9, col: '#ff9bbd' }); } : t[k] });
  }

  // ── World spawning ──
  randomPos(minDist = 260, maxR = 950) {
    for (let k = 0; k < 20; k++) {
      const a = Math.random() * TAU, r = minDist + Math.random() * (maxR - minDist);
      const x = clamp(this.player.x + Math.cos(a) * r, -WORLD.w / 2 + 40, WORLD.w / 2 - 40);
      const y = clamp(this.player.y + Math.sin(a) * r, -WORLD.h / 2 + 40, WORLD.h / 2 - 40);
      if (Math.hypot(x - this.player.x, y - this.player.y) > minDist * 0.6) return { x, y };
    }
    return { x: (Math.random() - 0.5) * WORLD.w * 0.8, y: (Math.random() - 0.5) * WORLD.h * 0.8 };
  }
  spawnMote(initial = false) {
    const diet = this.stats?.diet || 'Omnivore';
    const r = Math.random(); let kind;
    if (r < 0.085 && this.motes.filter(m => m.kind === 'dna').length < 3) kind = 'dna';
    else if (diet === 'Carnivore') kind = r < 0.86 ? 'meat' : 'plant';
    else if (diet === 'Herbivore') kind = r < 0.87 ? 'plant' : 'meat';
    else kind = r < 0.56 ? 'plant' : 'meat';
    const p = this.randomPos(initial ? 120 : 240, 900);
    const base = { x: p.x, y: p.y, vx: (Math.random() - 0.5) * 12, vy: (Math.random() - 0.5) * 12, kind, phase: Math.random() * TAU, born: this.time, r: kind === 'dna' ? 8 : 11 };
    if (kind === 'dna') { base.amount = 3 + Math.floor(Math.random() * 5); base.ttl = 26 + Math.random() * 18; }
    this.motes.push(base);
  }
  makeRivalSpecies(kind, tier, rng) {
    const colors = [['#ff8a6b', '#ffe0a3'], ['#b48cff', '#ffd1f2'], ['#ffcf5c', '#ff9b54'], ['#77a8ff', '#c8f1ff'], ['#ff6f91', '#ffd6e0'], ['#7fe0a0', '#f2ffd0']];
    const [c, a] = colors[Math.floor(rng() * colors.length)];
    const sp = { name: kind === 'predator' ? 'Raptor' : 'Rival', genesis: false, color: c, accent: a, pattern: pick(rng, ['spots', 'stripes', 'veins']), biolum: kind === 'predator', biolumColor: c, parts: [] };
    const diet = kind === 'predator' ? 'mouth_carn' : pick(rng, ['mouth_carn', 'mouth_omni', 'mouth_herb']);
    addCellPart(sp, diet, { mirror: false });
    for (let i = 0; i < 1 + (tier >= 3 ? 1 : 0); i++) addCellPart(sp, 'flagellum', {});
    addCellPart(sp, 'eye', {});
    if (kind === 'predator' || rng() < 0.65) addCellPart(sp, 'spike', {});
    if (tier >= 2 && rng() < 0.7) addCellPart(sp, pick(rng, ['poison', 'electric', 'cilia', 'jet']), {});
    if (tier >= 4) addCellPart(sp, pick(rng, ['spike', 'electric']), {});
    return sp;
  }
  spawnEnemy(initial = false) {
    const pt = this.tier; const rng = this.rng;
    const predator = Math.random() < (initial ? 0.38 : 0.34);
    const kind = predator ? 'predator' : 'rival';
    const tier = predator ? Math.min(5, pt + 1) : Math.max(1, Math.min(5, pt + (Math.random() < 0.35 ? 1 : 0) + (Math.random() < 0.2 ? -1 : 0)));
    const p = this.randomPos(initial ? 420 : 560, 1050);
    const sp = this.makeRivalSpecies(kind, tier, rng);
    const radius = 22 + tier * 4.8;
    this.enemies.push({
      x: p.x, y: p.y, vx: 0, vy: 0, heading: rng() * TAU, radius, tier, kind, species: sp,
      hp: 24 + tier * 22 + (predator ? 18 : 0), maxHp: 24 + tier * 22 + (predator ? 18 : 0), phase: Math.random() * TAU,
      hitCd: 0, stun: 0, biteCd: 1 + Math.random(), age: 0, hurt: 0, speed: (predator ? 70 : 52) + tier * 7 + rng() * 12
    });
  }

  // ── Mechanics ──
  canEat(kind) {
    const d = this.stats.diet;
    if (kind === 'plant') return d !== 'Carnivore'; if (kind === 'meat') return d !== 'Herbivore'; return true;
  }
  addBrain(v) {
    const p = this.player; p.brain = clamp(p.brain + v, 0, 100);
    const prog = this.save.progress.cell; prog.brain = p.brain; prog.biomass = p.biomass;
    this.syncAllUI();
    if (p.brain >= 100 && !this.save.species.path && !this.finaleShown) { this.finaleShown = true; setTimeout(() => { if (this.active && !this.save.species.path) this.openFinale(); }, 900); }
  }
  addDNA(v) { this.save.dna = Math.max(0, (this.save.dna || 0) + v); this.syncAllUI(); }
  burst(x, y, color, n = 10, speed = 120, size = 3) {
    const k = Math.round(n * this.tuner.particles * (this.app.quality === 'mobile' ? 0.55 : 1));
    for (let i = 0; i < k; i++) { const a = Math.random() * TAU, sp = speed * (0.25 + Math.random() * 0.9); this.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, max: 0.4 + Math.random() * 0.5, col: Array.isArray(color) ? pick(Math.random, color) : color, size: size * (0.5 + Math.random()) }); }
  }
  float(x, y, text, col = '#7fffe6') { this.floats.push({ x, y, text, col, life: 0, max: 1.15 }); }
  dash() {
    const p = this.player; if (p.dashCd > 0 || !this.active || this.app.modalOpen) return;
    const inp = this.inputVector(); let dx = inp.x, dy = inp.y;
    if (Math.hypot(dx, dy) < 0.2) { dx = Math.cos(p.heading); dy = Math.sin(p.heading); }
    const m = Math.hypot(dx, dy) || 1; dx /= m; dy /= m;
    p.vx += dx * this.tuner.dash; p.vy += dy * this.tuner.dash;
    p.dashCd = Math.max(0.55, this.tuner.cooldown - this.stats.dash * 0.014); p.dashTime = 0.28; p.invuln = Math.max(p.invuln, 0.22);
    this.els.dashBtn.classList.remove('pulse-on'); void this.els.dashBtn.offsetWidth; this.els.dashBtn.classList.add('pulse-on');
    this.app.audio.sfx('dash'); this.burst(p.x, p.y, ['#9ffff0', '#5fe8d3', '#ffffff'], 14, 170, 3.2);
  }
  inputVector() {
    let x = 0, y = 0;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) x -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) x += 1;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) y -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) y += 1;
    // Gamepad left stick
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const pad of pads) { if (!pad || !pad.connected) continue; const ax = pad.axes[0] || 0, ay = pad.axes[1] || 0; if (Math.hypot(ax, ay) > 0.18) { x += ax; y += ay; } }
    x += this.joy.x; y += this.joy.y;
    const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; }
    return { x, y, m: Math.min(1, m) };
  }
  pollGamepad() {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const pad of pads) {
      if (!pad || !pad.connected) continue;
      const b = pad.buttons;
      if ((b[7]?.pressed || b[0]?.pressed) && !this._padPrev[0]) this.dash();
      if (b[2]?.pressed && !this._padPrev[2]) this.openCreator();
      this._padPrev[0] = b[7]?.pressed || b[0]?.pressed; this._padPrev[2] = b[2]?.pressed;
    }
  }
  currentAt(x, y, t) { return [Math.sin(y * 0.0031 + t * 0.22) * 11 + Math.cos(x * 0.0022 + t * 0.17) * 9, Math.cos(x * 0.0031 - t * 0.19) * 11 + Math.sin(y * 0.0022 + t * 0.23) * 9]; }
  hurtPlayer(amount) {
    const p = this.player; if (p.invuln > 0) return;
    p.hp -= amount; p.invuln = 0.85; p.hitFlash = 0.35; p.lastHurt = this.simTime; this.cam.shake = 9;
    this.app.audio.sfx('hurt'); this.burst(p.x, p.y, ['#ff7f8f', '#ffd1a8'], 9, 130, 3);
    if (p.hp <= 0) {
      p.hp = p.maxHp; p.invuln = 2.6; p.x = 0; p.y = 0; p.vx = p.vy = 0; this.cam.x = 0; this.cam.y = 0;
      this.addBrain(-12); this.app.toast('Membrane ruptured — you re-formed at the nest, losing a little neural mass.', 'bad');
      this.rings.push({ x: 0, y: 0, r: 10, max: 180, life: 0, dur: 0.8, col: '#ff8fa3' });
    }
  }
  consumeEnemy(e) {
    const idx = this.enemies.indexOf(e); if (idx >= 0) this.enemies.splice(idx, 1);
    const p = this.player; const gainB = (e.kind === 'predator' ? 10 : 7) + e.tier * 1.6, gainD = 4 + e.tier * 2 + Math.floor(Math.random() * 4);
    this.kills++; this.save.progress.cell.kills = this.kills;
    this.addBrain(gainB); this.addDNA(gainD); p.biomass += 5 + e.tier * 2; this.save.progress.cell.biomass = p.biomass;
    p.hp = Math.min(p.maxHp, p.hp + 12);
    this.burst(e.x, e.y, [e.species.color, e.species.accent, '#ffffff'], 20, 200, 4);
    this.float(e.x, e.y - 10, `+${gainD} DNA  +${Math.round(gainB)} brain`, '#ffe0a0');
    this.app.audio.sfx('eat'); this.app.audio.sfx('dna'); this.cam.shake = 5;
    setTimeout(() => { if (this.active && this.enemies.length < 6) this.spawnEnemy(); }, 2800);
    this.syncAllUI();
  }

  // ── Simulation ──
  update(dt) {
    if (this.app.modalOpen) return;
    this.time += dt; this.simTime += dt;
    const p = this.player, tun = this.tuner, st = this.stats;
    const speed = (178 + st.speed * 1.35) * tun.speed * (this.save.species.path === 'swift' ? 1.15 : 1);
    const inp = this.inputVector();
    let tvx = inp.x * speed, tvy = inp.y * speed;
    const drag = Math.pow(0.0018, dt);
    p.vx = p.vx * drag + tvx * (1 - drag); p.vy = p.vy * drag + tvy * (1 - drag);
    const cur = this.currentAt(p.x, p.y, this.simTime); p.vx += cur[0] * dt * 2.1; p.vy += cur[1] * dt * 2.1;
    p.x += p.vx * dt; p.y += p.vy * dt;
    if (p.dashTime > 0) { p.dashTime -= dt; if (this.tuner.particles > 0.4) this.particles.push({ x: p.x - Math.cos(p.heading) * p.radius * .4, y: p.y - Math.sin(p.heading) * p.radius * .4, vx: -p.vx * 0.08 + (Math.random() - .5) * 30, vy: -p.vy * 0.08 + (Math.random() - .5) * 30, life: 0, max: .3 + Math.random() * .2, col: '#7fffe9', size: 2 + Math.random() * 2.5 }); }
    p.dashCd = Math.max(0, p.dashCd - dt); p.invuln = Math.max(0, p.invuln - dt); p.hitFlash = Math.max(0, p.hitFlash - dt);
    if (p.hp < p.maxHp && this.simTime - p.lastHurt > 4) p.hp = Math.min(p.maxHp, p.hp + 3.2 * dt);
    if (Math.hypot(p.vx, p.vy) > 12) p.heading = angleLerp(p.heading, Math.atan2(p.vy, p.vx), 1 - Math.exp(-7 * dt));
    p.radius = smooth(p.radius, this.radiusFor(p.brain), 4, dt);
    // bounds
    for (const [k, lim] of [['x', WORLD.w / 2 - 20], ['y', WORLD.h / 2 - 20]]) { if (p[k] > lim) { p[k] = lim; p['v' + k] *= -0.45; } if (p[k] < -lim) { p[k] = -lim; p['v' + k] *= -0.45; } }
    // elastic gels
    for (const g of this.gels) {
      const dx = p.x - g.x, dy = p.y - g.y, d = Math.hypot(dx, dy), min = g.r * 0.72 + p.radius * 0.75;
      if (d < min && d > 0.01) {
        const nx = dx / d, ny = dy / d, push = min - d; p.x += nx * push; p.y += ny * push;
        const vn = p.vx * nx + p.vy * ny;
        if (vn < 0) { p.vx -= (1 + tun.elasticity) * vn * nx; p.vy -= (1 + tun.elasticity) * vn * ny; if (vn < -70) { this.app.audio.sfx('bump', 0.6); this.burst(p.x - nx * p.radius, p.y - ny * p.radius, ['#8ffff0', '#ffffff'], 5, 70, 2); } }
      }
    }
    // motes
    const magnetR = tun.magnet + st.sense * 1.6;
    for (let i = this.motes.length - 1; i >= 0; i--) {
      const m = this.motes[i]; m.phase += dt * 2; m.born += dt;
      m.x += m.vx * dt; m.y += m.vy * dt; m.vx *= 0.992; m.vy *= 0.992;
      const c2 = this.currentAt(m.x, m.y, this.simTime); m.vx += c2[0] * dt * 0.5; m.vy += c2[1] * dt * 0.5;
      if (m.kind === 'dna') { m.ttl -= dt; if (m.ttl <= 0) { this.motes.splice(i, 1); this.spawnMote(); continue; } }
      if (Math.abs(m.x) > WORLD.w / 2) m.vx *= -1; if (Math.abs(m.y) > WORLD.h / 2) m.vy *= -1;
      if (m.born < 0.6) continue;
      const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy);
      if (d < magnetR + p.radius && this.canEat(m.kind)) {
        const pull = (1 - d / (magnetR + p.radius)) * 560 * (this.save.species.path === 'scavenger' ? 1.15 : 1);
        if (d > 1) { m.vx += dx / d * pull * dt; m.vy += dy / d * pull * dt; }
      }
      if (d < p.radius + m.r + 3) {
        if (!this.canEat(m.kind)) { if (Math.random() < 0.05) this.float(m.x, m.y, 'cannot digest', '#8b9bad'); continue; }
        this.motes.splice(i, 1);
        if (m.kind === 'dna') { this.addDNA(m.amount); this.float(m.x, m.y - 8, `+${m.amount} DNA`, '#7fffe6'); this.app.audio.sfx('dna'); this.burst(m.x, m.y, ['#6fffe8', '#b7a5ff', '#ffffff'], 12, 150, 3); this.addBrain(0.8); }
        else if (m.kind === 'plant') { let b = 1.5 * (this.save.species.path === 'grazer' ? 1.15 : 1); p.biomass += 1; this.addBrain(b); this.float(m.x, m.y - 8, '+growth', '#a8ffb0'); this.app.audio.sfx('pop'); this.burst(m.x, m.y, ['#8fe26b', '#d4ff9a'], 6, 90, 2.4); }
        else { let b = 2.4 * (this.save.species.path === 'predator' ? 1.15 : 1); p.biomass += 2; this.addBrain(b); this.float(m.x, m.y - 8, '+growth', '#ffcf9a'); this.app.audio.sfx('pop', 0.8); this.burst(m.x, m.y, ['#ff9d6b', '#ffd9bc'], 6, 90, 2.4); }
        this.save.progress.cell.motes++; this.save.progress.cell.biomass = p.biomass;
        this.spawnMote(); this.syncAllUI();
      }
    }
    if (this.motes.length < 36) this.spawnMote();
    // enemies
    for (const e of this.enemies) {
      e.age += dt; e.hitCd = Math.max(0, e.hitCd - dt); e.biteCd = Math.max(0, e.biteCd - dt); e.stun = Math.max(0, e.stun - dt); e.hurt = Math.max(0, e.hurt - dt);
      const dx = p.x - e.x, dy = p.y - e.y, d = Math.hypot(dx, dy) || 0.01;
      const predator = e.kind === 'predator' || e.radius > p.radius * 1.08;
      let ax = 0, ay = 0, sp = e.speed;
      if (e.stun > 0) { sp *= 0.2; }
      if (predator && d < 470) { ax = dx / d; ay = dy / d; sp *= 1.24; }
      else if (!predator && d < 265 && this.save.species.diet !== 'Herbivore') { ax = -dx / d; ay = -dy / d; sp *= 1.08; }
      else { e.phase += dt * (0.6 + e.tier * 0.08); ax = Math.cos(e.phase) * 0.8 + Math.cos(e.y * 0.004 + this.simTime * .2) * .22; ay = Math.sin(e.phase * 1.3) * 0.8 + Math.sin(e.x * 0.004 + this.simTime * .18) * .22; const m = Math.hypot(ax, ay) || 1; ax /= m; ay /= m; sp *= 0.56; }
      e.vx = smooth(e.vx, ax * sp, 2.1, dt); e.vy = smooth(e.vy, ay * sp, 2.1, dt);
      const c2 = this.currentAt(e.x, e.y, this.simTime); e.vx += c2[0] * dt * 0.7; e.vy += c2[1] * dt * 0.7;
      e.x += e.vx * dt; e.y += e.vy * dt;
      if (Math.abs(e.x) > WORLD.w / 2 - 20) { e.x = Math.sign(e.x) * (WORLD.w / 2 - 20); e.vx *= -0.6; } if (Math.abs(e.y) > WORLD.h / 2 - 20) { e.y = Math.sign(e.y) * (WORLD.h / 2 - 20); e.vy *= -0.6; }
      if (Math.hypot(e.vx, e.vy) > 8) e.heading = angleLerp(e.heading, Math.atan2(e.vy, e.vx), 1 - Math.exp(-5 * dt));
      // gel push for enemies
      for (const g of this.gels) { const gx = e.x - g.x, gy = e.y - g.y, gd = Math.hypot(gx, gy), min = g.r * 0.72 + e.radius * 0.7; if (gd < min && gd > 0.01) { e.x += gx / gd * (min - gd); e.y += gy / gd * (min - gd); } }
      const touch = e.radius * 0.86 + p.radius * 0.86;
      if (d < touch) {
        const canHunt = this.stats.diet !== 'Herbivore' || this.stats.attack > 16;
        const edible = e.radius <= p.radius * 1.23 && canHunt;
        if (edible) {
          const dps = (12 + this.stats.attack * 1.45 + (this.stats.venom + this.stats.shock) * 0.5) * (this.save.species.path === 'predator' ? 1.2 : 1);
          e.hp -= dps * dt; e.hurt = 0.15;
          if (this.stats.shock && Math.random() < dt * 0.9) e.stun = 0.45;
          if (e.hitCd <= 0) { e.hitCd = 0.34; this.burst((p.x + e.x) / 2, (p.y + e.y) / 2, [e.species.color, '#ffffff'], 5, 110, 2.2); this.app.audio.sfx('hit', 0.55); this.cam.shake = Math.max(this.cam.shake, 2.5); }
          // push apart
          e.x -= dx / d * 1.2; e.y -= dy / d * 1.2;
          if (e.hp <= 0) { this.consumeEnemy(e); break; }
        } else if (predator) {
          // enemy bites player
          if (e.biteCd <= 0) { e.biteCd = 0.8; this.hurtPlayer(7 + e.tier * 2 + (e.kind === 'predator' ? 3 : 0)); e.vx = -dx / d * 120; e.vy = -dy / d * 120; }
          const overlap = touch - d; e.x -= dx / d * overlap * 0.5; e.y -= dy / d * overlap * 0.5; p.x += dx / d * overlap * 0.5; p.y += dy / d * overlap * 0.5;
        } else { const overlap = touch - d; e.x -= dx / d * overlap * 0.6; e.y -= dy / d * overlap * 0.6; p.x += dx / d * overlap * 0.4; p.y += dy / d * overlap * 0.4; }
      }
    }
    // keep enemy population
    if (this.enemies.length < 5 && Math.random() < dt * 0.22) this.spawnEnemy();
    // particles
    for (let i = this.particles.length - 1; i >= 0; i--) { const q = this.particles[i]; q.life += dt; if (q.life >= q.max) { this.particles.splice(i, 1); continue; } q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= Math.pow(0.12, dt); q.vy *= Math.pow(0.12, dt); }
    for (let i = this.floats.length - 1; i >= 0; i--) { const f = this.floats[i]; f.life += dt; f.y -= 26 * dt; if (f.life >= f.max) this.floats.splice(i, 1); }
    for (let i = this.rings.length - 1; i >= 0; i--) { const r = this.rings[i]; r.life += dt; r.r = lerp(r.x !== undefined ? 14 : 10, r.max, Math.min(1, r.life / r.dur)); if (r.life >= r.dur) this.rings.splice(i, 1); }
    // camera
    const zoom = tun.zoom * (this.view.w < 760 ? 0.82 : 1);
    this.cam.zoom = smooth(this.cam.zoom, zoom, 3, dt);
    const lookX = p.x + p.vx * 0.16, lookY = p.y + p.vy * 0.16;
    this.cam.x = smooth(this.cam.x, lookX, 4.2, dt); this.cam.y = smooth(this.cam.y, lookY, 4.2, dt);
    this.cam.shake = Math.max(0, this.cam.shake - dt * 24);
    this.updateDashUI();
    this.syncAllUI();
    this.pollGamepad();
  }

  updateDashUI() {
    const p = this.player, total = Math.max(0.55, this.tuner.cooldown - this.stats.dash * 0.014);
    const frac = clamp(p.dashCd / total, 0, 1), circ = 2 * Math.PI * 47;
    this.els.dashArc.style.strokeDashoffset = circ * (1 - frac);
    this.els.dashArc.style.stroke = p.dashCd <= 0 ? '#5cf2d6' : '#ffc66b';
    this.els.dashBtn.classList.toggle('cooldown', p.dashCd > 0);
    this.els.mate.classList.toggle('locked', p.brain < 12);
  }
  syncAllUI() { /* overridden dynamic check */ if (this.els.dna) superSync(this); }

  // ── Rendering ──
  frame(dt) {
    if (!this.active) return;
    if (!this.app.modalOpen) this.update(dt);
    this.render();
  }
  render() {
    const { ctx, view } = this; if (!ctx) return;
    const { w, h, dpr } = view; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const pal = this.pal, t = this.time, cam = this.cam, zoom = cam.zoom;
    const zoomFor = (par) => zoom * (0.8 + par * 0.35);
    const sx = (x, par = 1) => (x - cam.x * par) * zoomFor(par) + w / 2;
    const sy = (y, par = 1) => (y - cam.y * par) * zoomFor(par) + h / 2;
    // layer 0 — deep biome gradient & giant soft body blobs
    let g = ctx.createLinearGradient(0, 0, w * 0.25, h);
    g.addColorStop(0, pal.bg1); g.addColorStop(0.48, pal.bg0); g.addColorStop(1, '#010607');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    for (const b of this.bgBlobs) {
      const bx = ((b.x - cam.x * 0.12) % 1700 + 1700) % 1700 - 250, by = ((b.y - cam.y * 0.12) % 1300 + 1300) % 1300 - 200;
      const [r, gg, bb] = hexToRgb(b.col); const gr = ctx.createRadialGradient(bx, by, 0, bx, by, b.r);
      gr.addColorStop(0, `rgba(${r},${gg},${bb},${b.a})`); gr.addColorStop(0.6, `rgba(${r},${gg},${bb},${b.a * 0.45})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(bx, by, b.r, 0, TAU); ctx.fill();
    }
    // light shafts from surface
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 4; i++) {
      const x0 = ((i * 0.29 + 0.12) * w - cam.x * 0.05) % (w * 1.2), a = 0.035 + 0.02 * Math.sin(t * 0.3 + i);
      const gr = ctx.createLinearGradient(x0, 0, x0 + 100, h * 0.85); gr.addColorStop(0, `rgba(150,255,235,${a})`); gr.addColorStop(1, 'rgba(150,255,235,0)');
      ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(x0 - 30, 0); ctx.lineTo(x0 + 70 + i * 12, 0); ctx.lineTo(x0 + 230 + i * 36, h * 0.9); ctx.lineTo(x0 + 40 + i * 26, h * 0.9); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    // layer 1 — suspended dust parallax
    for (const d of this.bgDust) {
      const x = ((d.x * w - cam.x * 0.38 * zoom) % w + w) % w, y = ((d.y * h + Math.sin(t * 0.25 + d.ph) * 14 - cam.y * 0.38 * zoom) % h + h) % h;
      ctx.fillStyle = `rgba(190,235,240,${d.a * 0.5})`; ctx.beginPath(); ctx.arc(x, y, d.s, 0, TAU); ctx.fill();
    }
    // layer 2 — world-space gels
    for (const gel of this.gels) {
      const x = sx(gel.x), y = sy(gel.y), r = gel.r * zoom;
      if (x < -r || x > w + r || y < -r || y > h + r) continue;
      const gr = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
      gr.addColorStop(0, 'rgba(130,240,225,0.16)'); gr.addColorStop(0.62, 'rgba(60,150,160,0.09)'); gr.addColorStop(1, 'rgba(20,60,80,0.03)');
      ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(x, y, r * 1.08, r * 0.86 + Math.sin(t * 1.2 + gel.phase) * r * 0.03, gel.phase * 0.2, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(150,240,235,0.22)'; ctx.lineWidth = 1.3; ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y, r * 0.7, r * 0.5, 0, Math.PI * 1.1, Math.PI * 1.42); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.beginPath(); ctx.arc(x - r * .28, y - r * .32, r * 0.06, 0, TAU); ctx.fill();
    }
    // motes
    this.rings.forEach(r => { const x = sx(r.x), y = sy(r.y); ctx.strokeStyle = r.col; ctx.globalAlpha = clamp(1 - r.life / r.dur, 0, 1) * 0.7; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, r.r * zoom, 0, TAU); ctx.stroke(); ctx.globalAlpha = 1; });
    for (const m of this.motes) {
      const x = sx(m.x), y = sy(m.y); if (x < -40 || x > w + 40 || y < -40 || y > h + 40) continue;
      const pulse = 1 + Math.sin(m.phase) * 0.12, r = m.r * zoom * pulse;
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const gr = ctx.createRadialGradient(x, y, 0, x, y, r * 3.1); const col = m.kind === 'plant' ? '150,240,120' : m.kind === 'meat' ? '255,150,100' : '110,230,255';
      gr.addColorStop(0, `rgba(${col},0.5)`); gr.addColorStop(0.4, `rgba(${col},0.16)`); gr.addColorStop(1, `rgba(${col},0)`);
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, r * 3.1, 0, TAU); ctx.fill(); ctx.restore();
      if (m.kind === 'plant') {
        ctx.fillStyle = '#a9ed71'; ctx.beginPath(); ctx.ellipse(x, y, r * 0.9, r * 0.62, m.phase, 0, TAU); ctx.fill();
        ctx.fillStyle = '#e8ffb3'; ctx.beginPath(); ctx.arc(x - r * .25, y - r * .18, r * .28, 0, TAU); ctx.fill();
        ctx.strokeStyle = 'rgba(50,100,40,0.6)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x - r * .8, y); ctx.lineTo(x + r * .8, y); ctx.stroke();
      } else if (m.kind === 'meat') {
        ctx.fillStyle = '#f08a60'; ctx.beginPath(); ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x + r * 1.2, y - r * .3, x + r * .7, y + r * .75); ctx.quadraticCurveTo(x - r * .5, y + r, x, y - r); ctx.fill();
        ctx.fillStyle = '#ffd2ac'; ctx.beginPath(); ctx.arc(x + r * .2, y, r * .32, 0, TAU); ctx.fill();
      } else {
        // twin helix mote
        ctx.strokeStyle = '#7fffe9'; ctx.lineWidth = 2; ctx.beginPath();
        for (let k = 0; k <= 10; k++) { const u = k / 10, px = x + Math.sin(u * 9 + t * 4 + m.phase) * r * .55, py = y - r + u * r * 2; if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); } ctx.stroke();
        ctx.strokeStyle = '#d5b3ff'; ctx.lineWidth = 1.3; ctx.stroke();
        ctx.fillStyle = '#fff'; for (let k = 1; k < 5; k++) { const u = k / 5; ctx.beginPath(); ctx.arc(x + Math.sin(u * 9 + t * 4 + m.phase) * r * .55, y - r + u * r * 2, 1.3, 0, TAU); ctx.fill(); }
      }
    }
    // enemies
    for (const e of this.enemies) {
      const x = sx(e.x), y = sy(e.y); if (x < -140 || x > w + 140 || y < -140 || y > h + 140) continue;
      const rr = e.radius * zoom;
      // soft shadow / presence ring
      ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(x + 5, y + 9, rr * 1.2, rr * 0.9, 0, 0, TAU); ctx.fill(); ctx.restore();
      if (e.hurt > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.arc(x, y, rr * 1.35, 0, TAU); ctx.fill(); ctx.restore(); }
      drawCell(ctx, e.species, x, y, rr, t + e.phase, { heading: e.heading, energy: 0 });
      if (e.hp < e.maxHp) {
        const bw = rr * 1.9, bx = x - bw / 2, by = y - rr * 1.55 - 8;
        ctx.fillStyle = 'rgba(3,8,14,0.72)'; ctx.fillRect(bx - 1, by - 1, bw + 2, 5); ctx.fillStyle = e.kind === 'predator' ? '#ff7d6e' : '#ffc66b'; ctx.fillRect(bx, by, bw * clamp(e.hp / e.maxHp, 0, 1), 3);
        if (e.kind === 'predator') { ctx.font = '600 8px ui-monospace, monospace'; ctx.fillStyle = 'rgba(255,170,150,0.85)'; ctx.textAlign = 'center'; ctx.fillText('PREDATOR', x, by - 5); }
      }
    }
    // particles below player
    for (const q of this.particles) { const a = 1 - q.life / q.max, x = sx(q.x), y = sy(q.y); ctx.globalAlpha = a; ctx.fillStyle = q.col; ctx.beginPath(); ctx.arc(x, y, q.size * zoom * (0.4 + a * 0.7), 0, TAU); ctx.fill(); }
    ctx.globalAlpha = 1;
    // player
    const p = this.player, px = sx(p.x), py = sy(p.y), pr = p.radius * zoom;
    ctx.save(); ctx.globalAlpha = 0.26; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(px + 6, py + 11, pr * 1.3, pr * 0.92, 0, 0, TAU); ctx.fill(); ctx.restore();
    if (this.currentAt(p.x, p.y, this.simTime) && Math.hypot(p.vx, p.vy) > 50) {
      // wake ripples
      ctx.strokeStyle = 'rgba(170,250,240,0.16)'; ctx.lineWidth = 1.5; for (let k = 1; k <= 3; k++) { ctx.beginPath(); ctx.arc(px - Math.cos(p.heading) * pr * (1.1 + k * .45), py - Math.sin(p.heading) * pr * (1.1 + k * .45), pr * (0.7 + k * 0.12), p.heading - 1.1, p.heading + 1.1); ctx.stroke(); }
    }
    if (p.invuln > 0.25 && Math.sin(t * 30) > 0) ctx.globalAlpha = 0.55;
    if (p.hitFlash > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,90,110,${p.hitFlash * 1.5})`; ctx.beginPath(); ctx.arc(px, py, pr * 1.5, 0, TAU); ctx.fill(); ctx.restore(); }
    drawCell(ctx, this.save.species, px, py, pr, t, { heading: p.heading, energy: clamp(p.dashTime / 0.28, 0, 1) });
    ctx.globalAlpha = 1;
    // floats
    ctx.textAlign = 'center'; ctx.font = '700 11px ui-monospace, SFMono-Regular, Menlo, monospace';
    for (const f of this.floats) { const a = clamp(1 - f.life / f.max, 0, 1); const x = sx(f.x), y = sy(f.y); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillText(f.text, x + 1, y + 1); ctx.fillStyle = f.col; ctx.fillText(f.text, x, y); }
    ctx.globalAlpha = 1;
    // layer 3 — foreground bubbles + vignette
    for (const b of this.fgBubbles) {
      const y = ((b.y * h - t * b.v * h - cam.y * 0.12) % (h + 80) + (h + 80)) % (h + 80) - 40, x = ((b.x * w - cam.x * 0.2 + Math.sin(t * 0.5 + b.ph) * 22) % w + w) % w;
      ctx.strokeStyle = 'rgba(190,245,245,0.13)'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(x, y, b.r, 0, TAU); ctx.stroke();
      ctx.fillStyle = 'rgba(200,250,250,0.07)'; ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.arc(x - b.r * .32, y - b.r * .34, b.r * .12, 0, TAU); ctx.fill();
    }
    const vg = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.max(w, h) * 0.72);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,4,8,0.55)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, w, h);

    // objective copy reflects state
    if (this.els.objTxt) {
      const key = this.save.species.path ? 'path' : p.brain >= 100 ? 'ready' : p.brain >= 12 ? 'mate' : 'feed';
      if (this.lastUi.obj !== key) { this.lastUi.obj = key; this.els.objTxt.textContent = { feed: 'Feed on nutrient motes to grow neural mass', mate: 'Call a mate (M) to shape your genome · or keep growing', ready: 'Neural threshold reached — lock in your evolutionary path', path: `Committed to ${this.save.species.environment === 'aquatic' ? 'Aquatic' : 'Land'} · ${PATHS.find(x => x.id === this.save.species.path)?.name || ''}` }[key]; }
    }
  }

  openFinale() {
    if (this.finaleShown && this.els.finale.innerHTML.trim()) return;
    this.finaleShown = true;
    const envs = [{ id: 'aquatic', ic: '🌊', name: 'Aquatic', desc: 'Oceans, reefs and abyssal currents. Fins, gills and sonar songs.' }, { id: 'land', ic: '🌿', name: 'Land', desc: 'Forests, savannas and mountain nests. Limbs, lungs and footprints.' }];
    this.finaleSel = { env: this.save.species.environment || 'aquatic', path: this.save.species.path || 'grazer' };
    this.els.finale.innerHTML = `
      <div class="finale-overlay"><div class="finale-card">
        <div class="eyebrow"><span class="pulse-dot"></span> NEURAL THRESHOLD REACHED · STAGE 01 COMPLETE</div>
        <h2>Where will your <em>lineage</em> go?</h2>
        <p>Your cell has outgrown the primordial soup. Choose the world your species will call home, and the nature it will carry into every era that follows.</p>
        <div class="finale-section"><label>01 · CHOOSE YOUR HABITAT</label><div class="env-row">${envs.map(e => `<button class="env-card ${this.finaleSel.env === e.id ? 'active' : ''}" data-env="${e.id}"><span class="ec-ic">${e.ic}</span><span><b>${e.name}</b><span>${e.desc}</span></span></button>`).join('')}</div></div>
        <div class="finale-section"><label>02 · CHOOSE AN EVOLUTIONARY PATH</label><div class="path-grid">${PATHS.map(p => `<button class="path-card ${this.finaleSel.path === p.id ? 'active' : ''}" data-path="${p.id}"><span class="pc-glyph">${p.glyph}</span><b>${p.name}</b><span>${p.desc}</span><em>${p.bonus}</em></button>`).join('')}</div></div>
        <div class="finale-foot"><span class="pill amber" id="fin-choice">AQUATIC · GRAZER</span><button class="btn btn-primary" id="fin-confirm">LOCK IN &amp; ENTER EVOLIA →</button></div>
        <div style="margin-top:10px"><button class="btn btn-ghost btn-sm" id="fin-later">Not yet — keep exploring the soup</button></div>
      </div></div>`;
    const root = this.els.finale;
    const update = () => { root.querySelectorAll('.env-card').forEach(b => b.classList.toggle('active', b.dataset.env === this.finaleSel.env)); root.querySelectorAll('.path-card').forEach(b => b.classList.toggle('active', b.dataset.path === this.finaleSel.path)); root.querySelector('#fin-choice').textContent = `${this.finaleSel.env.toUpperCase()} · ${PATHS.find(p => p.id === this.finaleSel.path).name.toUpperCase()}`; };
    root.querySelectorAll('.env-card').forEach(b => b.addEventListener('click', () => { this.finaleSel.env = b.dataset.env; this.app.audio.sfx('ui'); update(); }));
    root.querySelectorAll('.path-card').forEach(b => b.addEventListener('click', () => { this.finaleSel.path = b.dataset.path; this.app.audio.sfx('note', 0.8, 520); update(); }));
    root.querySelector('#fin-later').addEventListener('click', () => { root.innerHTML = ''; this.finaleShown = false; });
    root.querySelector('#fin-confirm').addEventListener('click', () => {
      const sp = this.save.species; sp.environment = this.finaleSel.env; sp.path = this.finaleSel.path;
      const pr = this.save.progress.cell; pr.completed = true; pr.brain = 100; this.app.saveCurrent();
      this.app.audio.sfx('success');
      this.app.completeStage(1);
    });
    update();
  }
}

// Separate function so the class's syncAllUI can be kept compact without recursive surprises.
function superSync(self) {
  const p = self.player, l = self.lastUi;
  if (l.dna !== self.save.dna) { l.dna = self.save.dna; self.els.dna.textContent = self.save.dna; }
  if (l.bio !== Math.floor(p.biomass)) { l.bio = Math.floor(p.biomass); self.els.biomass.textContent = l.bio; }
  if (l.hp !== Math.ceil(p.hp)) { l.hp = Math.ceil(p.hp); self.els.hpTxt.textContent = `${Math.max(0, Math.ceil(p.hp))}`; self.els.hpBar.style.width = clamp(p.hp / p.maxHp, 0, 1) * 100 + '%'; self.els.hpBar.style.background = p.hp / p.maxHp < 0.32 ? 'linear-gradient(90deg,#e24c64,#ff9a8a)' : ''; }
  if (l.brain !== Math.floor(p.brain)) { l.brain = Math.floor(p.brain); self.els.objBar.style.width = clamp(p.brain, 0, 100) + '%'; self.els.objNum.textContent = `${Math.floor(p.brain)} / 100`; }
  const tier = self.tier;
  if (l.tier !== tier) { l.tier = tier; self.els.tierTxt.textContent = `TIER ${tier} · ${self.save.species.name}`; self.els.tierDots.innerHTML = [1, 2, 3, 4, 5].map(i => `<i class="${i <= tier ? 'on' : ''}"></i>`).join(''); }
  if (l.diet !== self.stats.diet) { l.diet = self.stats.diet; self.els.diet.textContent = l.diet; }
}
