// PRIMORDIA — Stage 4: GENESIA (Civilization)
import { clamp, escapeHtml, mulberry32 } from './util.js';
import { fitCanvas, TouchJoystick, keyVector, rgba, text, rr, ellipse } from './stage-kit.js';

export class Genesia {
  constructor(app) { this.app = app; this.active = false; this.keys = new Set(); this.view = { w: 0, h: 0, dpr: 1 }; }

  start(save) {
    this.save = save; this.active = true;
    this.p = save.progress.civ;
    this.p.influence ??= 62; this.p.production ??= 48; this.p.science ??= 12; this.p.culture ??= 14;
    this.p.spice ??= 0; this.p.unification ??= 0; this.p.geysers ??=[]; this.p.cities ??=[]; this.p.vehicles ??=[];
    this.p.completed = !!this.p.completed; this.p.founded ??= 0;
    this.app.audio.setAmbient('civ');
    this.canvas = document.getElementById('stage-canvas'); this.canvas.classList.remove('hidden');
    this.ctx = this.canvas.getContext('2d'); this.rng = mulberry32((save.seed || 1) ^ 0x92c71);
    this.time = 0; this.saveTimer = 0; this.cam = { x: 0, y: 0 }; this.keys.clear();
    this.buildWorld(); this.buildUI(); this.resize();
    window.addEventListener('keydown', this._kd = e => this.keys.add(e.code));
    window.addEventListener('keyup', this._ku = e => this.keys.delete(e.code));
    this.app.toast('Genesia — shape cities, knowledge, and alliances into one civilization.', 'teal', 4200);
  }

  stop() {
    this.active = false;
    window.removeEventListener('keydown', this._kd); window.removeEventListener('keyup', this._ku);
    this.saveCurrent(); this.app.stageUI.innerHTML = ''; this.ctx = null;
  }

  saveCurrent() { if (!this.save) return; this.save.updatedAt = Date.now(); this.app.saveCurrent(); }

  buildWorld() {
    this.w = 2200; this.h = 1500;
    this.cities = this.p.cities.length ? this.p.cities : [
      { id: 'home', name: 'Aurelia', x: 780, y: 790, pop: 18, level: 1, allied: true, type: 'home' },
      { id: 'rival1', name: 'Cinder', x: 1530, y: 520, pop: 12, level: 1, allied: false, type: 'rival' },
      { id: 'rival2', name: 'Pelagos', x: 1740, y: 1050, pop: 10, level: 1, allied: false, type: 'rival' },
      { id: 'rival3', name: 'Varda', x: 520, y: 420, pop: 9, level: 1, allied: false, type: 'rival' }
    ];
    if (!this.p.cities.length) this.p.cities = this.cities;
    this.geysers = this.p.geysers.length ? this.p.geysers : [{x:640,y:1050},{x:1210,y:350},{x:1320,y:1240},{x:350,y:780}];
    if (!this.p.geysers.length) this.p.geysers = this.geysers;
  }

  buildUI() {
    this.app.stageUI.innerHTML = `
      <div class="stage-hud">
        <div class="stage-top hud-hideable"><div class="stage-objective glass"><div class="stage-badge">IV</div><div class="so-main"><span class="kicker">STAGE 04 · GENESIA · CIVILIZATION</span><b id="gv-title">Unify the continent</b><div class="obj-bar"><i id="gv-bar"></i></div></div><span class="obj-num" id="gv-num">0%</span></div></div>
        <div class="st-chips hud-hideable">
          <div class="chip gold"><i></i>Spice <b id="gv-spice">${this.p.spice}</b></div><div class="chip"><i></i>Production <b id="gv-prod">${this.p.production}</b></div>
          <div class="chip violet"><i></i>Science <b id="gv-sci">${this.p.science}</b></div><div class="chip rose"><i></i>Influence <b id="gv-inf">${this.p.influence}</b></div>
        </div>
        <aside class="st-left glass stage-panel hud-hideable"><div class="st-title-row"><div class="st-ic teal">⌂</div><div><span class="kicker">CONTINENTAL ERA</span><h3>Aurelia</h3></div></div>
          <div class="st-list"><div><span>Culture</span><b id="gv-culture">${this.p.culture}</b></div><div><span>Unification</span><b id="gv-unit">${this.p.unification}%</b></div></div>
          <div class="st-sec">National policy <em id="gv-path">${this.p.path || 'Choose a path'}</em></div>
          <div class="st-desc">Harvest spice, grow districts, and use influence to bring rival cities into the nation.</div>
          <div class="st-btns"><button class="btn" data-g="economy">Economy</button><button class="btn" data-g="science">Knowledge</button><button class="btn" data-g="military">Military</button><button class="btn full" data-g="unify">Unify all cities</button></div>
        </aside>
        <div class="st-actionbar hud-hideable">
          <button class="st-abtn" data-g="mine"><span class="sa-ic">◆</span><b>Harvest</b><small>SPICE</small></button>
          <button class="st-abtn" data-g="district"><span class="sa-ic">⌂</span><b>District</b><small>+PRODUCTION</small></button>
          <button class="st-abtn gold" data-g="research"><span class="sa-ic">⌁</span><b>Research</b><small>+SCIENCE</small></button>
          <button class="st-abtn rose" data-g="envoy"><span class="sa-ic">◈</span><b>Envoy</b><small>INFLUENCE</small></button>
          <button class="st-abtn primary" data-g="ascent"><span class="sa-ic">△</span><b id="gv-ascent">Ascend</b><small>STAGE V</small></button>
        </div>
        <div class="st-joy" id="gv-joy"><div class="st-joy-base"></div><div class="st-joy-knob" id="gv-knob"></div><div class="st-joy-label">PAN</div></div>
      </div>`;
    this.joystick = new TouchJoystick(this.app.stageUI.querySelector('#gv-joy'), this.app.stageUI.querySelector('#gv-knob'));
    this.app.stageUI.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => this.action(b.dataset.g)));
    this.syncUI();
  }

  action(a) {
    if (a === 'economy' || a === 'science' || a === 'military') {
      this.p.path = { economy: 'Economic', science: 'Scientific', military: 'Military' }[a];
      this.p[a === 'economy' ? 'production' : a === 'science' ? 'science' : 'influence'] += 8;
      this.app.toast(`${this.p.path} policy adopted.`, 'gold');
    } else if (a === 'mine') {
      const n = 4 + Math.floor(this.p.production / 18); this.p.spice += n; this.p.production += 1;
      this.app.toast(`Spice harvest +${n}.`, 'gold');
    } else if (a === 'district') {
      if (this.p.spice < 3) return this.app.toast('Need 3 spice to build a district.', 'warn');
      this.p.spice -= 3; this.p.production += 7; this.p.culture += 2; const home = this.cities[0]; home.level++; home.pop += 3;
      this.app.toast('A new urban district has risen.', 'teal');
    } else if (a === 'research') {
      if (this.p.spice < 2) return this.app.toast('Need 2 spice for research.', 'warn');
      this.p.spice -= 2; this.p.science += 8; this.p.vehicles.push({ name: 'Survey Engine', power: this.p.vehicles.length + 1 });
      this.app.toast('Discovery complete: Survey Engine research unlocked.', 'teal');
    } else if (a === 'envoy') {
      const rival = this.cities.find(c => !c.allied);
      if (!rival) return this.app.toast('Every city is already united.', 'teal');
      if (this.p.influence < 8) return this.app.toast('Not enough influence.', 'warn');
      this.p.influence -= 8;
      if (this.p.culture + this.p.science + this.p.influence >= rival.pop * 4) { rival.allied = true; rival.level++; this.app.toast(`${rival.name} joins the union.`, 'gold'); }
      else this.app.toast(`Envoys sent to ${rival.name}; culture and science will help.`, 'teal');
    } else if (a === 'unify') {
      const rivals = this.cities.filter(c => !c.allied);
      rivals.forEach(c => { if (this.p.influence >= 18 + rivals.indexOf(c) * 4 && this.p.culture >= 16) c.allied = true; });
      if (rivals.every(c => c.allied)) this.p.influence += 10;
    } else if (a === 'ascent') {
      this.checkCompletion(); return;
    }
    this.p.founded = this.cities.filter(c => c.allied).length;
    this.p.unification = Math.round(this.cities.filter(c => c.allied).length / this.cities.length * 100);
    this.saveCurrent(); this.syncUI();
  }

  checkCompletion() {
    if (this.cities.every(c => c.allied) && this.p.science >= 30) {
      this.p.completed = true; this.saveCurrent(); this.app.completeStage(4, { bonus: 80, title: 'One civilization crosses the stars', text: 'Cities become constellations of one nation. Your first interplanetary fleet is ready for the galactic frontier.' });
    } else this.app.toast(`Unite every city and reach 30 science. Unification: ${this.p.unification}% · Science: ${this.p.science}`, 'warn', 4200);
  }

  syncUI() {
    if (!this.active) return;
    this.p.unification = Math.round(this.cities.filter(c => c.allied).length / this.cities.length * 100);
    const pct = clamp((this.p.unification * .7 + clamp(this.p.science, 0, 30) / 30 * 30), 0, 100);
    document.getElementById('gv-spice')?.replaceChildren(document.createTextNode(this.p.spice));
    document.getElementById('gv-prod')?.replaceChildren(document.createTextNode(this.p.production));
    document.getElementById('gv-sci')?.replaceChildren(document.createTextNode(this.p.science));
    document.getElementById('gv-inf')?.replaceChildren(document.createTextNode(this.p.influence));
    document.getElementById('gv-culture')?.replaceChildren(document.createTextNode(this.p.culture));
    document.getElementById('gv-unit')?.replaceChildren(document.createTextNode(this.p.unification + '%'));
    document.getElementById('gv-bar')?.style.setProperty('width', pct + '%'); document.getElementById('gv-num')?.replaceChildren(document.createTextNode(pct + '%'));
    document.getElementById('gv-title')?.replaceChildren(document.createTextNode(this.p.unification === 100 ? 'Prepare the star fleets' : 'Unify the continent'));
  }

  resize() { if (this.canvas) fitCanvas(this.canvas, this.app, this.view); }
  frame(dt) {
    if (!this.active) return; this.time += dt; this.saveTimer += dt;
    const v = keyVector(this.keys); const j = this.joystick ? { x: this.joystick.x, y: this.joystick.y } : { x: 0, y: 0 };
    this.cam.x = clamp(this.cam.x + (v.x + j.x) * 520 * dt, -300, this.w - this.view.w - 300); this.cam.y = clamp(this.cam.y + (v.y + j.y) * 520 * dt, -200, this.h - this.view.h - 200);
    if (this.saveTimer > 5) { this.saveTimer = 0; this.saveCurrent(); }
    this.draw();
  }

  draw() {
    const c = this.ctx, dpr = this.view.dpr, w = this.view.w, h = this.view.h; c.setTransform(dpr,0,0,dpr,0,0); c.fillStyle='#07161d'; c.fillRect(0,0,w,h);
    c.save(); c.translate(-this.cam.x, -this.cam.y);
    const bg=c.createLinearGradient(0,0,this.w,this.h); bg.addColorStop(0,'#16302a'); bg.addColorStop(.5,'#2c4327'); bg.addColorStop(1,'#151f24'); c.fillStyle=bg; c.fillRect(0,0,this.w,this.h);
    c.strokeStyle='rgba(170,210,185,.08)'; c.lineWidth=2; for(let x=0;x<this.w;x+=100){c.beginPath();c.moveTo(x,0);c.lineTo(x,this.h);c.stroke()} for(let y=0;y<this.h;y+=100){c.beginPath();c.moveTo(0,y);c.lineTo(this.w,y);c.stroke()}
    this.geysers.forEach((g,i)=>{ const pulse=20+Math.sin(this.time*2+i)*5; c.fillStyle='rgba(255,190,90,.12)';c.beginPath();c.arc(g.x,g.y,55,0,Math.PI*2);c.fill();c.fillStyle='#cf9c55';c.beginPath();c.arc(g.x,g.y,pulse*.45,0,Math.PI*2);c.fill(); });
    this.cities.forEach(city=>{ c.fillStyle=city.allied?'#69e1ca':'#e85f7c'; c.beginPath();c.arc(city.x,city.y,30+city.level*5,0,Math.PI*2);c.fill(); c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.arc(city.x,city.y,18+city.level*3,0,Math.PI*2);c.fill(); text(c,city.name,city.x,city.y-52,{size:13,color:'#eef8f4',weight:700}); });
    c.restore();
  }
}
