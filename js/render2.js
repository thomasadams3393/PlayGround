/* Universe Physics Simulator — renderer part 2: planets, comets, labels, picking, main render */
(function(){
'use strict';
const U = window.U, R = U.R;
const orbCache = new Map();
function orbSprite(b){
  const key = 'orb|'+b.kind+'|'+b.type+'|'+b.color+'|'+b.color2+'|'+(b.ring?1:0)+'|'+((b.seed||0)%5);
  let c = orbCache.get(key); if(c) return c;
  const S=72, cv=document.createElement('canvas'); cv.width=S; cv.height=S; c=cv.getContext('2d');
  const cx=36, cy=36, r=31;
  // atmosphere halo
  const atmo = atmoColor(b.kind);
  if(atmo){ const g=c.createRadialGradient(cx,cy,r*0.8,cx,cy,r*1.28); g.addColorStop(0,U.rgba(atmo,0)); g.addColorStop(0.55,U.rgba(atmo,0.32)); g.addColorStop(1,U.rgba(atmo,0)); c.fillStyle=g; c.fillRect(0,0,S,S); }
  if(b.ring){
    c.save(); c.translate(cx,cy); c.rotate(-0.3); c.strokeStyle='rgba(235,212,170,0.8)'; c.lineWidth=3.2; c.beginPath(); c.ellipse(0,0,r*1.55,r*1.55*0.34,0,Math.PI,Math.PI*2); c.stroke(); c.lineWidth=1.6; c.strokeStyle='rgba(255,238,205,0.55)'; c.beginPath(); c.ellipse(0,0,r*1.72,r*1.72*0.34,0,Math.PI,Math.PI*2); c.stroke(); c.restore();
  }
  // sphere base lit from upper-left
  const g = c.createRadialGradient(cx-r*0.36, cy-r*0.4, r*0.08, cx, cy, r*1.02);
  g.addColorStop(0, U.mixHex(b.color,'#ffffff',0.5)); g.addColorStop(0.42, b.color); g.addColorStop(0.82, U.mixHex(b.color2||b.color,'#05060f',0.48)); g.addColorStop(1, '#04050b');
  c.beginPath(); c.arc(cx,cy,r,0,6.283); c.fillStyle=g; c.fill();
  // pattern
  const rnd = U.rng(((b.seed||3)>>>0) ^ 0xb5297a4d);
  c.save(); c.beginPath(); c.arc(cx,cy,r,0,6.283); c.clip();
  const k=b.kind;
  if(k==='gas' || k==='icegiant'){
    for(let i=0;i<7;i++){
      const y=cy-r+ (i+0.5)*r*2/7 + (rnd()-0.5)*3;
      c.globalAlpha=0.36+rnd()*0.25; c.fillStyle = i%2 ? U.mixHex(b.color2||b.color,'#ffffff',0.28) : U.mixHex(b.color,'#3a1d0f',0.28);
      c.beginPath(); c.ellipse(cx, y, r*1.15, r*(0.08+rnd()*0.09), 0,0,6.283); c.fill();
    }
    c.globalAlpha=0.7; c.fillStyle=U.mixHex(b.color2||b.color,'#8a3a22',0.35); c.beginPath(); c.ellipse(cx-r*0.25, cy+r*0.16, r*0.24, r*0.13, 0.1,0,6.283); c.fill();
  } else if(k==='ocean' || k==='jungle' || k==='super_earth'){
    c.globalAlpha=0.85; c.fillStyle = k==='jungle' ? '#2d8a50' : (k==='super_earth' ? '#6d9d6b' : '#58a65a');
    for(let i=0;i<4;i++){ const a=rnd()*6.283, d=rnd()*r*0.6; c.beginPath(); c.ellipse(cx-r*0.15+Math.cos(a)*d, cy-r*0.1+Math.sin(a)*d, r*(0.17+rnd()*0.15), r*(0.1+rnd()*0.12), rnd()*3,0,6.283); c.fill(); }
    c.globalAlpha=0.38; c.fillStyle='#ffffff'; c.beginPath(); c.ellipse(cx-r*0.25,cy-r*0.22,r*0.42,r*0.11,-0.25,0,6.283); c.fill(); c.beginPath(); c.ellipse(cx+r*0.2,cy+r*0.3,r*0.36,r*0.08,0.15,0,6.283); c.fill();
  } else if(k==='lava'){
    c.globalCompositeOperation='lighter'; for(let i=0;i<7;i++){ const a=rnd()*6.283, d=rnd()*r*0.65; c.fillStyle='rgba(255,120,45,0.75)'; c.beginPath(); c.ellipse(cx+Math.cos(a)*d, cy+Math.sin(a)*d, r*(0.07+rnd()*0.1), r*(0.04+rnd()*0.06), a,0,6.283); c.fill(); }
  } else if(k==='ice'){
    c.globalAlpha=0.5; c.fillStyle='#ffffff'; c.beginPath(); c.ellipse(cx-r*0.2,cy-r*0.36,r*0.48,r*0.16,-0.2,0,6.283); c.fill(); c.beginPath(); c.ellipse(cx+r*0.15,cy+r*0.4,r*0.45,r*0.13,0.2,0,6.283); c.fill();
  } else if(k==='desert'){
    c.globalAlpha=0.4; c.fillStyle='#8a4d22'; c.beginPath(); c.ellipse(cx,cy-r*0.1,r*1.1,r*0.12,0.1,0,6.283); c.fill(); c.beginPath(); c.ellipse(cx+r*0.1,cy+r*0.26,r*0.9,r*0.1,-0.08,0,6.283); c.fill();
  } else {
    c.globalAlpha=0.45; c.fillStyle=U.mixHex(b.color,'#3b2e25',0.4);
    for(let i=0;i<4;i++){ const a=rnd()*6.283,d=rnd()*r*0.6; c.beginPath(); c.arc(cx+Math.cos(a)*d,cy+Math.sin(a)*d,r*(0.1+rnd()*0.13),0,6.283); c.fill(); }
  }
  // night shading lower-right
  const sh=c.createLinearGradient(cx-r*0.6,cy-r*0.6,cx+r*0.9,cy+r*0.9); sh.addColorStop(0,'rgba(0,0,0,0)'); sh.addColorStop(0.55,'rgba(0,0,10,0.18)'); sh.addColorStop(1,'rgba(0,0,8,0.86)'); c.globalAlpha=1; c.fillStyle=sh; c.fillRect(0,0,S,S);
  c.restore();
  if(b.ring){
    c.save(); c.translate(cx,cy); c.rotate(-0.3); c.strokeStyle='rgba(240,220,180,0.85)'; c.lineWidth=3.2; c.beginPath(); c.ellipse(0,0,r*1.55,r*1.55*0.34,0,0,Math.PI); c.stroke(); c.restore();
  }
  orbCache.set(key,cv); return cv;
}
function atmoColor(kind){
  return {ocean:'#6cb8ff', jungle:'#6fe0c0', super_earth:'#74b7ff', gas:'#ffd7a0', icegiant:'#7ccfff', ice:'#c6e9ff', lava:'#ff7a42', desert:'#ffb377', ringed_giant:'#ffd8a8'}[kind] || null;
}
function findLightRoot(scene,b){
  const root = U.rootOf(scene,b);
  if(root && root!==b && (root.cat==='stars'||root.cat==='special'||root.type==='star_o'||root.type==='star_b'||U.isBH(root))) return root;
  // root itself is a star?
  if(b.cat==='planets' || b.cat==='small'){
    let best=null, bd=Infinity;
    for(const o of scene.bodies){
      if(o.dead || o===b || !(o.cat==='stars' || o.cat==='special' || o.type.startsWith('star_'))) continue;
      if(o.parentId) continue;
      const d=Math.hypot(o.x-b.x,o.y-b.y); if(d<bd){bd=d;best=o;}
    }
    return best;
  }
  return root;
}

R.drawPlanetOrMarker = function(scene,b,sx,sy,zoom,rt){
  const actual=b.r*zoom;
  const eff=Math.max(actual, Math.min((b.glyph??b.r)*zoom, b.glyphCap??1e9));
  if(eff<=0) return;
  if(actual < 3.0 && actual < eff){ R.drawPlanetMarker(scene,b,sx,sy,eff,zoom,rt); return; }
  if(actual < 3.0){ R.drawPlanetMarker(scene,b,sx,sy,eff,zoom,rt); return; }
  R.drawPlanetDetailed(scene,b,sx,sy,actual,zoom,rt);
};
R.drawPlanetMarker = function(scene,b,sx,sy,eff,zoom,rt){
  const r=Math.max(0.55, eff);
  const atmo=atmoColor(b.kind);
  // if large-ish marker, draw actual mini orb
  if(r >= 1.6){
    const cv=orbSprite(b);
    // soft glow for visibility
    R.glow(R.ctx, atmo||b.color, sx,sy, r*2.6, 0.24, 0.5);
    const d = r*2.25;
    R.ctx.drawImage(cv, sx-d, sy-d, d*2, d*2);
  } else {
    R.glow(R.ctx, atmo||b.color, sx,sy, Math.max(2.2,r*3.6), 0.42, 0.75);
    R.ctx.globalCompositeOperation='lighter'; R.ctx.globalAlpha=0.95; R.ctx.fillStyle=U.mixHex(b.color,'#ffffff',0.3);
    R.ctx.beginPath(); R.ctx.arc(sx,sy,Math.max(0.7,r*1.05),0,6.283); R.ctx.fill(); R.ctx.globalAlpha=1; R.ctx.globalCompositeOperation='source-over';
  }
};

R.drawPlanetDetailed = function(scene,b,sx,sy,Rpx,zoom,rt){
  const c=R.ctx, t=scene.elapsed;
  const Ls = findLightRoot(scene,b);
  let lx=-0.55, ly=-0.75;
  if(Ls){ const dx=Ls.x-b.x, dy=Ls.y-b.y; const d=Math.hypot(dx,dy); if(d>1e-14){ lx=dx/d; ly=dy/d; } }
  const kind=b.kind||'rocky';
  const atmo=atmoColor(kind);
  // atmosphere halo
  if(atmo){ R.glow(c, atmo, sx,sy, Rpx*1.55, Rpx>14?0.3:0.2, 0.55); }
  // rings: back half
  const tilt = -0.3 + (b.ringTilt||0);
  const ringCol=b.ringColor || '#e8d4ac';
  if(b.ring && Rpx>5){
    c.save(); c.translate(sx,sy); c.rotate(tilt);
    const bands=[[1.42,0.12,0.35],[1.62,0.2,0.65],[1.82,0.08,0.3],[2.02,0.22,0.72],[2.26,0.14,0.48],[2.46,0.07,0.25]];
    for(const [rr,w,a] of bands){
      c.beginPath(); c.ellipse(0,0,Rpx*rr,Rpx*rr*0.34,0,Math.PI,Math.PI*2);
      c.strokeStyle=ringCol; c.globalAlpha=a; c.lineWidth=Math.max(0.7,Rpx*0.085*w/0.2*0.55); c.stroke();
    }
    c.globalAlpha=1; c.restore();
  }
  c.save(); c.translate(sx,sy);
  // clip sphere
  c.beginPath(); c.arc(0,0,Rpx,0,6.283); c.clip();
  // base sphere lighting
  const g=c.createRadialGradient(lx*Rpx*0.42, ly*Rpx*0.42, Rpx*0.05, 0,0,Rpx*1.04);
  g.addColorStop(0, U.mixHex(b.color,'#ffffff',0.48)); g.addColorStop(0.42,b.color); g.addColorStop(0.82,U.mixHex(b.color2||b.color,'#080a14',0.35)); g.addColorStop(1,U.mixHex(b.color2||b.color,'#02030a',0.78));
  c.fillStyle=g; c.fillRect(-Rpx,-Rpx,Rpx*2,Rpx*2);
  const rnd=U.rng(((b.seed||17)>>>0) ^ 0x51ed270b);
  const fine = Rpx>=9;
  // ---- surface patterns ----
  if(kind==='gas' || kind==='icegiant' || kind==='gas_giant'){
    const icy = kind==='icegiant';
    const n = icy?9:11;
    for(let i=0;i<n;i++){
      const u = (i+0.5)/n; const y = (u*2-1)*Rpx;
      const hh = Rpx*(0.055 + rnd()*0.07)*(icy?1.1:1);
      const cA = i%3===0 ? U.mixHex(b.color,'#ffffff',0.34) : i%3===1 ? U.mixHex(b.color2||b.color,'#2d170d',0.3) : U.mixHex(b.color,b.color2||b.color,0.55+rnd()*0.3);
      c.globalAlpha = (icy?0.32:0.46) + rnd()*0.24; c.fillStyle = cA;
      const bend = Math.sin(u*5.2 + (b.seed%11))*Rpx*0.06;
      c.beginPath(); c.ellipse(bend, y, Rpx*1.25, hh, 0,0,6.283); c.fill();
    }
    c.globalAlpha=1;
    if(fine && !icy){
      // storm oval
      const sy0 = Rpx*(0.12 + rnd()*0.1), sx0 = -Rpx*(0.22+rnd()*0.12);
      const sg=c.createRadialGradient(sx0-Rpx*0.05,sy0-Rpx*0.03,0,sx0,sy0,Rpx*0.3); sg.addColorStop(0,U.rgba('#ffd3a8',0.9)); sg.addColorStop(0.45,U.rgba('#d9673f',0.75)); sg.addColorStop(1,'rgba(160,70,40,0)');
      c.fillStyle=sg; c.beginPath(); c.ellipse(sx0,sy0,Rpx*0.3,Rpx*0.16,0.1,0,6.283); c.fill();
      // white ovals
      for(let i=0;i<3;i++){ c.globalAlpha=0.35+rnd()*0.3; c.fillStyle='#fff5df'; c.beginPath(); c.ellipse((rnd()-0.5)*Rpx*1.1, (rnd()-0.5)*Rpx*1.2, Rpx*(0.06+rnd()*0.08), Rpx*0.035, 0,0,6.283); c.fill(); }
    } else if(icy && fine){
      for(let i=0;i<2;i++){ c.globalAlpha=0.3; c.fillStyle='#e9f8ff'; c.beginPath(); c.ellipse((rnd()-0.5)*Rpx, (rnd()-0.5)*Rpx*1.2, Rpx*0.2, Rpx*0.05, 0,0,6.283); c.fill(); }
    }
    c.globalAlpha=1;
  } else if(kind==='lava'){
    c.fillStyle='#241512'; c.globalAlpha=0.5; c.fillRect(-Rpx,-Rpx,Rpx*2,Rpx*2); c.globalAlpha=1;
    c.globalCompositeOperation='lighter';
    const nc = fine?16:8;
    for(let i=0;i<nc;i++){
      const a=rnd()*6.283, d=Math.sqrt(rnd())*Rpx*0.85;
      const bx=Math.cos(a)*d, by=Math.sin(a)*d;
      c.fillStyle = rnd()<0.4 ? '#ffd47a' : '#ff6a27';
      c.globalAlpha = 0.55 + rnd()*0.4;
      c.beginPath(); c.ellipse(bx,by,Rpx*(0.04+rnd()*0.13),Rpx*(0.025+rnd()*0.06),rnd()*3,0,6.283); c.fill();
      if(fine && i%3===0){
        c.strokeStyle='#ff8a3a'; c.lineWidth=Math.max(1,Rpx*0.018); c.globalAlpha=0.7;
        c.beginPath(); c.moveTo(bx,by); c.quadraticCurveTo(bx+Rpx*(rnd()-0.5)*0.5, by+Rpx*(rnd()-0.5)*0.5, bx+Rpx*(rnd()-0.5)*0.85, by+Rpx*(rnd()-0.5)*0.85); c.stroke();
      }
    }
    c.globalAlpha=1; c.globalCompositeOperation='source-over';
  } else if(kind==='ice'){
    for(let i=0;i<9;i++){
      c.globalAlpha=0.25+rnd()*0.28; c.fillStyle = i%2 ? '#ffffff' : '#7fbfe8';
      const a=rnd()*6.283, d=rnd()*Rpx*0.85;
      c.beginPath(); c.ellipse(Math.cos(a)*d, Math.sin(a)*d, Rpx*(0.15+rnd()*0.28), Rpx*(0.08+rnd()*0.16), rnd()*3,0,6.283); c.fill();
    }
    if(fine){ c.globalAlpha=0.55; c.strokeStyle='#ffffff'; c.lineWidth=Math.max(0.8,Rpx*0.014); for(let i=0;i<5;i++){ const a=rnd()*6.283; c.beginPath(); let x=Math.cos(a)*Rpx*0.2, y=Math.sin(a)*Rpx*0.2; c.moveTo(x,y); for(let k=0;k<3;k++){ x+=Math.cos(a+(rnd()-0.5))*Rpx*0.26; y+=Math.sin(a+(rnd()-0.5))*Rpx*0.26; c.lineTo(x,y);} c.stroke(); } }
    // polar caps
    c.globalAlpha=0.55; c.fillStyle='#f4fcff'; c.beginPath(); c.ellipse(0,-Rpx*0.95,Rpx*0.68,Rpx*0.28,0,0,6.283); c.fill(); c.beginPath(); c.ellipse(0,Rpx*0.97,Rpx*0.6,Rpx*0.25,0,0,6.283); c.fill();
    c.globalAlpha=1;
  } else if(kind==='ocean' || kind==='jungle' || kind==='super_earth'){
    const land = kind==='jungle' ? ['#2e7d4f','#57a85b','#1c6140','#b6b36a'] : (kind==='super_earth' ? ['#5f9f6b','#9fae6c','#3d7d5d','#d1bd8a'] : ['#4e9f5b','#8bab62','#c7b07f','#2f7b4d']);
    const conts = fine?4:3;
    for(let k=0;k<conts;k++){
      const ca=rnd()*6.283, cd=Math.pow(rnd(),0.7)*Rpx*0.72; const bx=Math.cos(ca)*cd, by=Math.sin(ca)*cd;
      // shallow shelf
      c.globalAlpha=0.55; c.fillStyle=U.mixHex(b.color,'#7fe4e0',0.5); c.beginPath(); c.ellipse(bx,by,Rpx*(0.26+rnd()*0.16),Rpx*(0.18+rnd()*0.12),rnd()*3,0,6.283); c.fill();
      for(let q=0;q<5;q++){
        c.globalAlpha=0.92; c.fillStyle=land[(q+k)%land.length];
        c.beginPath(); c.ellipse(bx+(rnd()-0.5)*Rpx*0.36, by+(rnd()-0.5)*Rpx*0.28, Rpx*(0.09+rnd()*0.15), Rpx*(0.06+rnd()*0.1), rnd()*3,0,6.283); c.fill();
      }
    }
    c.globalAlpha=1;
    // cloud bands
    if(fine){
      c.globalAlpha=0.34; c.fillStyle='#ffffff';
      for(let i=0;i<6;i++){
        const cx=(rnd()-0.5)*Rpx*1.4, cy=(rnd()-0.5)*Rpx*1.4, cr=Rpx*(0.12+rnd()*0.22);
        c.beginPath(); c.ellipse(cx,cy,cr,cr*0.26,(rnd()-0.5)*0.6,0,6.283); c.fill();
      }
      c.globalAlpha=1;
    }
  } else if(kind==='desert'){
    c.fillStyle='#8e4d21'; c.globalAlpha=0.3;
    for(let i=0;i<7;i++){ const yy=(rnd()*2-1)*Rpx*0.9; c.beginPath(); c.ellipse((rnd()-0.5)*Rpx*0.5, yy, Rpx*(0.65+rnd()*0.4), Rpx*(0.045+rnd()*0.05), (rnd()-0.5)*0.3,0,6.283); c.fill(); }
    c.globalAlpha=0.55; c.fillStyle='#f3d6a5';
    for(let i=0;i<(fine?9:5);i++){ const a=rnd()*6.283,d=Math.sqrt(rnd())*Rpx*0.8; const rr=Rpx*(0.03+rnd()*0.07); c.beginPath(); c.arc(Math.cos(a)*d,Math.sin(a)*d,rr,0,6.283); c.fill(); }
    c.globalAlpha=0.3; c.fillStyle='#ffffff'; c.beginPath(); c.ellipse(0,-Rpx*0.97,Rpx*0.5,Rpx*0.18,0,0,6.283); c.fill(); c.beginPath(); c.ellipse(0,Rpx*0.98,Rpx*0.42,Rpx*0.16,0,0,6.283); c.fill();
    c.globalAlpha=1;
  } else { // rocky, dwarf, moon, asteroid, planet_rocky
    const spots = fine?14:6;
    for(let i=0;i<spots;i++){
      const a=rnd()*6.283, d=Math.sqrt(rnd())*Rpx*0.82, rr=Rpx*(0.1+rnd()*0.22);
      c.globalAlpha=0.22+rnd()*0.26; c.fillStyle = i%2 ? U.mixHex(b.color,'#2b1a10',0.38) : U.mixHex(b.color2||b.color,'#ffffff',0.3);
      c.beginPath(); c.ellipse(Math.cos(a)*d, Math.sin(a)*d, rr, rr*(0.55+rnd()*0.5), rnd()*3,0,6.283); c.fill();
    }
    c.globalAlpha=1;
    const craters = fine?Math.min(34, Math.round(8+Rpx*0.35)):5;
    for(let i=0;i<craters;i++){
      const a=rnd()*6.283, d=Math.sqrt(rnd())*Rpx*0.88, cr=Rpx*(0.025+rnd()*0.075);
      const x=Math.cos(a)*d, y=Math.sin(a)*d;
      c.globalAlpha=0.5; c.fillStyle=U.mixHex(b.color,'#1a1210',0.5); c.beginPath(); c.arc(x,y,cr,0,6.283); c.fill();
      c.globalAlpha=0.4; c.strokeStyle=U.mixHex(b.color,'#ffffff',0.45); c.lineWidth=Math.max(0.6,cr*0.24); c.beginPath(); c.arc(x-cr*0.1,y-cr*0.12,cr*0.9,Math.PI*0.95,Math.PI*1.85); c.stroke();
    }
    c.globalAlpha=1;
  }
  // specular / ice highlight
  if(kind==='ocean' || kind==='ice' || kind==='jungle' || kind==='super_earth' || kind==='gas' || kind==='icegiant'){
    const hg=c.createRadialGradient(lx*Rpx*0.46,ly*Rpx*0.46,0,lx*Rpx*0.46,ly*Rpx*0.46,Rpx*0.42);
    hg.addColorStop(0,'rgba(255,255,255,0.34)'); hg.addColorStop(0.5,'rgba(255,255,255,0.08)'); hg.addColorStop(1,'rgba(255,255,255,0)');
    c.globalAlpha=1; c.fillStyle=hg; c.fillRect(-Rpx,-Rpx,Rpx*2,Rpx*2);
  }
  // day/night terminator gradient
  const term=c.createLinearGradient(lx*Rpx*0.92, ly*Rpx*0.92, -lx*Rpx*1.08, -ly*Rpx*1.08);
  term.addColorStop(0,'rgba(255,246,228,0.12)'); term.addColorStop(0.34,'rgba(0,0,0,0)'); term.addColorStop(0.6,'rgba(1,2,10,0.28)'); term.addColorStop(0.86,'rgba(1,2,8,0.87)'); term.addColorStop(1,'rgba(0,1,6,0.97)');
  c.globalAlpha=1; c.fillStyle=term; c.fillRect(-Rpx,-Rpx,Rpx*2,Rpx*2);
  // limb darkening
  const limb=c.createRadialGradient(0,0,Rpx*0.62,0,0,Rpx);
  limb.addColorStop(0,'rgba(0,0,0,0)'); limb.addColorStop(0.82,'rgba(0,0,0,0.1)'); limb.addColorStop(1,'rgba(0,0,0,0.58)');
  c.fillStyle=limb; c.fillRect(-Rpx,-Rpx,Rpx*2,Rpx*2);
  // night-side city lights
  if((kind==='ocean'||kind==='jungle'||kind==='super_earth') && Rpx>16){
    c.globalCompositeOperation='lighter';
    const nl = Math.min(22, Math.round(Rpx*0.35));
    for(let i=0;i<nl;i++){
      const a=rnd()*6.283, d=Math.sqrt(rnd())*Rpx*0.78, x=Math.cos(a)*d, y=Math.sin(a)*d;
      if((x*lx+y*ly)/Rpx > -0.15) continue;
      c.globalAlpha=0.45+rnd()*0.45; c.fillStyle='#ffd58b'; c.beginPath(); c.arc(x,y,Math.max(0.6,Rpx*0.012),0,6.283); c.fill();
    }
    c.globalAlpha=1; c.globalCompositeOperation='source-over';
  }
  c.restore();
  // rim light
  c.save(); c.beginPath(); c.arc(sx,sy,Rpx,0,6.283);
  const rg=c.createLinearGradient(sx+lx*Rpx, sy+ly*Rpx, sx-lx*Rpx, sy-ly*Rpx);
  rg.addColorStop(0, atmo?U.rgba(U.mixHex(atmo,'#ffffff',0.4),0.72):'rgba(255,255,255,0.32)'); rg.addColorStop(0.45, atmo?U.rgba(atmo,0.14):'rgba(255,255,255,0.04)'); rg.addColorStop(1,'rgba(0,0,0,0)');
  c.strokeStyle=rg; c.lineWidth=Math.max(1,Rpx*0.045); c.stroke(); c.restore();
  // rings: front half
  if(b.ring && Rpx>5){
    c.save(); c.translate(sx,sy); c.rotate(tilt);
    const bands=[[1.42,0.12,0.5],[1.62,0.2,0.85],[1.82,0.08,0.4],[2.02,0.22,0.92],[2.26,0.14,0.65],[2.46,0.07,0.34]];
    for(const [rr,w,a] of bands){
      c.beginPath(); c.ellipse(0,0,Rpx*rr,Rpx*rr*0.34,0,0.02,Math.PI-0.02);
      c.strokeStyle=ringCol; c.globalAlpha=a; c.lineWidth=Math.max(0.8,Rpx*0.085*w/0.2*0.58); c.stroke();
    }
    // shadow of planet on front ring? subtle dark arc near center not needed
    c.globalAlpha=1; c.restore();
  }
};

/* -------------------- Small bodies: moons, asteroids, comets -------------------- */
R.drawSmall = function(scene,b,sx,sy,zoom,rt){
  const actual=b.r*zoom;
  const eff=Math.max(actual, Math.min((b.glyph??b.r)*zoom, b.glyphCap??1e9));
  if(b.type==='comet'){
    R.drawComet(scene,b,sx,sy,zoom,rt,eff);
    return;
  }
  if(b.type==='moon' && actual >= 2.6){
    R.drawPlanetDetailed(scene,b,sx,sy,actual,zoom,rt); return;
  }
  if(eff >= 3.0 && actual >= 2.2 && b.type==='moon'){
    R.drawPlanetMarker(scene,b,sx,sy,eff,zoom,rt); return;
  }
  if(b.type==='moon'){ R.drawPlanetMarker(scene,b,sx,sy,eff,zoom,rt); return; }
  // asteroids
  if(eff >= 4.5 && actual >= 3){
    const c=R.ctx, r=actual; const rnd=U.rng((b.seed||3)>>>0);
    c.save(); c.translate(sx,sy); c.rotate((b.spinPhase||0)+rt*0.12);
    c.beginPath(); const n=9; for(let i=0;i<n;i++){ const a=i/n*6.283, rr=r*(0.72+rnd()*0.4); if(i===0)c.moveTo(Math.cos(a)*rr,Math.sin(a)*rr); else c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr); } c.closePath();
    const g=c.createRadialGradient(-r*0.3,-r*0.3,r*0.1,0,0,r*1.2); g.addColorStop(0,U.mixHex(b.color||'#9a8d7e','#ffffff',0.25)); g.addColorStop(0.6,b.color||'#8d8174'); g.addColorStop(1,'#231d19');
    c.fillStyle=g; c.fill();
    for(let i=0;i<4;i++){ c.globalAlpha=0.35; c.fillStyle='#2a221d'; c.beginPath(); c.arc((rnd()-0.5)*r, (rnd()-0.5)*r, r*(0.08+rnd()*0.1),0,6.283); c.fill(); }
    c.restore();
  } else {
    R.glow(R.ctx, b.color||'#a89a8a', sx,sy, Math.max(2.0, eff*3.2), 0.34, 0.55);
    R.ctx.globalCompositeOperation='lighter'; R.ctx.globalAlpha=0.9; R.ctx.fillStyle=U.mixHex(b.color||'#a89a8a','#ffffff',0.2);
    const r=Math.max(0.55,Math.min(2.0,eff)); R.ctx.beginPath(); R.ctx.arc(sx,sy,r,0,6.283); R.ctx.fill();
    R.ctx.globalAlpha=1; R.ctx.globalCompositeOperation='source-over';
  }
};
R.drawComet = function(scene,b,sx,sy,zoom,rt,eff){
  const c=R.ctx, t=scene.elapsed;
  const root=U.rootOf(scene,b);
  let dx=0,dy=-1, near=0.6;
  if(root && root!==b){ dx=b.x-root.x; dy=b.y-root.y; const d=Math.hypot(dx,dy)||1; dx/=d; dy/=d; near=U.clamp(1.25 - d/Math.max(b.orbitR||d, 1e-9), 0.22, 1.15); }
  else { dx=Math.sin(t*0.15+(b.spinPhase||0)); dy=-Math.cos(t*0.15+(b.spinPhase||0)); }
  const len=U.clamp(Math.max(eff*11, 15+36*near), 14, 260);
  const r=Math.max(1.0, eff*0.85);
  c.save(); c.globalCompositeOperation='lighter';
  // dust tail (curved slightly)
  const grad=c.createLinearGradient(sx,sy,sx+dx*len,sy+dy*len);
  grad.addColorStop(0,'rgba(255,238,205,0.58)'); grad.addColorStop(0.45,'rgba(180,220,255,0.2)'); grad.addColorStop(1,'rgba(120,180,255,0)');
  c.fillStyle=grad; c.beginPath(); c.moveTo(sx-dy*r*1.6, sy+dx*r*1.6); c.quadraticCurveTo(sx+dx*len*0.55-dy*r*4.2, sy+dy*len*0.55+dx*r*4.2, sx+dx*len, sy+dy*len); c.quadraticCurveTo(sx+dx*len*0.55+dy*r*1.4, sy+dy*len*0.55-dx*r*1.4, sx+dy*r*1.6, sy-dx*r*1.6); c.closePath(); c.fill();
  // narrow ion tail
  const g2=c.createLinearGradient(sx,sy,sx+dx*len*0.94-dy*len*0.08,sy+dy*len*0.94+dx*len*0.08);
  g2.addColorStop(0,'rgba(200,240,255,0.7)'); g2.addColorStop(1,'rgba(90,170,255,0)');
  c.strokeStyle=g2; c.lineWidth=Math.max(1,r*0.8); c.beginPath(); c.moveTo(sx,sy); c.quadraticCurveTo(sx+dx*len*0.5-dy*len*0.05, sy+dy*len*0.5+dx*len*0.05, sx+dx*len*0.94-dy*len*0.08, sy+dy*len*0.94+dx*len*0.08); c.stroke();
  c.restore();
  R.glow(c,'#9fe1ff',sx,sy,Math.max(4.2,r*4.2),0.8,0.8);
  c.fillStyle='#f2fbff'; c.beginPath(); c.arc(sx,sy,Math.max(0.8,r*0.7),0,6.283); c.fill();
};

/* -------------------- Web nodes (cheap extragalactic field galaxies) -------------------- */
R.drawWebNode = function(scene,b,sx,sy,zoom,rt){
  const r=Math.max(0.7, b.r*zoom*1.9);
  const col=b.color||'#aebcff';
  if(r < 1.65){
    R.ctx.globalAlpha = 0.48 + 0.25*Math.sin(scene.elapsed*0.6 + (b.spinPhase||0));
    R.ctx.fillStyle=col; R.ctx.fillRect(sx-0.65, sy-0.65, 1.3, 1.3);
    R.ctx.globalAlpha=1;
  } else {
    R.glow(R.ctx, col, sx, sy, Math.min(26, r*2.8), 0.56, 0.6);
    if(r>3){ R.ctx.fillStyle=U.mixHex(col,'#ffffff',0.45); R.ctx.beginPath(); R.ctx.arc(sx,sy,Math.min(2.6,r*0.3),0,6.283); R.ctx.fill(); }
  }
};

/* -------------------- Labels -------------------- */
R.drawLabels = function(scene, rt){
  if(scene.showLabels === false) return;
  const cam=scene.camera, zoom=cam.zoom, c=R.ctx, ox=W/2-cam.x*zoom, oy=H/2-cam.y*zoom;
  const cands=[];
  const sel=scene.selectedId;
  for(const b of scene.bodies){
    if(b.dead || b.decor || !b.label) continue;
    if(zoom < (b.labelMin||0) || zoom > (b.labelMax??Infinity)) continue;
    const sx=b.x*zoom+ox, sy=b.y*zoom+oy;
    if(sx<-80||sx>W+80||sy<-40||sy>H+40) continue;
    const actual=b.r*zoom;
    const eff=Math.max(actual, Math.min((b.glyph??b.r)*zoom, b.glyphCap??1e9));
    const isSel=b.id===sel;
    if(!isSel && eff>Math.min(W,H)*0.42) continue;
    cands.push({x:sx, y:sy+Math.max(eff*0.62,4)+11, text:b.labelText||(typeof b.label==='string'?b.label:b.name), pri:b.labelPriority||1, color:b.labelColor||'#dbe7ff', size:b.labelSize||10, sel:isSel, always:false, sub:b.labelSub||null, anchorY:sy, anchorR:eff});
  }
  for(const cl of scene.clusters){
    if(!cl.label || scene.showLabels===false) continue;
    if(cl.labelMin && zoom<cl.labelMin) continue;
    if(cl.labelMax && zoom>cl.labelMax) continue;
    const sx=cl.x*zoom+ox, sy=cl.y*zoom+oy;
    if(sx<-80||sx>W+80||sy<-40||sy>H+40) continue;
    const rpx=Math.max(6,(cl.radius||1)*zoom);
    cands.push({x:sx, y:sy+Math.min(rpx*0.9,46)+13, text:cl.label, pri:cl.labelPriority||3, color:cl.labelColor||'#dbe7ff', size:cl.labelSize||11, sel:false, always:false, sub:cl.labelSub||null, anchorY:sy, anchorR:rpx*0.4});
  }
  // selected body always labeled
  if(sel && !cands.some(k=>k.sel)){
    const b=scene.bodyMap.get(sel);
    if(b){ const sx=b.x*zoom+ox, sy=b.y*zoom+oy; if(sx>-40&&sx<W+40&&sy>-40&&sy<H+40){ const eff=Math.max(b.r*zoom, Math.min((b.glyph??b.r)*zoom, b.glyphCap??1e9)); cands.push({x:sx,y:sy+Math.min(eff,120)*0.9+15,text:b.name,pri:99,color:'#ffffff',size:11,sel:true}); } }
  }
  cands.sort((a,b)=> (b.sel?50:0)+(b.pri||0) - ((a.sel?50:0)+(a.pri||0)));
  const placed=[];
  let count=0;
  c.textAlign='center'; c.textBaseline='middle';
  for(const k of cands){
    if(count>28) break;
    let x=U.clamp(k.x, 46, W-46), y=U.clamp(k.y, 76, H-96);
    c.font = `${k.sel?700:(k.pri>=6?700:600)} ${k.size}px -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif`;
    const tw=c.measureText(k.text).width; const rect={x:x-tw/2-5,y:y-8,w:tw+10,h:k.sub?25:16};
    if(!k.always){
      let hit=false; for(const q of placed){ if(rect.x<q.x+q.w && rect.x+rect.w>q.x && rect.y<q.y+q.h && rect.y+rect.h>q.y){hit=true;break;} }
      if(hit && !k.sel) continue;
    }
    placed.push(rect); count++;
    // leader line for high priority when label displaced
    if(k.pri>=4 && !k.sub){ c.globalAlpha=0.35; c.strokeStyle=k.color; c.lineWidth=0.8; c.beginPath(); c.moveTo(k.x, k.anchorY-k.anchorR*0.8); c.lineTo(x,y-7); c.stroke(); }
    c.globalAlpha=1; c.lineJoin='round';
    c.strokeStyle='rgba(2,4,10,0.86)'; c.lineWidth=3.4; c.strokeText(k.text, x, y);
    c.fillStyle=k.sel?'#ffffff':U.rgba(k.color, 0.9); c.fillText(k.text, x, y);
    if(k.sub){ c.font=`600 8.5px -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif`; c.strokeStyle='rgba(2,4,10,0.8)'; c.lineWidth=2.8; c.strokeText(k.sub,x,y+11); c.fillStyle=U.rgba(k.color,0.62); c.fillText(k.sub,x,y+11); }
  }
  c.globalAlpha=1;
};

/* -------------------- Selection reticle -------------------- */
R.drawSelection = function(scene, rt){
  const c=R.ctx, cam=scene.camera, zoom=cam.zoom, ox=W/2-cam.x*zoom, oy=H/2-cam.y*zoom;
  let sx,sy,r;
  if(scene.selectedCluster){
    const cl=scene.clusters.find(k=>k.id===scene.selectedCluster); if(!cl) return;
    sx=cl.x*zoom+ox; sy=cl.y*zoom+oy; r=Math.max(22, (cl.radius||1.5)*zoom*1.15);
  } else if(scene.selectedId){
    const b=scene.bodyMap.get(scene.selectedId); if(!b || b.dead) return;
    sx=b.x*zoom+ox; sy=b.y*zoom+oy;
    const actual=b.r*zoom, eff=Math.max(actual, Math.min((b.glyph??b.r)*zoom, b.glyphCap??1e9));
    let rr=eff;
    if(b.cat==='nebula') rr=Math.min(eff*0.9, Math.min(W,H)*0.38);
    if(b.type && b.gtype) rr=eff*1.6;
    r=Math.max(18, Math.min(rr+10, Math.min(W,H)*0.46));
  } else return;
  if(sx < -r-20 || sx > W+r+20 || sy < -r-20 || sy > H+r+20) return;
  c.save(); c.translate(sx,sy);
  const t=rt*0.6; c.rotate(t*0.25);
  c.strokeStyle='rgba(150,222,255,0.85)'; c.lineWidth=1.25; c.globalAlpha=0.85;
  const seg=0.34; for(let i=0;i<4;i++){ const a=i*Math.PI/2 + 0.18; c.beginPath(); c.arc(0,0,r,a,a+seg); c.stroke(); }
  c.rotate(-t*0.25);
  // ticks
  c.globalAlpha=0.55; c.strokeStyle='rgba(150,222,255,0.65)'; c.lineWidth=1;
  for(let i=0;i<4;i++){ const a=i*Math.PI/2; c.beginPath(); c.moveTo(Math.cos(a)*(r+3),Math.sin(a)*(r+3)); c.lineTo(Math.cos(a)*(r+7),Math.sin(a)*(r+7)); c.stroke(); }
  c.restore();
};

/* -------------------- Main render -------------------- */
R.render = function(scene, dtReal, rtNow){
  if(!ctx) return;
  ctx.setTransform(DPR,0,0,DPR,0,0);
  ctx.globalAlpha=1; ctx.globalCompositeOperation='source-over';
  const cam=scene.camera, zoom=cam.zoom;
  R.drawBackground(scene, rtNow);
  if(scene.edges.length || scene.galaxies.length || scene.clusters.length || scene.meta.cmb) R.drawUnderlay(scene, rtNow);
  R.drawOrbits(scene, rtNow);
  // precompute positions
  for(const b of scene.bodies){
    if(b.dead) continue;
    b._sx = (b.x-cam.x)*zoom + W/2; b._sy = (b.y-cam.y)*zoom + H/2;
  }
  // layer 1: haze decor + nebulas (behind)
  for(const b of scene.bodies){
    if(b.dead) continue;
    if(b.decor){ if(b.variant!=='dust') R.drawHaze(scene,b,b._sx,b._sy,zoom,rtNow); continue; }
    if(b.cat==='nebula'){ R.drawNebula(scene,b,b._sx,b._sy,zoom,rtNow); }
  }
  // layer 2: bodies
  for(const b of scene.bodies){
    if(b.dead || b.decor || b.cat==='nebula') continue;
    const sx=b._sx, sy=b._sy;
    const margin=Math.min(4200, Math.max(150, (b.visualR||b.r||1)*zoom*3.2 + 80));
    if(sx < -margin || sx > W+margin || sy < -margin || sy > H+margin) continue;
    if(b.webNode){ R.drawWebNode(scene,b,sx,sy,zoom,rtNow); continue; }
    if(U.isBH(b)){ R.drawBlackHole(scene,b,sx,sy,zoom,rtNow); continue; }
    if(b.cat==='galaxy'){ R.drawGalaxyNode(scene,b,sx,sy,zoom,rtNow); continue; }
    if(b.type==='pulsar' || b.type==='magnetar' || b.type==='neutron_star'){ R.drawCompact(scene,b,sx,sy,Math.max(b.r*zoom, Math.min((b.glyph??b.r)*zoom,b.glyphCap??1e9)),rtNow,b.r*zoom); continue; }
    if(b.type==='white_dwarf'){ R.drawStar(scene,b,sx,sy,zoom,rtNow); continue; }
    if(b.cat==='stars' || b.cat==='special'){ R.drawStar(scene,b,sx,sy,zoom,rtNow); continue; }
    if(b.cat==='planets'){ R.drawPlanetOrMarker(scene,b,sx,sy,zoom,rtNow); continue; }
    if(b.cat==='small'){ R.drawSmall(scene,b,sx,sy,zoom,rtNow); continue; }
  }
  // layer 3: dust decor over stars
  for(const b of scene.bodies){
    if(b.dead || !b.decor || b.variant!=='dust') continue;
    R.drawDust(scene,b,b._sx,b._sy,zoom,rtNow);
  }
  R.drawFx(scene, rtNow);
  R.drawLabels(scene, rtNow);
  R.drawSelection(scene, rtNow);
  // scrims for HUD legibility
  let g=ctx.createLinearGradient(0,0,0,130); g.addColorStop(0,'rgba(2,4,11,0.64)'); g.addColorStop(1,'rgba(2,4,11,0)'); ctx.fillStyle=g; ctx.fillRect(0,0,W,130);
  g=ctx.createLinearGradient(0,H-150,0,H); g.addColorStop(0,'rgba(2,4,11,0)'); g.addColorStop(1,'rgba(2,4,11,0.72)'); ctx.fillStyle=g; ctx.fillRect(0,H-150,W,150);
  // edge vignette
  if(!R.vig || R.vig.w!==W || R.vig.h!==H){ const v=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*0.38,W/2,H/2,Math.max(W,H)*0.78); v.addColorStop(0,'rgba(0,0,0,0)'); v.addColorStop(1,'rgba(0,0,0,0.42)'); R.vig={w:W,h:H,g:v}; }
  ctx.fillStyle=R.vig.g; ctx.fillRect(0,0,W,H);
};

/* -------------------- Picking -------------------- */
U.pickScreen = function(scene, px, py){
  const cam=scene.camera, zoom=cam.zoom;
  let best=null, bestScore=1.15;
  for(const b of scene.bodies){
    if(b.dead || b.decor || b.webNode || b.marker || b.cat==='marker') continue;
    const sx=(b.x-cam.x)*zoom+W/2, sy=(b.y-cam.y)*zoom+H/2;
    if(Math.abs(px-sx)>W*0.5+40 || Math.abs(py-sy)>H*0.5+40) continue;
    const actual=b.r*zoom;
    const eff=Math.max(actual, Math.min((b.glyph??b.r)*zoom, b.glyphCap??1e9));
    let hitR;
    if(b.cat==='nebula' || b.cat==='galaxy') hitR=Math.max(20, Math.min(eff*0.8, 180));
    else if(b.type==='comet') hitR=Math.max(22, eff*2.2);
    else hitR=Math.max(19, Math.min(eff*1.15+9, 70));
    const d=Math.hypot(px-sx,py-sy);
    if(d<=hitR){
      // prefer explicit objects over parent stars when tapping close to child marker; score by normalized distance
      const score=d/hitR;
      if(score < bestScore){ bestScore=score; best={kind:'body', body:b}; }
    }
  }
  if(!best){
    for(const cl of scene.clusters){
      const sx=(cl.x-cam.x)*zoom+W/2, sy=(cl.y-cam.y)*zoom+H/2;
      const r=Math.max(24, Math.min((cl.radius||1.5)*zoom*1.1, 110));
      if(Math.hypot(px-sx,py-sy)<=r){ best={kind:'cluster', cluster:cl}; break; }
    }
  }
  return best;
};
U.RPG = 1;

window.U = U;
})();
