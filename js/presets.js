/* Universe Physics Simulator — builders: solar systems, galaxies, build-catalog items */
(function(){
'use strict';
const U = window.U, T = U.TYPES;
const AU = 0.05;           // world units per astronomical unit in systems
const REF_FIT = 72;        // reference overview zoom used to define marker glyphs
const TWO_PI = Math.PI * 2;
U.AU = AU; U.LY_KM = 9.4607e12;

function elementsState(mu, a, e, nu, varpi){
  const p = a*(1-e*e); const r = p/(1+e*Math.cos(nu));
  const c=Math.cos(nu), s=Math.sin(nu), cv=Math.cos(varpi), sv=Math.sin(varpi);
  const xp=r*c, yp=r*s; const vf=Math.sqrt(mu/p);
  const vxp=-vf*s, vyp=vf*(e+c);
  return { x: xp*cv-yp*sv, y: xp*sv+yp*cv, vx: vxp*cv-vyp*sv, vy: vxp*sv+vyp*cv, r };
}
U.elementsState = elementsState;

/* ============================================================
   SOLAR SYSTEM — real distances, radii, eccentricities, moons
   ============================================================ */
const PLANET_DATA = [
  { key:'mercury', name:'Mercury', type:'planet_rocky', aAU:0.38710, e:0.20563, radKm:2439.7, earth:0.0553, temp:440, color:'#a29a92', color2:'#d0c5b6', cap:2.6, nu:1.2 },
  { key:'venus', name:'Venus', type:'planet_desert', aAU:0.72333, e:0.00677, radKm:6051.8, earth:0.815, temp:737, color:'#e5c37e', color2:'#c69352', cap:3.5, nu:2.7 },
  { key:'earth', name:'Earth', type:'planet_ocean', aAU:1.00000, e:0.01671, radKm:6371.0, earth:1.0, temp:288, color:'#2e74e6', color2:'#7ee3c0', cap:3.9, nu:0.4 },
  { key:'mars', name:'Mars', type:'planet_desert', aAU:1.52368, e:0.09340, radKm:3389.5, earth:0.107, temp:210, color:'#c2563c', color2:'#e79a6b', cap:3.2, nu:4.1 },
  { key:'jupiter', name:'Jupiter', type:'gas_giant', aAU:5.20260, e:0.04839, radKm:69911, earth:317.8, temp:165, color:'#dcb07a', color2:'#b06d3f', cap:5.8, nu:0.9 },
  { key:'saturn', name:'Saturn', type:'ringed_giant', aAU:9.55491, e:0.05386, radKm:58232, earth:95.2, temp:134, color:'#e8cfa0', color2:'#c38e5c', cap:5.4, nu:3.4 },
  { key:'uranus', name:'Uranus', type:'ice_giant', aAU:19.2184, e:0.04726, radKm:25362, earth:14.5, temp:76, color:'#9adfe8', color2:'#56a6dd', cap:4.2, nu:5.2 },
  { key:'neptune', name:'Neptune', type:'ice_giant', aAU:30.110, e:0.00859, radKm:24622, earth:17.1, temp:72, color:'#4f7dff', color2:'#2a44c4', cap:4.2, nu:2.1 },
  { key:'pluto', name:'Pluto', type:'dwarf_planet', aAU:39.482, e:0.2488, radKm:1188.3, earth:0.00218, temp:44, color:'#d9c7ab', color2:'#8c7562', cap:2.3, nu:1.7, dwarf:true, labelMaxF:0.06 },
  { key:'ceres', name:'Ceres', type:'dwarf_planet', aAU:2.7675, e:0.0758, radKm:473, earth:0.00016, temp:168, color:'#a9a29a', color2:'#7d756c', cap:1.6, nu:5.0, dwarf:true, label:false },
  { key:'haumea', name:'Haumea', type:'dwarf_planet', aAU:43.13, e:0.191, radKm:816, earth:0.00066, temp:32, color:'#d8d4cc', color2:'#9e988e', cap:1.6, nu:2.9, dwarf:true, label:false },
  { key:'makemake', name:'Makemake', type:'dwarf_planet', aAU:45.43, e:0.159, radKm:715, earth:0.00052, temp:30, color:'#d2b39d', color2:'#96755f', cap:1.6, nu:0.8, dwarf:true, label:false },
  { key:'eris', name:'Eris', type:'dwarf_planet', aAU:67.78, e:0.4418, radKm:1163, earth:0.0028, temp:42, color:'#e2e0de', color2:'#9c9a9a', cap:2.0, nu:3.8, dwarf:true, label:false }
];
const MOON_DATA = {
  earth:[ {name:'Moon', aKm:384400, e:0.0549, radKm:1737.4, earth:0.0123, color:'#c8c6c2', color2:'#8b8883', cap:2.8, nu:1.1} ],
  mars:[ {name:'Phobos', aKm:9376, e:0.0151, radKm:11.3, earth:1.8e-9, color:'#9b8e80', cap:1.1, nu:0.4}, {name:'Deimos', aKm:23463, e:0.0003, radKm:6.2, earth:2.4e-10, color:'#a5998a', cap:1.1, nu:2.6} ],
  jupiter:[
    {name:'Io', aKm:421700, e:0.0041, radKm:1821.6, earth:0.015, color:'#e8d27a', color2:'#c57b38', cap:2.4, nu:0.5},
    {name:'Europa', aKm:671100, e:0.009, radKm:1560.8, earth:0.008, color:'#d8c9ad', color2:'#b78c60', cap:2.3, nu:2.2},
    {name:'Ganymede', aKm:1070400, e:0.0013, radKm:2634.1, earth:0.0248, color:'#b3a89a', color2:'#7b6a5b', cap:2.6, nu:4.1},
    {name:'Callisto', aKm:1882700, e:0.0074, radKm:2410.3, earth:0.018, color:'#8c8177', color2:'#574c44', cap:2.5, nu:5.6} ],
  saturn:[
    {name:'Enceladus', aKm:238040, e:0.0047, radKm:252.1, earth:1.8e-5, color:'#f0f4f6', color2:'#c0d2dc', cap:1.6, nu:1.2},
    {name:'Rhea', aKm:527108, e:0.001, radKm:763.8, earth:4e-4, color:'#d9d3ca', color2:'#9d958a', cap:2.0, nu:3.7},
    {name:'Titan', aKm:1221870, e:0.0288, radKm:2574.7, earth:0.0225, color:'#e0aa58', color2:'#b67230', cap:2.6, nu:0.6},
    {name:'Iapetus', aKm:3560820, e:0.0283, radKm:734.5, earth:3.3e-4, color:'#c2b39e', color2:'#6e6257', cap:1.8, nu:4.9} ],
  uranus:[
    {name:'Miranda', aKm:129900, e:0.0013, radKm:235.8, earth:6.4e-5, color:'#c9d4db', cap:1.5, nu:2.1},
    {name:'Ariel', aKm:190900, e:0.0012, radKm:578.9, earth:2.2e-4, color:'#ccd4d8', color2:'#95a4ab', cap:1.9, nu:0.3},
    {name:'Umbriel', aKm:266000, e:0.0039, radKm:584.7, earth:2.3e-4, color:'#8f969c', color2:'#5b6167', cap:1.9, nu:4.3},
    {name:'Titania', aKm:435910, e:0.0011, radKm:788.4, earth:5.9e-4, color:'#c1b6ab', color2:'#8a7d72', cap:2.2, nu:1.4},
    {name:'Oberon', aKm:583520, e:0.0014, radKm:761.4, earth:5e-4, color:'#b5a79b', color2:'#7c6d63', cap:2.1, nu:5.1} ],
  neptune:[ {name:'Triton', aKm:354759, e:0.000016, radKm:1353.4, earth:0.00359, color:'#d8c2bd', color2:'#a58f95', cap:2.4, nu:2.7} ],
  pluto:[ {name:'Charon', aKm:19591, e:0.0002, radKm:606, earth:0.00021, color:'#bdb6ad', color2:'#87817a', cap:2.0, nu:0.9} ]
};

function addChild(scene, parent, type, over){
  over.parentId = parent.id;
  const b = U.makeBody(type, over);
  b.orbitR = over.orbitR; b.orbitE = over.orbitE||0; b.orbitRot = over.orbitRot||0;
  if(over.orbitR !== undefined) b.orbitR = over.orbitR;
  U.addBody(scene, b);
  return b;
}

U.buildSolarSystem = function(scene, cx, cy, opts){
  opts = opts || {};
  const muSun = 4*Math.PI*Math.PI*Math.pow(AU,3)/(24*24); // Earth year = 24 s at 1×
  const seedBase = opts.seed || 101;
  const sunName = opts.sunName || 'Sun';
  const sun = U.makeBody('star_g', {
    name:sunName, x:cx||0, y:cy||0, physMass: opts.sunPhysMass ?? 1.4, massMsun:1.0,
    r:0.00465047*AU, visualR:0.00465047*AU, glyph:0.2, glyphCap:15,
    ageFrac:0.38, tempK:5778, label: opts.labelSun || sunName, labelPriority:8, labelMin: opts.inGalaxy ? 1.2 : 42, labelMax: opts.inGalaxy ? 900 : 8e4,
    labelSize: opts.inGalaxy ? 11 : 11, glyphColor:null
  });
  sun.baseR = sun.r; sun.satG = muSun; sun.satMass = 1; sun.satSoft = 0.00035;
  sun.showOrbits = true; sun.origin = opts.inGalaxy ? 'galaxy' : 'system'; sun.beacon = !!opts.inGalaxy;
  sun.galaxyId = opts.galaxyId || null;
  U.addBody(scene, sun);
  const planets = {};
  for(const pd of PLANET_DATA){
    const rnd = U.rng(seedBase + pd.aAU*1000);
    const a = pd.aAU*AU, e = pd.e, varpi = rnd()*TWO_PI, nu = pd.nu !== undefined ? pd.nu : rnd()*TWO_PI;
    const st = elementsState(muSun, a, e, nu, varpi);
    const r = pd.radKm/U.AU_KM*AU;
    const closeZoom = 86/r;
    const labelDefault = pd.label !== false;
    const p = addChild(scene, sun, pd.type, {
      name:pd.name, lx:st.x, ly:st.y, lvx:st.vx, lvy:st.vy,
      r, visualR:r, baseR:r, physMass: pd.earth*3.003e-6, earthMass:pd.earth, massMsun:pd.earth*3.003e-6,
      rKm:pd.radKm, tempK:pd.temp, color:pd.color, color2:pd.color2, ageFrac:0.3,
      glyph: pd.cap/REF_FIT, glyphCap: pd.cap, orbitR:a, orbitE:e, orbitRot:varpi,
      label: labelDefault ? pd.name : false, labelPriority: pd.dwarf?4:6, labelMin: 44, labelMax: closeZoom/11,
      orbitColor: pd.dwarf ? 'rgba(165,155,190,0.24)' : 'rgba(140,180,245,0.2)', _auScale:AU,
      ring: pd.type==='ringed_giant',
      _nu:nu, _varpi:varpi, _a:a, _seed: seedBase+Math.round(pd.aAU*1000)
    });
    p._closeZoom = closeZoom;
    planets[pd.key] = p;
  }
  // Moons
  for(const key of Object.keys(MOON_DATA)){
    const planet = planets[key]; if(!planet) continue;
    const arr = MOON_DATA[key];
    const outer = arr[arr.length-1];
    const refA = outer.aKm/U.AU_KM*AU;
    const Tref = key==='earth'?15:key==='jupiter'?30:key==='saturn'?42:key==='uranus'?28:key==='neptune'?19:key==='pluto'?13:key==='mars'?11:14;
    const muP = 4*Math.PI*Math.PI*Math.pow(refA,3)/(Tref*Tref);
    planet.satG = muP; planet.satMass = 1; planet.satSoft = Math.max(refA*0.015, 1e-12); planet.showOrbits = true;
    const sysZoom = Math.min(U.view?.w||390, U.view?.h||844) * 0.38 / (refA*1.22);
    planet._moons = [];
    for(const md of arr){
      const rr = U.rng(seedBase + Math.round(md.aKm/1000));
      const a = md.aKm/U.AU_KM*AU, e = md.e, varpi = rr()*TWO_PI, nu = md.nu !== undefined ? md.nu : rr()*TWO_PI;
      const st = elementsState(muP, a, e, nu, varpi);
      const r = md.radKm/U.AU_KM*AU; const cz = 86/r;
      const moonMassRatio = Math.min(0.2, md.earth / Math.max(planet.earthMass,1e-9));
      const m = addChild(scene, planet, 'moon', {
        name:md.name, lx:st.x, ly:st.y, lvx:st.vx, lvy:st.vy,
        r, visualR:r, baseR:r, physMass: moonMassRatio, earthMass:md.earth, massMsun:md.earth*3.003e-6, rKm:md.radKm, tempK:200,
        color:md.color, color2:md.color2||'#888888', ageFrac:0.3,
        glyph: md.cap/REF_FIT, glyphCap:md.cap, orbitR:a, orbitE:e, orbitRot:varpi,
        label: md.cap>=2.0 ? md.name : false, labelPriority:3, labelMin: sysZoom*0.55, labelMax: cz/7,
        orbitColor:'rgba(190,210,240,0.22)', _auScale:AU, parentName:planet.name
      });
      m._closeZoom = cz; m.baseR = r;
      planet._moons.push(m);
    }
  }
  // Asteroid belt & Kuiper belt
  const beltSeed = seedBase + 909; const rb = U.rng(beltSeed);
  const addBelt = (count, aMin, aMax, kind, cap)=>{
    for(let i=0;i<count;i++){
      const aAU = aMin + rb()*(aMax-aMin);
      const e = rb()*(kind==='kuiper'?0.2:0.11);
      const a = aAU*AU, varpi = rb()*TWO_PI, nu = rb()*TWO_PI;
      const st = elementsState(muSun, a, e, nu, varpi);
      const radKm = kind==='kuiper' ? 30+rb()*rb()*700 : 3+rb()*rb()*140;
      const r = radKm/U.AU_KM*AU;
      const td = kind==='kuiper' ? (aAU>36?'#a9cfe2':'#a89a8a') : '#9b8f81';
      const b = addChild(scene, sun, 'asteroid', {
        name: kind==='kuiper' ? ('KBO '+(i+1)) : ('Asteroid '+(i+1)), lx:st.x, ly:st.y, lvx:st.vx, lvy:st.vy,
        r, visualR:r, baseR:r, physMass: 1e-10, earthMass: 1e-9, rKm:radKm, tempK: kind==='kuiper'?40:170,
        color:td, color2:'#6e665d', ageFrac:0.5, glyph: cap/REF_FIT, glyphCap:cap, orbitR:a, orbitE:e, orbitRot:varpi,
        label:false, _auScale:AU, _belt:kind
      });
      b.orbitR = undefined; // hide 180 belt orbit rings
      delete b.orbitR;
    }
  };
  addBelt(opts.belt ?? 95, 2.10, 3.35, 'asteroid', 0.8);
  addBelt(opts.kuiper ?? 55, 30.5, 49.0, 'kuiper', 0.7);
  // A couple of comets
  const cometDefs = [
    {name:'Halley', aAU:17.8, e:0.967, radKm:5.5, nu:2.2, varpi:0.7},
    {name:'Hale–Bopp', aAU:23.4, e:0.995, radKm:30, nu:5.3, varpi:3.1}
  ];
  for(const cd of cometDefs){
    const a=cd.aAU*AU, e=cd.e, st=elementsState(muSun,a,e,cd.nu,cd.varpi);
    const r=cd.radKm/U.AU_KM*AU;
    const cb = addChild(scene, sun, 'comet', {
      name:cd.name, lx:st.x, ly:st.y, lvx:st.vx, lvy:st.vy, r, visualR:r, baseR:r, physMass:1e-12, earthMass:1e-12, rKm:cd.radKm, tempK:180,
      color:'#b9ecff', color2:'#ffffff', ageFrac:0.4, glyph:1.5/REF_FIT, glyphCap:1.5, orbitR:a, orbitE:e, orbitRot:cd.varpi,
      label:cd.name, labelPriority:2, labelMin:42, labelMax:3500, orbitColor:'rgba(150,200,255,0.16)', _auScale:AU
    });
    cb._closeZoom = 2000;
  }
  return {sun, planets};
};

/* ============================================================
   GALAXY BUILDER — real N-body disc around a supermassive black hole
   ============================================================ */
const GAL_COLORS = ['#ffcf9a','#ffe6c4','#d6e4ff','#a9c8ff','#ffb37a','#ffffff','#ffd9b0','#b8ccff'];
U.galaxyNames = ['Aurelia','Vespera','Caelum','Thalassa','Erythra','Nyxara','Orin','Calypso','Hyperion','Vega Reach','Lyra','Draco','Cygnus','Aquila','Pavo','Tucana','Corvus','Lyra Minor','Altair','Mira','Zephyr','Helios','Astraeus','Eos'];
U.spawnGalaxy = function(scene, gtype, cx, cy, opts){
  opts = opts || {};
  const rnd = U.rng(opts.seed || ((Math.random()*1e9)|0));
  const R = opts.diskR || 40; const N = opts.N || 560; const G = scene.G || 0.6;
  const arms = opts.arms ?? (gtype==='barred'||gtype==='spiral' ? 2 : 2);
  const Touter = opts.Touter || 195;
  const muTotal = 4*Math.PI*Math.PI*R*R*R/(Touter*Touter);
  const totalPhys = muTotal / G;
  const isEll = gtype==='elliptical'; const isDwarf = gtype==='dwarf'; const isIrr = gtype==='irregular'; const isLent = gtype==='lenticular';
  const bhFrac = isEll ? 0.16 : isDwarf ? 0.2 : isIrr ? 0.14 : 0.23;
  const bhPhys = totalPhys*bhFrac; const diskPhys = totalPhys - bhPhys;
  const baseAngle = opts.angle || 0;
  const tiltY = opts.flattenY || 1;
  const gname = opts.name || (gtype==='spiral'?'Spiral Galaxy':gtype==='barred'?'Barred Spiral':gtype==='elliptical'?'Elliptical Galaxy':gtype==='lenticular'?'Lenticular Galaxy':gtype==='irregular'?'Irregular Galaxy':'Dwarf Galaxy') + ' ' + (opts.suffix || '');
  const coreName = opts.coreName || (gname.replace(/ Galaxy.*/,'') + ' Core');
  const gid = 'g' + (scene.gseq++);
  // central SMBH
  const bhR = opts.bhR || R*0.021;
  const bh = U.makeBody('smbh', {
    name: coreName, x: cx + (opts.vx?0:0), y: cy, vx: opts.vx||0, vy: opts.vy||0,
    physMass: bhPhys, massMsun: opts.bhMassMsun || (gtype==='dwarf'?2e5:4.3e6), r: bhR, visualR: bhR, baseR: bhR,
    glyph: bhR, glyphCap: bhR, jets: opts.jets ?? 0.26, flare: 0, galaxyId: gid, origin:'core',
    label: opts.labelCore || false, labelText: opts.coreLabelText, labelPriority: opts.labelCore?7:1,
    labelMin: opts.labelCoreMin ?? 9, labelMax: opts.labelCoreMax ?? 120, labelSub: opts.coreLabelSub || null,
    spinPhase: rnd()*6.28, seed:(rnd()*1e9)|0
  });
  bh.rKm = 1.2e7 * Math.pow((bh.massMsun||4e6)/4e6, 1.15);
  U.addBody(scene, bh);
  const rec = {
    id: gid, name: gname, kind: gtype, x:cx, y:cy, coreId: bh.id, radius: R,
    halo: R*(isDwarf?0.9:1.28), haloAlpha: isDwarf?0.26:0.33, haloColor: opts.haloColor || (isEll?'#ffc27d':(gtype==='irregular'?'#8a8cff':'#ffb476')),
    haloFlat: tiltY<1?0.8:0.72, rot: baseAngle, arms, stars: N, galaxy: true, focusZoom: opts.focusZoom || 0,
    builtIn: !!opts.builtIn, desc: T[gtype==='dwarf'?'gal_dwarf_node':gtype==='barred'?'gal_barred':gtype==='spiral'?'gal_spiral':gtype==='elliptical'?'gal_elliptical':gtype==='lenticular'?'gal_lenticular':'gal_irregular'].desc
  };
  // generate star positions
  const list = [];
  const rd = R/4.2;
  const bulgeFrac = isEll ? 1 : (isDwarf ? 0.28 : (isLent ? 0.36 : (gtype==='barred' ? 0.24 : 0.17)));
  const pickStarType = (warm)=>{
    const u = rnd();
    if(warm){ return u<0.40?'star_k':u<0.68?'star_g':u<0.85?'star_m':u<0.94?'star_f':'star_a'; }
    return u<0.34?'star_m':u<0.56?'star_k':u<0.70?'star_g':u<0.80?'star_f':u<0.88?'star_a':u<0.94?'star_b':u<0.975?'star_o':'star_k';
  };
  const addStarPos = (x,y,warm,armPhase,extra)=>{
    const type = extra?.type || pickStarType(warm);
    list.push({ x, y, type, warm:!!warm, arm:armPhase??-1, big: extra?.big||false, rnd:rnd() });
  };
  // bulge / bar / elliptical
  const nBulge = Math.round(N*bulgeFrac);
  for(let i=0;i<nBulge;i++){
    let x,y;
    if(isEll){
      const rr = R*Math.pow(rnd(),1.55)*0.95; const a = rnd()*TWO_PI; x = Math.cos(a)*rr; y = Math.sin(a)*rr*(opts.ellFlat||0.72);
    } else if(isDwarf || isIrr){
      const rr = R*Math.pow(rnd(),0.8)*0.42; const a = rnd()*TWO_PI; x = Math.cos(a)*rr; y = Math.sin(a)*rr;
    } else if(gtype==='barred' && rnd()<0.42){
      const along = (rnd()+rnd()+rnd()-1.5)/1.5*R*0.33; const th = (rnd()+rnd()+rnd()-1.5)*R*0.065; x = along; y = th;
    } else {
      const rr = Math.abs(U.gauss(rnd))*R*0.105; const a = rnd()*TWO_PI; x = Math.cos(a)*rr; y = Math.sin(a)*rr;
    }
    // random rotation base angle
    const c=Math.cos(baseAngle), s=Math.sin(baseAngle); addStarPos((x*c-y*s)*tiltY, x*s+y*c, rnd()<0.82, -1);
  }
  // disk / arms
  const nDisk = N - nBulge;
  const kArm = 2.35, invR = 1/(R*0.78);
  for(let i=0;i<nDisk;i++){
    let r, th, arm=-1, warm=false, big=false;
    if(isEll){ const rr = R*Math.pow(rnd(),1.4)*0.9; const a = rnd()*TWO_PI; const x=Math.cos(a)*rr, y=Math.sin(a)*rr*0.72; list.push({x:x*Math.cos(baseAngle)-y*Math.sin(baseAngle), y:x*Math.sin(baseAngle)+y*Math.cos(baseAngle), type:pickStarType(true), warm:true, arm:-1, big:false, rnd:rnd()}); continue; }
    if(isDwarf || isIrr){
      // clumpy irregular clouds
      const cl = (rnd()*4)|0; const ca = [[0.4,0.2],[ -0.35,0.15],[0.05,-0.4],[-0.15,0.42]][cl];
      const rr = Math.pow(rnd(),0.75)*R*0.72; const a = rnd()*TWO_PI;
      let x = rnd()<0.55 ? ca[0]*R + Math.cos(a)*rr*0.48 : Math.cos(a)*rr*0.95;
      let y = rnd()<0.55 ? ca[1]*R + Math.sin(a)*rr*0.48*(opts.flat||0.62) : Math.sin(a)*rr*0.9*(opts.flat||0.6);
      const type = pickStarType(rnd()<0.45); big = (type==='star_o'||type==='star_b');
      const c=Math.cos(baseAngle), s=Math.sin(baseAngle);
      list.push({x:x*c-y*s, y:x*s+y*c, type, warm:false, arm:-1, big, rnd:rnd()}); continue;
    }
    if(isLent){
      r = -rd*Math.log(1 - rnd()*0.94);
      if(r > R*1.02) r = R*(0.4 + rnd()*0.6);
      th = rnd()*TWO_PI; warm = rnd()<0.55;
    } else {
      // logarithmic spiral arms plus inter-arm scatter
      r = U.clamp(-rd*0.92*Math.log(1 - rnd()*0.955), R*0.065, R*1.05);
      const armPick = (rnd()*arms)|0;
      const armOffset = armPick*(TWO_PI/arms) + (gtype==='barred' ? 0.45 : 0);
      const spread = (gtype==='barred' ? 0.24 : 0.2) + 0.16*(r/R);
      if(rnd() < 0.2){ th = rnd()*TWO_PI; arm=-1; warm = rnd()<0.25; }
      else { th = armOffset + kArm*Math.log(Math.max(0.25, r/(R*0.16))) + U.gauss(rnd)*spread; arm=armPick; warm = rnd()<0.24; }
    }
    const x = Math.cos(th)*r, y = Math.sin(th)*r*tiltY; const c=Math.cos(baseAngle), s=Math.sin(baseAngle);
    // give massive bright stars catalogued type
    let type = pickStarType(warm);
    if(arm>=0 && !warm && type!=='star_o' && type!=='star_b' && type!=='star_a' && rnd()<0.32){ type = rnd()<0.16?'star_o':'star_b'; }
    list.push({ x:x*c-y*s, y:x*s+y*c, type, warm, arm, big:(type==='star_o'||type==='star_b'||type==='red_supergiant'), rnd:rnd(), r });
  }
  // equal sim mass stars; compute enclosed mass sorted by radius (consistent circular speeds)
  const order = list.map((s,i)=>({i, r:Math.hypot(s.x,s.y)})).sort((a,b)=>a.r-b.r);
  const enc = new Float64Array(N);
  for(let k=0;k<order.length;k++) enc[order[k].i] = bhPhys + diskPhys*(k+0.5)/N;
  const diskMassEach = diskPhys/N;
  const stars = [];
  let brightWarmCount=0;
  for(let i=0;i<N;i++){
    const s = list[i]; const d = T[s.type]; const rr = Math.hypot(s.x,s.y);
    const Menc = enc[i];
    const vc = Math.sqrt(G*Menc/Math.max(rr, R*0.02));
    let vx, vy;
    if(isEll){
      const sig = vc*0.62; vx = U.gauss(rnd)*sig; vy = U.gauss(rnd)*sig;
    } else {
      // near-circular, slight dispersion; flatten velocity scaled by tilt
      const dir = opts.dir || 1; const disp = (s.warm?0.07:0.035) + (isDwarf?0.16:0);
      vx = (s.y/rr)*vc*dir*(tiltY<1?0.8:1) + U.gauss(rnd)*vc*disp; vy = -(s.x/rr)*vc*dir*(tiltY<1?1:1) + U.gauss(rnd)*vc*disp;
    }
    const sz = s.big ? R*0.0024 : R*0.00105*(0.75+rnd()*0.6);
    const vis = s.big ? R*0.011 : R*0.0062*(0.7+rnd()*0.6);
    const st = U.makeBody(s.type, {
      name: d.short, x:cx+s.x, y:cy+s.y, vx:(opts.vx||0)+vx, vy:(opts.vy||0)+vy,
      physMass:diskMassEach, r: sz*1.15, visualR:vis, baseR:sz, glyph:sz, glyphCap: 1.35, seed:(rnd()*1e9)|0,
      ageFrac: s.type==='star_o'||s.type==='star_b' ? 0.12+rnd()*0.72 : 0.06+rnd()*0.55,
      galaxyId:gid, origin:'galaxy', _auScale:0, noCollide:false
    });
    st.r = sz; st.gl = vis; st.big = s.big; st.ageFrac = st.ageFrac;
    if(s.type==='star_o'||s.type==='star_b'){ st.lifeSec = U.lifeSecondsFor(st.lifeMyr); }
    U.addBody(scene, st); stars.push(st);
  }
  // decor: dust lanes + glowing HII haze
  const addDecor = (variant, count, radMin, radMax, alpha, color)=>{
    for(let i=0;i<count;i++){
      let x,y;
      const r = U.clamp(-rd*0.92*Math.log(1 - rnd()*0.95), R*0.08, R*1.02);
      if(isEll){ const a=rnd()*TWO_PI, rr=R*Math.pow(rnd(),1.2)*0.85; x=Math.cos(a)*rr; y=Math.sin(a)*rr*0.72; }
      else if(isDwarf||isIrr){ const a=rnd()*TWO_PI, rr=Math.pow(rnd(),0.7)*R*0.7; x=Math.cos(a)*rr; y=Math.sin(a)*rr*0.6; }
      else { const armPick=(rnd()*arms)|0; const th=armPick*(TWO_PI/arms)+(gtype==='barred'?0.45:0)+kArm*Math.log(Math.max(0.25,r/(R*0.16))) - 0.1 + U.gauss(rnd)*0.14; x=Math.cos(th)*r; y=Math.sin(th)*r*tiltY; }
      const c=Math.cos(baseAngle), s=Math.sin(baseAngle);
      const wr = R*(radMin + rnd()*(radMax-radMin));
      const db = U.makeBody('asteroid', {
        name:'dust', x:cx+x*c-y*s, y:cy+x*s+y*c, vx:(opts.vx||0), vy:(opts.vy||0), physMass:0, r:wr, visualR:wr, decor:variant,
        decorAlpha: alpha*(0.6+rnd()*0.7), color: color || (variant==='dust' ? '#060509' : '#ff7cbd'),
        gravityOff:false, noCollide:true, galaxyId:gid, seed:(rnd()*1e9)|0, spinPhase: rnd()*6.28,
        variant: variant==='dust' ? null : (rnd()<0.58?'pink':(rnd()<0.5?'blue':'violet')), ageFrac:0.5
      });
      // circular velocity from approximate enclosed mass
      const rr = Math.hypot(x,y)||1; const Menc = bhPhys + diskPhys*U.clamp(rr/(R*0.9),0,1);
      const vc = Math.sqrt(G*Menc/Math.max(rr,R*0.02))*0.98*(opts.dir||1);
      db.vx = (opts.vx||0) + (y*c+x*s)/rr*vc; db.vy = (opts.vy||0) - (x*c-y*s)/rr*vc;
      db.r = wr; db.cat='decor'; db._decor = true;
      U.addBody(scene, db);
    }
  };
  if(R > 10){
    addDecor('dust', Math.round(N*0.12) + (isEll?3:12), 0.022, 0.052, 0.55, '#060509');
    addDecor('haze', Math.round(N*0.045) + 4, 0.028, 0.07, 0.2);
  }
  // central gas clouds for large built-in galaxies
  if(opts.gasClouds){
    for(let i=0;i<opts.gasClouds;i++){
      const rr = R*(0.36+rnd()*0.42), a = (opts.dir||1)*rnd()*TWO_PI + baseAngle;
      const x=Math.cos(a)*rr, y=Math.sin(a)*rr*tiltY; const oc=Math.cos(baseAngle), os=Math.sin(baseAngle);
      const px = x*oc-y*os, py = x*os+y*oc; const vc = Math.sqrt(G*(bhPhys + diskPhys*U.clamp(rr/(R*0.9),0,1))/rr);
      const vx=(opts.vx||0) - (py/rr)*vc*(opts.dir||1), vy=(opts.vy||0) + (px/rr)*vc*(opts.dir||1);
      const gas = U.makeBody('gas_cloud', {name:'Molecular Cloud '+(i+1), x:cx+px, y:cy+py, vx, vy, physMass: totalPhys*0.012, r:R*0.055, visualR:R*0.058, baseR:R*0.055, gravityOff:false, galaxyId:gid, _auScale:0, ageFrac:0.5, seed:(rnd()*1e9)|0});
      gas.collapse = 44 + rnd()*24; gas.noCollide = true;
      U.addBody(scene, gas);
    }
  }
  scene.galaxies.push(rec);
  return {bh, rec, stars};
};

/* ============================================================
   COMPACT STAR SYSTEMS for the build catalog / presets
   ============================================================ */
U.buildStarSystem = function(scene, kind, cx, cy, opts){
  opts = opts || {}; const rnd = U.rng((opts.seed || ((Math.random()*1e9)|0))>>>0); const G = scene.G || 0.6;
  const out = {stars:[], primary:null, planets:[], frame:null};
  let frame, mu, planetDefs, beltCount = 0, beltMin = 6.4, beltSpan = 0.9;
  const mkStar = (type, name, x, y, vx, vy, over) => {
    const s = U.makeBody(type, Object.assign({name, x, y, vx, vy, r:1.05, visualR:1.05, label:true, labelText:name, labelPriority:6, labelMin:0.3, labelMax:900, ageFrac:0.3, seed:(rnd()*1e9)|0}, over));
    s.baseR = s.r; return s;
  };
  if(kind === 'single'){
    const s = mkStar('star_g', opts.name || 'Aurelia', cx, cy, 0, 0, {physMass:5.0, r:1.05, visualR:1.05, massMsun:1.04});
    U.addBody(scene, s); out.stars.push(s); out.primary = s; frame = s; mu = G*5.0;
    planetDefs = [
      {r:2.7, e:0.04, type:'planet_lava', name:'Cinder', cap:4.4},
      {r:4.1, e:0.03, type:'planet_ocean', name:'Thalassa', cap:4.8},
      {r:5.8, e:0.05, type:'planet_desert', name:'Ochre', cap:4.2},
      {r:8.2, e:0.04, type:'gas_giant', name:'Bandon', cap:6.4},
      {r:12.4, e:0.09, type:'ringed_giant', name:'Halcyon', cap:6.0}
    ];
    beltCount = 18; beltMin = 6.4; beltSpan = 0.9;
  } else {
    // multiple stars orbit a common barycentre; planets are integrated in a barycentre frame
    const defs = kind === 'binary'
      ? [{type:'star_g', name:'Alpha', m:5.6, mm:1.08, rad:1.1}, {type:'star_k', name:'Beta', m:3.8, mm:0.76, rad:0.95}]
      : [{type:'star_g', name:'Alpha', m:5.0, mm:1.05, rad:1.1}, {type:'star_k', name:'Beta', m:3.4, mm:0.72, rad:0.95}, {type:'star_m', name:'Gamma', m:2.4, mm:0.3, rad:0.82}];
    const M = defs.reduce((a,d)=>a+d.m, 0);
    const raw = [];
    if(kind === 'binary'){
      const d = 6.4, A = defs[0], B = defs[1];
      raw.push({x:-d*B.m/M, y:0, d:A}, {x:d*A.m/M, y:0, d:B});
    } else {
      const P = [[-0.3, 0.7], [3.8, -1.0], [-4.2, -1.1]];
      let mx=0,my=0; defs.forEach((d,i)=>{ mx += P[i][0]*d.m; my += P[i][1]*d.m; }); mx/=M; my/=M;
      defs.forEach((d,i)=>raw.push({x:P[i][0]-mx, y:P[i][1]-my, d}));
    }
    let mvx=0, mvy=0;
    for(const o of raw){
      const r = Math.hypot(o.x, o.y) || 1e-6;
      const v = Math.sqrt(G*M/r) * 0.78;
      o.vx = -o.y/r*v; o.vy = o.x/r*v; mvx += o.d.m*o.vx; mvy += o.d.m*o.vy;
    }
    mvx /= M; mvy /= M;
    const stars = raw.map(o => {
      const s = mkStar(o.d.type, o.d.name, cx + o.x, cy + o.y, o.vx - mvx + (opts.vx||0), o.vy - mvy + (opts.vy||0), {physMass:o.d.m, massMsun:o.d.mm, r:o.d.rad, visualR:o.d.rad, labelPriority: o.d.name==='Alpha'?6:5});
      U.addBody(scene, s); out.stars.push(s); return s;
    });
    out.primary = stars[0];
    // barycentre: invisible massless marker that owns the planetary frame
    const mk = U.makeBody('asteroid', {name:'Barycentre', x:cx, y:cy, vx:opts.vx||0, vy:opts.vy||0, physMass:0, massMsun:0, earthMass:0, gravityOff:true, noCollide:true, r:1e-4, visualR:1e-4, glyph:1e-4, glyphCap:1e-4, label:false, seed:7});
    mk.cat = 'marker'; mk.marker = true; mk.satG = G*M; mk.satMass = 1; mk.satSoft = 0.25; mk.showOrbits = true;
    U.addBody(scene, mk); frame = mk; mu = G*M;
    planetDefs = kind === 'binary'
      ? [{r:6.2, e:0.04, type:'planet_lava', name:'Cinder', cap:4.2}, {r:8.6, e:0.03, type:'planet_ocean', name:'Thalassa', cap:4.8}, {r:11.8, e:0.06, type:'gas_giant', name:'Bandon', cap:6.2}, {r:15.2, e:0.1, type:'ringed_giant', name:'Halcyon', cap:6.0}]
      : [{r:7.0, e:0.04, type:'planet_lava', name:'Cinder', cap:4.2}, {r:9.4, e:0.03, type:'planet_ocean', name:'Thalassa', cap:4.6}, {r:12.6, e:0.06, type:'ringed_giant', name:'Halcyon', cap:5.8}];
    beltCount = 14; beltMin = kind === 'binary' ? 4.8 : 5.9; beltSpan = kind === 'binary' ? 1.0 : 0.8;
  }
  out.frame = frame; frame.showOrbits = true;
  let idx = 0;
  const letters = 'bcdefgh';
  for(const od of planetDefs){
    const ang = rnd()*TWO_PI; const varpi = rnd()*TWO_PI;
    const a = od.r; const st = elementsState(mu, a, od.e, ang, varpi);
    const d = T[od.type]; const rr = (d.earth > 50 ? 0.62 : d.earth > 4 ? 0.46 : 0.32);
    const nm = od.name + ' ' + letters[idx];
    const pb = addChild(scene, frame, od.type, {
      name: nm, lx: st.x, ly: st.y, lvx: st.vx, lvy: st.vy, r: rr, visualR: rr, baseR: rr,
      earthMass: d.earth, massMsun: d.earth*3.003e-6, physMass: d.earth*0.00012,
      glyph: od.cap/72, glyphCap: od.cap, orbitR: a, orbitE: od.e, orbitRot: varpi,
      label: true, labelText: nm, labelPriority: 4, labelMin: 0.35, labelMax: 560 / rr, ageFrac: 0.3,
      seed: (rnd()*1e9)|0, ring: od.type === 'ringed_giant', color: d.c1, color2: d.c2, kind: d.kind, tempK: d.temp
    });
    pb._closeZoom = 86/rr; pb._a = a; pb._e = od.e;
    out.planets.push(pb); idx++;
  }
  // debris belt in the shared frame
  for(let i=0;i<beltCount;i++){
    const a = beltMin + rnd()*beltSpan;
    const st = elementsState(mu, a, rnd()*0.08, rnd()*TWO_PI, rnd()*TWO_PI);
    const rr = 0.07 + rnd()*0.07;
    const ab = addChild(scene, frame, 'asteroid', {name:'Belt Rock ' + (i+1), lx:st.x, ly:st.y, lvx:st.vx, lvy:st.vy, r:rr, visualR:rr, baseR:rr, physMass:1e-6, earthMass:1e-6, glyph:0.9/72, glyphCap:0.9, label:false, seed:(rnd()*1e9)|0, color:'#a3937f', color2:'#5e554c'});
    delete ab.orbitR;
  }
  // one moon around the ocean world for flavour
  const ocean = out.planets.find(x=>x.type === 'planet_ocean');
  if(ocean){
    const mr = 0.14, ma = 1.25 + (ocean._a||4) * 0.02, muM = 4*Math.PI*Math.PI*Math.pow(ma,3)/(6.5*6.5);
    ocean.satG = muM; ocean.satMass = 1; ocean.satSoft = mr*0.12; ocean.showOrbits = true;
    const st = elementsState(muM, ma, 0.02, rnd()*TWO_PI, rnd()*TWO_PI);
    const nname = ocean.name.replace(/ [a-z]$/, '') + ' I';
    const mb = addChild(scene, ocean, 'moon', {name:nname, lx:st.x, ly:st.y, lvx:st.vx, lvy:st.vy, r:mr, visualR:mr, baseR:mr, physMass:0.01, earthMass:0.005, massMsun:1.5e-8, glyph:2.4/72, glyphCap:2.4, orbitR:ma, orbitE:0.02, orbitRot:rnd()*TWO_PI, label:true, labelText:nname, labelPriority:3, labelMin:0.9, labelMax:120, ageFrac:0.3, seed:(rnd()*1e9)|0, color:'#c8c6c2', color2:'#8b8883', kind:'rocky'});
    mb._closeZoom = 86/mr; out.moon = mb;
  }
  return out;
};

/* ============================================================
   BUILD CATALOG — every type + spawners
   ============================================================ */
U.BUILD_ITEMS = {};
function bitem(id, o){ o.id=id; U.BUILD_ITEMS[id]=o; }
// Black holes
bitem('smbh',{group:'Black Holes', label:'Supermassive Black Hole', sub:'4 million M☉ seed', type:'smbh', icon:'#ffb15c'});
bitem('imbh',{group:'Black Holes', label:'Intermediate Black Hole', sub:'5,000 M☉', type:'imbh', icon:'#ff9a4d'});
bitem('stellar_bh',{group:'Black Holes', label:'Stellar Black Hole', sub:'10 M☉ collapsed core', type:'stellar_bh', icon:'#ff8a3d'});
bitem('primordial_bh',{group:'Black Holes', label:'Primordial Black Hole', sub:'Ancient micro singularity', type:'primordial_bh', icon:'#ffcf8a'});
// Stars
bitem('star_o',{group:'Stars', label:'O-Type Blue Giant', sub:'28 M☉ · 35,000 K', type:'star_o', icon:'#9cc3ff'});
bitem('star_b',{group:'Stars', label:'B-Type Blue Star', sub:'12 M☉ · 18,000 K', type:'star_b', icon:'#b4d2ff'});
bitem('star_a',{group:'Stars', label:'A-Type White Star', sub:'2.4 M☉ · 8,800 K', type:'star_a', icon:'#e2ecff'});
bitem('star_f',{group:'Stars', label:'F-Type Yellow-White', sub:'1.35 M☉ · 6,700 K', type:'star_f', icon:'#fff3dd'});
bitem('star_g',{group:'Stars', label:'G-Type Yellow Dwarf', sub:'1 M☉ · 5,778 K', type:'star_g', icon:'#ffd98a'});
bitem('star_k',{group:'Stars', label:'K-Type Orange Dwarf', sub:'0.72 M☉ · 4,400 K', type:'star_k', icon:'#ffb56b'});
bitem('star_m',{group:'Stars', label:'M-Type Red Dwarf', sub:'0.28 M☉ · 3,150 K', type:'star_m', icon:'#ff8a63'});
bitem('red_giant',{group:'Stars', label:'Red Giant', sub:'Swollen 55 R☉ envelope', type:'red_giant', icon:'#ff8552'});
bitem('red_supergiant',{group:'Stars', label:'Red Supergiant', sub:'16 M☉ · 620 R☉', type:'red_supergiant', icon:'#ff6f4e'});
bitem('blue_supergiant',{group:'Stars', label:'Blue Supergiant', sub:'22 M☉ · 21,000 K', type:'blue_supergiant', icon:'#a9c9ff'});
bitem('white_dwarf',{group:'Stars', label:'White Dwarf', sub:'Earth-sized stellar ember', type:'white_dwarf', icon:'#d8e8ff'});
bitem('brown_dwarf',{group:'Stars', label:'Brown Dwarf', sub:'Failed star · 55 M♃', type:'brown_dwarf', icon:'#d9664a'});
bitem('protostar',{group:'Stars', label:'Protostar / T Tauri', sub:'Young contracting star', type:'protostar', icon:'#ffad6b'});
bitem('variable',{group:'Stars', label:'Variable Star', sub:'Pulsating Cepheid-like', type:'variable', icon:'#ffe0a0'});
// Special
bitem('pulsar',{group:'Special', label:'Pulsar', sub:'Spinning neutron star', type:'pulsar', icon:'#a8d8ff'});
bitem('magnetar',{group:'Special', label:'Magnetar', sub:'Magnetic neutron star', type:'magnetar', icon:'#d9a6ff'});
bitem('neutron_star',{group:'Special', label:'Neutron Star', sub:'12 km stellar corpse', type:'neutron_star', icon:'#c6e0ff'});
bitem('quasar',{group:'Special', label:'Quasar', sub:'Active galactic nucleus + jets', type:'quasar', icon:'#9fe7ff'});
// Planets
bitem('planet_rocky',{group:'Planets', label:'Rocky Planet', sub:'Cratered terrestrial world', type:'planet_rocky', icon:'#a08064'});
bitem('planet_ocean',{group:'Planets', label:'Ocean World', sub:'Seas, clouds, blue sky', type:'planet_ocean', icon:'#2e74e6'});
bitem('planet_desert',{group:'Planets', label:'Desert World', sub:'Sun-baked dunes & canyons', type:'planet_desert', icon:'#d38a48'});
bitem('planet_ice',{group:'Planets', label:'Ice World', sub:'Frozen volatile crust', type:'planet_ice', icon:'#a9dcff'});
bitem('planet_lava',{group:'Planets', label:'Lava World', sub:'Molten magma oceans', type:'planet_lava', icon:'#ff6a2a'});
bitem('planet_jungle',{group:'Planets', label:'Jungle World', sub:'Emerald forests & seas', type:'planet_jungle', icon:'#1b7d5c'});
bitem('gas_giant',{group:'Planets', label:'Gas Giant', sub:'Banded hydrogen giant', type:'gas_giant', icon:'#e0b07a'});
bitem('ice_giant',{group:'Planets', label:'Ice Giant', sub:'Methane-blue volatile giant', type:'ice_giant', icon:'#6fc3e8'});
bitem('ringed_giant',{group:'Planets', label:'Ringed Gas Giant', sub:'Icy rings + shepherd moons', type:'ringed_giant', icon:'#eacfa4'});
bitem('super_earth',{group:'Planets', label:'Super-Earth', sub:'5.2 M⊕ rocky giant', type:'super_earth', icon:'#3f8de0'});
bitem('dwarf_planet',{group:'Planets', label:'Dwarf Planet', sub:'Pluto-class icy world', type:'dwarf_planet', icon:'#cbb7a1'});
// Moons & small
bitem('moon',{group:'Moons & Small', label:'Moon', sub:'Rocky natural satellite', type:'moon', icon:'#c9c7c2'});
bitem('asteroid',{group:'Moons & Small', label:'Asteroid', sub:'Tumbling rock & metal', type:'asteroid', icon:'#9a8d7e'});
bitem('comet',{group:'Moons & Small', label:'Comet', sub:'Icy body with a Sun-blown tail', type:'comet', icon:'#b9ecff'});
bitem('swarm',{group:'Moons & Small', label:'Asteroid Swarm', sub:'Spawner · 26 rocky debris', spawn:true, icon:'#9a8d8a'});
// Nebulas
bitem('gas_cloud',{group:'Nebula & Gas', label:'Molecular Gas Cloud', sub:'Collapses into new stars', type:'gas_cloud', icon:'#6f7dff'});
bitem('emission_nebula',{group:'Nebula & Gas', label:'Emission Nebula', sub:'Pink hydrogen glow', type:'emission_nebula', icon:'#ff5f9e'});
bitem('reflection_nebula',{group:'Nebula & Gas', label:'Reflection Nebula', sub:'Blue starlight haze', type:'reflection_nebula', icon:'#5b8dff'});
bitem('dark_nebula',{group:'Nebula & Gas', label:'Dark Nebula', sub:'Silhouette dust cloud', type:'dark_nebula', icon:'#382c34'});
bitem('planetary_nebula',{group:'Nebula & Gas', label:'Planetary Nebula', sub:'Glowing dying-star shell', type:'planetary_nebula', icon:'#64e0c1'});
bitem('snr',{group:'Nebula & Gas', label:'Supernova Remnant', sub:'Expanding shock shell', type:'snr', icon:'#ff8b5c'});
// Galaxies
for(const [id,label,sub,ic] of [
  ['spawn_spiral','Spiral Galaxy','Unbarred · ~560 stars','#9fc1ff'], ['spawn_barred','Barred Spiral Galaxy','Barred · ~560 stars','#b6c8ff'],
  ['spawn_elliptical','Elliptical Galaxy','Smooth old stellar swarm','#ffd9a0'], ['spawn_lenticular','Lenticular Galaxy','Disc, bulge, no arms','#ffe6b8'],
  ['spawn_irregular','Irregular Galaxy','Clumpy, tidally disturbed','#ff9bd4'], ['spawn_dwarf_gal','Dwarf Galaxy','Small satellite system','#d6dcff'] ]) bitem(id,{group:'Galaxies', label, sub:'Spawner · live N-body', spawn:true, icon:ic});
// Systems & structures
bitem('system_single',{group:'Systems & Structures', label:'Single Star System', sub:'1 star · 5 planets · live orbits', spawn:true, icon:'#ffd98a'});
bitem('system_binary',{group:'Systems & Structures', label:'Binary Star System', sub:'2 stars · planets · N-body', spawn:true, icon:'#ffe3ad'});
bitem('system_trinary',{group:'Systems & Structures', label:'Trinary Star System', sub:'3 stars · planets · N-body', spawn:true, icon:'#ffc39a'});
bitem('cluster_globular',{group:'Systems & Structures', label:'Globular Cluster', sub:'Spawner · dense old star swarm', spawn:true, icon:'#ffe0aa'});
bitem('cluster_galaxy',{group:'Systems & Structures', label:'Galaxy Cluster', sub:'Spawner · 7 galaxies + halo', spawn:true, icon:'#ffb980'});
bitem('system_solar',{group:'Systems & Structures', label:'Solar System', sub:'Spawner · Sun, 8 planets, moons, belts', spawn:true, icon:'#ffd98a'});
bitem('seed_galaxy',{group:'Systems & Structures', label:'Galaxy Seed', sub:'SMBH + gas cloud to grow your own', spawn:true, icon:'#e0a3ff'});

U.BUILD_ORDER = ['Black Holes','Stars','Special','Planets','Moons & Small','Nebula & Gas','Galaxies','Systems & Structures'];
U.BUILD_DEFAULT = {pulsar:'Special',magnetar:'Special',neutron_star:'Special',quasar:'Special'};
})();
