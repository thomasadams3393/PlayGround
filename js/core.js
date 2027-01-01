/* Universe Physics Simulator — core utilities, camera, N-body engine */
(function(){
'use strict';
const U = window.U = {};
U.SPEEDS = [0.25, 0.5, 1, 2, 4, 8];
U.PI2 = Math.PI * 2;
U.clamp = (v,a,b)=> v<a?a:(v>b?b:v);
U.lerp = (a,b,t)=> a+(b-a)*t;
U.easeInOut = t=> t<.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2;
U.easeOut = t=> 1-Math.pow(1-t,3);
U.smooth = (cur,target,rate,dt)=> cur+(target-cur)*(1-Math.exp(-rate*dt));
U.rng = function(seed){
  let s = (seed>>>0) || 1;
  return function(){ s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s>>>15, 1 | s); t = t + Math.imul(t ^ t>>>7, 61 | t) ^ t; return ((t ^ t>>>14) >>> 0) / 4294967296; };
};
U.gauss = function(r){ let u=0,v=0; while(u===0)u=r(); while(v===0)v=r(); return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v); };
U.fmt = function(n, d=2){
  if(n===undefined||n===null||Number.isNaN(n)) return '—';
  const a=Math.abs(n);
  if(a!==0 && (a>=1e6||a<1e-3)){ const e=Math.floor(Math.log10(a)); const m=n/Math.pow(10,e); return m.toFixed(Math.min(2,d))+'e'+e; }
  return (+n.toFixed(d)).toLocaleString('en-US',{maximumFractionDigits:d});
};
U.fmtInt = n=> Math.round(n).toLocaleString('en-US');
U.fmtAge = function(yr){
  if(yr < 1e3) return U.fmt(yr,0)+' yr';
  if(yr < 1e6) return U.fmt(yr/1e3, yr<1e4?2:1)+' kyr';
  if(yr < 1e9) return U.fmt(yr/1e6, yr<1e7?2:1)+' Myr';
  if(yr < 1e12) return U.fmt(yr/1e9, yr<1e10?2:1)+' Gyr';
  return U.fmt(yr/1e12,2)+' Tyr';
};
U.fmtDistKm = function(km){
  if(km < 1) return U.fmt(km*1000,0)+' m';
  if(km < 1.5e6) return U.fmt(km,0)+' km';
  if(km < 1.5e9) return U.fmt(km/1e6, km<1e7?2:1)+' million km';
  if(km < 9.46e12) return U.fmt(km/1.496e8, km<1.5e9?2:1)+' AU';
  return U.fmt(km/9.461e12, km<9.461e13?2:1)+' ly';
};
U.fmtMass = function(msun, earthMassHint){
  if(earthMassHint!==undefined && msun < 0.08){
    if(earthMassHint >= 1000) return U.fmt(earthMassHint/317.8,2)+' M♃';
    return U.fmt(earthMassHint, earthMassHint<10?2:1)+' M⊕';
  }
  return U.fmt(msun, msun<10?2:1)+' M☉';
};
U.hexToRgb = function(hex){
  hex = hex.replace('#',''); if(hex.length===3) hex = hex.split('').map(c=>c+c).join('');
  const n = parseInt(hex,16); return [n>>16&255, n>>8&255, n&255];
};
U.rgba = function(hex,a){ const c=U.hexToRgb(hex); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; };
U.mixHex = function(h1,h2,t){
  const a=U.hexToRgb(h1), b=U.hexToRgb(h2);
  return '#'+[0,1,2].map(i=>Math.round(a[i]+(b[i]-a[i])*t).toString(16).padStart(2,'0')).join('');
};
U.tempColor = function(k){
  // approximate star blackbody colour
  const t=k/100; let r,g,b;
  if(t<=66){ r=255; g=99.47*Math.log(t)-161.12; b= t<=19?0:138.52*Math.log(t-10)-305.04; }
  else { r=329.7*Math.pow(t-60,-0.1332); g=288.12*Math.pow(t-60,-0.0755); b=255; }
  return '#'+[r,g,b].map(v=>U.clamp(Math.round(v),0,255).toString(16).padStart(2,'0')).join('');
};
U.event = function(type, data){ window.dispatchEvent(new CustomEvent('ups:'+type,{detail:data||{}})); };
U.toast = function(msg, kind, ms){ U.event('toast',{msg,kind,ms}); };
U.flag = function(msg, kind){ U.event('event',{msg,kind}); };

/* ---------- Scene helpers ---------- */
U.newScene = function(opts){
  const s = {
    name: opts.name || 'Untitled', preset: opts.preset || 'custom', desc: opts.desc || '',
    bodies: [], bodyMap: new Map(), galaxies: [], clusters: [], edges: [], fx: [],
    nextId: 1, gseq: 1, cseq: 1,
    G: opts.G ?? 1, softening: opts.softening ?? 0.5,
    viewRadius: opts.viewRadius || 10, fitZoom: 30, minZoom: 0.01, maxZoom: 1e9,
    bgStars: opts.bgStars ?? 0.6, bgTint: opts.bgTint || '#05060d',
    expansion: !!opts.expansion, expansionOn: opts.expansionOn !== false, h0: opts.h0 || 0, scaleFactor: 1, expansionRate: 0,
    labels: true, orbits: true, collision: true,
    elapsed: 0, realTime: 0, clockMyr: 0, paths: opts.paths || [],
    meta: opts.meta || {}, decorCount: 0, version: 2,
    camera: { x:0, y:0, zoom: 40, minZoom: 0.01, maxZoom: 1e9, followId: null, anim: null, name:'' },
    majorLabels: []
  };
  return s;
};
U.addBody = function(scene, b){
  if(!b.id) b.id = 'b' + (scene.nextId++);
  if(!b.parentId){ b.parentId = null; }
  if(b.parentId){ if(b.lx===undefined){ b.lx = b.x||0; b.ly = b.y||0; b.lvx = b.vx||0; b.lvy = b.vy||0; } b.x = 0; b.y = 0; b.vx = 0; b.vy = 0; }
  // defaults
  if(b.dead === undefined) b.dead = false;
  if(b.ageFrac === undefined) b.ageFrac = 0;
  if(b.massMsun === undefined) b.massMsun = 0;
  if(b.earthMass === undefined) b.earthMass = 0;
  if(b.quat === undefined) b.quat = 0;
  scene.bodies.push(b); scene.bodyMap.set(b.id, b);
  const p = b.parentId ? scene.bodyMap.get(b.parentId) : null;
  if(p){ syncOne(b, p); }
  return b;
};
function syncOne(b, p){ b.x = p.x + b.lx; b.y = p.y + b.ly; }
U.syncChildren = function(scene){
  // children may be nested; use recursion from roots for correctness
  const kids = new Map();
  for(const b of scene.bodies){ if(b.parentId && !b.dead){ let a = kids.get(b.parentId); if(!a){a=[];kids.set(b.parentId,a);} a.push(b); } }
  const stack = [];
  for(const b of scene.bodies){ if(!b.parentId && !b.dead) stack.push(b); }
  while(stack.length){
    const p = stack.pop(); const a = kids.get(p.id);
    if(a) for(const c of a){ c.x = p.x + c.lx; c.y = p.y + c.ly; stack.push(c); }
  }
};
U.killBody = function(scene, b, opts){
  if(!b || b.dead) return;
  b.dead = true;
  if(!opts || opts.children !== false){
    for(const c of scene.bodies){ if(!c.dead && c.parentId === b.id) U.killBody(scene, c, opts); }
  }
  const gi = scene.galaxies.findIndex(g=>g.coreId===b.id);
  if(gi>=0 && (!opts || opts.keepGalaxy!==true)){ scene.galaxies.splice(gi,1); }
};
U.compact = function(scene){
  if(!scene.bodies.some(b=>b.dead)) return;
  scene.bodies = scene.bodies.filter(b=>!b.dead);
  scene.bodyMap = new Map(scene.bodies.map(b=>[b.id,b]));
};
U.getAbsVel = function(scene, b){
  let vx = b.parentId ? 0 : b.vx, vy = b.parentId ? 0 : b.vy;
  let cur = b, guard = 0;
  while(cur && guard++ < 12){
    if(cur.parentId){ vx += cur.lvx; vy += cur.lvy; cur = scene.bodyMap.get(cur.parentId); }
    else { if(cur !== b){ vx += cur.vx; vy += cur.vy; } break; }
  }
  return {vx, vy};
};
U.rootOf = function(scene, b){
  let cur = b, guard=0; while(cur && cur.parentId && guard++<12){ cur = scene.bodyMap.get(cur.parentId); } return cur||b;
};
U.countBodies = function(scene){
  const counts = {galaxy:0, blackholes:0, stars:0, planets:0, small:0, nebula:0, special:0, total:0};
  for(const b of scene.bodies){ if(b.decor || b.dead) continue; if(counts[b.cat]!==undefined){ counts[b.cat]++; counts.total++; } }
  counts.galaxy += scene.clusters.length;
  return counts;
};

/* ---------- Camera ---------- */
U.fitCamera = function(scene, viewR, opts){
  const cam = scene.camera, w = U.view.w, h = U.view.h;
  const pad = (opts && opts.pad) || 0.9;
  const z = Math.min(w, h) * pad / (viewR * 2);
  scene.fitZoom = z;
  scene.minZoom = Math.max(1e-5, z * (opts && opts.minFactor || 0.5));
  scene.maxZoom = (opts && opts.maxZoom) || 5e8;
  cam.zoom = z; cam.x = 0; cam.y = 0; cam.followId = null; cam.anim = null;
  cam.minZoom = scene.minZoom; cam.maxZoom = scene.maxZoom;
  U.clampCamera(scene);
  return z;
};
U.clampCamera = function(scene){
  const cam = scene.camera;
  cam.zoom = U.clamp(cam.zoom, Math.max(scene.minZoom, 1e-6), scene.maxZoom);
  const lim = scene.viewRadius * 8;
  if(Number.isFinite(lim)){ cam.x = U.clamp(cam.x, -lim, lim); cam.y = U.clamp(cam.y, -lim, lim); }
};
U.cameraTo = function(scene, x, y, zoom, opts){
  const cam = scene.camera; opts = opts||{};
  zoom = U.clamp(zoom, Math.max(scene.minZoom,1e-6), scene.maxZoom);
  cam.followId = opts.followId || null;
  cam.name = opts.name || '';
  if(opts.instant || !cam.zoom){
    cam.x = x; cam.y = y; cam.zoom = zoom; cam.anim = null; return;
  }
  const ratio = Math.max(zoom/cam.zoom, cam.zoom/zoom);
  const dur = opts.duration ?? U.clamp(0.7 + 0.26*Math.log10(ratio), 0.8, 3.0);
  cam.anim = { t:0, dur, sx:cam.x, sy:cam.y, sz:cam.zoom, ez:zoom, fx:x, fy:y, followId:cam.followId, onDone:opts.onDone };
  U.event('camera-anim',{active:true});
};
U.updateCamera = function(scene, dt){
  const cam = scene.camera;
  if(cam.anim){
    const a = cam.anim; a.t += dt; const k = U.clamp(a.t/a.dur, 0, 1); const e = U.easeInOut(k);
    let tx = a.fx, ty = a.fy;
    if(a.followId){ const b = scene.bodyMap.get(a.followId); if(b){ tx = b.x; ty = b.y; } }
    const ez = a.ez;
    cam.zoom = Math.pow(10, U.lerp(Math.log10(a.sz), Math.log10(ez), e));
    if(a.followId){
      // pan mostly in the later half so mid-flight framing stays natural
      const pe = U.clamp((e - 0.08) / 0.92, 0, 1);
      cam.x = U.lerp(a.sx, tx, pe); cam.y = U.lerp(a.sy, ty, pe);
    } else {
      cam.x = U.lerp(a.sx, tx, e); cam.y = U.lerp(a.sy, ty, e);
    }
    if(k >= 1){ cam.x = tx; cam.y = ty; cam.zoom = ez; cam.anim = null; if(a.onDone) a.onDone(); U.event('camera-anim',{active:false}); }
    return;
  }
  if(cam.followId){
    const b = scene.bodyMap.get(cam.followId);
    if(b && !b.dead){ cam.x = b.x; cam.y = b.y; }
    else cam.followId = null;
  }
};
U.closeZoom = function(scene, b, px){
  px = px || 86;
  const z = px / Math.max(b.r || 1e-9, 1e-12);
  return U.clamp(z, Math.max(scene.minZoom,1e-6), scene.maxZoom);
};
U.systemZoomFor = function(scene, b, px){
  // frame around b + its direct children (e.g. planet + moons), fallback to fit
  let maxD = 0;
  for(const c of scene.bodies){ if(c.parentId===b.id && !c.dead){ const d = Math.hypot(c.lx,c.ly) * (c.orbitE ? 1 + c.orbitE : 1); if(d>maxD) maxD = d; } }
  if(maxD <= 0) return null;
  const want = px || Math.min(U.view.w, U.view.h) * 0.36;
  return U.clamp(want / (maxD * 1.25), Math.max(scene.minZoom,1e-6), scene.maxZoom);
};
U.bodyWorldToScreen = function(scene, b){
  const cam = scene.camera; return { x: U.view.w/2 + (b.x - cam.x)*cam.zoom, y: U.view.h/2 + (b.y - cam.y)*cam.zoom };
};

/* ---------- Barnes-Hut N-body engine ---------- */
const MAX_DEPTH = 22;
const nodePool = []; let nodeTop = 0;
function allocNode(){
  let n = nodePool[nodeTop]; if(!n){ n = {x:0,y:0,h:0,mass:0,mx:0,my:0,leaf:null,kids:null}; nodePool[nodeTop]=n; }
  nodeTop++; n.mass=0; n.mx=0; n.my=0; n.leaf=null; n.kids=null; return n;
}
function buildNode(x,y,h,depth){
  const n = allocNode(); n.x=x; n.y=y; n.h=h; n.depth=depth; return n;
}
function subdivide(n){
  const q = n.h*0.5;
  n.kids = [buildNode(n.x-q,n.y-q,q,n.depth+1), buildNode(n.x+q,n.y-q,q,n.depth+1), buildNode(n.x-q,n.y+q,q,n.depth+1), buildNode(n.x+q,n.y+q,q,n.depth+1)];
  n.leaf = null;
}
function insertBody(n, idx, pos){
  if(n.leaf){ if(n.leaf.length < 1 && n.depth < MAX_DEPTH){ n.leaf.push(idx); return; } if(n.depth >= MAX_DEPTH || n.leaf.length >= 8){ n.leaf.push(idx); return; } }
  if(!n.kids){
    if(n.depth >= MAX_DEPTH){ n.leaf = [idx]; return; }
    if(!n.leaf) n.leaf = [idx]; else { const arr = n.leaf; n.leaf = null; subdivide(n); for(const j of arr) insertBody(n, j, pos); insertBody(n, idx, pos); }
    return;
  }
  const x = pos[idx*2], y = pos[idx*2+1];
  const k = (x >= n.x ? 1:0) + (y >= n.y ? 2:0);
  insertBody(n.kids[k], idx, pos);
}
function agg(n, masses, pos){
  if(n.leaf){
    let m=0,mx=0,my=0; for(const j of n.leaf){ const mj=masses[j]; m+=mj; mx+=mj*pos[j*2]; my+=mj*pos[j*2+1]; }
    n.mass=m; n.mx=mx; n.my=my; return;
  }
  let m=0,mx=0,my=0; for(const c of n.kids){ agg(c,masses,pos); m+=c.mass; mx+=c.mx; my+=c.my; }
  n.mass=m; n.mx=mx; n.my=my;
}
function bhAccel(root, x, y, G, eps2, theta2, selfIdx, pos, masses, out){
  // iterative traversal using reusable stack
  const stack = bhAccel.stack || (bhAccel.stack = []);
  stack.length = 0; stack.push(root);
  let ax=0, ay=0;
  while(stack.length){
    const n = stack.pop(); if(n.mass === 0) continue;
    const dx = n.mx/n.mass - x, dy = n.my/n.mass - y;
    const d2 = dx*dx + dy*dy;
    if(n.leaf){
      for(const j of n.leaf){
        if(j === selfIdx) continue;
        const mj = masses[j]; if(mj === 0) continue;
        const ex = pos[j*2] - x, ey = pos[j*2+1] - y;
        const r2 = ex*ex + ey*ey + eps2;
        const inv = G * mj / (r2 * Math.sqrt(r2));
        ax += ex * inv; ay += ey * inv;
      }
    } else {
      const s = n.h*2;
      if(s*s < theta2 * d2 || n.depth >= MAX_DEPTH){
        const r2 = d2 + eps2; const inv = G * n.mass / (r2 * Math.sqrt(r2));
        ax += dx * inv; ay += dy * inv;
      } else {
        const k = n.kids; stack.push(k[0],k[1],k[2],k[3]);
      }
    }
  }
  out[0] = ax; out[1] = ay;
}
const _tmpOut = [0,0];

function computeRootAccel(scene, roots, ax, ay, G, eps2, theta){
  const n = roots.length;
  for(let i=0;i<n;i++){ ax[i]=0; ay[i]=0; }
  // active gravity sources (mass > 0, gravity on, not decor)
  const src = [], masses = [], pos = [];
  for(let i=0;i<n;i++){
    const b = roots[i];
    if(b.dead) continue;
    b._ri = i;
    if(b.gravityOff) continue;
    if(b.physMass > 0 && !b.decor){ src.push(i); masses.push(b.physMass); pos.push(b.x, b.y); }
  }
  const m = src.length; if(m === 0) return;
  const theta2 = theta*theta;
  if(m <= 64){
    for(let ii=0; ii<n; ii++){
      const b = roots[ii]; if(b.dead || b.gravityOff) continue;
      let fx=0, fy=0; const bx=b.x, by=b.y;
      for(let j=0;j<m;j++){
        const sj=src[j]; if(sj===ii) continue;
        const o=roots[sj]; const dx=o.x-bx, dy=o.y-by; const r2=dx*dx+dy*dy+eps2; const inv=G*masses[j]/(r2*Math.sqrt(r2));
        fx += dx*inv; fy += dy*inv;
      }
      ax[ii]=fx; ay[ii]=fy;
    }
    return;
  }
  // bounding box
  let minx=1e300,maxx=-1e300,miny=1e300,maxy=-1e300;
  for(let j=0;j<m;j++){ const x=pos[j*2],y=pos[j*2+1]; if(x<minx)minx=x; if(x>maxx)maxx=x; if(y<miny)miny=y; if(y>maxy)maxy=y; }
  const cx=(minx+maxx)*.5, cy=(miny+maxy)*.5;
  let half=Math.max(maxx-minx, maxy-miny)*0.5*1.001 + 1e-9;
  nodeTop = 0;
  const root = buildNode(cx, cy, half, 0); root.leaf = [];
  for(let j=0;j<m;j++) insertBody(root, j, pos);
  agg(root, masses, pos);
  // build self map
  const selfMap = new Int32Array(n); selfMap.fill(-1);
  for(let j=0;j<m;j++) selfMap[src[j]] = j;
  for(let ii=0; ii<n; ii++){
    const b = roots[ii]; if(b.dead || b.gravityOff) continue;
    bhAccel(root, b.x, b.y, G, eps2, theta2, selfMap[ii], pos, masses, _tmpOut);
    ax[ii]=_tmpOut[0]; ay[ii]=_tmpOut[1];
  }
}

U.stepPhysics = function(scene, dtSim){
  const dt = dtSim;
  const bodies = scene.bodies;
  const roots = []; for(const b of bodies){ if(!b.dead && !b.parentId) roots.push(b); }
  const n = roots.length;
  if(n === 0) return;
  const ax = scene._ax && scene._ax.length===n ? scene._ax : (scene._ax = new Float64Array(n));
  const ay = scene._ay && scene._ay.length===n ? scene._ay : (scene._ay = new Float64Array(n));
  for(let i=0;i<n;i++){ const b=roots[i]; if(!b.ax) b.ax=0; if(!b.ay) b.ay=0; if(b.px===undefined){b.px=b.x;b.py=b.y;} b.px=b.x; b.py=b.y; }
  const eps2 = scene.softening*scene.softening;
  const anyGravity = roots.some(b=>!b.gravityOff && !b.decor && b.physMass>0);
  if(anyGravity){
    computeRootAccel(scene, roots, ax, ay, scene.G, eps2, scene.theta || 0.68);
    // velocity Verlet first half-kick + drift
    for(let i=0;i<n;i++){ const b=roots[i]; if(b.dead) continue; b.vx += ax[i]*dt*0.5; b.vy += ay[i]*dt*0.5; b.x += b.vx*dt; b.y += b.vy*dt; b.ax=ax[i]; b.ay=ay[i]; }
    // second force at new positions
    computeRootAccel(scene, roots, ax, ay, scene.G, eps2, scene.theta || 0.68);
    for(let i=0;i<n;i++){ const b=roots[i]; if(b.dead) continue; b.vx += ax[i]*dt*0.5; b.vy += ay[i]*dt*0.5; b.ax=ax[i]; b.ay=ay[i]; }
  } else {
    for(const b of roots){ b.px=b.x; b.py=b.y; b.x += b.vx*dt; b.y += b.vy*dt; b.ax=0; b.ay=0; }
  }
  // Satellite frames: direct N-body inside each parent frame (parent supplies central mass)
  let frames = scene._frames;
  if(frames) for(const arr of frames.values()) arr.length = 0; else frames = scene._frames = new Map();
  for(const b of bodies){ if(b.parentId && !b.dead){ let a = frames.get(b.parentId); if(!a){a=[];frames.set(b.parentId,a);} a.push(b); } }
  for(const [pid, kids] of frames){
    const p = scene.bodyMap.get(pid); if(!p || p.dead) continue;
    const Gf = p.satG || scene.G, soft2 = (p.satSoft ?? 1e-9)*(p.satSoft ?? 1e-9);
    const k = kids.length; if(k===0) continue;
    const pm = p.satMass ?? p.physMass;
    // initial accel
    for(let i=0;i<k;i++){
      const c = kids[i]; c.px=c.lx; c.py=c.ly;
      const r2 = c.lx*c.lx + c.ly*c.ly + soft2; const inv = -Gf*pm/(r2*Math.sqrt(r2));
      let fx = c.lx*inv, fy = c.ly*inv;
      for(let j=0;j<k;j++){ if(j===i) continue; const o=kids[j]; const dx=o.lx-c.lx, dy=o.ly-c.ly; const rr=dx*dx+dy*dy+soft2; const iv=Gf*(o.physMass||0)/(rr*Math.sqrt(rr)); fx+=dx*iv; fy+=dy*iv; }
      c._afx=fx; c._afy=fy;
    }
    for(let i=0;i<k;i++){
      const c=kids[i]; c.lvx += c._afx*dt*.5; c.lvy += c._afy*dt*.5; c.lx += c.lvx*dt; c.ly += c.lvy*dt;
    }
    for(let i=0;i<k;i++){
      const c = kids[i]; const r2=c.lx*c.lx+c.ly*c.ly+soft2; const inv=-Gf*pm/(r2*Math.sqrt(r2)); let fx=c.lx*inv, fy=c.ly*inv;
      for(let j=0;j<k;j++){ if(j===i) continue; const o=kids[j]; const dx=o.lx-c.lx, dy=o.ly-c.ly; const rr=dx*dx+dy*dy+soft2; const iv=Gf*(o.physMass||0)/(rr*Math.sqrt(rr)); fx+=dx*iv; fy+=dy*iv; }
      c.lvx += fx*dt*.5; c.lvy += fy*dt*.5;
    }
  }
  U.syncChildren(scene);
};
U.advancePhysics = function(scene, dtSim){
  const n = scene.bodies.length;
  let maxSub = n > 500 ? 3 : (n > 180 ? 4 : 6);
  if(scene.noGravity) maxSub = 1;
  const steps = U.clamp(Math.ceil(dtSim / (1/50)), 1, maxSub);
  const dt = dtSim / steps;
  if(scene.noGravity){
    for(let i=0;i<scene.bodies.length;i++){ const b=scene.bodies[i]; if(b.dead) continue; if(b.parentId){ b.lx += b.lvx*dtSim; b.ly += b.lvy*dtSim; } else { b.x += b.vx*dtSim; b.y += b.vy*dtSim; } }
    U.syncChildren(scene); return;
  }
  for(let s=0;s<steps;s++) U.stepPhysics(scene, dt);
};

window.U = U;
})();
