// PRIMORDIA — Stage 3: SPAWNIA (Tribal Awakening)
import { TAU, clamp, lerp, mulberry32, pick, escapeHtml } from './util.js';
import { fitCanvas, TouchJoystick, keyVector, rgba, glow, text, rr, ellipse } from './stage-kit.js';

const W = 2600, H = 1800;
const HARVEST_R = 86;
const TOTEM_REQS = [
  { food: 25, wood: 20, tools: 0 },
  { food: 40, wood: 35, tools: 1 },
  { food: 60, wood: 50, tools: 2 },
  { food: 85, wood: 70, tools: 3 },
  { food: 115, wood: 95, tools: 5 }
];
const TRIBE_NAMES = ['Auroch', 'Ember', 'Kestrel', 'Thorn', 'Solace', 'Raven', 'Tideborn'];
const PET_COLORS = [['#ffd27a', '#fff2cc'], ['#6fe8d2', '#d8fff6'], ['#ff9bb0', '#ffe0e7'], ['#b9a2ff', '#efe7ff'], ['#ffb36b', '#fff0d2']];
const SKINS = ['#d9a27a', '#b97a52', '#f0c6a0', '#8d5a3c', '#caa07c'];

export class Spawnia {
  constructor(app) {
    this.app = app; this.active = false; this.keys = new Set();
    this.joy = { x: 0, y: 0 }; this.view = { w: 0, h: 0, dpr: 1 };
    this.canvas = null; this.ctx = null; this.els = null; this.uiCache = {};
    this._kd = e => this.onKeyDown(e); this._ku = e => this.keys.delete(e.code);
    this._pd = e => this.onPointerDown(e); this._pm = e => this.onPointerMove(e); this._pl = () => { this.pointer.inside = false; this.hover = null; };
  }

  // ───────────────────────────── lifecycle ─────────────────────────────
  start(save) {
    this.save = save; this.active = true;
    const p = this.prog = save.progress.tribe;
    p.food ??= 38; p.wood ??= 32; p.tools ??= 0; p.pop ??= 5; p.huts ??= 1; p.pets ??= 0;
    p.relation ??= 18; p.ally = !!p.ally; p.conquered = !!p.conquered; p.rivalHp ??= 100; p.totem ??= 0;
    p.totemBuilding = !!p.totemBuilding; p.completed = !!p.completed;
    this.app.audio.setAmbient('tribe');
    const canvas = document.getElementById('stage-canvas'); canvas.classList.remove('hidden');
    this.canvas = canvas; this.ctx = canvas.getContext('2d');
    this.rng = mulberry32(((save.seed || 1) ^ 0x7a1b3f) >>> 0);
    this.time = 0; this.uiTimer = 0; this.saveTimer = 0; this.uiCache = {};
    this.particles = []; this.floats = []; this.rings = []; this.keys.clear();
    this.target = null; this.targetPet = null; this.hover = null; this.raid = null;
    this.pointer = { sx: 0, sy: 0, inside: false };
    this.camp = { x: 760, y: 1080, r: 235 };
    this.rival = { x: 1960, y: 620, r: 225 };
    this.rivalGuards = [{ x: this.rival.x - 70, y: this.rival.y + 72, walk: 0, phase: 0.2 }, { x: this.rival.x + 74, y: this.rival.y + 76, walk: 0, phase: 1.4 }, { x: this.rival.x - 10, y: this.rival.y - 88, walk: 0, phase: 2.6 }];
    this.tribeName = TRIBE_NAMES[(save.seed || 1) % TRIBE_NAMES.length];
    this.rivalName = this.tribeName === 'Gromm' ? 'Vharn' : 'Gromm';
    this.player = { x: this.camp.x + 46, y: this.camp.y + 118, vx: 0, vy: 0, angle: -1.2, r: 18, walk: 0 };
    this.cam = { x: this.player.x, y: this.player.y, shake: 0 };
    // resume totem construction if the player left mid-build
    if (p.totemBuilding && p.totem < 5) {
      this.buildT = Math.max(0.4, Number(p.buildT) || 2.4);
      this.buildTarget = clamp(Number(p.buildTarget) || (p.totem + 1), 1, 5);
      this.buildDur = Math.max(this.buildT, 2.2 + this.buildTarget * 0.55);
    } else { p.totemBuilding = false; this.buildT = 0; this.buildTarget = 0; this.buildDur = 1; }
    this.buildTerrain();
    this.initNodes();
    this.initPets();
    this.initVillagers();
    this.buildUI();
    this.joystick = new TouchJoystick(this.app.stageUI.querySelector('#sp-joy'), this.app.stageUI.querySelector('#sp-knob'));
    window.addEventListener('keydown', this._kd); window.addEventListener('keyup', this._ku);
    canvas.addEventListener('pointerdown', this._pd); canvas.addEventListener('pointermove', this._pm); canvas.addEventListener('pointerleave', this._pl);
    this.resize(); this.syncUI(true);
    this.app.toast(`Spawnia — the ${this.tribeName} tribe kindles its first fire. Gather, build, and raise the Great Totem.`, 'teal', 4200);
  }

  stop() {
    this.active = false;
    window.removeEventListener('keydown', this._kd); window.removeEventListener('keyup', this._ku);
    if (this.canvas) { this.canvas.removeEventListener('pointerdown', this._pd); this.canvas.removeEventListener('pointermove', this._pm); this.canvas.removeEventListener('pointerleave', this._pl); }
    this.joystick = null; this.keys.clear();
    this.app.stageUI.innerHTML = ''; this.els = null; this.ctx = null;
    this.saveCurrent();
    if (this.raid) this.raid = null;
  }

  saveCurrent() {
    if (!this.save) return;
    const p = this.prog;
    p.food = Math.max(0, Math.round(p.food)); p.wood = Math.max(0, Math.round(p.wood)); p.tools = Math.max(0, Math.round(p.tools));
    p.relation = clamp(Math.round(p.relation), 0, 100); p.rivalHp = clamp(Math.round(p.rivalHp), 0, 100); p.pop = Math.max(1, Math.round(p.pop)); p.huts = Math.max(1, Math.round(p.huts));
    p.pets = Math.max(0, Math.round(p.pets)); p.totem = clamp(Math.round(p.totem), 0, 5);
    p.totemBuilding = !!this.buildT && this.buildT > 0 && p.totem < 5; p.buildT = this.buildT || 0; p.buildTarget = this.buildTarget || 0;
    this.save.updatedAt = Date.now(); this.app.saveCurrent();
  }

  resize() { if (this.canvas) fitCanvas(this.canvas, this.app, this.view); }

  // ───────────────────────────── world setup ─────────────────────────────
  buildTerrain() {
    const rng = mulberry32(((this.save.seed || 1) ^ 0x51a7e2) >>> 0), c = document.createElement('canvas');
    c.width = W; c.height = H; const g = c.getContext('2d');
    const lg = g.createLinearGradient(0, 0, W, H); lg.addColorStop(0, '#0c2422'); lg.addColorStop(0.45, '#13291f'); lg.addColorStop(1, '#1a2718'); g.fillStyle = lg; g.fillRect(0, 0, W, H);
    // broad savanna patches
    for (let i = 0; i < 42; i++) {
      const x = rng() * W, y = rng() * H, r = 160 + rng() * 420, col = pick(rng, ['#1d3d2b', '#254a2c', '#2e4c24', '#0e2f2b', '#3a4422', '#143327']);
      const rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, rgba(col, 0.5)); rg.addColorStop(1, rgba(col, 0)); g.fillStyle = rg; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    }
    // a winding river on the western side
    g.lineCap = 'round'; g.strokeStyle = '#0e3c4a'; g.lineWidth = 128; g.beginPath(); g.moveTo(-30, 240); g.bezierCurveTo(260, 420, 160, 760, 320, 1030); g.bezierCurveTo(450, 1250, 250, 1540, 360, H + 40); g.stroke();
    g.strokeStyle = 'rgba(120,225,235,.13)'; g.lineWidth = 74; g.stroke();
    g.strokeStyle = 'rgba(190,255,255,.08)'; g.lineWidth = 32; g.stroke();
    // pond + marshy bank
    g.fillStyle = '#0f4250'; g.beginPath(); g.ellipse(480, 330, 200, 132, -0.35, 0, TAU); g.fill();
    g.fillStyle = 'rgba(130,225,235,.1)'; g.beginPath(); g.ellipse(480, 330, 150, 92, -0.35, 0, TAU); g.fill();
    // dirt road between the two camps
    g.strokeStyle = 'rgba(120,96,58,.24)'; g.lineWidth = 56; g.beginPath(); g.moveTo(this.camp.x, this.camp.y); g.bezierCurveTo(1100, 960, 1460, 1080, 1660, 800); g.bezierCurveTo(1780, 640, 1860, 620, this.rival.x, this.rival.y); g.stroke();
    g.strokeStyle = 'rgba(190,155,95,.14)'; g.lineWidth = 24; g.stroke();
    // camp clearings with warm and cool light
    for (const [cp, col] of [[this.camp, '#ffb45c'], [this.rival, '#ff6f6f']]) {
      const rg = g.createRadialGradient(cp.x, cp.y, 20, cp.x, cp.y, cp.r + 130); rg.addColorStop(0, rgba(col, 0.22)); rg.addColorStop(1, rgba(col, 0)); g.fillStyle = rg; g.beginPath(); g.arc(cp.x, cp.y, cp.r + 130, 0, TAU); g.fill();
      g.fillStyle = 'rgba(92,72,42,.3)'; g.beginPath(); g.arc(cp.x, cp.y, cp.r * 0.82, 0, TAU); g.fill();
      g.fillStyle = 'rgba(150,120,70,.12)'; g.beginPath(); g.arc(cp.x - 18, cp.y - 22, cp.r * 0.58, 0, TAU); g.fill();
    }
    // grass tufts
    for (let i = 0; i < 2200; i++) {
      const x = rng() * W, y = rng() * H; g.strokeStyle = rng() < 0.5 ? 'rgba(128,180,105,.2)' : 'rgba(40,88,52,.42)'; g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rng() - 0.5) * 7, y - 5 - rng() * 10); g.stroke();
    }
    // flowers & pebbles
    for (let i = 0; i < 150; i++) { g.fillStyle = pick(rng, ['rgba(255,205,120,.5)', 'rgba(255,150,170,.42)', 'rgba(150,225,255,.4)', 'rgba(255,240,190,.4)']); g.beginPath(); g.arc(rng() * W, rng() * H, 1.4 + rng() * 1.8, 0, TAU); g.fill(); }
    for (let i = 0; i < 54; i++) { const x = rng() * W, y = rng() * H, r = 8 + rng() * 20; g.fillStyle = 'rgba(0,0,0,.22)'; g.beginPath(); g.ellipse(x + 4, y + 5, r, r * 0.55, 0, 0, TAU); g.fill(); g.fillStyle = pick(rng, ['#4b564e', '#555f56', '#3f4a43']); g.beginPath(); g.ellipse(x, y, r, r * 0.7, rng() * 3, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.1)'; g.beginPath(); g.ellipse(x - r * 0.25, y - r * 0.2, r * 0.42, r * 0.22, 0, 0, TAU); g.fill(); }
    // edge vignette
    const eg = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.34, W / 2, H / 2, Math.max(W, H) * 0.64); eg.addColorStop(0, 'rgba(0,0,0,0)'); eg.addColorStop(1, 'rgba(0,8,10,.68)'); g.fillStyle = eg; g.fillRect(0, 0, W, H);
    this.terrain = c;
  }

  avoidCamps(x, y, pad) { return Math.hypot(x - this.camp.x, y - this.camp.y) > this.camp.r + pad && Math.hypot(x - this.rival.x, y - this.rival.y) > this.rival.r + pad; }

  initNodes() {
    const rng = this.rng; this.nodes = [];
    const add = (kind, x, y) => {
      const cfgs = { berry: { r: 22, max: 3, col: '#ff9d6b' }, tree: { r: 30, max: 3, col: '#ffc66b' }, flint: { r: 23, max: 2, col: '#9fe8ff' } }[kind];
      this.nodes.push({ kind, x: clamp(x, 80, W - 80), y: clamp(y, 80, H - 80), r: cfgs.r, amount: cfgs.max, max: cfgs.max, respawn: 0, phase: rng() * TAU, sway: rng() * TAU, size: 0.85 + rng() * 0.35 });
    };
    // guaranteed starter resources near the home camp
    const angles = [0.1, 0.7, 1.5, 2.4, 3.2, 3.9, 4.6, 5.3, 5.9, 0.4, 2.9, 4.9];
    const kinds = ['berry', 'tree', 'tree', 'berry', 'flint', 'tree', 'berry', 'tree', 'flint', 'berry', 'flint', 'tree'];
    angles.forEach((a, i) => { const d = 300 + (i % 3) * 62; add(kinds[i], this.camp.x + Math.cos(a) * d, this.camp.y + Math.sin(a) * d); });
    // scattered across the valley
    for (let i = 0; i < 30; i++) { let x, y, tries = 0; do { x = 110 + rng() * (W - 220); y = 110 + rng() * (H - 220); } while (!this.avoidCamps(x, y, 30) && ++tries < 24); add('berry', x, y); }
    for (let i = 0; i < 34; i++) { let x, y, tries = 0; do { x = 100 + rng() * (W - 200); y = 100 + rng() * (H - 200); } while (!this.avoidCamps(x, y, 30) && ++tries < 24); add('tree', x, y); }
    for (let i = 0; i < 9; i++) { let x, y, tries = 0; do { x = 130 + rng() * (W - 260); y = 130 + rng() * (H - 260); } while (!this.avoidCamps(x, y, 50) && ++tries < 24); add('flint', x, y); }
  }

  initPets() {
    const rng = this.rng; this.pets = [];
    for (let i = 0; i < 10; i++) {
      let x, y, tries = 0;
      do { x = 150 + rng() * (W - 300); y = 150 + rng() * (H - 300); } while ((Math.hypot(x - this.camp.x, y - this.camp.y) < 360 || !this.avoidCamps(x, y, 20)) && ++tries < 30);
      const [c1, c2] = PET_COLORS[i % PET_COLORS.length];
      this.pets.push({ x, y, hx: x, hy: y, tx: x, ty: y, wait: rng() * 2, phase: rng() * TAU, r: 15 * (0.9 + rng() * 0.25), tamed: false, color: c1, accent: c2, angle: rng() * TAU, speed: 74 + rng() * 26, walk: 0 });
    }
    const n = clamp(Math.round(this.prog.pets), 0, this.pets.length);
    for (let i = 0; i < n; i++) { const pet = this.pets[i]; pet.tamed = true; pet.x = this.player.x + Math.cos(i * 1.3) * 60; pet.y = this.player.y + Math.sin(i * 1.3) * 60; }
    this.prog.pets = n;
  }

  makeVillager(i) {
    const rng = this.rng, a = (i / 7) * TAU + rng() * 0.8, d = 70 + rng() * 130;
    const x = this.camp.x + Math.cos(a) * d, y = this.camp.y + Math.sin(a) * d;
    return { x, y, hx: x, hy: y, tx: x, ty: y, wait: rng() * 3, phase: rng() * TAU, angle: rng() * TAU, r: 12 + rng() * 2.5, color: pick(rng, ['#c9744c', '#b9689c', '#5f9f9a', '#c9a14c', '#7a8fc9', '#b7735a']), skin: pick(rng, SKINS), walk: 0, speed: 38 + rng() * 20 };
  }
  initVillagers() {
    const n = clamp(Math.round(this.prog.pop), 1, 14);
    this.villagers = Array.from({ length: n }, (_, i) => this.makeVillager(i));
  }
  syncVillagers() {
    const want = clamp(Math.round(this.prog.pop), 1, 14);
    while (this.villagers.length < want) this.villagers.push(this.makeVillager(this.villagers.length));
    while (this.villagers.length > want) this.villagers.pop();
  }
  tamedPets() { return this.pets.filter(p => p.tamed).length; }

  // ───────────────────────────── HUD ─────────────────────────────
  buildUI() {
    const sp = this.save.species, p = this.prog;
    this.app.stageUI.innerHTML = `
      <div class="stage-hud sp-hud">
        <div class="stage-top hud-hideable"><div class="stage-objective glass">
          <div class="stage-badge">III</div>
          <div class="so-main"><span class="kicker">STAGE 03 · SPAWNIA · TRIBAL AWAKENING</span><b id="sp-objective">Raise the Great Totem</b><div class="obj-bar"><i id="sp-obj-bar"></i></div></div>
          <span class="obj-num" id="sp-obj-num">0%</span>
        </div></div>
        <div class="st-chips hud-hideable">
          <div class="chip gold"><i></i>Food <b id="sp-food">${p.food}</b></div>
          <div class="chip"><i style="--cc:#c8a36a"></i>Wood <b id="sp-wood">${p.wood}</b></div>
          <div class="chip violet"><i></i>Tools <b id="sp-tools">${p.tools}</b></div>
          <div class="chip"><i></i>Kin <b id="sp-pop">${p.pop}</b></div>
        </div>
        <aside class="st-left glass stage-panel hud-hideable sp-panel">
          <div class="st-title-row"><span class="st-ic">♨</span><div><span class="kicker">THE ${escapeHtml(this.tribeName.toUpperCase())} TRIBE</span><h3>${escapeHtml(sp.name || 'Primus')}'s Kin</h3></div><span class="pill amber">CHIEF</span></div>
          <div class="st-list">
            <div><span>Villagers</span><b id="sp-p-pop">${p.pop}</b></div>
            <div><span>Huts</span><b id="sp-p-huts">${p.huts}</b></div>
            <div><span>Luma pets</span><b id="sp-p-pets">${p.pets}</b></div>
            <div><span>Rival HP</span><b id="sp-p-rival">${p.rivalHp}</b></div>
          </div>
          <div class="sp-relation">
            <div class="st-prog-top"><span>Rival ${escapeHtml(this.rivalName)} tribe · <em id="sp-rival-state">Wary</em></span><b id="sp-rel-txt">${Math.round(p.relation)}%</b></div>
            <div class="bar"><i id="sp-rel-bar" style="width:${p.relation}%"></i></div>
          </div>
          <div class="st-sec"><span>GREAT TOTEM</span><em id="sp-totem-lbl">Level ${p.totem} / 5</em></div>
          <div class="sp-totem-row"><div class="sp-totem-pips" id="sp-totem-pips">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= p.totem ? 'on' : ''}"></i>`).join('')}</div><span class="pill amber" id="sp-totem-cost">—</span></div>
          <div class="st-prog amber" id="sp-build-wrap" style="display:none;margin-top:10px"><div class="st-prog-top"><span>Raising totem</span><b id="sp-build-txt">0%</b></div><div class="bar"><i id="sp-build-bar" style="width:0%"></i></div></div>
          <div class="st-hr"></div>
          <p class="st-desc" id="sp-desc">Gather berries, timber and flint. Click a resource or use the action bar.</p>
        </aside>
        <div class="st-actionbar hud-hideable" id="sp-actions">
          <button class="st-abtn" data-act="forage"><span class="sa-ic">❧</span><b>FORAGE</b><small>F</small></button>
          <button class="st-abtn" data-act="craft" id="sp-craft-btn"><span class="sa-ic">⚒</span><b>CRAFT</b><small>C · 5 WOOD</small></button>
          <button class="st-abtn" data-act="tame" id="sp-tame-btn"><span class="sa-ic">♥</span><b>TAME</b><small>G · 8 FOOD</small></button>
          <button class="st-abtn" data-act="gift" id="sp-gift-btn"><span class="sa-ic">✦</span><b>GIFT</b><small>V · 10 FOOD</small></button>
          <button class="st-abtn rose" data-act="raid" id="sp-raid-btn"><span class="sa-ic">⚔</span><b>RAID</b><small>B · 2 TOOLS</small></button>
          <button class="st-abtn gold" data-act="totem" id="sp-totem-btn"><span class="sa-ic">▲</span><b>TOTEM</b><small>R</small></button>
          <button class="st-abtn primary" data-act="ascend" id="sp-ascend" disabled><span class="sa-ic">➤</span><b>ASCEND</b><small>TO GENESIA</small></button>
        </div>
        <div class="st-joy" id="sp-joy"><div class="st-joy-base"><div class="st-joy-knob" id="sp-knob"></div></div><span class="st-joy-label">MOVE</span></div>
        <div class="stage-hint desktop-hint"><kbd>WASD</kbd> move · <kbd>CLICK</kbd> gather / walk · <kbd>F</kbd> forage · <kbd>C</kbd> craft · <kbd>R</kbd> raise totem</div>
      </div>`;
    const q = id => this.app.stageUI.querySelector(id);
    this.els = {
      objective: q('#sp-objective'), objBar: q('#sp-obj-bar'), objNum: q('#sp-obj-num'), food: q('#sp-food'), wood: q('#sp-wood'), tools: q('#sp-tools'), pop: q('#sp-pop'),
      pPop: q('#sp-p-pop'), pHuts: q('#sp-p-huts'), pPets: q('#sp-p-pets'), pRival: q('#sp-p-rival'), rivalState: q('#sp-rival-state'), relTxt: q('#sp-rel-txt'), relBar: q('#sp-rel-bar'),
      totemLbl: q('#sp-totem-lbl'), totemPips: q('#sp-totem-pips'), totemCost: q('#sp-totem-cost'), buildWrap: q('#sp-build-wrap'), buildTxt: q('#sp-build-txt'), buildBar: q('#sp-build-bar'), desc: q('#sp-desc'),
      ascend: q('#sp-ascend'), totemBtn: q('#sp-totem-btn'), craftBtn: q('#sp-craft-btn'), tameBtn: q('#sp-tame-btn'), giftBtn: q('#sp-gift-btn'), raidBtn: q('#sp-raid-btn')
    };
    q('#sp-actions').addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b || b.disabled) return; this.doAction(b.dataset.act); });
    this.uiCache = {};
  }

  setText(el, key, val) { if (el && this.uiCache[key] !== val) { this.uiCache[key] = val; el.textContent = val; } }
  setHtml(el, key, val) { if (el && this.uiCache[key] !== val) { this.uiCache[key] = val; el.innerHTML = val; } }
  rivalProgress() { const p = this.prog; if (p.conquered || p.ally) return 1; return Math.max(clamp(p.relation, 0, 100) / 100, clamp((100 - p.rivalHp) / 100, 0, 1)); }
  rivalResolved() { return !!(this.prog.ally || this.prog.conquered); }
  canTotem() { const p = this.prog, req = TOTEM_REQS[p.totem]; return !!(req && !this.buildT && p.food >= req.food && p.wood >= req.wood && p.tools >= req.tools); }

  syncUI(force = false) {
    if (!this.els || !this.prog) return; if (force) this.uiCache = {};
    const p = this.prog, e = this.els, totem = clamp(Math.round(p.totem), 0, 5), req = TOTEM_REQS[totem], resolved = this.rivalResolved();
    const food = Math.floor(p.food), wood = Math.floor(p.wood), tools = Math.floor(p.tools), pop = Math.round(p.pop), pets = this.tamedPets();
    this.setText(e.food, 'food', String(food)); this.setText(e.wood, 'wood', String(wood)); this.setText(e.tools, 'tools', String(tools)); this.setText(e.pop, 'pop', String(pop));
    this.setText(e.pPop, 'pPop', String(pop)); this.setText(e.pHuts, 'pHuts', String(Math.round(p.huts))); this.setText(e.pPets, 'pPets', String(pets)); this.setText(e.pRival, 'pRival', String(Math.round(p.rivalHp)));
    const rel = clamp(Math.round(p.relation), 0, 100);
    this.setText(e.relTxt, 'relTxt', p.ally ? 'ALLIED' : p.conquered ? '—' : rel + '%');
    if (this.uiCache.relW !== rel || this.uiCache.relState !== (p.ally ? 'a' : p.conquered ? 'c' : '')) {
      this.uiCache.relW = rel; this.uiCache.relState = p.ally ? 'a' : p.conquered ? 'c' : '';
      e.relBar.style.width = (p.ally ? 100 : p.conquered ? 0 : rel) + '%';
      e.relBar.style.background = p.conquered ? 'linear-gradient(90deg,#e2567b,#ff9db5)' : p.ally ? 'linear-gradient(90deg,#24c9b8,#9dfff0)' : 'linear-gradient(90deg,#d89a3c,#ffd27a)';
    }
    const state = p.conquered ? 'Conquered' : p.ally ? 'Sworn allies' : rel >= 70 ? 'Friendly' : rel >= 40 ? 'Warming' : rel >= 18 ? 'Wary' : 'Hostile';
    this.setText(e.rivalState, 'rivalState', state);
    this.setText(e.totemLbl, 'totemLbl', `Level ${totem} / 5`);
    this.setHtml(e.totemPips, 'totemPips', [1, 2, 3, 4, 5].map(i => `<i class="${i <= totem ? 'on' : ''}"></i>`).join(''));
    this.setText(e.totemCost, 'totemCost', !req ? 'COMPLETE' : `${req.food} FOOD · ${req.wood} WOOD${req.tools ? ` · ${req.tools} TOOLS` : ''}`);
    // construction bar
    const building = !!(this.buildT > 0 && this.buildTarget > 0);
    if (this.uiCache.building !== building) { this.uiCache.building = building; e.buildWrap.style.display = building ? '' : 'none'; }
    if (building) { const pct = clamp(1 - this.buildT / this.buildDur, 0, 1); const pc = Math.round(pct * 100); this.setText(e.buildTxt, 'buildTxt', pc + '%'); if (this.uiCache.buildPct !== pc) { this.uiCache.buildPct = pc; e.buildBar.style.width = pc + '%'; } }
    // objective
    const rp = this.rivalProgress(), pct = clamp((totem / 5) * 0.7 + rp * 0.3, 0, 1);
    const pcInt = Math.round(pct * 100);
    this.setText(e.objNum, 'objNum', pcInt + '%');
    if (this.uiCache.objPct !== pcInt) { this.uiCache.objPct = pcInt; e.objBar.style.width = pcInt + '%'; }
    let obj;
    if (totem >= 5 && resolved) obj = 'Your tribe is legend — ascend to Genesia';
    else if (totem >= 5) obj = 'Win the rival chief — gift until allied, or raid until conquered';
    else if (resolved) obj = `Raise the Great Totem to level 5 (${totem}/5)`;
    else obj = `Raise the Great Totem (${totem}/5) and settle the rival tribe`;
    this.setText(e.objective, 'objective', obj);
    // panel copy & button states
    let desc;
    if (totem >= 5 && resolved) desc = 'The five-tier totem blazes over the valley. Both tribes tell your story. The road to Genesia is open — ascend when ready.';
    else if (totem >= 5) desc = 'The Great Totem is complete. Win the rival chief: send gifts until the bond reaches 100%, or raid with tools until their resolve breaks.';
    else if (building) desc = 'Scaffolds surround the rising totem. Your kin chant and haul timber while the new tier settles.';
    else if (resolved) desc = p.conquered ? 'The rival tribe is conquered and its people have joined your camp. Now raise the Great Totem through all five tiers.' : 'The rival tribe is your sworn ally. Together there is nothing the valley cannot build — complete the Great Totem.';
    else desc = 'Click glowing resources to gather, or press F to forage. Craft tools from wood, tame wild luma with food, and win the rival tribe by gifts or raids.';
    this.setText(e.desc, 'desc', desc);
    const ready = totem >= 5 && resolved;
    if (this.uiCache.ready !== ready) { this.uiCache.ready = ready; e.ascend.disabled = !ready; e.ascend.classList.toggle('ready', ready); }
    const canT = this.canTotem();
    if (this.uiCache.canT !== canT) { this.uiCache.canT = canT; e.totemBtn.classList.toggle('ready', canT); }
    const totemCool = !!req && !canT;
    if (this.uiCache.totemCool !== totemCool) { this.uiCache.totemCool = totemCool; e.totemBtn.classList.toggle('cooling', totemCool); }
    const cool = { craft: wood < 5, tame: food < 8, gift: food < 10 || resolved, raid: tools < 2 || food < 10 || p.ally || p.conquered };
    for (const k of ['craft', 'tame', 'gift', 'raid']) { const v = cool[k]; if (this.uiCache['cool_' + k] !== v) { this.uiCache['cool_' + k] = v; e[k + 'Btn'].classList.toggle('cooling', v); } }
  }

  // ───────────────────────────── input ─────────────────────────────
  onKeyDown(e) {
    if (!this.active || this.app.modalOpen) return;
    if (e.target?.matches?.('input, textarea, select')) return;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
    this.keys.add(e.code);
    if (e.repeat) return;
    this.app.audio.unlock();
    if (e.code === 'KeyF') this.doAction('forage');
    else if (e.code === 'KeyC') this.doAction('craft');
    else if (e.code === 'KeyG') this.doAction('tame');
    else if (e.code === 'KeyV') this.doAction('gift');
    else if (e.code === 'KeyB') this.doAction('raid');
    else if (e.code === 'KeyR') this.doAction('totem');
    else if (e.code === 'KeyX') this.doAction('ascend');
  }
  doAction(act) {
    this.app.audio.unlock();
    if (act === 'forage') this.forage();
    else if (act === 'craft') this.craft();
    else if (act === 'tame') this.tame();
    else if (act === 'gift') this.gift();
    else if (act === 'raid') this.raid();
    else if (act === 'totem') this.totem();
    else if (act === 'ascend') this.ascend();
  }
  inputVec() {
    const k = keyVector(this.keys), j = this.joystick && this.joystick.id !== null ? this.joystick : { x: 0, y: 0 };
    let x = k.x + j.x, y = k.y + j.y; const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m; }
    return { x, y };
  }
  screenToWorld(sx, sy) { return { x: this.cam.x + (sx - this.view.w / 2) / this.zoom, y: this.cam.y + (sy - this.view.h / 2) / this.zoom }; }
  worldToScreen(wx, wy) { return { x: (wx - this.cam.x) * this.zoom + this.view.w / 2, y: (wy - this.cam.y) * this.zoom + this.view.h / 2 }; }
  pickWorldTarget(wx, wy) {
    let best = null, bd = 1e9;
    for (const p of this.pets) { if (p.tamed) continue; const d = Math.hypot(p.x - wx, p.y - wy); if (d < 34 && d < bd) { bd = d; best = { type: 'pet', ref: p }; } }
    for (const n of this.nodes) { if (n.amount <= 0) continue; const d = Math.hypot(n.x - wx, n.y - wy); if (d < n.r + 18 * n.size && d < bd) { bd = d; best = { type: 'node', ref: n }; } }
    return best;
  }
  updateHover(wx, wy) { this.hover = this.pickWorldTarget(wx, wy); }
  onPointerMove(e) {
    if (!this.canvas) return;
    const r = this.canvas.getBoundingClientRect(); this.pointer.sx = e.clientX - r.left; this.pointer.sy = e.clientY - r.top; this.pointer.inside = true;
    const w = this.screenToWorld(this.pointer.sx, this.pointer.sy); this.updateHover(w.x, w.y);
  }
  onPointerDown(e) {
    if (e.button !== undefined && e.button !== 0) return;
    if (!this.active || this.app.modalOpen) return;
    this.app.audio.unlock();
    const r = this.canvas.getBoundingClientRect(); const w = this.screenToWorld(e.clientX - r.left, e.clientY - r.top);
    this.handleClick(w.x, w.y);
  }
  handleClick(wx, wy) {
    const hit = this.pickWorldTarget(wx, wy);
    if (hit?.type === 'node') {
      const n = hit.ref;
      if (this.distToPlayer(n) <= this.nodeReach(n)) { this.harvest(n); }
      else { this.target = { type: 'node', node: n }; this.targetPet = null; }
      return;
    }
    if (hit?.type === 'pet') {
      this.targetPet = hit.ref; this.target = null;
      if (Math.hypot(hit.ref.x - this.player.x, hit.ref.y - this.player.y) <= 120) this.tryTamePet(hit.ref);
      else if (this.prog.food < 8) this.app.toast('You need 8 food to tame a wild luma.', 'warn', 2000);
      return;
    }
    this.target = { type: 'point', x: clamp(wx, 40, W - 40), y: clamp(wy, 40, H - 40) }; this.targetPet = null;
  }
  distToPlayer(n) { return Math.hypot(n.x - this.player.x, n.y - this.player.y); }
  nodeReach(n) { return HARVEST_R + (n.r || 20) * 0.5; }

  // ───────────────────────────── actions ─────────────────────────────
  float(x, y, str, col = '#7fffe6', size = 14) { this.floats.push({ x: x + (Math.random() - 0.5) * 22, y, str, col, size, life: 0, max: 1.5 }); }
  ring(x, y, r, max, col, dur = 0.6) { this.rings.push({ x, y, r, max, col, life: 0, dur }); }
  burst(x, y, col, n = 8, spd = 130) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, s = spd * (0.35 + Math.random() * 0.8); this.particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0, max: 0.45 + Math.random() * 0.55, col, size: 2 + Math.random() * 3 }); } }
  drum(vol = 0.22, f = 66) { if (this.app.audio.ctx) this.app.audio.drum(vol, f); }

  findNearestNode(x, y, maxDist = 1200) {
    let best = null, bd = maxDist;
    for (const n of this.nodes) { if (n.amount <= 0) continue; const d = Math.hypot(n.x - x, n.y - y); if (d < bd) { bd = d; best = n; } }
    return best;
  }
  forage() {
    const n = this.findNearestNode(this.player.x, this.player.y, 1100);
    if (!n) { this.app.toast('No resources in reach — explore the valley for more.', 'info', 2200); return; }
    if (this.distToPlayer(n) <= this.nodeReach(n)) this.harvest(n);
    else { this.target = { type: 'node', node: n }; this.targetPet = null; this.float(this.player.x, this.player.y - 40, 'TO ' + n.kind.toUpperCase(), '#bfe9e2', 11); }
  }
  harvest(node) {
    if (!node || node.amount <= 0) return;
    const mult = 1 + Math.min(0.5, this.tamedPets() * 0.15), rng = this.rng, p = this.prog;
    node.amount -= 1;
    if (node.kind === 'berry') {
      const gain = Math.round((5 + Math.floor(rng() * 3)) * mult); p.food += gain;
      this.float(node.x, node.y - 34, `+${gain} FOOD`, '#ffc66b'); this.burst(node.x, node.y - 10, '#ff9d6b', 7, 100); this.app.audio.sfx('eat', 0.8);
    } else if (node.kind === 'tree') {
      const gain = Math.round((4 + Math.floor(rng() * 3)) * mult); p.wood += gain;
      this.float(node.x, node.y - 52, `+${gain} WOOD`, '#e6c892'); this.burst(node.x, node.y - 30, '#c8a36a', 9, 120); this.app.audio.sfx('hit', 0.45);
    } else {
      const bonus = rng() < 0.35 ? 1 : 0; p.tools += 1 + bonus; p.wood += 2;
      this.float(node.x, node.y - 34, `+${1 + bonus} TOOL${bonus ? 'S' : ''}`, '#9fe8ff'); this.burst(node.x, node.y - 12, '#9fe8ff', 9, 130); this.app.audio.sfx('chime', 0.7);
    }
    this.ring(node.x, node.y - 8, 8, 54, node.kind === 'berry' ? '#ff9d6b' : node.kind === 'tree' ? '#e6c892' : '#9fe8ff', 0.45);
    if (node.amount <= 0) { node.respawn = (node.kind === 'flint' ? 22 : 15) + rng() * 7; node.amount = 0; }
    if (this.target?.type === 'node' && this.target.node === node) this.target = null;
    this.syncUI(); this.saveCurrent();
  }
  craft() {
    const p = this.prog; if (p.wood < 5) { this.app.toast('Crafting a tool needs 5 wood. Chop trees or forage.', 'warn', 2200); return; }
    p.wood -= 5; p.tools += 1; this.float(this.player.x, this.player.y - 46, '+1 TOOL', '#9fe8ff'); this.ring(this.player.x, this.player.y, 14, 70, '#9fe8ff', 0.5);
    this.app.audio.sfx('chime', 0.8); this.syncUI(); this.saveCurrent();
  }
  tryTamePet(pet) {
    const p = this.prog;
    if (!pet || pet.tamed) return;
    if (p.food < 8) { this.app.toast('You need 8 food to tame a wild luma.', 'warn', 2000); return; }
    p.food -= 8; pet.tamed = true; p.pets = this.tamedPets();
    this.targetPet = null;
    this.float(pet.x, pet.y - 30, 'TAMED', '#ffd27a'); this.ring(pet.x, pet.y, 16, 96, '#ffd27a', 0.6); this.burst(pet.x, pet.y, pet.color, 12, 130);
    this.app.audio.sfx('charm', 0.9);
    this.app.toast(`A wild luma joins your side! Luma boost gathering and raids (${this.tamedPets()} tamed).`, 'teal', 2800);
    this.syncUI(); this.saveCurrent();
  }
  tame() {
    const p = this.prog;
    if (p.food < 8) { this.app.toast('Taming a wild luma needs 8 food.', 'warn', 2200); return; }
    let best = null, bd = 560;
    for (const pet of this.pets) { if (pet.tamed) continue; const d = Math.hypot(pet.x - this.player.x, pet.y - this.player.y); if (d < bd) { bd = d; best = pet; } }
    if (!best) { this.app.toast('No wild luma close by — follow their golden glow in the wilds.', 'info', 2600); return; }
    if (bd > 150) { this.targetPet = best; this.target = null; this.float(this.player.x, this.player.y - 40, 'STALKING LUMA', '#ffd27a', 11); }
    else this.tryTamePet(best);
  }
  gift() {
    const p = this.prog;
    if (p.ally) { this.app.toast('The rival tribe is already your sworn ally.', 'info', 1800); return; }
    if (p.conquered) { this.app.toast('The rival tribe is conquered — there is no chief left to gift.', 'info', 2200); return; }
    if (p.food < 10) { this.app.toast('A fitting gift needs 10 food.', 'warn', 2000); return; }
    p.food -= 10;
    const gain = Math.round(8 + Math.min(5, Math.round(p.pop) * 0.22 + this.tamedPets() * 0.25) + this.rng() * 2);
    p.relation = clamp(p.relation + gain, 0, 100);
    this.float(this.rival.x, this.rival.y - 78, `+${gain} TRUST`, '#ffd27a', 14); this.ring(this.rival.x, this.rival.y, 30, 170, '#ffd27a', 0.7); this.burst(this.rival.x, this.rival.y - 20, '#ffd27a', 12, 120);
    if (p.relation >= 100) {
      p.relation = 100; p.ally = true; p.rivalHp = Math.max(1, p.rivalHp);
      this.app.audio.sfx('success', 0.9); this.ring(this.camp.x, this.camp.y, 40, 320, '#7fffe6', 1.0);
      this.app.toast(`The ${this.rivalName} tribe swears friendship! Your tribes are now allies.`, 'gold', 3800);
    } else { this.app.audio.sfx('charm', 0.9); }
    this.syncUI(); this.saveCurrent();
  }
  raid() {
    const p = this.prog;
    if (p.conquered) { this.app.toast('The rival tribe is already conquered.', 'info', 1800); return; }
    if (p.ally) { this.app.toast('They are your allies — you will not raid a sworn friend.', 'info', 2200); return; }
    if (this.raid) { this.app.toast('Your war party is already on the march.', 'info', 1600); return; }
    if (p.tools < 2 || p.food < 10) { this.app.toast('A raid needs 2 tools and 10 food for the war party.', 'warn', 2400); return; }
    p.tools -= 2; p.food -= 10;
    const dmg = Math.round(14 + p.pop * 1.6 + this.tamedPets() * 2.6 + this.rng() * 6);
    this.raid = { t: 0, dur: 1.7, dmg, applied: false };
    this.drum(0.3, 62); this.app.audio.sfx('dash', 0.7);
    this.app.toast(`Your war party marches on the ${this.rivalName} camp!`, 'warn', 2200);
    this.syncUI(); this.saveCurrent();
  }
  applyRaid() {
    if (!this.raid) return;
    const p = this.prog, r = this.rival, dmg = this.raid.dmg;
    p.rivalHp = clamp(p.rivalHp - dmg, 0, 100); p.relation = clamp(p.relation - 14, 0, 100);
    this.float(r.x, r.y - 60, `-${dmg}`, '#ff9d7a', 20); this.burst(r.x, r.y - 14, '#ff8a5c', 20, 200); this.ring(r.x, r.y, 30, 190, '#ff8a5c', 0.6); this.cam.shake = 1;
    this.app.audio.sfx('hit', 1); if (this.app.audio.ctx) this.app.audio.drum(0.22, 52);
    if (p.rivalHp <= 0) {
      p.rivalHp = 0; p.conquered = true; p.ally = false; p.relation = 0; this.targetPet = null;
      p.pop += 2; p.huts += 1; p.food += 24; p.wood += 18; p.tools += 2; this.syncVillagers();
      this.app.audio.sfx('bang', 0.75); this.ring(r.x, r.y, 50, 340, '#ffc66b', 1.1); this.burst(r.x, r.y, '#ffc66b', 26, 250);
      this.app.toast(`The ${this.rivalName} tribe is conquered! Its people join your camp: +2 kin, +1 hut and tribute.`, 'gold', 4200);
    } else {
      const stolen = Math.min(8, Math.floor(p.food)); p.food = Math.max(0, p.food - 8);
      this.app.toast(`The raid lands for ${dmg} damage. Enemy warriors retaliate and seize ${stolen} food.`, 'warn', 2900);
    }
    this.syncUI(); this.saveCurrent();
  }
  totem() {
    const p = this.prog;
    if (this.buildT > 0) { this.app.toast('The totem is already rising — your kin are hauling timber.', 'info', 1900); return; }
    const req = TOTEM_REQS[p.totem];
    if (!req) { this.app.toast('The Great Totem already reaches the sky.', 'info', 2000); return; }
    const miss = [];
    if (p.food < req.food) miss.push(`${Math.ceil(req.food - p.food)} food`); if (p.wood < req.wood) miss.push(`${Math.ceil(req.wood - p.wood)} wood`); if (p.tools < req.tools) miss.push(`${Math.ceil(req.tools - p.tools)} tools`);
    if (miss.length) { this.app.toast(`Totem tier ${p.totem + 1} needs ${miss.join(', ')} more.`, 'warn', 2400); this.app.audio.sfx('ui'); return; }
    p.food -= req.food; p.wood -= req.wood; p.tools -= req.tools;
    this.buildTarget = p.totem + 1; this.buildDur = 2.3 + this.buildTarget * 0.55; this.buildT = this.buildDur; p.totemBuilding = true;
    const tp = this.totemPos(); this.ring(tp.x, tp.y, 20, 160, '#ffc66b', 0.8); this.burst(tp.x, tp.y, '#ffc66b', 12, 120); this.drum(0.24, 70);
    this.app.audio.sfx('scan', 0.8);
    this.app.toast(`Construction begins on totem tier ${this.buildTarget}.`, 'gold', 2200);
    this.syncUI(); this.saveCurrent();
  }
  finishTotem() {
    const p = this.prog; if (!this.buildTarget) return;
    p.totem = clamp(this.buildTarget, 0, 5); this.buildT = 0; this.buildTarget = 0; p.totemBuilding = false;
    p.pop += 1; p.huts += 1; this.syncVillagers();
    const tp = this.totemPos();
    this.ring(tp.x, tp.y, 30, 260, '#ffc66b', 1.0); this.burst(tp.x, tp.y - 30, '#ffd27a', 28, 220); this.app.audio.sfx('level', 0.9); this.drum(0.32, 58);
    this.float(tp.x, tp.y - 120, `TOTEM ${p.totem}`, '#ffd27a', 22);
    this.app.toast(`Totem tier ${p.totem} rises! A new hut is raised and kin join your camp (${Math.round(p.pop)} kin).`, 'gold', 3400);
    if (p.totem >= 5) { if (this.rivalResolved()) this.app.toast('The Great Totem is complete and the valley is united. You may ascend to Genesia.', 'gold', 4600); else this.app.toast('The Great Totem is complete! Only the rival tribe stands between you and legend.', 'gold', 4200); }
    this.syncUI(); this.saveCurrent();
  }
  ascend() {
    const p = this.prog; if (p.totem < 5 || !this.rivalResolved()) { this.app.toast('Raise the Great Totem and settle the rival tribe before ascending.', 'warn', 2800); return; }
    const already = !!p.completed; this.saveCurrent();
    this.app.completeStage(3, { bonus: already ? 0 : 60, title: 'The Great Totem stands', text: 'Five tiers of carved wood and bone blaze against the dusk. The rival tribe no longer bars your road, and your people look beyond the valley. An age of cities and law awaits.' });
  }
  totemPos() { return { x: this.camp.x - 6, y: this.camp.y - 104 }; }

  updateHoverFromPointer() {
    if (!this.pointer.inside) return;
    const w = this.screenToWorld(this.pointer.sx, this.pointer.sy); this.updateHover(w.x, w.y);
  }

  // ───────────────────────────── simulation ─────────────────────────────
  update(dt) {
    this.time += dt;
    const p = this.prog, pl = this.player;
    // movement
    let inp = this.inputVec(); const manual = Math.hypot(inp.x, inp.y) > 0.08;
    if (manual) { this.target = null; this.targetPet = null; }
    let mvx = inp.x, mvy = inp.y, speed = 255;
    if (!manual) {
      let tx = null, ty = null;
      if (this.target?.type === 'node' && this.target.node.amount > 0) { tx = this.target.node.x; ty = this.target.node.y; speed = 226; }
      else if (this.target?.type === 'node') this.target = null;
      else if (this.target?.type === 'point') { tx = this.target.x; ty = this.target.y; speed = 220; }
      else if (this.targetPet) { if (this.targetPet.tamed) this.targetPet = null; else { tx = this.targetPet.x; ty = this.targetPet.y; speed = 226; } }
      if (tx !== null) { const dx = tx - pl.x, dy = ty - pl.y, d = Math.hypot(dx, dy) || 1; if (d > 5) { mvx = dx / d; mvy = dy / d; } }
    }
    const drag = Math.pow(0.0006, dt);
    pl.vx = pl.vx * drag + mvx * speed * (1 - drag); pl.vy = pl.vy * drag + mvy * speed * (1 - drag);
    pl.x = clamp(pl.x + pl.vx * dt, 46, W - 46); pl.y = clamp(pl.y + pl.vy * dt, 46, H - 46);
    if (Math.hypot(pl.vx, pl.vy) > 22) { pl.angle = Math.atan2(pl.vy, pl.vx); pl.walk += dt * (2.2 + Math.hypot(pl.vx, pl.vy) * 0.018); }
    // arrival: target resource
    if (this.target?.type === 'node') {
      const n = this.target.node;
      if (n.amount > 0 && this.distToPlayer(n) <= this.nodeReach(n)) this.harvest(n);
    } else if (this.target?.type === 'point') {
      if (Math.hypot(this.target.x - pl.x, this.target.y - pl.y) < 18) this.target = null;
    } else if (this.targetPet) {
      const pet = this.targetPet;
      if (pet.tamed) this.targetPet = null;
      else if (Math.hypot(pet.x - pl.x, pet.y - pl.y) <= 112) {
        if (p.food >= 8) this.tryTamePet(pet);
        else { this.app.toast('You need 8 food to tame a wild luma.', 'warn', 1900); this.targetPet = null; }
      }
    }
    // passive village gathering
    this.villageAcc = (this.villageAcc || 0) + dt * (0.3 + Math.round(p.pop) * 0.055 + this.tamedPets() * 0.03);
    if (this.villageAcc >= 1) {
      const n = Math.floor(this.villageAcc); this.villageAcc -= n; p.food += n * 0.62; p.wood += n * 0.5;
      if (Math.random() < 0.12) this.float(this.camp.x + (Math.random() - 0.5) * 120, this.camp.y - 40, `+${n} KIN GATHER`, '#bfe9e2', 10);
    }
    // node regrowth
    for (const n of this.nodes) {
      if (n.amount <= 0 && n.respawn > 0) {
        n.respawn -= dt;
        if (n.respawn <= 0) { n.amount = n.max; n.respawn = 0; this.app.audio.sfx('pop', 0.25); this.ring(n.x, n.y, 4, 38, '#8fd8a0', 0.5); }
      }
    }
    // pets
    let followIdx = 0;
    for (const pet of this.pets) {
      pet.phase += dt;
      if (pet.tamed) {
        const k = followIdx++; const ringR = 58 + (k % 3) * 22, ang = k * 1.9 + this.time * 0.55;
        const tx = pl.x - Math.cos(pl.angle) * 44 + Math.cos(ang) * ringR * 0.72, ty = pl.y - Math.sin(pl.angle) * 44 + Math.sin(ang) * ringR * 0.72;
        const dx = tx - pet.x, dy = ty - pet.y, d = Math.hypot(dx, dy);
        if (d > 640) { pet.x = pl.x + (Math.random() - 0.5) * 60; pet.y = pl.y + (Math.random() - 0.5) * 60; }
        else if (d > 8) { pet.x += (dx / d) * Math.min(d, pet.speed * 2.6 * dt); pet.y += (dy / d) * Math.min(d, pet.speed * 2.6 * dt); pet.angle = Math.atan2(dy, dx); pet.walk += dt * 8; }
      } else {
        pet.wait -= dt;
        if (pet.wait <= 0) {
          const a = this.rng() * TAU, r = 40 + this.rng() * 150; pet.tx = clamp(pet.hx + Math.cos(a) * r, 70, W - 70); pet.ty = clamp(pet.hy + Math.sin(a) * r, 70, H - 70); pet.wait = 1.4 + this.rng() * 2.8;
        }
        const dx = pet.tx - pet.x, dy = pet.ty - pet.y, d = Math.hypot(dx, dy);
        if (d > 6) { pet.x += (dx / d) * Math.min(d, pet.speed * 0.62 * dt); pet.y += (dy / d) * Math.min(d, pet.speed * 0.62 * dt); pet.angle = Math.atan2(dy, dx); pet.walk += dt * 5.5; }
      }
    }
    // villagers wander around camp
    for (const v of this.villagers) {
      v.phase += dt; v.wait -= dt;
      if (v.wait <= 0) {
        const a = this.rng() * TAU, r = 42 + this.rng() * (this.camp.r - 86); v.tx = this.camp.x + Math.cos(a) * r; v.ty = this.camp.y + Math.sin(a) * r; v.wait = 1.6 + this.rng() * 3.6;
      }
      const dx = v.tx - v.x, dy = v.ty - v.y, d = Math.hypot(dx, dy);
      if (d > 6) { v.x += (dx / d) * Math.min(d, v.speed * dt); v.y += (dy / d) * Math.min(d, v.speed * dt); v.angle = Math.atan2(dy, dx); v.walk += dt * 5; }
    }
    // raid timer
    if (this.raid) { this.raid.t += dt; if (!this.raid.applied && this.raid.t >= this.raid.dur * 0.68) { this.raid.applied = true; this.applyRaid(); } if (this.raid.t >= this.raid.dur) this.raid = null; }
    // totem construction
    if (this.buildT > 0) { this.buildT -= dt; if (this.buildT <= 0) this.finishTotem(); }
    // particles
    for (let i = this.particles.length - 1; i >= 0; i--) { const q = this.particles[i]; q.life += dt; if (q.max < 6) { q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= Math.pow(0.16, dt); q.vy = q.vy * Math.pow(0.16, dt) - 18 * dt; } if (q.life >= q.max) this.particles.splice(i, 1); }
    for (let i = this.floats.length - 1; i >= 0; i--) { const f = this.floats[i]; f.life += dt; f.y -= 26 * dt; if (f.life >= f.max) this.floats.splice(i, 1); }
    for (let i = this.rings.length - 1; i >= 0; i--) { const r = this.rings[i]; r.life += dt; r.r = lerp(r.r, r.max, 1 - Math.exp(-6 * dt)); if (r.life >= r.dur) this.rings.splice(i, 1); }
    // ambient fireflies & camp embers
    if (Math.random() < dt * 9) {
      const camp = Math.random() < 0.72 ? this.camp : { x: pl.x + (Math.random() - 0.5) * 760, y: pl.y + (Math.random() - 0.5) * 560 };
      const a = this.rng() * TAU, r = 50 + this.rng() * 240, col = Math.random() < 0.7 ? '#ffd27a' : '#8ff7df';
      this.particles.push({ x: camp.x + Math.cos(a) * r, y: camp.y + Math.sin(a) * r, vx: (this.rng() - 0.5) * 14, vy: -8 - this.rng() * 14, life: 0, max: 1.8 + this.rng() * 1.8, col, size: 1.2 + this.rng() * 1.8, soft: true });
    }
    // camera
    const zoom = clamp(Math.min(this.view.w / 1280, this.view.h / 800), 0.64, 1.06); this.zoom = zoom;
    const vw = this.view.w / zoom, vh = this.view.h / zoom;
    const tx = pl.x + pl.vx * 0.1, ty = pl.y + pl.vy * 0.1;
    this.cam.x = clamp(lerp(this.cam.x, tx, 1 - Math.exp(-4.5 * dt)), Math.min(vw / 2, W / 2), Math.max(W - vw / 2, W / 2));
    this.cam.y = clamp(lerp(this.cam.y, ty, 1 - Math.exp(-4.5 * dt)), Math.min(vh / 2, H / 2), Math.max(H - vh / 2, H / 2));
    this.cam.shake = Math.max(0, this.cam.shake - dt * 3);
    this.updateHoverFromPointer();
    this.uiTimer -= dt; if (this.uiTimer <= 0) { this.uiTimer = 0.1; this.syncUI(); }
    this.saveTimer += dt; if (this.saveTimer >= 3.5) { this.saveTimer = 0; this.saveCurrent(); }
    this.draw();
  }

  frame(dt) {
    if (!this.active) return;
    if (!this.app.modalOpen) this.update(dt);
  }

  // ───────────────────────────── painting: world ─────────────────────────────
  draw() {
    const g = this.ctx; if (!g) return;
    const { w, h, dpr } = this.view, t = this.time, p = this.prog, cam = this.cam;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h); g.fillStyle = '#071210'; g.fillRect(0, 0, w, h);
    const shx = cam.shake ? (Math.random() - 0.5) * 9 * cam.shake : 0, shy = cam.shake ? (Math.random() - 0.5) * 9 * cam.shake : 0;
    g.save(); g.translate(w / 2 + shx, h / 2 + shy); g.scale(this.zoom, this.zoom); g.translate(-cam.x, -cam.y);
    g.drawImage(this.terrain, 0, 0);
    const vw = w / this.zoom, vh = h / this.zoom, pad = 240;
    const x0 = cam.x - vw / 2 - pad, x1 = cam.x + vw / 2 + pad, y0 = cam.y - vh / 2 - pad, y1 = cam.y + vh / 2 + pad;
    const inView = (x, y, r = 90) => x + r > x0 && x - r < x1 && y + r > y0 && y - r < y1;
    // ground markers first
    this.drawGroundMarkers(g, t);
    // camps
    if (inView(this.camp.x, this.camp.y, 360)) this.drawHomeCamp(g, t);
    if (inView(this.rival.x, this.rival.y, 360)) this.drawRivalCamp(g, t);
    // depth-sorted entities
    const list = [];
    for (const n of this.nodes) if (inView(n.x, n.y, 80)) list.push({ y: n.y, kind: 'node', o: n });
    for (const pet of this.pets) if (inView(pet.x, pet.y, 70)) list.push({ y: pet.y, kind: 'pet', o: pet });
    for (const v of this.villagers) if (inView(v.x, v.y, 70)) list.push({ y: v.y, kind: 'villager', o: v });
    if (!this.prog.ally && !this.prog.conquered) for (const r of this.rivalGuards) if (inView(r.x, r.y, 70)) list.push({ y: r.y, kind: 'rivalGuard', o: r });
    if (inView(this.player.x, this.player.y, 80)) list.push({ y: this.player.y, kind: 'player', o: this.player });
    // rival chief (chief stands in camp)
    if (inView(this.rival.x, this.rival.y, 300)) list.push({ y: this.rival.y + 34, kind: 'rivalChief', o: this.rival });
    // raiding war party
    if (this.raid) this.drawRaidParty(g, list);
    list.sort((a, b) => a.y - b.y);
    for (const it of list) {
      if (it.kind === 'node') this.drawNode(g, it.o, t);
      else if (it.kind === 'pet') this.drawLuma(g, it.o, t);
      else if (it.kind === 'villager') this.drawVillager(g, it.o, t);
      else if (it.kind === 'player') this.drawPlayer(g, it.o, t);
      else if (it.kind === 'rivalChief') this.drawRivalChief(g, t);
      else if (it.kind === 'rivalGuard') this.drawRivalGuard(g, it.o, t);
      else if (it.kind === 'raider') this.drawRaider(g, it.o, t);
    }
    // particles, rings, floats
    for (const q of this.particles) {
      const a = clamp(1 - q.life / q.max, 0, 1);
      if (q.soft) glow(g, q.x, q.y, q.size * 9, q.col, a * 0.5);
      else { g.globalAlpha = a; g.fillStyle = q.col; g.beginPath(); g.arc(q.x, q.y, q.size, 0, TAU); g.fill(); g.globalAlpha = 1; }
    }
    for (const r of this.rings) {
      const a = clamp(1 - r.life / r.dur, 0, 1); g.globalAlpha = a * 0.9; g.strokeStyle = r.col; g.lineWidth = 2.4; g.beginPath(); g.arc(r.x, r.y, r.r, 0, TAU); g.stroke(); g.globalAlpha = 1;
    }
    for (const f of this.floats) {
      const a = clamp(1 - f.life / f.max, 0, 1); g.globalAlpha = Math.min(1, a * 1.6);
      text(g, f.str, f.x, f.y, { size: f.size, color: f.col, weight: 700, shadow: true }); g.globalAlpha = 1;
    }
    g.restore();
    // screen vignette
    const vg = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.42, w / 2, h / 2, Math.max(w, h) * 0.72); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,5,8,.42)'); g.fillStyle = vg; g.fillRect(0, 0, w, h);
    const cur = this.hover ? 'pointer' : 'default'; if (this._cursor !== cur) { this._cursor = cur; this.canvas.style.cursor = cur; }
  }

  drawGroundMarkers(g, t) {
    const pl = this.player;
    // walk destination
    if (this.target?.type === 'point') {
      const a = 0.5 + 0.5 * Math.sin(t * 5); g.strokeStyle = rgba('#7fffe6', 0.4 + a * 0.4); g.lineWidth = 2; g.beginPath(); g.arc(this.target.x, this.target.y, 14 + a * 5, 0, TAU); g.stroke();
      g.fillStyle = rgba('#7fffe6', 0.5); g.beginPath(); g.arc(this.target.x, this.target.y, 3, 0, TAU); g.fill();
    }
    if (this.target?.type === 'node') {
      const n = this.target.node, a = 0.5 + 0.5 * Math.sin(t * 6); g.strokeStyle = rgba('#ffd27a', 0.45 + a * 0.45); g.lineWidth = 2.2; g.beginPath(); g.ellipse(n.x, n.y + 4, n.r + 18 + a * 5, (n.r + 18 + a * 5) * 0.55, 0, 0, TAU); g.stroke();
    }
    if (this.targetPet) {
      const pet = this.targetPet, a = 0.5 + 0.5 * Math.sin(t * 6); g.strokeStyle = rgba('#ffd27a', 0.5 + a * 0.4); g.lineWidth = 2.2; g.beginPath(); g.ellipse(pet.x, pet.y + 4, 30 + a * 5, 18 + a * 3, 0, 0, TAU); g.stroke();
    }
    // hover ring
    if (this.hover?.type === 'pet' && this.hover.ref) { const pet = this.hover.ref; g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1.8; g.setLineDash([5, 5]); g.beginPath(); g.ellipse(pet.x, pet.y + 4, 32, 19, 0, 0, TAU); g.stroke(); g.setLineDash([]); }
    // tiny destination line from player if auto walking
    if (!this.target && !this.targetPet) return;
    let tx = null, ty = null; if (this.target?.type === 'node') { tx = this.target.node.x; ty = this.target.node.y; } else if (this.target?.type === 'point') { tx = this.target.x; ty = this.target.y; } else if (this.targetPet) { tx = this.targetPet.x; ty = this.targetPet.y; }
    if (tx === null) return;
    g.strokeStyle = 'rgba(160,240,225,.18)'; g.lineWidth = 2; g.setLineDash([4, 10]); g.beginPath(); g.moveTo(pl.x, pl.y); g.lineTo(tx, ty); g.stroke(); g.setLineDash([]);
  }

  drawHut(g, x, y, s, lit) {
    g.save(); g.translate(x, y);
    g.fillStyle = 'rgba(0,0,0,.34)'; g.beginPath(); g.ellipse(7 * s, 4 * s, 34 * s, 15 * s, 0, 0, TAU); g.fill();
    // woven wall
    const wg = g.createLinearGradient(-20 * s, -30 * s, 20 * s, 0); wg.addColorStop(0, '#8a6544'); wg.addColorStop(0.55, '#6b4b34'); wg.addColorStop(1, '#46301f');
    g.fillStyle = wg; rr(g, -21 * s, -29 * s, 42 * s, 33 * s, 8 * s); g.fill();
    g.strokeStyle = 'rgba(30,18,10,.35)'; g.lineWidth = 1.2; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(i * 7 * s, -27 * s); g.lineTo(i * 7 * s, 2 * s); g.stroke(); }
    // doorway glow
    const dg = g.createRadialGradient(0, -4 * s, 1, 0, -4 * s, 22 * s); dg.addColorStop(0, rgba('#ffb45c', lit ? 0.8 : 0.18)); dg.addColorStop(1, rgba('#ffb45c', 0)); g.fillStyle = dg; g.beginPath(); g.arc(0, -4 * s, 22 * s, 0, TAU); g.fill();
    g.fillStyle = lit ? '#ffbf6e' : '#2a1a12'; g.beginPath(); g.moveTo(-7 * s, 3 * s); g.lineTo(-6 * s, -12 * s); g.quadraticCurveTo(0, -22 * s, 6 * s, -12 * s); g.lineTo(7 * s, 3 * s); g.closePath(); g.fill();
    g.strokeStyle = '#3c2718'; g.lineWidth = 2.2 * s; g.beginPath(); g.moveTo(-8 * s, 3 * s); g.lineTo(-7 * s, -12 * s); g.quadraticCurveTo(0, -23 * s, 7 * s, -12 * s); g.lineTo(8 * s, 3 * s); g.stroke();
    // thatched cone roof
    const rg = g.createLinearGradient(-32 * s, -60 * s, 30 * s, -22 * s); rg.addColorStop(0, '#d0a35e'); rg.addColorStop(0.5, '#b2834a'); rg.addColorStop(1, '#7d5730');
    g.fillStyle = rg; g.beginPath(); g.moveTo(-34 * s, -25 * s); g.quadraticCurveTo(-18 * s, -38 * s, 0, -64 * s); g.quadraticCurveTo(18 * s, -38 * s, 34 * s, -25 * s); g.quadraticCurveTo(0, -17 * s, -34 * s, -25 * s); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(70,42,20,.4)'; g.lineWidth = 1.4; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(0, -62 * s); g.quadraticCurveTo(i * 10 * s, -38 * s, i * 13 * s, -24 * s); g.stroke(); }
    g.strokeStyle = 'rgba(255,230,180,.25)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-32 * s, -27 * s); g.quadraticCurveTo(0, -19 * s, 32 * s, -27 * s); g.stroke();
    // top knot & tiny flag
    g.fillStyle = '#4d3220'; g.beginPath(); g.arc(0, -64 * s, 3.4 * s, 0, TAU); g.fill();
    g.strokeStyle = '#6b4b34'; g.lineWidth = 1.8 * s; g.beginPath(); g.moveTo(0, -64 * s); g.lineTo(0, -80 * s); g.stroke();
    g.fillStyle = '#ffb45c'; g.beginPath(); g.moveTo(0, -80 * s); g.lineTo(15 * s, -75 * s); g.lineTo(0, -70 * s); g.closePath(); g.fill();
    g.restore();
  }

  drawHomeCamp(g, t) {
    const p = this.prog, c = this.camp;
    // clearing stone rim
    g.strokeStyle = 'rgba(220,190,130,.1)'; g.lineWidth = 3; g.setLineDash([14, 22]); g.beginPath(); g.arc(c.x, c.y, c.r * 0.86, 0, TAU); g.stroke(); g.setLineDash([]);
    const hutAngles = [0.18, 2.16, 3.0, 3.86, 5.42, 1.42, 5.82], hutR = [170, 168, 178, 172, 166, 182, 158];
    const huts = clamp(Math.round(p.huts), 1, 7);
    for (let i = 0; i < huts; i++) { const a = hutAngles[i], r = hutR[i]; this.drawHut(g, c.x + Math.cos(a) * r, c.y + Math.sin(a) * r * 0.86, 0.92 + (i % 3) * 0.06, true); }
    // drying racks & supply bundles when prosperous
    if (p.huts >= 3) {
      for (const [dx, dy, col] of [[-128, 52, '#ffc66b'], [132, 76, '#c8a36a'], [92, -34, '#9fe8ff']]) {
        g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(c.x + dx + 3, c.y + dy + 4, 16, 8, 0, 0, TAU); g.fill();
        g.fillStyle = '#6a4a33'; g.beginPath(); g.ellipse(c.x + dx, c.y + dy, 13, 9, 0, 0, TAU); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(c.x + dx - 4, c.y + dy - 7, 4, 0, TAU); g.arc(c.x + dx + 4, c.y + dy - 8, 4, 0, TAU); g.fill();
      }
    }
    this.drawTotem(g, this.totemPos(), t);
    this.drawFire(g, c.x, c.y, t, 1.0, '#ffb45c');
    // banner poles flanking the fire
    for (const side of [-1, 1]) {
      const bx = c.x + side * 84, by = c.y + 38;
      g.strokeStyle = '#6a4a33'; g.lineWidth = 4; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx, by - 74); g.stroke();
      const col = side < 0 ? '#5cf2d6' : '#ffc66b';
      g.fillStyle = col; g.beginPath(); g.moveTo(bx, by - 72); g.quadraticCurveTo(bx + side * 22, by - 64, bx + side * 30, by - 52); g.quadraticCurveTo(bx + side * 14, by - 48, bx, by - 42); g.closePath(); g.fill();
      g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.arc(bx + side * 10, by - 58, 3, 0, TAU); g.fill();
    }
  }

  drawFire(g, x, y, t, s = 1, base = '#ffb45c') {
    const fx = x, fy = y;
    glow(g, fx, fy - 8, 150 * s, base, 0.25 + 0.04 * Math.sin(t * 7 + x));
    g.save(); g.translate(fx, fy);
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(0, 6, 34 * s, 12 * s, 0, 0, TAU); g.fill();
    // stone ring
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + 0.2; const sx = Math.cos(a) * 27 * s, sy = Math.sin(a) * 12 * s + 3 * s; g.fillStyle = i % 2 ? '#6a6b62' : '#565a54'; g.beginPath(); g.ellipse(sx, sy, 6 * s, 4 * s, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.08)'; g.beginPath(); g.ellipse(sx - 1.5 * s, sy - 1.2 * s, 2.4 * s, 1.4 * s, 0, 0, TAU); g.fill(); }
    // logs
    g.strokeStyle = '#3a2418'; g.lineWidth = 5 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(-15 * s, 2 * s); g.lineTo(15 * s, -4 * s); g.moveTo(-14 * s, -4 * s); g.lineTo(15 * s, 2 * s); g.stroke();
    // flames
    for (let i = 0; i < 3; i++) {
      const k = 1 - i * 0.24, sway = Math.sin(t * (7 + i * 1.6) + i * 2) * 5 * s, h = (42 + 10 * Math.sin(t * 9 + i)) * s * k;
      const w = 15 * s * k; const fg = g.createLinearGradient(0, -h, 0, 4 * s); fg.addColorStop(0, i === 0 ? '#ffe8a8' : '#ffd27a'); fg.addColorStop(0.55, base); fg.addColorStop(1, 'rgba(255,90,40,.25)');
      g.fillStyle = fg; g.beginPath(); g.moveTo(-w, 3 * s); g.quadraticCurveTo(-w * 1.15, -h * 0.42, sway, -h); g.quadraticCurveTo(w * 1.15, -h * 0.42, w, 3 * s); g.quadraticCurveTo(0, 8 * s, -w, 3 * s); g.fill();
    }
    // sparks
    for (let i = 0; i < 4; i++) { const ph = (t * 0.9 + i * 0.27) % 1, sx = Math.sin(t * 2 + i * 3.1) * 10 * s, sy = -8 * s - ph * 46 * s; g.fillStyle = rgba('#ffe2a0', (1 - ph) * 0.9); g.beginPath(); g.arc(sx, sy, 1.6 * s, 0, TAU); g.fill(); }
    g.restore();
  }

  drawTotem(g, tp, t) {
    const p = this.prog, built = clamp(Math.round(p.totem), 0, 5), building = !!(this.buildT > 0 && this.buildTarget > 0), frac = building ? clamp(1 - this.buildT / this.buildDur, 0, 1) : 0;
    const shown = clamp(built + frac, 0, 5), x = tp.x, y = tp.y, colCycle = ['#ffd27a', '#7fffe6', '#ff9bb0', '#b9a2ff', '#ffb36b'];
    g.save();
    // mound + shadow
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(x + 6, y + 8, 34, 13, 0, 0, TAU); g.fill();
    g.fillStyle = '#3f3c37'; g.beginPath(); g.ellipse(x, y + 4, 30, 12, 0, 0, TAU); g.fill(); g.fillStyle = '#565149'; g.beginPath(); g.ellipse(x, y, 24, 9, 0, 0, TAU); g.fill();
    // carved pole
    const poleH = 20 + Math.max(1, shown) * 25;
    if (shown > 0.02) {
      const pg = g.createLinearGradient(x - 8, 0, x + 8, 0); pg.addColorStop(0, '#a06a44'); pg.addColorStop(0.5, '#7d4f31'); pg.addColorStop(1, '#51301d');
      g.fillStyle = pg; rr(g, x - 7, y - poleH, 14, poleH + 2, 5); g.fill();
      g.strokeStyle = 'rgba(40,22,12,.35)'; g.lineWidth = 1; for (let k = 0; k < Math.floor(shown * 4); k++) { g.beginPath(); g.moveTo(x - 6, y - 12 - k * 17); g.lineTo(x + 6, y - 15 - k * 17); g.stroke(); }
    } else {
      g.fillStyle = '#5d4a39'; rr(g, x - 8, y - 10, 16, 12, 4); g.fill();
    }
    // tiers
    const tiers = Math.ceil(shown);
    for (let l = 0; l < tiers; l++) {
      const fr = clamp(shown - l, 0, 1), cy = y - 20 - l * 25 - (1 - fr) * 6, col = colCycle[l % colCycle.length];
      g.save(); g.globalAlpha = 0.25 + fr * 0.75; g.translate(x, cy);
      // wings / feathers
      for (const side of [-1, 1]) {
        g.fillStyle = col; g.beginPath(); g.moveTo(side * 7, -4); g.quadraticCurveTo(side * 30, -18, side * 34, -2 + Math.sin(t * 2 + l) * 1.5); g.quadraticCurveTo(side * 24, 6, side * 7, 5); g.closePath(); g.fill();
        g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.moveTo(side * 10, -2); g.quadraticCurveTo(side * 25, -10, side * 29, -3); g.quadraticCurveTo(side * 20, 1, side * 10, 2); g.closePath(); g.fill();
        g.fillStyle = 'rgba(20,14,10,.35)'; g.strokeStyle = 'rgba(20,12,8,.4)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(side * 12, 2); g.quadraticCurveTo(side * 24, -2, side * 31, -2); g.stroke();
      }
      // mask head
      g.fillStyle = col; g.beginPath(); g.arc(0, 0, 11, 0, TAU); g.fill();
      g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.arc(0, 2, 11, 0, Math.PI); g.fill();
      g.fillStyle = '#1a1310'; g.beginPath(); g.arc(-4, -2, 2.2, 0, TAU); g.arc(4, -2, 2.2, 0, TAU); g.fill();
      g.fillStyle = '#ffe8b0'; g.beginPath(); g.arc(-4, -2, 0.9, 0, TAU); g.arc(4, -2, 0.9, 0, TAU); g.fill();
      g.fillStyle = '#ffb347'; g.beginPath(); g.moveTo(0, 1); g.lineTo(-3.4, 6); g.lineTo(3.4, 6); g.closePath(); g.fill();
      g.fillStyle = '#e8dcc4'; g.beginPath(); g.moveTo(-7, 8); g.lineTo(7, 8); g.lineTo(0, 15); g.closePath(); g.fill();
      g.restore();
    }
    // scaffolding while building
    if (building) {
      const topY = y - 20 - built * 25 - 60;
      g.strokeStyle = 'rgba(160,220,210,.55)'; g.lineWidth = 2.4; g.setLineDash([6, 5]); g.beginPath(); g.moveTo(x - 30, y - 4); g.lineTo(x - 26, topY + 22); g.moveTo(x + 30, y - 4); g.lineTo(x + 26, topY + 22); g.moveTo(x - 25, topY + 52); g.lineTo(x + 25, topY + 46); g.moveTo(x - 25, topY + 30); g.lineTo(x + 25, topY + 36); g.stroke(); g.setLineDash([]);
      const cy = y - 20 - built * 25 - 60 + Math.sin(t * 3) * 2; g.strokeStyle = 'rgba(255,210,130,.7)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x - 11, cy + 38); g.lineTo(x, cy + 52); g.lineTo(x + 11, cy + 38); g.stroke();
    }
    // crown glow when complete
    if (shown >= 5) { glow(g, x, y - 148, 54, '#ffd27a', 0.45 + 0.08 * Math.sin(t * 3)); g.fillStyle = '#ffe8b0'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 5 : 11; g.lineTo(x + Math.cos(a) * r, y - 158 + Math.sin(a) * r); } g.closePath(); g.fill(); }
    g.restore();
  }

  drawTent(g, x, y, s, col, accent, dark) {
    g.save(); g.translate(x, y);
    g.fillStyle = 'rgba(0,0,0,.36)'; g.beginPath(); g.ellipse(7 * s, 5 * s, 48 * s, 18 * s, 0, 0, TAU); g.fill();
    // back panel
    const bg = g.createLinearGradient(-40 * s, -70 * s, 40 * s, 0); bg.addColorStop(0, accent); bg.addColorStop(0.5, col); bg.addColorStop(1, dark);
    g.fillStyle = bg; g.beginPath(); g.moveTo(-42 * s, 3 * s); g.lineTo(-30 * s, -62 * s); g.lineTo(0, -84 * s); g.lineTo(30 * s, -62 * s); g.lineTo(42 * s, 3 * s); g.closePath(); g.fill();
    // stripes
    g.strokeStyle = 'rgba(20,10,10,.28)'; g.lineWidth = 1.4 * s; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(0, -82 * s); g.lineTo(i * 12 * s, 2 * s); g.stroke(); }
    // entrance
    g.fillStyle = dark; g.beginPath(); g.moveTo(-12 * s, 3 * s); g.lineTo(-8 * s, -28 * s); g.lineTo(0, -44 * s); g.lineTo(8 * s, -28 * s); g.lineTo(12 * s, 3 * s); g.closePath(); g.fill();
    const dlg = g.createRadialGradient(0, -8 * s, 1, 0, -8 * s, 24 * s); dlg.addColorStop(0, 'rgba(255,150,90,.5)'); dlg.addColorStop(1, 'rgba(255,150,90,0)'); g.fillStyle = dlg; g.beginPath(); g.arc(0, -8 * s, 24 * s, 0, TAU); g.fill();
    // pole & pennant
    g.strokeStyle = '#5a3c2a'; g.lineWidth = 2.6 * s; g.beginPath(); g.moveTo(0, -84 * s); g.lineTo(0, -110 * s); g.stroke();
    g.fillStyle = accent; g.beginPath(); g.moveTo(0, -110 * s); g.quadraticCurveTo(15 * s, -105 * s, 24 * s, -98 * s); g.quadraticCurveTo(12 * s, -92 * s, 0, -88 * s); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.arc(9 * s, -99 * s, 3 * s, 0, TAU); g.fill();
    g.restore();
  }

  drawRivalCamp(g, t) {
    const p = this.prog, r = this.rival, ally = p.ally, conquered = p.conquered;
    const col = conquered ? '#5f5660' : ally ? '#1f7f80' : '#7c2f3a', accent = conquered ? '#8c7f88' : ally ? '#7fffe6' : '#ffb36b', dark = conquered ? '#2a232c' : ally ? '#0c2e38' : '#3a121c';
    g.strokeStyle = conquered ? 'rgba(160,140,150,.12)' : ally ? 'rgba(120,240,225,.16)' : 'rgba(255,130,110,.15)'; g.lineWidth = 3; g.setLineDash([12, 20]); g.beginPath(); g.arc(r.x, r.y, r.r * 0.86, 0, TAU); g.stroke(); g.setLineDash([]);
    const defs = [[-128, 40, 0.98], [128, 54, 1.04], [6, -120, 0.9]];
    for (const [dx, dy, s] of defs) this.drawTent(g, r.x + dx, r.y + dy, s, col, accent, dark);
    // watch post
    g.strokeStyle = '#4a3224'; g.lineWidth = 5; g.beginPath(); g.moveTo(r.x - 164, r.y - 86); g.lineTo(r.x - 164, r.y - 20); g.stroke();
    g.fillStyle = accent; g.beginPath(); g.moveTo(r.x - 164, r.y - 86); g.quadraticCurveTo(r.x - 134, r.y - 78, r.x - 122, r.y - 66); g.quadraticCurveTo(r.x - 142, r.y - 58, r.x - 164, r.y - 52); g.closePath(); g.fill();
    this.drawFire(g, r.x, r.y, t, 0.85, conquered ? '#9b7f86' : ally ? '#7fffe6' : '#ff7b6b');
    // label & hp bar
    const state = conquered ? 'CONQUERED' : ally ? 'SWORN ALLIES' : p.rivalHp >= 100 ? 'RIVAL TRIBE' : 'AT WAR';
    const ly = r.y - 150;
    text(g, `${this.rivalName.toUpperCase()} TRIBE`, r.x, ly, { size: 12, color: conquered ? '#b7a9b2' : ally ? '#9dfff0' : '#ffc0b0', weight: 700 });
    text(g, state, r.x, ly + 15, { size: 9, color: conquered ? '#8b7e88' : ally ? '#5cf2d6' : '#ffd27a', weight: 600 });
    if (!ally && !conquered) {
      const bw = 120, bx = r.x - bw / 2, by = ly + 26; rr(g, bx, by, bw, 7, 4); g.fillStyle = 'rgba(0,0,0,.55)'; g.fill(); if (p.rivalHp > 0) { rr(g, bx, by, Math.max(7, bw * clamp(p.rivalHp / 100, 0, 1)), 7, 4); g.fillStyle = 'linear-gradient'; const hg = g.createLinearGradient(bx, 0, bx + bw, 0); hg.addColorStop(0, '#e24c64'); hg.addColorStop(1, '#ff9d7a'); g.fillStyle = hg; g.fill(); }
    }
  }

  drawNode(g, n, t) {
    const dep = n.amount <= 0, hov = this.hover?.type === 'node' && this.hover.ref === n;
    const sway = Math.sin(t * 1.8 + n.sway) * 1.6;
    g.save(); g.translate(n.x, n.y);
    if (hov) { g.strokeStyle = 'rgba(255,255,255,.65)'; g.lineWidth = 2; g.setLineDash([6, 5]); g.beginPath(); g.ellipse(0, 6, n.r + 22, (n.r + 22) * 0.55, 0, 0, TAU); g.stroke(); g.setLineDash([]); }
    if (n.kind === 'berry') {
      g.fillStyle = 'rgba(0,0,0,.32)'; g.beginPath(); g.ellipse(5, 6, n.r * 0.95, n.r * 0.42, 0, 0, TAU); g.fill();
      if (dep) { g.strokeStyle = '#6a4a33'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(-6, 2); g.lineTo(-10, -12); g.moveTo(0, 3); g.lineTo(2, -10); g.moveTo(6, 2); g.lineTo(11, -8); g.stroke(); }
      else {
        const s = n.size; for (const [dx, dy, rr2, col] of [[-10, -10, 12, '#1f6b46'], [8, -14, 13, '#27774d'], [0, -22, 12, '#2f8756'], [-2, -4, 13, '#19573b']]) { g.fillStyle = col; g.beginPath(); g.arc((dx + sway * 0.3) * s, dy * s, rr2 * s, 0, TAU); g.fill(); }
        g.fillStyle = 'rgba(160,225,150,.18)'; g.beginPath(); g.arc((-6 + sway * 0.4) * s, -22 * s, 7 * s, 0, TAU); g.fill();
        const berries = [[-11, -13], [-3, -26], [9, -17], [4, -6], [12, -28], [-8, -2]]; for (let i = 0; i < berries.length; i++) { const [bx, by] = berries[i]; glow(g, bx * s, by * s, 9 * s, '#ff9d6b', 0.35); g.fillStyle = i % 3 === 0 ? '#ffd27a' : '#ff8b5c'; g.beginPath(); g.arc((bx + sway * 0.35) * s, by * s, 3.2 * s, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.arc(bx * s - 1, by * s - 1, 1 * s, 0, TAU); g.fill(); }
      }
    } else if (n.kind === 'tree') {
      const s = n.size; g.fillStyle = 'rgba(0,0,0,.34)'; g.beginPath(); g.ellipse(7, 6, 32 * s, 13 * s, 0, 0, TAU); g.fill();
      if (dep) { g.fillStyle = '#5f4129'; rr(g, -11 * s, -14 * s, 22 * s, 18 * s, 5); g.fill(); g.fillStyle = '#9a714c'; g.beginPath(); g.ellipse(0, -14 * s, 11 * s, 5 * s, 0, 0, TAU); g.fill(); g.strokeStyle = '#7a5638'; g.lineWidth = 2; g.beginPath(); g.ellipse(0, -14 * s, 6 * s, 2.6 * s, 0, 0, TAU); g.stroke(); }
      else {
        g.fillStyle = '#5a3b27'; rr(g, -7 * s, -34 * s, 14 * s, 38 * s, 5); g.fill(); g.fillStyle = 'rgba(255,210,150,.16)'; rr(g, -5 * s, -32 * s, 4 * s, 30 * s, 2); g.fill();
        const canopies = [[-17, -46, 22, '#1c5c39'], [16, -48, 23, '#246b41'], [0, -66, 25, '#2c7a49'], [-2, -38, 24, '#1f6740'], [10, -58, 17, '#3b8a52']];
        for (const [dx, dy, rr2, col] of canopies) { g.fillStyle = col; g.beginPath(); g.arc((dx + sway) * s, dy * s, rr2 * s, 0, TAU); g.fill(); }
        g.fillStyle = 'rgba(190,245,170,.16)'; g.beginPath(); g.arc((-8 + sway) * s, -70 * s, 15 * s, 0, TAU); g.fill();
        g.fillStyle = 'rgba(255,215,130,.7)'; for (const [dx, dy] of [[-15, -58], [12, -64], [4, -84], [18, -40], [-4, -44]]) { g.beginPath(); g.arc((dx + sway) * s, dy * s, 2.2 * s, 0, TAU); g.fill(); }
      }
    } else {
      const s = n.size; g.fillStyle = 'rgba(0,0,0,.32)'; g.beginPath(); g.ellipse(5, 5, 25 * s, 10 * s, 0, 0, TAU); g.fill();
      if (dep) { g.fillStyle = '#3e4a50'; g.beginPath(); g.ellipse(-7 * s, 0, 8 * s, 5 * s, 0.2, 0, TAU); g.fill(); g.beginPath(); g.ellipse(7 * s, 2, 7 * s, 4 * s, -0.2, 0, TAU); g.fill(); }
      else {
        const pulse = 0.5 + 0.5 * Math.sin(t * 3 + n.phase); glow(g, 0, -12 * s, 34 * s, '#8fe8ff', 0.18 + 0.12 * pulse);
        g.fillStyle = '#4a5a63'; g.beginPath(); g.moveTo(-22 * s, 2 * s); g.lineTo(-16 * s, -18 * s); g.lineTo(-3 * s, -24 * s); g.lineTo(7 * s, -14 * s); g.lineTo(24 * s, -2 * s); g.lineTo(16 * s, 5 * s); g.closePath(); g.fill();
        g.fillStyle = '#647780'; g.beginPath(); g.moveTo(-16 * s, -18 * s); g.lineTo(-3 * s, -24 * s); g.lineTo(5 * s, -15 * s); g.lineTo(-8 * s, -9 * s); g.closePath(); g.fill();
        g.fillStyle = '#93dff2'; g.beginPath(); g.moveTo(-2 * s, -13 * s); g.lineTo(7 * s, -8 * s); g.lineTo(0, -3 * s); g.lineTo(-7 * s, -7 * s); g.closePath(); g.fill();
        g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.moveTo(-13 * s, -17 * s); g.lineTo(-4 * s, -21 * s); g.lineTo(-7 * s, -15 * s); g.closePath(); g.fill();
        g.fillStyle = '#d9fbff'; g.beginPath(); g.arc(Math.sin(t * 2 + n.phase) * 8 * s, -18 * s + Math.cos(t * 3) * 3, 1.8 * s, 0, TAU); g.fill();
      }
    }
    // tiny resource pips
    if (!dep) { const shown = Math.min(3, n.amount); for (let i = 0; i < 3; i++) { g.fillStyle = i < shown ? 'rgba(255,225,160,.9)' : 'rgba(140,160,170,.28)'; g.beginPath(); g.arc((i - 1) * 7, 14, 2, 0, TAU); g.fill(); } }
    g.restore();
  }

  // ───────────────────────────── painting: people ─────────────────────────────
  drawLuma(g, pet, t) {
    const dir = Math.cos(pet.angle) >= 0 ? 1 : -1, hop = Math.abs(Math.sin(pet.walk)) * 1.8, s = pet.r / 15;
    g.save(); g.translate(pet.x, pet.y);
    if (!pet.tamed) glow(g, 0, -10, 42, pet.color, 0.2 + 0.07 * Math.sin(t * 3 + pet.phase));
    g.fillStyle = 'rgba(0,0,0,.34)'; g.beginPath(); g.ellipse(0, 2, 18 * s, 7 * s, 0, 0, TAU); g.fill();
    g.scale(dir, 1);
    // tail
    g.strokeStyle = pet.color; g.lineWidth = 5 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(-12 * s, -15 * s + hop); g.quadraticCurveTo(-28 * s, -24 * s + hop + Math.sin(t * 7 + pet.phase) * 4, -24 * s, -36 * s + hop); g.stroke();
    g.fillStyle = pet.accent; g.beginPath(); g.arc(-24 * s, -37 * s + hop, 4.2 * s, 0, TAU); g.fill();
    // legs
    g.strokeStyle = pet.color; g.lineWidth = 4 * s; for (const lx of [-8, 6]) { g.beginPath(); g.moveTo(lx * s, -7 * s + hop); g.lineTo((lx + Math.sin(pet.walk + lx) * 2.4) * s, 0); g.stroke(); }
    // body
    g.fillStyle = pet.color; g.beginPath(); g.ellipse(-1 * s, -15 * s + hop, 15 * s, 10 * s, -0.08, 0, TAU); g.fill();
    g.fillStyle = 'rgba(20,10,10,.16)'; g.beginPath(); g.ellipse(-2 * s, -10 * s + hop, 13 * s, 5 * s, 0, 0, TAU); g.fill();
    g.fillStyle = pet.accent; g.beginPath(); g.ellipse(2 * s, -11 * s + hop, 7 * s, 5 * s, 0.1, 0, TAU); g.fill();
    // ears
    g.fillStyle = pet.color; g.beginPath(); g.moveTo(5 * s, -28 * s + hop); g.lineTo(3 * s, -43 * s + hop); g.lineTo(13 * s, -31 * s + hop); g.closePath(); g.fill(); g.beginPath(); g.moveTo(13 * s, -30 * s + hop); g.lineTo(20 * s, -42 * s + hop); g.lineTo(22 * s, -26 * s + hop); g.closePath(); g.fill();
    g.fillStyle = pet.accent; g.beginPath(); g.moveTo(7 * s, -31 * s + hop); g.lineTo(5.5 * s, -39 * s + hop); g.lineTo(11 * s, -32 * s + hop); g.closePath(); g.fill(); g.beginPath(); g.moveTo(15 * s, -31 * s + hop); g.lineTo(19 * s, -38 * s + hop); g.lineTo(20.5 * s, -29 * s + hop); g.closePath(); g.fill();
    // head
    g.fillStyle = pet.color; g.beginPath(); g.arc(15 * s, -23 * s + hop, 9.4 * s, 0, TAU); g.fill();
    g.fillStyle = pet.accent; g.beginPath(); g.ellipse(21 * s, -20 * s + hop, 5 * s, 4 * s, 0.2, 0, TAU); g.fill();
    g.fillStyle = '#1a1310'; g.beginPath(); g.arc(17.5 * s, -25 * s + hop, 1.6 * s, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(18 * s, -25.6 * s + hop, 0.6 * s, 0, TAU); g.fill();
    g.fillStyle = '#2a1814'; g.beginPath(); g.arc(25.4 * s, -20 * s + hop, 1.5 * s, 0, TAU); g.fill();
    // collar or wild sparkle
    if (pet.tamed) { g.strokeStyle = '#5cf2d6'; g.lineWidth = 2.2 * s; g.beginPath(); g.arc(10 * s, -24 * s + hop, 8 * s, 0.5, 1.9); g.stroke(); g.fillStyle = '#ffe8a8'; g.beginPath(); g.arc(9 * s, -15 * s + hop, 2.2 * s, 0, TAU); g.fill(); }
    else { const tw = 0.5 + 0.5 * Math.sin(t * 4 + pet.phase); g.fillStyle = rgba('#fff2c0', 0.35 + tw * 0.5); g.beginPath(); g.arc(-8 * s, -32 * s + hop, 1.6 * s, 0, TAU); g.fill(); }
    g.restore();
  }

  drawPerson(g, x, y, o) {
    const s = o.scale || 1, dir = o.dir || 1, walk = o.walk || 0, bob = Math.sin(walk * 2) * 1.1 * s + (o.idle || 0), step = Math.sin(walk) * 4.2 * s;
    const body = o.body || '#c9744c', accent = o.accent || '#ffd27a', skin = o.skin || '#d9a27a';
    g.save(); g.translate(x, y);
    g.fillStyle = 'rgba(0,0,0,.36)'; g.beginPath(); g.ellipse(0, 1, 15 * s, 6 * s, 0, 0, TAU); g.fill();
    g.scale(dir, 1);
    // spear behind the body
    if (o.spear) {
      g.strokeStyle = '#7a5434'; g.lineWidth = 2.8 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(17 * s, -60 * s + bob); g.lineTo(12 * s, 2 * s - bob); g.stroke();
      g.fillStyle = accent; g.beginPath(); g.moveTo(17 * s, -72 * s + bob); g.lineTo(21.5 * s, -58 * s + bob); g.lineTo(13.5 * s, -58 * s + bob); g.closePath(); g.fill();
      g.strokeStyle = '#b98a5a'; g.lineWidth = 1.2 * s; g.beginPath(); g.moveTo(15 * s, -60 * s + bob); g.lineTo(18 * s, -55 * s + bob); g.stroke();
    }
    // legs
    g.strokeStyle = o.pants || '#3a2a28'; g.lineWidth = 5.2 * s; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-4.5 * s, -16 * s); g.lineTo(-4.5 * s + step, -1.5 * s); g.moveTo(4.5 * s, -16 * s); g.lineTo(4.5 * s - step, -1.5 * s); g.stroke();
    // back arm
    g.strokeStyle = skin; g.lineWidth = 4 * s; g.beginPath(); g.moveTo(-9 * s, -36 * s + bob); g.lineTo(-15 * s - step * 0.5, -23 * s + bob); g.stroke();
    // tunic
    const tg = g.createLinearGradient(-11 * s, -44 * s, 11 * s, -14 * s); tg.addColorStop(0, body); tg.addColorStop(1, 'rgba(0,0,0,.35)');
    g.fillStyle = tg; rr(g, -11 * s, -42 * s + bob, 22 * s, 28 * s, 8 * s); g.fill();
    g.fillStyle = 'rgba(255,255,255,.10)'; rr(g, -8 * s, -40 * s + bob, 7 * s, 20 * s, 4 * s); g.fill();
    // sash & belt
    g.fillStyle = accent; g.globalAlpha = 0.9; rr(g, -11 * s, -25 * s + bob, 22 * s, 4.6 * s, 2.5 * s); g.fill(); g.globalAlpha = 1;
    g.fillStyle = '#2a1c17'; rr(g, -11 * s, -18 * s + bob, 22 * s, 3.8 * s, 2 * s); g.fill();
    // front arm
    g.strokeStyle = skin; g.lineWidth = 4 * s; g.beginPath(); g.moveTo(9 * s, -36 * s + bob); g.lineTo(14.5 * s + step * 0.4, -24 * s + bob); g.stroke();
    // neck & head
    g.fillStyle = skin; g.beginPath(); g.arc(0, -49 * s + bob, 8.6 * s, 0, TAU); g.fill();
    g.fillStyle = 'rgba(0,0,0,.14)'; g.beginPath(); g.arc(2 * s, -47 * s + bob, 8.2 * s, -0.3, 1.18); g.fill();
    // hair
    g.fillStyle = o.hair || '#2c1d18'; g.beginPath(); g.arc(0, -51 * s + bob, 8.9 * s, Math.PI * 1.04, Math.PI * 1.96); g.quadraticCurveTo(0, -54 * s + bob, -8.9 * s, -51 * s + bob); g.fill();
    // eyes
    g.fillStyle = '#1a1310'; g.beginPath(); g.arc(2.6 * s, -49 * s + bob, 1.15 * s, 0, TAU); g.arc(6.1 * s, -49 * s + bob, 1.15 * s, 0, TAU); g.fill();
    // headband
    g.strokeStyle = accent; g.lineWidth = 2.4 * s; g.beginPath(); g.moveTo(-8.4 * s, -52.5 * s + bob); g.quadraticCurveTo(0, -55.5 * s + bob, 8.6 * s, -52.5 * s + bob); g.stroke();
    if (o.chief) {
      // feather headdress fanning above the head
      const feathers = o.feathers || [accent, body, '#ffd27a', '#7fffe6', '#ff9bb0', '#b9a2ff', accent];
      const n = 7;
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + (i - (n - 1) / 2) * 0.34;
        const len = (26 + (i === 3 ? 8 : i === 2 || i === 4 ? 4 : 0)) * s, sway = Math.sin(walk + i * 0.6) * 0.04;
        g.save(); g.translate(0, -54 * s + bob); g.rotate(a + sway);
        g.fillStyle = feathers[i % feathers.length]; g.beginPath(); g.ellipse(len * 0.62, 0, len * 0.55, 4.4 * s, 0, 0, TAU); g.fill();
        g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.ellipse(len * 0.52, -1.2 * s, len * 0.3, 1.3 * s, 0, 0, TAU); g.fill();
        g.strokeStyle = 'rgba(20,12,10,.4)'; g.lineWidth = 1 * s; g.beginPath(); g.moveTo(len * 0.1, 0); g.lineTo(len * 1.08, 0); g.stroke();
        g.restore();
      }
      // bright gem at the brow
      g.fillStyle = accent; g.beginPath(); g.arc(0, -54 * s + bob, 2.8 * s, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(-0.8 * s, -54.8 * s + bob, 1 * s, 0, TAU); g.fill();
    }
    g.restore();
  }

  drawVillager(g, v, t) {
    this.drawPerson(g, v.x, v.y, { scale: 0.82 + (v.r - 12) * 0.03, body: v.color, accent: '#ffd27a', skin: v.skin, walk: v.walk, dir: Math.cos(v.angle) >= 0 ? 1 : -1, idle: Math.sin(t * 2 + v.phase) * 0.7 });
  }

  drawRaider(g, r, t) {
    this.drawPerson(g, r.x, r.y, { scale: 0.98, body: r.body, accent: '#ff9d7a', skin: '#b97a52', walk: r.walk, dir: 1, spear: true, idle: 0 });
    // war paint flash
    g.fillStyle = rgba('#ff8a5c', 0.25 + 0.15 * Math.sin(t * 10 + r.phase)); g.beginPath(); g.arc(r.x, r.y - 48, 11, 0, TAU); g.fill();
  }

  drawPlayer(g, pl, t) {
    const sp = this.save.species;
    // leader ring under the chief
    g.save(); g.strokeStyle = 'rgba(255,210,130,.3)'; g.lineWidth = 2; g.setLineDash([5, 7]); g.lineDashOffset = -t * 9; g.beginPath(); g.ellipse(pl.x, pl.y + 2, 27, 11, 0, 0, TAU); g.stroke(); g.restore();
    const dir = Math.cos(pl.angle) >= 0 ? 1 : -1;
    // warm aura
    if (this.prog.totem >= 1) glow(g, pl.x, pl.y - 28, 58, '#ffd27a', 0.1 + 0.03 * Math.sin(t * 2.5));
    this.drawPerson(g, pl.x, pl.y, { scale: 1.16, body: sp.color || '#c9744c', accent: sp.accent || '#ffd27a', skin: '#d9a27a', walk: pl.walk, dir, chief: true, spear: true, idle: Math.sin(t * 2.2) * 0.8, feathers: [sp.accent || '#ffd27a', '#ffd27a', '#7fffe6', '#fff2cc', '#7fffe6', sp.color || '#ff9bb0', sp.accent || '#ffd27a'] });
    text(g, sp.name || 'Chief', pl.x, pl.y - 92, { size: 10, color: '#ffe9bd', weight: 700, align: 'center' });
  }

  drawRivalChief(g, t) {
    const p = this.prog, r = this.rival, ally = p.ally, conquered = p.conquered;
    const x = r.x + 6, y = r.y + 30;
    this.drawPerson(g, x, y, {
      scale: 1.12, body: conquered ? '#5f5660' : ally ? '#1f7f80' : '#a6433f', accent: conquered ? '#9b8b94' : ally ? '#7fffe6' : '#ffb36b',
      skin: '#b97a52', walk: Math.sin(t * 1.6 + 1) * 0.25, dir: -1, chief: true, spear: !ally && !conquered, idle: Math.sin(t * 2 + 0.4) * 0.7,
      feathers: [conquered ? '#8c7f88' : ally ? '#7fffe6' : '#ff9d7a', conquered ? '#5f5660' : ally ? '#5cf2d6' : '#e24c64', '#2a1014', conquered ? '#777' : '#ffb36b', conquered ? '#5f5660' : '#5cf2d6', '#2a1014', conquered ? '#8c7f88' : ally ? '#7fffe6' : '#ff9d7a']
    });
    text(g, conquered ? 'CHIEFTAIN (BOWED)' : ally ? 'CHIEFTAIN (ALLY)' : 'CHIEFTAIN', x, y - 92, { size: 9.5, color: conquered ? '#b7a9b2' : ally ? '#9dfff0' : '#ffc0b0', weight: 700 });
  }

  drawRivalGuard(g, r, t) {
    this.drawPerson(g, r.x, r.y, { scale: 0.86, body: '#8f3b43', accent: '#ffb36b', skin: '#b97a52', walk: r.walk, dir: -1, spear: true, idle: Math.sin(t * 1.8 + r.phase) * 0.8 });
  }

  drawRaidParty(g, list) {
    const raid = this.raid; if (!raid) return;
    const tt = clamp(raid.t / raid.dur, 0, 1), from = { x: this.camp.x + 54, y: this.camp.y + 26 }, to = { x: this.rival.x - 122, y: this.rival.y + 114 };
    const march = tt < 0.62 ? clamp(tt / 0.62, 0, 1) : 1, e = march * march * (3 - 2 * march);
    const battle = tt >= 0.62, bodies = ['#c9744c', '#5f9f9a', '#c9a14c', '#b9689c', '#7a8fc9'];
    for (let i = 0; i < 5; i++) {
      const off = (i - 2) * 27, row = (i % 2) * 14;
      let x = lerp(from.x, to.x, e) + off * (0.35 + e * 0.65), y = lerp(from.y, to.y, e) + row + Math.abs(i - 2) * 7;
      if (battle) { x += Math.sin(this.time * 9 + i * 2.3) * 12; y += Math.cos(this.time * 7 + i * 1.7) * 9; }
      list.push({ y, kind: 'raider', o: { x, y, walk: this.time * 11 + i * 0.7, phase: i, body: bodies[i] } });
    }
  }
}
