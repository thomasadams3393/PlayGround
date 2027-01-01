/* Universe Physics Simulator — renderer part 1: sprites, backgrounds, stars, black holes, galaxies, nebulas */
(function(){
'use strict';
const U = window.U;
const R = U.R = {};
let canvas, ctx, DPR=1, W=0, H=0;
R.sprites = new Map();
R.TAU = Math.PI*2;

R.init = function(cv){
  canvas = cv; ctx = cv.getContext('2d', {alpha:false}); R.canvas=canvas; R.ctx=ctx;
  R.resize(); window.addEventListener('resize', ()=>R.resize());
};
R.resize = function(){
  DPR = Math.min(window.devicePixelRatio||1, R.dprCap||2);
  W = window.innerWidth; H = window.innerHeight;
  canvas.width = Math.round(W*DPR); canvas.height = Math.round(H*DPR);
  canvas.style.width = W+'px'; canvas.style.height = H+'px';
  U.view = {w:W,h:H,dpr:DPR};
  R.bgCache = null;
};
function makeCanvas(w,h){ const c=document.createElement('canvas'); c.width=w; c.height=h; return c; }
R.glowSprite = function(color, hot){
  hot = hot===undefined ? 0.8 : hot;
  const key = 'g|'+color+'|'+hot;
  let s = R.sprites.get(key); if(s) return s;
  const size=128; s=makeCanvas(size,size); const c=s.getContext('2d');
  const g=c.createRadialGradient(64,64,0,64,64,64);
  const light = U.mixHex(color,'#ffffff',0.72);
  g.addColorStop(0,`rgba(255,255,255,${0.95*hot})`);
  g.addColorStop(0.07, U.rgba(light, 0.95*hot));
  g.addColorStop(0.2, U.rgba(color, 0.66*hot));
  g.addColorStop(0.42, U.rgba(color, 0.24*hot));
  g.addColorStop(0.7, U.rgba(color, 0.055*hot));
  g.addColorStop(1, U.rgba(color, 0));
  c.fillStyle=g; c.fillRect(0,0,size,size);
  R.sprites.set(key,s); return s;
};
R.dustSprite = function(color){
  color = color || '#0a0709';
  const key='d|'+color; let s=R.sprites.get(key); if(s) return s;
  const size=96; s=makeCanvas(size,size); const c=s.getContext('2d');
  const g=c.createRadialGradient(48,48,2,48,48,48);
  g.addColorStop(0, U.rgba(color,0.88)); g.addColorStop(0.45, U.rgba(color,0.55)); g.addColorStop(0.8, U.rgba(color,0.14)); g.addColorStop(1, U.rgba(color,0));
  c.fillStyle=g; c.fillRect(0,0,size,size); R.sprites.set(key,s); return s;
};
R.glow = function(c,color,x,y,r,alpha,hot){
  if(r<=0.05||alpha<=0.003) return;
  const s=R.glowSprite(color, hot);
  c.globalCompositeOperation='lighter'; c.globalAlpha=alpha;
  c.drawImage(s, x-r, y-r, r*2, r*2);
  c.globalAlpha=1; c.globalCompositeOperation='source-over';
};
R.dust = function(c,color,x,y,r,alpha){
  if(r<=0.05||alpha<=0.003) return;
  const s=R.dustSprite(color);
  c.globalCompositeOperation='source-over'; c.globalAlpha=alpha;
  c.drawImage(s, x-r, y-r, r*2, r*2);
  c.globalAlpha=1; c.globalCompositeOperation='source-over';
};
R.arc = function(c,x,y,r,a0,a1,color,lw,alpha){
  c.beginPath(); c.arc(x,y,Math.max(0.01,r),a0,a1); c.strokeStyle=color; c.lineWidth=lw; c.globalAlpha=alpha; c.stroke(); c.globalAlpha=1;
};
function hash(n){ n = Math.imul(n ^ n>>>15, 2246822519); n = Math.imul(n ^ n>>>13, 3266489917); return ((n ^ n>>>16)>>>0)/4294967296; }
R.hash = hash;

/* -------------------- Background -------------------- */
R.drawBackground = function(scene, rt){
  // navy radial base
  const key = (scene.backdrop? scene.backdrop.c0+scene.backdrop.c1+scene.backdrop.c2 : scene.bgTint) + '|' + W + 'x' + H;
  if(!R.bgCache || R.bgCache.key !== key){
    const bd = scene.backdrop || {c0:'#0b122a', c1:'#050814', c2:'#02030a'};
    const g = ctx.createRadialGradient(W*0.5, H*0.43, 0, W*0.5, H*0.5, Math.max(W,H)*0.82);
    g.addColorStop(0, bd.c0); g.addColorStop(0.45, bd.c1); g.addColorStop(1, bd.c2);
    R.bgCache = {key, grad:g};
  }
  ctx.fillStyle = R.bgCache.grad; ctx.fillRect(0,0,W,H);
  // faint milky wash for non-cosmic scenes
  const bd = scene.backdrop || {};
  if(bd.nebula !== false){
    const t = rt*0.015;
    ctx.globalCompositeOperation='lighter';
    ctx.globalAlpha = 0.045;
    ctx.drawImage(R.glowSprite(bd.wash || '#3b4fa8', 0.35), W*0.15+Math.sin(t)*20 - W*0.45, H*0.18 - H*0.2, W*0.9, H*0.75);
    ctx.globalAlpha = 0.035;
    ctx.drawImage(R.glowSprite(bd.wash2 || '#a34b86', 0.35), W*0.55+Math.cos(t*0.7)*24, H*0.52, W*0.85, H*0.7);
    ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over';
  }
  // procedural bg starfield
  const count = Math.round((scene.bgStars ?? 0.6) * (bd.starCount || 130));
  if(count > 0){
    if(!scene._bgStars || scene._bgStars.length !== count){
      const rnd = U.rng(scene._bgSeed || 1337 + (scene.preset||'').length*97);
      scene._bgStars = Array.from({length:count}, ()=>({x:rnd(), y:rnd(), r:0.35+Math.pow(rnd(),2)*1.25, a:0.18+rnd()*0.6, p:rnd()*6.28, s:0.4+rnd()*1.4, c:rnd()<0.22?'#bcd6ff':(rnd()<0.25?'#ffe0bd':'#ffffff')}));
    }
    const cam = scene.camera, zz = Math.log10(Math.max(cam.zoom,1e-6)+1);
    const px = -cam.x*0.35, py = -cam.y*0.35;
    for(const s of scene._bgStars){
      let x = ((s.x*W + px) % W + W) % W, y = ((s.y*H + py) % H + H) % H;
      const a = s.a * (0.72 + 0.28*Math.sin(rt*s.s + s.p));
      ctx.globalAlpha = a; ctx.fillStyle = s.c;
      const rr = s.r * (0.85 + 0.15*Math.min(1, zz/8));
      ctx.beginPath(); ctx.arc(x,y,rr,0,6.283); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
};

/* -------------------- Underlay: halos, cosmic web edges, clusters, CMB -------------------- */
R.drawUnderlay = function(scene, rt){
  const cam = scene.camera, zoom = cam.zoom, ox = W/2 - cam.x*zoom, oy = H/2 - cam.y*zoom;
  const t = scene.elapsed + rt*0.0;
  // cosmic web edges
  if(scene.edges && scene.edges.length){
    ctx.lineCap='round';
    for(const e of scene.edges){
      let ax,ay,bx,by, alpha, col, w;
      if(e.c) { const c1=scene.clusters.find(c=>c.id===e.a), c2=scene.clusters.find(c=>c.id===e.b); if(!c1||!c2) continue; ax=c1.x; ay=c1.y; bx=c2.x; by=c2.y; alpha=e.a2||0.16; col=e.col||'#6b78d8'; w=e.w||0.7; }
      else { const a=scene.bodyMap.get(e.a), b=scene.bodyMap.get(e.b); if(!a||!b||a.dead||b.dead) continue; ax=a.x; ay=a.y; bx=b.x; by=b.y; alpha=e.a2||0.12; col=e.col||'#5e78d8'; w=e.w||0.65; }
      const sx=ax*zoom+ox, sy=ay*zoom+oy, ex=bx*zoom+ox, ey=by*zoom+oy;
      if(Math.max(sx,ex)<-40||Math.min(sx,ex)>W+40||Math.max(sy,ey)<-40||Math.min(sy,ey)>H+40) continue;
      ctx.beginPath(); ctx.moveTo(sx,sy); ctx.lineTo(ex,ey); ctx.strokeStyle=col; ctx.globalAlpha=alpha; ctx.lineWidth=w; ctx.stroke();
    }
    ctx.globalAlpha=1;
  }
  // galaxy halos
  if(scene.galaxies && scene.galaxies.length){
    ctx.globalCompositeOperation='lighter';
    for(const g of scene.galaxies){
      if(!g.halo || g.halo<=0) continue;
      const sx=g.x*zoom+ox, sy=g.y*zoom+oy; const r=g.halo*zoom;
      if(r<8 || sx < -r*1.5 || sx > W+r*1.5 || sy < -r*1.5 || sy > H+r*1.5) continue;
      const fadeIn = U.clamp((r-8)/30, 0, 1);
      const col = g.haloColor || '#ffbd7d';
      ctx.save(); ctx.translate(sx,sy); ctx.rotate(g.rot||0); ctx.scale(1, g.haloFlat||0.7); ctx.globalAlpha = (g.haloAlpha||0.44)*fadeIn;
      ctx.drawImage(R.glowSprite(col, 0.55), -r, -r, r*2, r*2);
      ctx.restore();
    }
    ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over';
  }
  // cluster halos
  for(const c of scene.clusters){
    const sx=c.x*zoom+ox, sy=c.y*zoom+oy;
    if(sx<-150||sx>W+150||sy<-150||sy>H+150) continue;
    const rpx = Math.max(8, (c.radius||2)*zoom);
    if(c.kind==='globular'){
      R.glow(ctx, '#ffd9a0', sx, sy, Math.min(rpx*2.2, 90), Math.min(0.5, 0.24 + rpx*0.006), 0.65);
      // speckle stars
      const rnd = U.rng((c.seed||7)>>>0);
      const n = Math.min(70, Math.round(30 + rpx*1.2));
      for(let i=0;i<n;i++){
        const a=rnd()*6.283, rr=Math.pow(rnd(),1.7)*rpx*0.75; const rr2 = Math.max(0.4, 1.2* (1-rr/(rpx+1))*rnd()+0.35);
        ctx.globalAlpha=0.35+rnd()*0.5; ctx.fillStyle = rnd()<0.3?'#ffe3b7':'#fff8e8';
        ctx.fillRect(sx+Math.cos(a)*rr-rr2*.5, sy+Math.sin(a)*rr*0.85-rr2*.5, rr2, rr2);
      }
      ctx.globalAlpha=1;
    } else {
      // galaxy cluster halo
      R.glow(ctx, c.color || '#ffc38c', sx, sy, Math.max(12, rpx*1.5), 0.22, 0.45);
      R.glow(ctx, '#7e8fff', sx, sy, Math.max(22, rpx*2.8), 0.09, 0.35);
    }
  }
  // Observable-Universe CMB horizon
  if(scene.preset === 'universe' || scene.meta.cmb){
    const R0 = (scene.meta.cmbRadius || 46.5) * zoom;
    if(R0 > 30){
      ctx.save(); ctx.translate(ox, oy);
      // faint interior glow
      const g = ctx.createRadialGradient(0,0,R0*0.55,0,0,R0);
      g.addColorStop(0,'rgba(70,90,190,0)'); g.addColorStop(0.8,'rgba(95,105,210,0.035)'); g.addColorStop(0.97,'rgba(255,165,95,0.11)'); g.addColorStop(1,'rgba(255,150,80,0)');
      ctx.fillStyle=g; ctx.beginPath(); ctx.arc(0,0,R0,0,6.283); ctx.fill();
      // horizon ring with CMB speckle
      ctx.globalCompositeOperation='lighter';
      ctx.beginPath(); ctx.arc(0,0,R0,0,6.283); ctx.strokeStyle='rgba(255,170,100,0.5)'; ctx.lineWidth=Math.max(1.2, Math.min(3, R0*0.004)); ctx.stroke();
      ctx.beginPath(); ctx.arc(0,0,R0*0.985,0,6.283); ctx.strokeStyle='rgba(120,160,255,0.28)'; ctx.lineWidth=Math.max(2, R0*0.014); ctx.stroke();
      ctx.beginPath(); ctx.arc(0,0,R0*1.025,0,6.283); ctx.strokeStyle='rgba(255,120,80,0.10)'; ctx.lineWidth=Math.max(3, R0*0.02); ctx.stroke();
      const n = 260; const rnd = U.rng(4242);
      for(let i=0;i<n;i++){
        const a = rnd()*6.283 + rt*0.003, rr = R0*(0.955 + rnd()*0.065);
        const col = rnd()<0.45 ? '#ffb060' : (rnd()<0.6 ? '#7298ff' : '#ff7b6b');
        const x = Math.cos(a)*rr, y=Math.sin(a)*rr; const s = 1.2 + rnd()*2.4;
        ctx.globalAlpha = 0.3 + 0.55*rnd();
        ctx.drawImage(R.glowSprite(col,0.8), x-s*2.2, y-s*2.2, s*4.4, s*4.4);
      }
      ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over'; ctx.restore();
    }
  }
};

/* -------------------- Orbits -------------------- */
R.drawOrbits = function(scene, rt){
  if(!scene.orbits) return;
  const cam=scene.camera, zoom=cam.zoom, cx=W/2, cy=H/2;
  const selected = scene.selectedId;
  // parents that have children with orbitR
  let parents = scene._orbitParents;
  if(!parents){ parents = new Map(); for(const b of scene.bodies){ if(b.orbitR && b.parentId){ let a=parents.get(b.parentId); if(!a){a=[];parents.set(b.parentId,a);} a.push(b); } } scene._orbitParents = parents; }
  for(const [pid, kids] of parents){
    const p = scene.bodyMap.get(pid); if(!p || p.dead) continue;
    const px = (p.x-cam.x)*zoom + cx, py = (p.y-cam.y)*zoom + cy;
    for(const b of kids){
      if(b.dead || !b.orbitR) continue;
      const a = b.orbitR, e = b.orbitE||0, bAxis = a*Math.sqrt(Math.max(0.01,1-e*e));
      const rx = a*zoom, ry=bAxis*zoom;
      if(rx < 4 || rx > 40000) continue;
      if(px + rx < -20 || px - rx > W+20 || py + Math.max(rx,ry) < -20 || py - Math.max(rx,ry) > H+20) continue;
      // if parent is far off-screen, skip (ellipse near parent only)
      if(px < -rx-10 || px > W+rx+10 || py < -rx-10 || py > H+rx+10) continue;
      const sel = selected === b.id || selected === p.id;
      const isComet = b.type==='comet', isDwarf = b.type==='dwarf_planet', isMoon = b.type==='moon';
      ctx.save();
      ctx.translate(px,py); ctx.rotate(b.orbitRot||0);
      ctx.beginPath(); ctx.ellipse(0,0,rx,ry,0,0,6.283);
      ctx.strokeStyle = sel ? 'rgba(160,220,255,0.62)' : (b.orbitColor || (isMoon ? 'rgba(185,205,235,0.24)' : 'rgba(135,175,235,0.22)'));
      ctx.lineWidth = sel ? 1.4 : (isMoon ? 0.7 : 0.9);
      if(isComet || isDwarf){ ctx.setLineDash([3,5]); }
      ctx.stroke(); ctx.restore();
    }
  }
};

/* -------------------- Stars -------------------- */
R.drawStar = function(scene, b, sx, sy, zoom, rt){
  const t = scene.elapsed;
  const actual = b.r*zoom;
  const eff = Math.max(actual, Math.min((b.glyph??b.r)*zoom, b.glyphCap??1e9));
  if(!(eff>0)) return;
  const compact = U.isCompact(b);
  // ---- point mode ----
  if(eff < 3.2 && actual < 3.2){
    if(compact){
      // compact objects & tiny remnants still show coloured halo
      const gr = Math.max(3.6, eff*4.5);
      R.glow(ctx, b.color, sx, sy, gr, 0.72, 0.85);
      ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=0.95; ctx.fillStyle='#f4fbff';
      const cr = Math.max(0.9, Math.min(2.2, eff*1.4+0.7)); ctx.beginPath(); ctx.arc(sx,sy,cr,0,6.283); ctx.fill(); ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over';
      return;
    }
    let pulse = 1;
    if(b.type==='variable' || Tvar(b)) pulse = 1 + 0.12*Math.sin(t*(b.type==='variable'?3.1:1.7) + b.spinPhase);
    const bright = {star_o:1.5,star_b:1.35,blue_supergiant:1.55,red_supergiant:1.5,red_giant:1.32,variable:1.35,star_a:1.12,star_f:1.06,star_g:1.03,star_k:0.95,star_m:0.86,protostar:1.0}[b.type] || 1;
    const gr = Math.max(2.4, Math.min(26, (b.glowR ? b.glowR*zoom*2.2 : Math.max(actual*2.4, 3.0*bright)))) * pulse;
    const tw = 0.88 + 0.12*Math.sin(t*2.1 + b.spinPhase);
    R.glow(ctx, b.color, sx, sy, gr, 0.68*tw, 0.9);
    // tiny core
    ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=0.96;
    ctx.fillStyle = U.mixHex(b.color,'#ffffff',0.72);
    const cr = Math.max(0.55, Math.min(2.4, gr*0.28)); ctx.beginPath(); ctx.arc(sx,sy,cr,0,6.283); ctx.fill();
    ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over';
    // variable marker ring
    if(b.type==='variable' && eff>1.4){ R.arc(ctx,sx,sy,Math.max(3.2,gr*0.55),0,6.283,U.rgba(b.color,0.5),0.8,0.55); }
    return;
  }
  const Rpx = eff;
  if(compact){
    R.drawCompact(scene, b, sx, sy, Rpx, rt, actual);
    return;
  }
  // ---- detailed star ----
  const isGiant = b.type==='red_giant' || b.type==='red_supergiant' || b.type==='protostar';
  const hot = {star_o:0.85,star_b:0.82,blue_supergiant:0.9,star_a:0.72,star_f:0.62,star_g:0.55,star_k:0.5,star_m:0.42,red_giant:0.36,red_supergiant:0.42,variable:0.58,protostar:0.38}[b.type] || 0.55;
  const c1 = b.color, c2 = U.mixHex(b.color,'#ffffff',0.78), cDeep = U.mixHex(b.color,'#611a05',0.42);
  let pulse = 1; if(b.variant==='variable' || b.type==='protostar') pulse = 1 + 0.045*Math.sin(t*3.0 + b.spinPhase);
  // outer corona
  R.glow(ctx, c1, sx, sy, Rpx*2.6*pulse, 0.26 + (b.type==='star_o'||b.type==='blue_supergiant'?0.1:0), 0.8);
  R.glow(ctx, c2, sx, sy, Rpx*1.45*pulse, 0.35, 0.9);
  const rr = Rpx*pulse;
  ctx.save(); ctx.translate(sx,sy); ctx.beginPath(); ctx.arc(0,0,rr,0,6.283); ctx.clip();
  // base photosphere
  let g = ctx.createRadialGradient(-rr*0.18,-rr*0.22,rr*0.05,0,0,rr*1.02);
  g.addColorStop(0, c2); g.addColorStop(0.45, c1); g.addColorStop(0.86, cDeep); g.addColorStop(1, U.mixHex(cDeep,'#000000',0.35));
  ctx.fillStyle=g; ctx.fillRect(-rr,-rr,rr*2,rr*2);
  // granules
  const rnd = U.rng(((b.seed||1)>>>0) ^ 0x9e3779b9);
  const n = Rpx>10 ? Math.min(46, Math.round(10 + Rpx*0.8)) : 9;
  for(let i=0;i<n;i++){
    const a = rnd()*6.283, d=Math.sqrt(rnd())*rr*0.92, br = rr*(0.09 + rnd()*0.17);
    const bright = rnd() < (isGiant?0.4:0.58);
    ctx.globalAlpha = bright ? 0.1+rnd()*0.12 : 0.08+rnd()*0.13;
    ctx.fillStyle = bright ? c2 : cDeep;
    ctx.beginPath(); ctx.ellipse(Math.cos(a)*d, Math.sin(a)*d, br, br*(0.55+rnd()*0.5), a, 0, 6.283); ctx.fill();
  }
  ctx.globalAlpha=1;
  // faculae / bright rim
  g = ctx.createRadialGradient(0,0,rr*0.72,0,0,rr);
  g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(0.78,U.rgba(c2,0.1)); g.addColorStop(1,U.rgba(c2,0.42));
  ctx.fillStyle=g; ctx.fillRect(-rr,-rr,rr*2,rr*2);
  ctx.restore();
  // limb ring
  ctx.beginPath(); ctx.arc(sx,sy,rr,0,6.283); ctx.strokeStyle=U.rgba(c2,0.42); ctx.lineWidth=Math.max(0.7, rr*0.035); ctx.stroke();
  // prominences
  if(Rpx > 13){
    ctx.globalCompositeOperation='lighter';
    const prnd = U.rng(((b.seed||1)+77)>>>0);
    const fl = 1 + 0.08*Math.sin(t*1.9 + b.spinPhase);
    for(let i=0;i<3;i++){
      const a = prnd()*6.283, span = 0.22+prnd()*0.2, lift = rr*(1.05+prnd()*0.12)*fl;
      ctx.beginPath(); ctx.ellipse(Math.cos(a)*rr*0.28, Math.sin(a)*rr*0.28, lift, lift, a, -span, span);
      ctx.strokeStyle=U.rgba(U.mixHex(c1,'#ff5b39',0.35), 0.28); ctx.lineWidth=Math.max(1.1, rr*0.055); ctx.stroke();
    }
    ctx.globalCompositeOperation='source-over';
  }
  // variable marked pulse ring
  if(b.type==='variable' && Rpx>6){ R.arc(ctx,sx,sy,rr*1.42,0,6.283,U.rgba(c1,0.3),1.1,0.4); }
};
function Tvar(b){ return b.type==='protostar'; }

/* -------------------- Compact objects (pulsars, magnetars, neutron stars, white dwarfs) -------------------- */
R.drawCompact = function(scene, b, sx, sy, Rpx, rt, actual){
  const t = scene.elapsed;
  const isWD = b.type==='white_dwarf';
  const isMag = b.type==='magnetar';
  const isPulsar = b.type==='pulsar';
  const isNS = b.type==='neutron_star';
  const col = isMag ? '#d9a6ff' : (isWD ? '#d6e7ff' : '#a8d8ff');
  const rr = Math.max(isWD?1.6:1.3, Rpx);
  if(isWD){
    R.glow(ctx, '#bfd8ff', sx, sy, rr*4.2, 0.46, 0.85);
    // diffraction spikes
    ctx.save(); ctx.globalCompositeOperation='lighter'; ctx.translate(sx,sy); ctx.rotate(0.3 + (b.spinPhase||0)*0.1);
    for(let i=0;i<2;i++){
      const len = rr*(i?4.6:2.8);
      const gr = ctx.createLinearGradient(-len,0,len,0); gr.addColorStop(0,'rgba(180,215,255,0)'); gr.addColorStop(0.5,'rgba(230,244,255,0.6)'); gr.addColorStop(1,'rgba(180,215,255,0)');
      ctx.fillStyle=gr; ctx.fillRect(-len,-Math.max(0.5,rr*0.06),len*2,Math.max(1,rr*0.12)); ctx.rotate(Math.PI/2);
    }
    ctx.restore(); ctx.globalCompositeOperation='source-over';
    const g=ctx.createRadialGradient(sx-rr*0.3,sy-rr*0.3,rr*0.05,sx,sy,rr);
    g.addColorStop(0,'#ffffff'); g.addColorStop(0.55,'#dcecff'); g.addColorStop(1,'#7da7e8');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(sx,sy,rr,0,6.283); ctx.fill();
    R.arc(ctx,sx,sy,rr*1.1,0,6.283,'rgba(210,235,255,0.55)',Math.max(0.8,rr*0.05),1);
    return;
  }
  // neutron star / pulsar / magnetar beams
  const ang = t*(isPulsar?2.4:isMag?1.1:0.45) + (b.spinPhase||0);
  const L = rr*(isPulsar?9:isMag?5.2:3.2), wdt = rr*(isPulsar?0.7:isMag?0.85:0.4);
  ctx.save(); ctx.translate(sx,sy);
  ctx.globalCompositeOperation='lighter';
  const beamCol = isMag ? '#c77dff' : '#7fc9ff';
  // swept ghost beams
  for(let k=1;k<=3;k++){
    const a2 = ang - k*0.16*(isPulsar?1:0.6);
    ctx.save(); ctx.rotate(a2);
    const g = ctx.createLinearGradient(rr*0.5,0,L,0); g.addColorStop(0, U.rgba(beamCol, 0.22-0.05*k)); g.addColorStop(0.6, U.rgba(beamCol,0.08)); g.addColorStop(1, U.rgba(beamCol,0));
    ctx.fillStyle=g; ctx.beginPath(); ctx.moveTo(rr*0.4,-wdt*0.15); ctx.lineTo(L,-wdt*(0.7+0.25*k)); ctx.lineTo(L,wdt*(0.7+0.25*k)); ctx.lineTo(rr*0.4,wdt*0.15); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  // main beams (two opposing cones)
  for(let side=0;side<2;side++){
    ctx.save(); ctx.rotate(ang + side*Math.PI);
    const g = ctx.createLinearGradient(rr*0.4,0,L,0);
    g.addColorStop(0, U.rgba(U.mixHex(beamCol,'#ffffff',0.6), 0.82)); g.addColorStop(0.25, U.rgba(beamCol,0.55)); g.addColorStop(0.7,U.rgba(beamCol,0.16)); g.addColorStop(1, U.rgba(beamCol,0));
    ctx.fillStyle=g; ctx.beginPath(); ctx.moveTo(rr*0.35,-wdt*0.16); ctx.lineTo(L,-wdt); ctx.lineTo(L,wdt); ctx.lineTo(rr*0.35,wdt*0.16); ctx.closePath(); ctx.fill();
    // bright spine
    const g2 = ctx.createLinearGradient(rr*0.4,0,L,0); g2.addColorStop(0,'rgba(255,255,255,0.75)'); g2.addColorStop(0.6,'rgba(200,235,255,0.2)'); g2.addColorStop(1,'rgba(200,235,255,0)');
    ctx.strokeStyle=g2; ctx.lineWidth=Math.max(0.8,rr*0.22); ctx.beginPath(); ctx.moveTo(rr*0.4,0); ctx.lineTo(L*0.92,0); ctx.stroke();
    ctx.restore();
  }
  if(isMag){
    // magnetic field loops
    for(let i=0;i<3;i++){
      const a0 = ang*0.4 + i*2.094; ctx.beginPath(); ctx.ellipse(Math.cos(a0)*rr*0.7, Math.sin(a0)*rr*0.7, rr*2.2, rr*0.85, a0, 0, 6.283);
      ctx.strokeStyle=U.rgba('#c77dff', 0.34); ctx.lineWidth=Math.max(0.8,rr*0.08); ctx.stroke();
    }
  }
  ctx.restore();
  R.glow(ctx, isMag?'#d9a6ff':'#9fd4ff', sx, sy, rr*4.4, 0.8, 0.9);
  // tiny neutron star core
  const g=ctx.createRadialGradient(sx-rr*0.25,sy-rr*0.25,rr*0.05,sx,sy,rr);
  g.addColorStop(0,'#ffffff'); g.addColorStop(0.6, isMag?'#efd2ff':'#d7efff'); g.addColorStop(1, isMag?'#8b52c9':'#4a8fe0');
  ctx.fillStyle=g; ctx.beginPath(); ctx.arc(sx,sy,rr,0,6.283); ctx.fill();
};

/* -------------------- Black holes & quasars -------------------- */
R.drawBlackHole = function(scene, b, sx, sy, zoom, rt){
  const t = scene.elapsed;
  const actual = b.r*zoom;
  const eff = Math.max(actual, Math.min((b.glyph??b.r)*zoom, b.glyphCap??1e9), 1.5);
  const rpx = Math.max(1.5, eff);
  const diskR = Math.max(rpx*2.55, 8.5);
  const isQ = b.type==='quasar';
  const isSmall = b.type==='stellar_bh' || b.type==='primordial_bh';
  const flare = b.flare||0;
  const tilt = -0.32 + Math.sin(t*0.07 + (b.spinPhase||0))*0.06;
  const colOuter = isSmall ? '#ff8c45' : (isQ ? '#ffb557' : '#ffb15c');
  const colMid = isQ ? '#ffd790' : '#ffd08f';
  const colHot = '#fff4e2';
  const alphaBase = b.dim ? 0.45 : 1;
  // jets first (behind)
  const jetPower = isQ ? 1 : (b.jets ?? (b.type==='smbh' ? 0.28 : 0));
  ctx.save(); ctx.translate(sx,sy); ctx.rotate(tilt + Math.PI/2 + 0.12*Math.sin((b.spinPhase||0)));
  ctx.globalCompositeOperation='lighter';
  if(jetPower > 0.01){
    const jl = diskR * (isQ? 3.3 : 1.7 + jetPower*1.6);
    for(let side=0; side<2; side++){
      ctx.save(); ctx.scale(1, side? -1:1);
      const g = ctx.createLinearGradient(0, rpx*0.2, 0, -jl);
      g.addColorStop(0, U.rgba('#e8f7ff', 0.6*jetPower*alphaBase)); g.addColorStop(0.25, U.rgba(isQ?'#8bdcff':'#ffb777', 0.36*jetPower*alphaBase)); g.addColorStop(0.7, U.rgba(isQ?'#6e7dff':'#ff8c5c', 0.14*jetPower*alphaBase)); g.addColorStop(1, U.rgba('#5a6fff',0));
      ctx.fillStyle=g; ctx.beginPath(); ctx.moveTo(-rpx*0.36, -rpx*0.3); ctx.quadraticCurveTo(-diskR*0.55, -jl*0.55, -diskR*(0.55+jetPower*0.3), -jl); ctx.lineTo(diskR*(0.55+jetPower*0.3), -jl); ctx.quadraticCurveTo(diskR*0.55, -jl*0.55, rpx*0.36, -rpx*0.3); ctx.closePath(); ctx.fill();
      // hot spine
      const gs = ctx.createLinearGradient(0,0,0,-jl); gs.addColorStop(0,'rgba(255,255,255,0.55)'); gs.addColorStop(0.5,U.rgba(isQ?'#bfeaff':'#ffd6a0',0.26)); gs.addColorStop(1,'rgba(160,200,255,0)');
      ctx.strokeStyle=gs; ctx.lineWidth=Math.max(0.8, rpx*0.2); ctx.beginPath(); ctx.moveTo(0,-rpx*0.3); ctx.lineTo(0,-jl*0.92); ctx.stroke();
      // knots
      if(isQ && jl>30){
        for(let k=0;k<3;k++){ const yy = -jl*(0.35+0.2*k + 0.03*Math.sin(t*2+k)); R.glow(ctx, '#9fe4ff', (k%2?-1:1)*diskR*0.18, yy, Math.max(2,diskR*0.15), 0.35, 0.9); }
      }
      ctx.restore();
    }
  }
  ctx.restore();
  // outer warm halo (restrained so galaxy cores never blow out)
  R.glow(ctx, colOuter, sx, sy, diskR*(2.1 + flare*0.7), (0.32 + flare*0.18)*alphaBase, 0.55);
  if(flare>0.02) R.glow(ctx, '#fff2dd', sx, sy, diskR*(1.2+flare*0.4), Math.min(0.5, flare*0.38), 0.8);
  // accretion disc (tilted ellipse)
  ctx.save(); ctx.translate(sx,sy); ctx.rotate(tilt); ctx.scale(1,0.4);
  ctx.globalCompositeOperation='lighter';
  // annulus fill
  let g = ctx.createRadialGradient(0,0,rpx*0.92,0,0,diskR);
  g.addColorStop(0,'rgba(255,244,225,0)'); g.addColorStop(0.13, U.rgba(colHot, (0.78+flare*0.15)*alphaBase)); g.addColorStop(0.3, U.rgba(colMid,0.82*alphaBase)); g.addColorStop(0.58, U.rgba(colOuter, 0.55*alphaBase)); g.addColorStop(0.84, U.rgba(isQ?'#a45cff':'#c2543d', 0.25*alphaBase)); g.addColorStop(1,'rgba(90,40,90,0)');
  ctx.fillStyle=g; ctx.beginPath(); ctx.arc(0,0,diskR,0,6.283); ctx.arc(0,0,rpx*0.985,0,6.283,true); ctx.fill('evenodd');
  // swirling arcs
  const nArcs = diskR>16 ? 7 : 4;
  const rr0=U.rng(((b.seed||7)>>>0) ^ 0x51a3);
  for(let i=0;i<nArcs;i++){
    const rad = rpx*(1.22 + (i/(nArcs-1))*1.22) * (0.96+rr0()*0.08);
    const a0 = rr0()*6.283 + t*(1.2 + (0.7/(i+1))) * (i%2?1:-1);
    const span = 0.55 + rr0()*0.9;
    const c = i===0 ? colHot : (i<3 ? colMid : (i<5 ? colOuter : '#d678ff'));
    ctx.beginPath(); ctx.arc(0,0,Math.max(1,rad),a0,a0+span);
    ctx.strokeStyle = c; ctx.globalAlpha = (0.5 - i*0.035)*alphaBase; ctx.lineWidth = Math.max(1, rpx*(0.12 + (i%3)*0.04)); ctx.stroke();
    ctx.beginPath(); ctx.arc(0,0,Math.max(1,rad*1.04),a0+0.35,a0+span+0.42);
    ctx.strokeStyle = c; ctx.globalAlpha = (0.24)*alphaBase; ctx.lineWidth = Math.max(0.8, rpx*0.12); ctx.stroke();
  }
  ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over';
  ctx.restore();
  // gravitational lensing ring (subtle luminous band behind BH)
  ctx.save(); ctx.translate(sx,sy);
  ctx.globalCompositeOperation='lighter';
  ctx.beginPath(); ctx.arc(0,0,rpx*1.36,0,6.283); ctx.strokeStyle=U.rgba(colOuter, 0.26*alphaBase); ctx.lineWidth=Math.max(1, rpx*0.16); ctx.stroke();
  ctx.beginPath(); ctx.arc(0,0,rpx*1.17,0,6.283); ctx.strokeStyle=U.rgba(colMid, 0.36*alphaBase); ctx.lineWidth=Math.max(0.8, rpx*0.07); ctx.stroke();
  // event horizon: pure black
  ctx.globalCompositeOperation='source-over';
  ctx.fillStyle = '#000000'; ctx.beginPath(); ctx.arc(0,0,rpx,0,6.283); ctx.fill();
  // photon ring
  ctx.globalCompositeOperation='lighter';
  ctx.beginPath(); ctx.arc(0,0,rpx*1.015,0,6.283); ctx.strokeStyle=U.rgba(colHot, 0.92*alphaBase); ctx.lineWidth=Math.max(1, rpx*0.075); ctx.stroke();
  ctx.beginPath(); ctx.arc(0,0,rpx*1.08, Math.PI*0.1, Math.PI*0.9); ctx.strokeStyle=U.rgba(colMid,0.7*alphaBase); ctx.lineWidth=Math.max(1.2, rpx*0.1); ctx.stroke();
  // front lip of disc crossing lower part
  if(rpx>2.2){
    ctx.save(); ctx.rotate(tilt); ctx.scale(1,0.4);
    ctx.beginPath(); ctx.arc(0,0,rpx*1.36, 0.12, Math.PI-0.12);
    ctx.strokeStyle=U.rgba(colMid, 0.82*alphaBase); ctx.lineWidth=Math.max(1.2, rpx*0.2); ctx.lineCap='round'; ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
  ctx.globalCompositeOperation='source-over';
};

/* -------------------- Galaxy nodes (for Observable Universe / builders) -------------------- */
R.drawGalaxyNode = function(scene, b, sx, sy, zoom, rt){
  const t = scene.elapsed;
  const actual = b.r*zoom;
  const rpx = Math.max(2.1, actual);
  const gt = b.gtype || T_gtype(b.type);
  const rot = (b.spinPhase||0) + t*0.035*(b.dir||1);
  const flat = b.flat ?? (0.45 + ((b.seed||0)%100)/240);
  const col = b.color || '#c9d6ff', warm = b.color2 || '#ffd9a3';
  // halo
  R.glow(ctx, warm, sx, sy, rpx*3.6, 0.3, 0.55);
  if(gt==='elliptical' || gt==='dwarf' || gt==='lenticular'){
    ctx.save(); ctx.translate(sx,sy); ctx.rotate(rot*0.4); ctx.scale(gt==='dwarf'?0.9:1.25, 0.72);
    R.glow(ctx, gt==='dwarf'?col:warm, 0, 0, rpx*2.6, 0.72, 0.65);
    R.glow(ctx, '#fff5e0', 0, 0, rpx*1.1, 0.75, 0.8);
    ctx.restore();
    if(rpx>8){
      const rnd=U.rng((b.seed||5)>>>0);
      for(let i=0;i<24;i++){ const a=rnd()*6.283, d=Math.pow(rnd(),0.7)*rpx*1.7; ctx.globalAlpha=0.25+rnd()*0.45; ctx.fillStyle=rnd()<0.5?warm:'#fff3de'; ctx.fillRect(sx+Math.cos(a)*d*1.2-0.6, sy+Math.sin(a)*d*0.72-0.6, 1.1, 1.1); }
      ctx.globalAlpha=1;
    }
    return;
  }
  ctx.save(); ctx.translate(sx,sy); ctx.rotate(rot); ctx.scale(1, flat);
  ctx.globalCompositeOperation='lighter';
  if(gt==='irregular'){
    const rnd=U.rng((b.seed||9)>>>0);
    for(let i=0;i<5;i++){
      const a=rnd()*6.283, d=rnd()*rpx*1.1; R.glow(ctx, i%2?col:'#ff9bd4', Math.cos(a)*d, Math.sin(a)*d, rpx*(0.8+rnd()*0.7), 0.42, 0.7);
    }
    R.glow(ctx, warm, 0,0,rpx*0.9,0.6,0.7);
  } else {
    const arms = gt==='barred' ? 2 : (gt==='spiral' ? (b.arms||2) : 0);
    if(gt==='spiral' || gt==='barred'){
      // soft disc
      R.glow(ctx, col, 0, 0, rpx*2.4, 0.22, 0.5);
      // arms
      for(let k=0;k<arms;k++){
        const phase = k*Math.PI;
        for(let pass=0; pass<2; pass++){
          ctx.beginPath();
          for(let i=0;i<=16;i++){
            const u=i/16; const a=phase + u*2.45 + (gt==='spiral'&&arms>2?0:0); const rad=rpx*(0.22 + u*0.86) * (pass?1:0.86);
            const px=Math.cos(a)*rad, py=Math.sin(a)*rad*(pass?0.92:0.8);
            if(i===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
          }
          ctx.strokeStyle = pass? U.rgba(U.mixHex(col,'#ffffff',0.5), 0.62) : U.rgba(col, 0.5);
          ctx.lineWidth = Math.max(0.85, rpx*(pass?0.16:0.28)); ctx.lineCap='round'; ctx.stroke();
        }
        // star-forming knots
        const rnd=U.rng((((b.seed||3)>>>0)+k*131)>>>0);
        for(let j=0;j<3;j++){ const a=phase+0.5+rnd()*1.6, rad=rpx*(0.4+rnd()*0.65); R.glow(ctx, j%2?'#ff8ccf':'#cfe3ff', Math.cos(a)*rad, Math.sin(a)*rad*0.85, Math.max(1.6,rpx*0.2), 0.5, 0.9); }
      }
      if(gt==='barred'){
        ctx.strokeStyle=U.rgba(warm,0.85); ctx.lineWidth=Math.max(1.1,rpx*0.3); ctx.lineCap='round'; ctx.beginPath(); ctx.moveTo(-rpx*0.42,0); ctx.lineTo(rpx*0.42,0); ctx.stroke();
      } else if(gt==='spiral' && (b.arms||2)===4){
        for(let k=0;k<2;k++){ ctx.beginPath(); for(let i=0;i<=10;i++){ const u=i/10; const a=k*Math.PI+Math.PI+u*2.1; const rad=rpx*(0.2+u*0.75); const px=Math.cos(a)*rad, py=Math.sin(a)*rad; if(i===0)ctx.moveTo(px,py); else ctx.lineTo(px,py);} ctx.strokeStyle=U.rgba(col,0.48); ctx.lineWidth=Math.max(0.8,rpx*0.22); ctx.stroke(); }
      }
      // bulge
      R.glow(ctx, warm, 0,0,rpx*0.98, 0.85, 0.75);
      R.glow(ctx, '#fff1d6', 0,0,rpx*0.42, 0.85, 0.85);
    } else if(gt==='lenticular'){
      R.glow(ctx, warm, 0,0,rpx*2.2,0.55,0.55); R.glow(ctx,'#fff1d8',0,0,rpx*0.95,0.85,0.8);
    }
  }
  ctx.restore();
  if(rpx > 12){
    // resolved star specks
    const rnd=U.rng((b.seed||11)>>>0);
    ctx.globalCompositeOperation='lighter';
    for(let i=0;i<28;i++){
      const a=rnd()*6.283, d=Math.pow(rnd(),0.65)*rpx*1.8; const x=sx+Math.cos(a)*d, y=sy+Math.sin(a)*d*0.55;
      ctx.globalAlpha=0.25+rnd()*0.5; ctx.fillStyle=rnd()<0.3?'#ffd7df':'#e4efff'; ctx.beginPath(); ctx.arc(x,y,0.6+rnd()*0.9,0,6.283); ctx.fill();
    }
    ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over';
  }
};
function T_gtype(type){
  return {gal_spiral:'spiral',gal_barred:'barred',gal_elliptical:'elliptical',gal_lenticular:'lenticular',gal_irregular:'irregular',gal_dwarf_node:'dwarf'}[type] || 'spiral';
}

/* -------------------- Nebulas, gas clouds, remnants -------------------- */
R.drawNebula = function(scene, b, sx, sy, zoom, rt){
  const t = scene.elapsed;
  const Rpx = Math.max(1.5, b.visualR*zoom);
  // cull large extents
  const margin = Math.min(Rpx*1.35, 3000);
  if(sx < -margin || sx > W+margin || sy < -margin || sy > H+margin) return;
  const type = b.type, kind = b.kind || T[b.type]?.kind || 'emission';
  const seed = (b.seed||13)>>>0;
  const rnd = U.rng(seed);
  let alpha = 1;
  if(b.type==='snr' && b.life>0) alpha = U.clamp(1 - (b.age/b.life), 0, 1) * 0.92;
  else if(b.fadeAlpha!==undefined) alpha = b.fadeAlpha;
  alpha *= (b.alpha||1);
  if(alpha<=0.01) return;
  if(Rpx < 2.5){
    R.glow(ctx, b.color, sx, sy, 5, 0.5*alpha, 0.6); return;
  }
  const isDark = type==='dark_nebula' || kind==='dark';
  if(isDark){
    ctx.save(); ctx.translate(sx,sy); ctx.rotate(b.spinPhase||seed*0.001);
    // faint dusty rim first
    for(let i=0;i<5;i++){
      const a=rnd()*6.283, d=rnd()*Rpx*0.42, rr=Rpx*(0.3+rnd()*0.28);
      R.dust(ctx, i%2?'#2a1810':'#0a070c', Math.cos(a)*d, Math.sin(a)*d, rr, 0.72*alpha);
    }
    R.dust(ctx, '#040307', 0,0,Rpx*0.58, 0.9*alpha);
    // silhouetted stars at edges
    ctx.globalCompositeOperation='lighter'; ctx.globalAlpha=0.5*alpha;
    for(let i=0;i<9;i++){ const a=rnd()*6.283, d=Rpx*(0.3+rnd()*0.42); ctx.fillStyle='#ffe6c7'; ctx.beginPath(); ctx.arc(Math.cos(a)*d, Math.sin(a)*d, 0.7+rnd()*0.8,0,6.283); ctx.fill(); }
    ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over'; ctx.restore();
    return;
  }
  ctx.save(); ctx.translate(sx,sy); ctx.rotate((b.spinPhase||0)*0.25 + t*0.004*(b.dir||1));
  ctx.globalCompositeOperation='lighter';
  const c1=b.color, c2=b.color2||b.color;
  if(type==='planetary_nebula'){
    // ring shell + inner bubble + central ember
    for(let ring=0; ring<2; ring++){
      const rr = Rpx*(ring?0.86:0.68);
      const n = 22;
      for(let i=0;i<n;i++){
        const a = (i/n)*6.283 + (ring?0.08:0);
        const rr2 = rr*(0.92 + 0.16*Math.sin(a*3 + seed%7 + (b.age||0)*0.2));
        const col = ring ? (i%3===0?c2:c1) : (i%2?c1:c2);
        R.glow(ctx, col, Math.cos(a)*rr2, Math.sin(a)*rr2*0.92, Rpx*(0.23+0.06*Math.sin(i*2.3+ring)), (ring?0.3:0.42)*alpha, 0.75);
      }
    }
    R.glow(ctx, c1, 0,0,Rpx*0.55, 0.32*alpha, 0.5);
    R.glow(ctx, c2, Rpx*0.1, -Rpx*0.08, Rpx*0.4, 0.3*alpha, 0.6);
    // central star
    R.glow(ctx, '#e8f3ff', 0,0, Math.max(4,Rpx*0.13), 0.9*alpha, 0.9);
    ctx.fillStyle='rgba(255,255,255,0.95)'; ctx.beginPath(); ctx.arc(0,0,Math.max(1,Rpx*0.03),0,6.283); ctx.fill();
  } else if(type==='snr'){
    // expanding shock shell with turbulent filaments
    for(let i=0;i<18;i++){
      const a0=i/18*6.283 + rnd()*0.3, span=0.3+rnd()*0.68, rr=Rpx*(0.72+rnd()*0.26);
      ctx.beginPath(); ctx.ellipse(0,0,rr,rr*0.94,0,a0,a0+span);
      const col = i%3===0 ? c2 : (i%4===0 ? '#8fe1ff' : c1);
      ctx.strokeStyle=U.rgba(col, (0.34+rnd()*0.26)*alpha); ctx.lineWidth=Math.max(1, Rpx*(0.016+rnd()*0.03)); ctx.lineCap='round'; ctx.stroke();
    }
    for(let i=0;i<10;i++){ const a=rnd()*6.283, d=Rpx*(0.35+rnd()*0.5); R.glow(ctx, i%2?c1:c2, Math.cos(a)*d, Math.sin(a)*d, Rpx*(0.2+rnd()*0.2), 0.22*alpha, 0.7); }
    R.glow(ctx, '#ffd7ae', 0,0,Rpx*0.28, 0.25*alpha, 0.8);
  } else if(type==='gas_cloud'){
    // cold turbulent cloud with contracting core
    const prog = U.clamp(1 - (b.collapse ?? 38)/38, 0, 1);
    for(let i=0;i<11;i++){
      const a=rnd()*6.283, d=rnd()*Rpx*0.55, rr=Rpx*(0.3+rnd()*0.32);
      R.glow(ctx, i%3===0?c2:(i%3===1?c1:'#4d8dff'), Math.cos(a)*d, Math.sin(a)*d, rr, (0.15+rnd()*0.1)*alpha, 0.55);
    }
    // bright contracting core
    const cr = Rpx*(0.32 - 0.2*prog);
    R.glow(ctx, '#ffd2ec', 0,0,cr*2.2, (0.28+0.4*prog)*alpha, 0.75);
    R.glow(ctx, '#ffffff', 0,0,cr*0.8, (0.3+0.5*prog)*alpha, 0.9);
    // infall streaks
    ctx.strokeStyle=U.rgba(c2, 0.25*alpha); ctx.lineWidth=Math.max(0.8,Rpx*0.01);
    for(let i=0;i<6;i++){ const a=rnd()*6.283, r1=Rpx*(0.15+0.1*rnd()), r2=Rpx*(0.5+0.25*rnd()); ctx.beginPath(); ctx.moveTo(Math.cos(a)*r2, Math.sin(a)*r2); ctx.lineTo(Math.cos(a+0.2)*r1, Math.sin(a+0.2)*r1); ctx.stroke(); }
  } else if(type==='reflection_nebula'){
    for(let i=0;i<9;i++){
      const a=rnd()*6.283, d=rnd()*Rpx*0.5, rr=Rpx*(0.3+rnd()*0.34);
      R.glow(ctx, i%3===0?'#c8ddff':c1, Math.cos(a)*d, Math.sin(a)*d, rr, (0.14+rnd()*0.12)*alpha, 0.55);
    }
    // illuminating star
    R.glow(ctx, '#e8f1ff', -Rpx*0.16, -Rpx*0.12, Math.max(6,Rpx*0.22), 0.75*alpha, 0.9);
  } else {
    // emission (or collapsed nursery)
    const n = 12;
    for(let i=0;i<n;i++){
      const a=rnd()*6.283, d=Math.pow(rnd(),0.7)*Rpx*0.55, rr=Rpx*(0.26+rnd()*0.34);
      const col = i%4===0 ? '#ffb0dd' : (i%4===1 ? c1 : (i%4===2 ? '#a44bff' : '#ff6b9e'));
      R.glow(ctx, col, Math.cos(a)*d, Math.sin(a)*d, rr, (0.13+rnd()*0.13)*alpha, 0.55);
    }
    R.glow(ctx, '#ffd0e6', 0,0,Rpx*0.3, 0.24*alpha, 0.7);
    // dark dust rifts
    ctx.globalCompositeOperation='source-over';
    for(let i=0;i<4;i++){ const a=rnd()*6.283, d=rnd()*Rpx*0.35; R.dust(ctx, '#150a16', Math.cos(a)*d, Math.sin(a)*d, Rpx*(0.14+rnd()*0.16), 0.5*alpha); }
    ctx.globalCompositeOperation='lighter';
    // hot young stars in the cloud
    for(let i=0;i<Math.min(10, Math.round(3+Rpx*0.03));i++){ const a=rnd()*6.283, d=rnd()*Rpx*0.42; R.glow(ctx, '#cfe7ff', Math.cos(a)*d, Math.sin(a)*d, 4, 0.7*alpha, 0.95); }
  }
  ctx.restore();
  ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over';
};

/* -------------------- Decor: dust & haze -------------------- */
R.drawHaze = function(scene, b, sx, sy, zoom, rt){
  const t = scene.elapsed;
  const r = Math.max(6, b.visualR*zoom);
  const alpha = (b.decorAlpha ?? 0.22) * (0.88 + 0.12*Math.sin(t*0.3 + (b.spinPhase||0)));
  if(b.variant==='dust') return;
  const col = b.variant==='pink' ? '#ff6fb8' : b.variant==='blue' ? '#5b9aff' : b.variant==='violet' ? '#9d6bff' : '#ff9f6b';
  R.glow(ctx, col, sx, sy, r, alpha, 0.6);
  if(b.variant==='pink'){ R.glow(ctx, '#ffd1e8', sx-r*0.15, sy-r*0.1, r*0.28, alpha*0.9, 0.8); }
};
R.drawDust = function(scene, b, sx, sy, zoom, rt){
  const r = b.visualR*zoom;
  if(r < 1) return;
  // cull huge
  if(sx < -r || sx > W+r || sy < -r || sy > H+r) return;
  R.dust(ctx, b.color || '#07060a', sx, sy, r, (b.decorAlpha ?? 0.42));
};

/* -------------------- FX -------------------- */
R.drawFx = function(scene, rt){
  const cam=scene.camera, zoom=cam.zoom;
  ctx.save(); ctx.globalCompositeOperation='lighter';
  for(const f of scene.fx){
    const sx = (f.x - cam.x)*zoom + W/2, sy = (f.y - cam.y)*zoom + H/2;
    const k = 1 - f.life/f.maxLife; if(k<=0) continue;
    if(f.kind==='ring'){
      const rx = f.r*zoom; if(rx<1) continue;
      ctx.beginPath(); if(f.layer){ ctx.ellipse(sx,sy,rx,rx*0.94,0,0,6.283); } else ctx.arc(sx,sy,rx,0,6.283);
      ctx.strokeStyle=f.color; ctx.globalAlpha=Math.max(0, f.alpha*k*k); ctx.lineWidth=Math.max(0.8, f.width*k); ctx.stroke();
    } else {
      const rx = f.x*zoom + W/2 - cam.x*zoom, ry = f.y*zoom + H/2 - cam.y*zoom;
      // layer particles are positioned relative to layer parent; f.x/f.y in parent coords
      const px = f.layer ? sx : rx, py = f.layer ? sy : ry;
      const rr = Math.max(0.7, f.size*Math.min(2.2, 0.5+zoom*0.15) * (0.4+k));
      R.glow(ctx, f.color, px, py, rr*2.2, Math.min(1, k*1.5)*0.8, 0.95);
    }
  }
  ctx.restore(); ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over';
};

window.U = U;
})();
