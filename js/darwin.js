// PRIMORDIA — Stage 5: DARWIN'S PLAYGROUND (Galactic Frontier)
import { clamp, mulberry32 } from './util.js';
import { fitCanvas, TouchJoystick, keyVector, text } from './stage-kit.js';

export class Darwin {
  constructor(app) { this.app = app; this.active = false; this.keys = new Set(); this.view = { w: 0, h: 0, dpr: 1 }; }

  start(save) {
    this.save = save; this.active = true; this.p = save.progress.darwin;
    this.p.energy ??= 150; this.p.spice ??= 6; this.p.science ??= 18; this.p.influence ??= 26;
    this.p.colonies ??=[]; this.p.routes ??=[]; this.p.uplifted ??=[]; this.p.ruins ??=[]; this.p.terraform ??={};
    this.p.completed = !!this.p.completed; this.p.sgr = !!this.p.sgr; this.p.victory = !!this.p.victory;
    this.app.audio.setAmbient('darwin');
    this.canvas = document.getElementById('stage-canvas'); this.canvas.classList.remove('hidden');
    this.ctx = this.canvas.getContext('2d'); this.rng = mulberry32((save.seed || 1) ^ 0xd4a11);
    this.time = 0; this.saveTimer = 0; this.cam = { x: 0, y: 0 }; this.keys.clear();
    this.buildGalaxy(); this.buildUI(); this.resize();
    window.addEventListener('keydown', this._kd = e => this.keys.add(e.code));
    window.addEventListener('keyup', this._ku = e => this.keys.delete(e.code));
    this.app.toast("Darwin's Playground — chart worlds, uplift species, and reach the galactic core.", 'gold', 4200);
  }

  stop() { this.active=false; window.removeEventListener('keydown',this._kd); window.removeEventListener('keyup',this._ku); if (this.canvas && this._pointer) this.canvas.removeEventListener('pointerdown', this._pointer); this.saveCurrent(); this.app.stageUI.innerHTML=''; this.ctx=null; }
  saveCurrent() { if (!this.save) return; this.save.updatedAt=Date.now(); this.app.saveCurrent(); }

  buildGalaxy() {
    this.w=2800; this.h=1800;
    this.sector = this.p.colonies.length ? this.p.colonies : [{id:'origin',name:this.save.worldName||'Homeworld',x:420,y:1320,col: '#66dcca',home:true,explored:true}];
    if (!this.p.colonies.length) this.p.colonies=this.sector;
    this.stars=[
      {id:'solara',name:'Solara',x:720,y:1180,color:'#ffd36b',ruin:true,empire:false},
      {id:'kyre',name:'Kyre',x:1050,y:840,color:'#72b8ff',ruin:false,empire:true},
      {id:'mora',name:'Mora',x:1350,y:1230,color:'#ff9b75',ruin:true,empire:false},
      {id:'elys',name:'Elysia',x:1650,y:720,color:'#77efc4',ruin:false,empire:false},
      {id:'vesper',name:'Vesper',x:1950,y:1050,color:'#bb9cff',ruin:true,empire:true},
      {id:'nharad',name:'Nharad',x:2240,y:560,color:'#ffb05c',ruin:false,empire:false},
      {id:'core',name:'GALACTIC CORE',x:2540,y:900,color:'#ffffff',core:true,empire:false}
    ];
    this.rivals=[{x:950,y:610,name:'Korax Pact',hp:100},{x:1840,y:420,name:'Nym Collective',hp:100},{x:2180,y:1320,name:'Ashen Crown',hp:100}];
  }

  buildUI() {
    this.app.stageUI.innerHTML=`
      <div class="stage-hud">
        <div class="stage-top hud-hideable"><div class="stage-objective glass"><div class="stage-badge">V</div><div class="so-main"><span class="kicker">STAGE 05 · DARWIN'S PLAYGROUND · GALACTIC FRONTIER</span><b id="dv-title">Cross the Orion Reach</b><div class="obj-bar"><i id="dv-bar"></i></div></div><span class="obj-num" id="dv-num">0%</span></div></div>
        <div class="st-chips hud-hideable"><div class="chip gold"><i></i>Spice <b id="dv-spice">${this.p.spice}</b></div><div class="chip"><i></i>Energy <b id="dv-energy">${this.p.energy}</b></div><div class="chip violet"><i></i>Science <b id="dv-sci">${this.p.science}</b></div><div class="chip rose"><i></i>Influence <b id="dv-inf">${this.p.influence}</b></div></div>
        <aside class="st-left glass stage-panel hud-hideable"><div class="st-title-row"><div class="st-ic violet">◉</div><div><span class="kicker">FLAGSHIP · CHRONICLE</span><h3>${this.save.worldName||'Primordia'}</h3></div></div>
          <div class="st-list"><div><span>Colonies</span><b id="dv-col">${this.p.colonies.length}</b></div><div><span>Uplifts</span><b id="dv-up">${this.p.uplifted.length}</b></div></div>
          <div class="st-sec">Current objective <em id="dv-ob">Explore</em></div><div class="st-desc">Travel to stars, colonize worlds, excavate ruins, uplift life, and negotiate or fight rival empires.</div>
          <div class="st-btns"><button class="btn" data-d="trade">Trade spice</button><button class="btn" data-d="diplomacy">Diplomacy</button><button class="btn full" data-d="core">Attempt core ascent</button></div>
        </aside>
        <aside class="st-right glass stage-panel hud-hideable" id="dv-target"><div class="st-sec">Selected star <em id="dv-target-name">Coreward space</em></div><div class="st-desc" id="dv-target-desc">Pan to a star and activate a ship action.</div></aside>
        <div class="st-actionbar hud-hideable"><button class="st-abtn" data-d="colonize"><span class="sa-ic">⊙</span><b>Colonize</b><small>WORLD</small></button><button class="st-abtn gold" data-d="terraform"><span class="sa-ic">◒</span><b>Terraform</b><small>3 SPICE</small></button><button class="st-abtn rose" data-d="ruins"><span class="sa-ic">⌁</span><b>Excavate</b><small>RUINS</small></button><button class="st-abtn" data-d="uplift"><span class="sa-ic">♢</span><b>Uplift</b><small>SPECIES</small></button><button class="st-abtn primary" data-d="travel"><span class="sa-ic">△</span><b>Warp</b><small>SELECTED STAR</small></button></div>
        <div class="st-joy" id="dv-joy"><div class="st-joy-base"></div><div class="st-joy-knob" id="dv-knob"></div><div class="st-joy-label">PAN</div></div>
      </div>`;
    this.joystick=new TouchJoystick(this.app.stageUI.querySelector('#dv-joy'),this.app.stageUI.querySelector('#dv-knob'));
    this.app.stageUI.querySelectorAll('[data-d]').forEach(b=>b.addEventListener('click',()=>this.action(b.dataset.d)));
    this.selected=null; this._pointer = e => this.selectCanvasStar(e);
    this.canvas.addEventListener('pointerdown', this._pointer);
    this.syncUI();
  }

  selectCanvasStar(e) {
    if (!this.active) return;
    const rect = this.canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left + this.cam.x;
    const sy = e.clientY - rect.top + this.cam.y;
    let nearest = null, nearestD = 55;
    for (const star of this.stars) {
      const d = Math.hypot(star.x - sx, star.y - sy);
      if (d < nearestD) { nearest = star; nearestD = d; }
    }
    if (!nearest) return;
    this.selected = nearest;
    const desc = nearest.core ? 'The galactic core — ascent begins only after the legacy conditions are met.' : nearest.ruin ? 'Ancient ruins detected. Excavate for science and relic energy.' : 'Habitable frontier world. Colonize, terraform, or uplift its life.';
    document.getElementById('dv-target-name')?.replaceChildren(document.createTextNode(nearest.name));
    document.getElementById('dv-target-desc')?.replaceChildren(document.createTextNode(desc));
    this.app.toast(`${nearest.name} selected.`, 'teal', 1800);
  }

  action(a) {
    if(a==='travel'){
      if(!this.selected) return this.app.toast('Choose a star by clicking it or moving the crosshair nearby.', 'warn');
      const dist=Math.hypot(this.selected.x-(this.current?.x||420),this.selected.y-(this.current?.y||1320));
      const cost=Math.max(8,Math.ceil(dist/260));
      if(this.p.energy<cost) return this.app.toast(`The warp costs ${cost} energy.`, 'warn');
      this.p.energy-=cost; this.p.routes.push({from:this.current?.id||'origin',to:this.selected.id});
      this.current={id:this.selected.id,name:this.selected.name,x:this.selected.x,y:this.selected.y,home:false,explored:true};
      this.p.science+=2; this.app.toast(`Warped to ${this.selected.name}.`, 'teal');
    } else if(a==='colonize'){
      if(!this.selected) return this.app.toast('Select a star first.', 'warn');
      if(this.p.energy<12) return this.app.toast('Not enough energy to establish a colony.', 'warn');
      if(this.p.colonies.some(c=>c.id===this.selected.id)) return this.app.toast('This world is already under your stewardship.', 'teal');
      this.p.energy-=12; const c={id:this.selected.id,name:this.selected.name,x:this.selected.x,y:this.selected.y,explored:true}; this.p.colonies.push(c);
      this.app.toast(`Colony established on ${c.name}.`, 'gold');
    } else if(a==='terraform'){
      if(!this.selected||this.p.spice<3) return this.app.toast('Select a star and retain 3 spice.', 'warn');
      this.p.spice-=3; this.p.terraform[this.selected.id]=(this.p.terraform[this.selected.id]||0)+1; this.p.influence+=4; this.app.toast(`Terraforming progress increased on ${this.selected.name}.`, 'teal');
    } else if(a==='ruins'){
      if(!this.selected||!this.selected.ruin) return this.app.toast('This star bears no accessible ruin.', 'warn');
      if(this.p.ruins.includes(this.selected.id)) return this.app.toast('The ruins here have already been catalogued.', 'teal');
      this.p.ruins.push(this.selected.id); this.p.science+=12; this.p.energy+=10; this.app.toast('Ancient archives yield science, coordinates, and energy relics.', 'gold');
    } else if(a==='uplift'){
      if(!this.selected) return this.app.toast('Select a habitable star first.', 'warn');
      if(this.p.science<15) return this.app.toast('Uplift requires 15 science.', 'warn');
      if(this.p.uplifted.includes(this.selected.id)) return this.app.toast('This species has already been uplifted.', 'teal');
      this.p.science-=15; this.p.uplifted.push(this.selected.id); this.p.influence+=8; this.app.toast(`${this.selected.name}'s species joins the galactic community.`, 'teal');
    } else if(a==='trade'){
      if(this.p.spice<2) return this.app.toast('Trade requires 2 spice.', 'warn');
      this.p.spice-=2; this.p.energy+=18; this.p.influence+=3; this.app.toast('A spice convoy funds a generous fleet grant.', 'gold');
    } else if(a==='diplomacy'){
      if(this.p.influence<10) return this.app.toast('Diplomacy requires 10 influence.', 'warn');
      this.p.influence-=10; this.p.influence+=14; this.app.toast('Envoys open a neutral shipping charter.', 'teal');
    } else if(a==='core'){ this.checkVictory(); return; }
    this.saveCurrent(); this.syncUI();
  }

  checkVictory(){
    if(this.p.colonies.length>=4 && this.p.science>=40 && this.p.ruins.length>=2 && this.p.uplifted.length>=1){
      this.p.victory=true; this.p.sgr=true; this.p.completed=true; this.saveCurrent();
      this.app.completeStage(5,{bonus:150,title:'The Galactic Chorus',text:'You reach the Sagittarius A* ring and awaken a Galaxy of joined worlds. PRIMORDIA’s lineage continues beyond the last visible star.'});
      try { this.app.secret=''; } catch {}
    } else this.app.toast(`Core ascent requires 4 colonies, 40 science, 2 ruins, and 1 uplift.`, 'warn', 5000);
  }

  syncUI(){
    if(!this.active)return;
    const pct=clamp((this.p.colonies.length/4*35)+(this.p.ruins.length/2*25)+(this.p.uplifted.length*20)+(clamp(this.p.science,0,40)/40*20),0,100);
    document.getElementById('dv-spice')?.replaceChildren(document.createTextNode(this.p.spice)); document.getElementById('dv-energy')?.replaceChildren(document.createTextNode(this.p.energy));
    document.getElementById('dv-sci')?.replaceChildren(document.createTextNode(this.p.science)); document.getElementById('dv-inf')?.replaceChildren(document.createTextNode(this.p.influence));
    document.getElementById('dv-col')?.replaceChildren(document.createTextNode(this.p.colonies.length)); document.getElementById('dv-up')?.replaceChildren(document.createTextNode(this.p.uplifted.length));
    document.getElementById('dv-bar')?.style.setProperty('width',pct+'%'); document.getElementById('dv-num')?.replaceChildren(document.createTextNode(Math.round(pct)+'%'));
  }

  resize(){if(this.canvas)fitCanvas(this.canvas,this.app,this.view);}
  frame(dt){ if(!this.active)return; this.time+=dt; this.saveTimer+=dt; const v=keyVector(this.keys); const j=this.joystick?{x:this.joystick.x,y:this.joystick.y}:{x:0,y:0};
    this.cam.x=clamp(this.cam.x+(v.x+j.x)*620*dt,-300,this.w-this.view.w-300); this.cam.y=clamp(this.cam.y+(v.y+j.y)*620*dt,-200,this.h-this.view.h-200);
    if(this.saveTimer>5){this.saveTimer=0;this.saveCurrent()} this.draw();
  }

  draw(){
    const c=this.ctx,dpr=this.view.dpr,w=this.view.w,h=this.view.h;c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle='#020810';c.fillRect(0,0,w,h);c.save();c.translate(-this.cam.x,-this.cam.y);
    c.fillStyle='#071425';c.fillRect(0,0,this.w,this.h);
    for(let i=0;i<650;i++){const x=(i*197)%this.w,y=(i*i*67)%this.h,s=(i%3)*.45+.35;c.globalAlpha=.25+(i%7)/12;c.fillStyle=i%9?'#cfe9ff':'#ffdca8';c.beginPath();c.arc(x,y,s,0,Math.PI*2);c.fill()} c.globalAlpha=1;
    c.strokeStyle='rgba(105,220,210,.15)';c.lineWidth=2;this.p.routes.forEach(r=>{const a=this.p.colonies.find(c=>c.id===r.from)||{x:420,y:1320},b=this.stars.find(s=>s.id===r.to)||{x:b?.x||420,y:b?.y||1320};c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()});
    this.stars.forEach((s,i)=>{const pulse=18+Math.sin(this.time*2+i)*3;c.fillStyle=s.color;c.globalAlpha=.12;c.beginPath();c.arc(s.x,s.y,pulse*2.2,0,Math.PI*2);c.fill();c.globalAlpha=1;c.beginPath();c.arc(s.x,s.y,s.core?24:10+pulse*.16,0,Math.PI*2);c.fill();text(c,s.name,s.x,s.y-(s.core?40:28),{size:s.core?16:12,color:s.color,weight:700});});
    this.rivals.forEach(r=>{c.fillStyle='rgba(255,90,120,.16)';c.beginPath();c.arc(r.x,r.y,55,0,Math.PI*2);c.fill();c.strokeStyle='rgba(255,120,150,.55)';c.beginPath();c.arc(r.x,r.y,38,0,Math.PI*2);c.stroke();text(c,r.name,r.x,r.y-50,{size:11,color:'#ff9daf',weight:700})});
    this.p.colonies.forEach(cn=>{c.fillStyle='#66e0cb';c.beginPath();c.arc(cn.x,cn.y,18,0,Math.PI*2);c.fill();c.strokeStyle='#cafff4';c.lineWidth=2;c.stroke();});
    c.restore();
  }
}
