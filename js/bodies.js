/* Universe Physics Simulator — body catalogue, stellar evolution, collisions */
(function(){
'use strict';
const U = window.U;
const RSUN = 696340, REARTH = 6371, RJUP = 69911, AU_KM = 1.495978707e8;
U.RSUN = RSUN; U.REARTH = REARTH; U.RJUP = RJUP; U.AU_KM = AU_KM;
const T = U.TYPES = {};
function def(id, o){ o.id=id; T[id]=o; return o; }

/* ---- Stars ---- */
def('star_o',{name:'O-Type Star',short:'O blue giant',cat:'stars',mass:28,radKm:9.2*RSUN,temp:35000,c1:'#9cc3ff',c2:'#e8f2ff',life:8,phase:'main',desc:'Rare, ferocious blue giant. Burns through its fuel in a few million years and ends as a black hole.'});
def('star_b',{name:'B-Type Star',short:'B blue star',cat:'stars',mass:12,radKm:5.4*RSUN,temp:18000,c1:'#b4d2ff',c2:'#f2f8ff',life:35,phase:'main',desc:'Hot blue-white star. Ionises nearby gas into glowing emission nebulas and dies in a supernova.'});
def('star_a',{name:'A-Type Star',short:'A white star',cat:'stars',mass:2.4,radKm:1.9*RSUN,temp:8800,c1:'#e2ecff',c2:'#ffffff',life:650,phase:'main',desc:'White main-sequence star such as Sirius. Lives for roughly a billion years before settling into a white dwarf.'});
def('star_f',{name:'F-Type Star',short:'F yellow-white',cat:'stars',mass:1.35,radKm:1.3*RSUN,temp:6700,c1:'#fff3dd',c2:'#ffffff',life:3200,phase:'main',desc:'Yellow-white star, a little hotter and brighter than the Sun. Ends as a white dwarf.'});
def('star_g',{name:'G-Type Yellow Dwarf',short:'G yellow dwarf',cat:'stars',mass:1.0,radKm:1.0*RSUN,temp:5778,c1:'#ffd98a',c2:'#fff7d6',life:10000,phase:'main',desc:'A yellow dwarf like our Sun. Swells into a red giant, sheds a planetary nebula, then leaves a white dwarf.'});
def('star_k',{name:'K-Type Orange Dwarf',short:'K orange dwarf',cat:'stars',mass:0.72,radKm:0.78*RSUN,temp:4400,c1:'#ffb56b',c2:'#ffe7c4',life:32000,phase:'main',desc:'Long-lived orange star, cooler than the Sun yet far more stable. A quiet harbour for planets.'});
def('star_m',{name:'M-Type Red Dwarf',short:'M red dwarf',cat:'stars',mass:0.28,radKm:0.36*RSUN,temp:3150,c1:'#ff8a63',c2:'#ffd0b0',life:100000,phase:'main',desc:'The most common star in the universe. Faint, miserly with fuel, and able to burn for trillions of years.'});
def('red_giant',{name:'Red Giant',short:'Swollen old star',cat:'stars',mass:1.1,radKm:55*RSUN,temp:3600,c1:'#ff8552',c2:'#ffd0a6',life:10000,phase:'giant',desc:'An ageing star whose core has run out of hydrogen. Its outer layers balloon and cool to a glowing orange-red.'});
def('red_supergiant',{name:'Red Supergiant',short:'Dying massive star',cat:'stars',mass:16,radKm:620*RSUN,temp:3500,c1:'#ff6f4e',c2:'#ffc09c',life:8.5,phase:'super',desc:'A colossal, unstable star near the end of its short life. It will detonate as a core-collapse supernova.'});
def('blue_supergiant',{name:'Blue Supergiant',short:'Luminous massive star',cat:'stars',mass:22,radKm:28*RSUN,temp:21000,c1:'#a9c9ff',c2:'#f4f9ff',life:7.5,phase:'super',desc:'A blue supergiant such as Rigel: enormous, brilliant, and destined for a spectacular supernova.'});
def('white_dwarf',{name:'White Dwarf',short:'Stellar ember',cat:'stars',mass:0.65,radKm:0.012*RSUN,temp:11000,c1:'#d8e8ff',c2:'#ffffff',life:1e7,phase:'remnant',compact:true,desc:'The Earth-sized, crystalising core left behind by a Sun-like star. No fusion remains — it simply cools for eternity.'});
def('brown_dwarf',{name:'Brown Dwarf',short:'Failed star',cat:'stars',mass:0.055,radKm:0.09*RSUN,temp:1700,c1:'#d9664a',c2:'#ffb07a',life:1e8,phase:'failed',compact:true,desc:'More massive than a planet, too light to sustain hydrogen fusion. It glows faintly in infrared and slowly fades.'});
def('protostar',{name:'Protostar / T Tauri',short:'Young forming star',cat:'stars',mass:1.0,radKm:2.6*RSUN,temp:3900,c1:'#ffad6b',c2:'#ffe4c0',life:10000,phase:'protostar',desc:'A young star still contracting under gravity and feeding from its birth cloud. Unstable and intensely active.'});
def('variable',{name:'Variable Star',short:'Pulsating star',cat:'stars',mass:1.6,radKm:38*RSUN,temp:5400,c1:'#ffe0a0',c2:'#fff5dd',life:6000,phase:'main',variable:true,desc:'A pulsating star whose outer layers rhythmically swell and dim, like a cosmic heartbeat.'});

/* ---- Compact objects ---- */
def('pulsar',{name:'Pulsar',short:'Spinning neutron star',cat:'special',mass:1.5,radKm:12,temp:600000,c1:'#a8d8ff',c2:'#ffffff',life:1e8,phase:'remnant',compact:true,desc:'A rapidly spinning, magnetised neutron star. Its lighthouse-like radio beams sweep past us with clockwork precision.'});
def('magnetar',{name:'Magnetar',short:'Magnetic neutron star',cat:'special',mass:1.6,radKm:11,temp:900000,c1:'#d9a6ff',c2:'#f6e6ff',life:1e8,phase:'remnant',compact:true,desc:'A neutron star with a magnetic field a quadrillion times stronger than Earth’s. Its twitching crust releases bursts of gamma rays.'});
def('neutron_star',{name:'Neutron Star',short:'Stellar corpse',cat:'special',mass:1.4,radKm:11.5,temp:500000,c1:'#c6e0ff',c2:'#ffffff',life:1e8,phase:'remnant',compact:true,desc:'The crushed core of a massive star: a city-sized sphere of neutrons so dense a teaspoon would weigh a mountain.'});
def('quasar',{name:'Quasar',short:'Active galactic nucleus',cat:'special',mass:2e8,radKm:3.6e8,temp:1e5,c1:'#9fe7ff',c2:'#ffd18a',life:1e9,phase:'bh',compact:true,desc:'A supermassive black hole feeding so furiously that its accretion disc outshines its entire galaxy. Twin relativistic jets blast outward.'});

/* ---- Black holes ---- */
def('smbh',{name:'Supermassive Black Hole',short:'Galactic core',cat:'blackholes',mass:4e6,radKm:1.2e7,temp:0,c1:'#ffb15c',c2:'#ffe9c9',life:0,phase:'bh',bh:true,desc:'Millions to billions of solar masses lurking at the heart of a galaxy. When fed, it powers a quasar.'});
def('imbh',{name:'Intermediate Black Hole',short:'Hundreds–thousands M☉',cat:'blackholes',mass:5000,radKm:1.5e4,temp:0,c1:'#ffab5a',c2:'#ffe5bd',life:0,phase:'bh',bh:true,desc:'The elusive middleweight class, between stellar-mass black holes and the giants in galactic cores.'});
def('stellar_bh',{name:'Stellar Black Hole',short:'Collapsed star',cat:'blackholes',mass:10,radKm:30,temp:0,c1:'#ffa653',c2:'#ffe3b8',life:0,phase:'bh',bh:true,desc:'Formed when a massive star’s core collapses. Typically 5–20 solar masses, it can be detected by its X-ray glow as it feeds.'});
def('primordial_bh',{name:'Primordial Black Hole',short:'Ancient micro black hole',cat:'blackholes',mass:1e-6,radKm:0.00015,temp:0,c1:'#ffc178',c2:'#fff0da',life:0,phase:'bh',bh:true,desc:'A hypothetical black hole forged in the first fraction of a second after the Big Bang. Could be smaller than an atom yet heavier than a mountain.'});

/* ---- Planets ---- */
def('planet_rocky',{name:'Rocky Planet',short:'Terrestrial world',cat:'planets',earth:0.35,radKm:3400,temp:270,c1:'#a08064',c2:'#e0b98e',kind:'rocky',desc:'A cratered, airless or thin-aired ball of silicate rock and iron. Mercury and Mars are rocky worlds.'});
def('planet_ocean',{name:'Ocean World',short:'Liquid-water world',cat:'planets',earth:1,radKm:6371,temp:288,c1:'#2e74e6',c2:'#7ee3c0',kind:'ocean',desc:'A temperate world with deep seas, drifting continents and a thick blue atmosphere. The cradle of life as we know it.'});
def('planet_desert',{name:'Desert World',short:'Arid world',cat:'planets',earth:0.6,radKm:5100,temp:330,c1:'#d38a48',c2:'#ffd490',kind:'desert',desc:'Dry, dusty and sun-baked. Vast dune seas and canyon systems scar its ochre crust under a thin haze.'});
def('planet_ice',{name:'Ice World',short:'Frozen world',cat:'planets',earth:0.5,radKm:4800,temp:170,c1:'#a9dcff',c2:'#f2fbff',kind:'ice',desc:'A frozen shell of water ice, methane frost and nitrogen glaciers wrapped around a rocky heart.'});
def('planet_lava',{name:'Lava World',short:'Molten world',cat:'planets',earth:1.4,radKm:7200,temp:1350,c1:'#2c1a18',c2:'#ff6a2a',kind:'lava',desc:'A young, hellish world of magma oceans and glowing fissures under a choking volcanic sky.'});
def('planet_jungle',{name:'Jungle World',short:'Lush living world',cat:'planets',earth:1.2,radKm:6900,temp:301,c1:'#1b7d5c',c2:'#9be36c',kind:'jungle',desc:'Dense forests, humid coastlines and teeming shallow seas. A verdant biosphere paints its surface emerald.'});
def('gas_giant',{name:'Gas Giant',short:'Hydrogen–helium giant',cat:'planets',earth:318,radKm:69911,temp:165,c1:'#e0b07a',c2:'#b26c3d',kind:'gas',desc:'A colossal ball of hydrogen and helium with banded clouds, storms larger than worlds and crushing gravity.'});
def('ice_giant',{name:'Ice Giant',short:'Volatile-rich giant',cat:'planets',earth:14.5,radKm:25362,temp:72,c1:'#6fc3e8',c2:'#3d6fca',kind:'icegiant',desc:'A frigid giant of water, ammonia and methane surrounding a rocky core. Methane gives it a serene azure hue.'});
def('ringed_giant',{name:'Ringed Gas Giant',short:'World with rings',cat:'planets',earth:95,radKm:58232,temp:95,c1:'#eacfa4',c2:'#c18b5a',kind:'gas',ring:true,desc:'A gas giant encircled by billions of icy ring particles, shepherded by tiny shepherd moons.'});
def('super_earth',{name:'Super-Earth',short:'Massive rocky world',cat:'planets',earth:5.2,radKm:9800,temp:250,c1:'#3f8de0',c2:'#8bd0ec',kind:'ocean',desc:'A rocky planet several times heavier than Earth. It may hold deep oceans, thick atmospheres and dramatic mountain ranges.'});
def('dwarf_planet',{name:'Dwarf Planet',short:'Small icy/rocky world',cat:'planets',earth:0.0022,radKm:2376,temp:44,c1:'#cbb7a1',c2:'#8a7363',kind:'rocky',desc:'Round enough for gravity to shape it, yet too small to clear its orbital neighbourhood. Pluto is the most famous.'});

/* ---- Moons & small bodies ---- */
def('moon',{name:'Moon',short:'Natural satellite',cat:'small',earth:0.0123,radKm:1737,temp:250,c1:'#c9c7c2',c2:'#8c8a86',kind:'rocky',desc:'A natural satellite locked in orbit around a planet or dwarf planet.'});
def('asteroid',{name:'Asteroid',short:'Rocky debris',cat:'small',earth:1e-6,radKm:120,temp:180,c1:'#9a8d7e',c2:'#5e554c',kind:'asteroid',desc:'An irregular lump of rock and metal left over from planet formation, ranging from metres to hundreds of kilometres.'});
def('comet',{name:'Comet',short:'Icy wanderer',cat:'small',earth:1e-10,radKm:6,temp:150,c1:'#b9ecff',c2:'#ffffff',kind:'comet',desc:'A dirty snowball of ice and dust. Near a star its ices sublimate, raising a glowing coma and a long tail that always points away from the star.'});

/* ---- Nebulas & gas ---- */
def('emission_nebula',{name:'Emission Nebula',short:'Glowing hydrogen cloud',cat:'nebula',mass:8000,radKm:20*9.461e12,temp:10000,c1:'#ff5f9e',c2:'#ff9bd0',kind:'emission',desc:'Hydrogen gas lit up by ultraviolet radiation from hot young stars. It glows pink-red and marks active star birth.'});
def('reflection_nebula',{name:'Reflection Nebula',short:'Blue starlight haze',cat:'nebula',mass:500,radKm:6*9.461e12,temp:100,c1:'#5b8dff',c2:'#a9c8ff',kind:'reflection',desc:'Dust grains scattering the blue light of nearby stars. Unlike emission nebulas, it makes no light of its own.'});
def('dark_nebula',{name:'Dark Nebula',short:'Light-eating dust cloud',cat:'nebula',mass:300,radKm:8*9.461e12,temp:20,c1:'#17111b',c2:'#5a3c2e',kind:'dark',desc:'Dense, cold dust that blocks the light of stars behind it, silhouetted as a dark horsehead or coalsack.'});
def('planetary_nebula',{name:'Planetary Nebula',short:'Dying star’s shell',cat:'nebula',mass:0.8,radKm:1.5*9.461e12,temp:12000,c1:'#64e0c1',c2:'#ff9ad5',kind:'planetary',desc:'A glowing shell of gas exhaled by a dying Sun-like star, lit by the white-hot core it left behind.'});
def('snr',{name:'Supernova Remnant',short:'Expanding shock shell',cat:'nebula',mass:5,radKm:15*9.461e12,temp:1e7,c1:'#ff8b5c',c2:'#ad6bff',kind:'snr',desc:'A shredded shell of stellar debris expanding at thousands of kilometres per second, enriched with heavy elements.'});
def('gas_cloud',{name:'Molecular Gas Cloud',short:'Star-forming nursery',cat:'nebula',mass:40000,radKm:25*9.461e12,temp:25,c1:'#6f7dff',c2:'#ff78c8',kind:'cloud',desc:'A cold, dense cloud of hydrogen and dust. Gravity — or a passing shock — makes it collapse into a clutch of new stars.'});

/* ---- Galaxy markers (used in Observable Universe and compact cards) ---- */
def('gal_spiral',{name:'Spiral Galaxy',short:'Grand-design spiral',cat:'galaxy',mass:8e10,radKm:100000*9.461e12,temp:0,c1:'#bcd2ff',c2:'#ffe0a8',gtype:'spiral',desc:'A rotating disc of stars, gas and dust with arms wound by density waves. Stars form along the arms.'});
def('gal_barred',{name:'Barred Spiral Galaxy',short:'Barred spiral',cat:'galaxy',mass:1e11,radKm:105000*9.461e12,temp:0,c1:'#bcd2ff',c2:'#ffd59a',gtype:'barred',desc:'A spiral galaxy with a straight bar of stars across its centre — like our Milky Way. The bar funnels gas inward.'});
def('gal_elliptical',{name:'Elliptical Galaxy',short:'Smooth old galaxy',cat:'galaxy',mass:2e11,radKm:120000*9.461e12,temp:0,c1:'#ffe0a6',c2:'#ffb36b',gtype:'elliptical',desc:'A smooth, ellipsoid swarm of mostly old red and yellow stars. Little gas remains to form new ones.'});
def('gal_lenticular',{name:'Lenticular Galaxy',short:'Disc without arms',cat:'galaxy',mass:1.5e11,radKm:90000*9.461e12,temp:0,c1:'#ffe6b8',c2:'#d8b08a',gtype:'lenticular',desc:'A galaxy with a central bulge and a flat disc but no spiral arms: it has used up or lost its star-forming gas.'});
def('gal_irregular',{name:'Irregular Galaxy',short:'Chaotic dwarf/irregular',cat:'galaxy',mass:3e9,radKm:30000*9.461e12,temp:0,c1:'#9fd3ff',c2:'#ff92c8',gtype:'irregular',desc:'A clumpy, asymmetric galaxy, often distorted by tides from a larger neighbour. Bursts of star formation light it up.'});
def('gal_dwarf_node',{name:'Dwarf Galaxy',short:'Small satellite galaxy',cat:'galaxy',mass:2e8,radKm:8000*9.461e12,temp:0,c1:'#d6dcff',c2:'#ffd9b0',gtype:'dwarf',desc:'A small, low-luminosity galaxy. Hundreds orbit massive galaxies like the Milky Way.'});

U.PLANET_DESC = {};
U.STAR_TYPES = ['star_o','star_b','star_a','star_f','star_g','star_k','star_m'];
U.BH_TYPES = ['smbh','imbh','stellar_bh','primordial_bh'];
U.COMPACT_TYPES = ['pulsar','magnetar','neutron_star','white_dwarf'];

/* ---------- Factory ---------- */
const CAT_OF_BH = new Set(['smbh','imbh','stellar_bh','primordial_bh']);
U.isBH = b=> !!b && (CAT_OF_BH.has(b.type) || b.type==='quasar');
U.isCompact = b=> !!b && (U.COMPACT_TYPES.includes(b.type) || U.isBH(b) || b.type==='brown_dwarf');
U.isStarLike = b=> !!b && (b.cat==='stars' || b.cat==='special' || CAT_OF_BH.has(b.type));

U.lifeSecondsFor = function(lifeMyr){
  return U.clamp(18 * Math.pow(Math.max(lifeMyr,0.5)/8, 0.27), 20, 300);
};
U.defaultPhysMass = function(type){
  const d = T[type]; if(!d) return 1;
  if(CAT_OF_BH.has(type) || type==='quasar') return type==='smbh'?80:type==='imbh'?30:type==='quasar'?100:type==='stellar_bh'?10:0.04;
  if(d.cat==='stars' || d.cat==='special') return 1 + Math.min(6, Math.log10((d.mass||1)+1)*1.6) + (d.compact?1.5:0);
  if(d.cat==='planets') return 0.035 + 0.24*Math.pow(d.earth||1,0.42);
  if(d.cat==='small') return d.id==='moon'?0.04:d.id==='asteroid'?0.004:0.0005;
  if(d.cat==='nebula') return 6 + Math.log10((d.mass||1)+1);
  if(d.cat==='galaxy') return 120;
  return 1;
};
U.defaultRadius = function(type){
  const d = T[type]; if(!d) return 1;
  if(type==='smbh') return 0.82; if(type==='imbh') return 0.62; if(type==='stellar_bh'||type==='primordial_bh') return 0.34;
  if(type==='quasar') return 0.95;
  if(d.cat==='galaxy') return 2.0;
  if(d.cat==='stars' || d.cat==='special'){ return type==='red_supergiant'?1.8:type==='red_giant'?1.3:type==='white_dwarf'||d.compact?0.32:(type==='star_o'||type==='star_b'||type==='blue_supergiant'?1.25:type==='star_m'?0.62:0.9); }
  if(d.cat==='planets') return d.earth>50?1.05:d.earth>5?0.82:0.55;
  if(d.cat==='small') return type==='moon'?0.3:type==='asteroid'?0.16:0.18;
  if(d.cat==='nebula') return 1.7;
  return 1;
};
U.makeBody = function(type, over){
  const d = T[type]; if(!d) throw new Error('Unknown body type '+type);
  over = over || {};
  const b = {
    id:null, name: over.name || d.name, type, cat: over.cat || d.cat,
    x: over.x||0, y: over.y||0, vx: over.vx||0, vy: over.vy||0,
    parentId: over.parentId || null,
    lx: over.lx, ly: over.ly, lvx: over.lvx, lvy: over.lvy,
    physMass: over.physMass ?? U.defaultPhysMass(type),
    r: over.r ?? U.defaultRadius(type),
    visualR: over.visualR ?? over.r ?? U.defaultRadius(type),
    rKm: over.radKm ?? d.radKm ?? 5000,
    massMsun: over.massMsun ?? (d.mass ?? 0),
    earthMass: over.earthMass ?? (d.earth ?? 0),
    tempK: over.tempK ?? (d.temp ?? 3000),
    ageFrac: over.ageFrac ?? (d.phase==='bh'||d.phase==='remnant'||d.phase==='failed' ? 0.35 : 0.22),
    phase: over.phase || d.phase || 'main',
    color: over.color || d.c1 || '#ffffff', color2: over.color2 || d.c2 || '#ffffff',
    seed: over.seed ?? over._seed ?? (Math.random()*1e9)|0,
    variant: over.variant || null, decor: over.decor || null,
    gravityOff: over.gravityOff || false,
    noCollide: over.noCollide || false,
    finalType: over.finalType || null,
    ring: over.ring ?? !!d.ring, ringColor: over.ringColor || null,
    kind: over.kind ?? d.kind ?? null, gtype: over.gtype ?? d.gtype ?? null, arms: over.arms ?? null,
    glyph: over.glyph, glyphCap: over.glyphCap, label: over.label !== undefined ? over.label : false,
    labelText: over.labelText !== undefined ? over.labelText : (typeof over.label === 'string' ? over.label : null),
    labelSub: over.labelSub !== undefined ? over.labelSub : null,
    labelPriority: over.labelPriority ?? 1,
    labelSize: over.labelSize ?? 10,
    labelColor: over.labelColor || null,
    labelMin: over.labelMin ?? 0, labelMax: over.labelMax ?? Infinity,
    orbitR: over.orbitR, orbitE: over.orbitE || 0, orbitRot: over.orbitRot || 0, orbitColor: over.orbitColor || null,
    _auScale: over._auScale || 0,
    ringTilt: over.ringTilt ?? 0, alpha: over.alpha, dir: over.dir ?? 1, flat: over.flat,
    free: !!over.free, webNode: !!over.webNode, big: !!over.big, parentName: over.parentName || null,
    phaseTime: 0, flare: over.flare ?? 0, age: over.age ?? 0, life: over.life ?? 0, origin: over.origin || null,
    galaxyId: over.galaxyId || null, nodeKind: over.nodeKind || null,
    beacon: over.beacon || false, glowR: over.glowR, spinPhase: over.spinPhase ?? Math.random()*6.28,
    temp: over.temp || 0, jets: over.jets, dim: over.dim || 0, collapse: over.collapse,
    vr: over.vr, vrMax: over.vrMax, fade: over.fade
  };
  b.baseR = b.r;
  b.lifeMyr = over.lifeMyr ?? d.life ?? 0;
  b.lifeSec = over.lifeSec ?? U.lifeSecondsFor(b.lifeMyr || 10000);
  if(b.glyph === undefined) b.glyph = b.r; if(b.glyphCap === undefined) b.glyphCap = Math.max(1.4, b.r*8);
  return b;
};
U.refreshType = function(b){
  const d = T[b.type]; if(!d) return;
  b.cat = d.cat; b.color = d.c1; b.color2 = d.c2; b.tempK = d.temp;
  if(d.cat==='planets' || d.cat==='small'){ b.earthMass = d.earth; b.rKm = d.radKm; } else if(d.cat==='blackholes'){ b.massMsun = d.mass; b.rKm = d.radKm; } else { if(b.massMsun<=0) b.massMsun = d.mass||1; b.rKm = d.radKm || b.rKm; }
  if(d.cat==='stars' || d.cat==='special'){ if(!b.finalType){ b.massMsun = d.mass; b.rKm = d.radKm; } }
};

/* star type from mass for merges / formation */
U.starTypeForMass = function(m){
  if(m >= 20) return 'star_o'; if(m >= 8) return 'star_b'; if(m >= 1.8) return 'star_a'; if(m >= 1.15) return 'star_f'; if(m >= 0.8) return 'star_g'; if(m >= 0.45) return 'star_k'; return 'star_m';
};
U.starPhaseForMass = function(m){ return m >= 8 ? (m >= 16 ? 'super' : 'main') : 'main'; };

/* ---------- Time helpers ---------- */
U.simDt = 0; // set by app each step for FX updates
U.advanceScene = function(scene, dtSim){
  U.simDt = dtSim;
  scene.elapsed += dtSim;
  scene.clockMyr += dtSim * 12; // compressed cosmic clock, displayed as elapsed sim time
  U.advancePhysics(scene, dtSim);
  U.evolve(scene, dtSim);
  U.updateExpansion(scene, dtSim);
  U.updateFx(scene, dtSim);
  U.handleCollisions(scene);
  U.compact(scene);
  for(const g of scene.galaxies){ const c = g.coreId ? scene.bodyMap.get(g.coreId) : null; if(c){ g.x = c.x; g.y = c.y; } }
};
U.updateExpansion = function(scene, dtSim){
  if(!scene.expansion || !scene.expansionOn || !scene.h0) return;
  const rate = scene.h0;
  scene.scaleFactor = Math.min(scene.scaleFactor + rate*dtSim, 1.22);
  const lim = scene.viewRadius*1.003;
  for(const b of scene.bodies){
    if(b.dead || b.parentId || b.decor || !b.free || !b.gravityOff) continue;
    const r = Math.hypot(b.x,b.y); if(r > lim || r < 1e-9) continue;
    const grow = 1 + rate*dtSim;
    b.x *= grow; b.y *= grow;
    const k = rate*0.35; b.vx += b.x*k; b.vy += b.y*k;
    const nr = Math.hypot(b.x,b.y); if(nr > lim){ b.x *= lim/nr; b.y *= lim/nr; }
  }
  for(const c of scene.clusters){ if(c.free){ const grow=1+rate*dtSim; c.x*=grow; c.y*=grow; const r=Math.hypot(c.x,c.y); if(r>lim){ c.x*=lim/r; c.y*=lim/r; } } }
  for(const e of scene.edges){ const a=scene.bodyMap.get(e.a); if(a && a.free && !a.gravityOff){ e.x=a.x; e.y=a.y; } }
};

/* ---------- Evolution ---------- */
function frameParent(scene, b){ return b.parentId ? scene.bodyMap.get(b.parentId) : null; }
function spawnWorldNebula(scene, b, type, opts){
  // spawns in the same coordinate frame as b (root or sibling)
  const d = T[type]; const base = b.baseR || b.r || 0.3;
  const isChild = !!b.parentId; const p = isChild ? scene.bodyMap.get(b.parentId) : null;
  const visR = opts.visualR ?? (isChild ? base*Math.max(18, 28) : base*Math.max(14, 22));
  const nb = U.makeBody(type, {
    name: opts.name || (b.name.split(' ')[0] + ' Remnant'), seed:(Math.random()*1e9)|0,
    r: visR, visualR: visR, physMass: opts.physMass ?? 3, noCollide: true, grav:false,
    x: isChild ? 0 : b.x, y: isChild ? 0 : b.y, vx: isChild ? 0 : b.vx, vy: isChild ? 0 : b.vy,
    ageFrac:0.3, origin:'sn'
  });
  nb._auScale = b._auScale||0; nb.marker = false;
  if(type==='snr'){ nb.age = 0; nb.life = 42; nb.maxScale = 1.85; nb.gy = 0.55; }
  if(isChild){ nb.parentId = b.parentId; nb.lx = b.lx; nb.ly = b.ly; nb.lvx = b.lvx; nb.lvy = b.lvy; }
  U.addBody(scene, nb); return nb;
}
function removeWithChildren(scene, b){ U.killBody(scene, b, {keepGalaxy:false}); }

U.triggerSupernova = function(scene, b, opts){
  opts = opts || {};
  const parent = frameParent(scene, b);
  const x = b.x, y = b.y;
  const rb = b.baseR || b.r;
  // remove any existing frame children (planets etc.) when their star explodes
  for(const c of scene.bodies.slice()){ if(!c.dead && c.parentId === b.id) removeWithChildren(scene, c); }
  const coreMass = Math.max(1.4, Math.min(opts.coreMass ?? (b.massMsun>18 ? 8 : 1.5), 40));
  let remnantType = (b.massMsun >= 20 || (opts.coreMass && opts.coreMass >= 8)) ? 'stellar_bh' : 'neutron_star';
  const nb = U.makeBody(remnantType, {
    name: b.name + ' Remnant', seed:b.seed,
    r: rb*0.32, visualR: rb*0.32, physMass: Math.max(1.2, b.physMass*0.4),
    x, y, vx:b.vx, vy:b.vy, massMsun: coreMass, phase:'remnant', ageFrac:0.3
  });
  nb.baseR = Math.max(rb*0.32, 1e-6); nb._auScale = b._auScale||0;
  nb.glyph = b.glyph; nb.glyphCap = b.glyphCap; nb.label = b.label; nb.lifeMyr = 1e8;
  nb._auScale = b._auScale||0;
  if(parent){ nb.parentId = parent.id; nb.lx=b.lx; nb.ly=b.ly; nb.lvx=b.lvx; nb.lvy=b.lvy; nb.x=0; nb.y=0; nb.vx=0; nb.vy=0; }
  else { nb.x = b.x; nb.y = b.y; nb.vx = b.vx; nb.vy = b.vy; }
  U.addBody(scene, nb);
  // Remnant is the same gravitational object: carry weight into the new body
  const snr = spawnWorldNebula(scene, b, 'snr', {name: b.name + ' SNR', visualR: rb*(parent? 34 : 26), physMass: 2, });
  snr.galaxyId = b.galaxyId;
  U.killBody(scene, b, {children:false, keepGalaxy:true});
  scene.fx.push({kind:'ring', x, y, r: rb*3, vr: (parent? rb*95 : rb*70), life:0, maxLife:1.9, color:'#ffe4c2', width:2.6, alpha:0.8, layer: parent? parent.id : null});
  scene.fx.push({kind:'ring', x, y, r: rb*2, vr: (parent? rb*60 : rb*45), life:0, maxLife:2.6, color:'#ff9b6a', width:5, alpha:0.35, layer: parent? parent.id : null});
  U.spawnSparks(scene, x, y, 26, '#ffd6a8', (parent? rb*40 : rb*18), 1.3, parent? parent.id : null);
  U.event('flash', {strength: parent? 0.32 : 0.45});
  U.flag('Supernova: ' + b.name + ' exploded', 'supernova');
  return nb;
};

function transformToPhase(scene, b, newType, phase, opts){
  opts = opts || {};
  const d = T[newType]; const wasCat = b.cat; const hadChildren = scene.bodies.some(c=>c.parentId===b.id && !c.dead);
  b.type = newType; b.cat = d.cat; b.phase = phase;
  b.color = d.c1; b.color2 = d.c2; b.tempK = opts.tempK ?? d.temp;
  const base = b.baseR || b.r;
  if(phase==='giant'){ b.r = base*2.6; b.visualR = b.r; b.massMsun = d.mass; b.rKm = d.radKm; }
  else if(phase==='super'){ b.r = base*3.1; b.visualR = b.r; b.rKm = d.radKm; b.massMsun = Math.max(b.massMsun, d.mass); }
  else if(phase==='remnant'){
    b.r = base*0.035; b.visualR = b.r; b.rKm = d.radKm || 12; b.massMsun = opts.mass ?? 0.62; b.lifeMyr = 1e7; b.ageFrac = 0;
  }
  else { // main
    b.r = base; b.visualR = base;
  }
  b._hadChildren = hadChildren;
  U.spawnSparks(scene, b.x, b.y, 6, b.color, Math.max(base*(hadChildren?30:12), 0.2), 0.8, b.parentId||null);
  return b;
}

function lowMassDeath(scene, b){
  // planetary nebula + white dwarf
  const parent = frameParent(scene, b); const hadChildren = scene.bodies.some(c=>c.parentId===b.id && !c.dead);
  const nebType = hadChildren ? 'planetary_nebula' : 'planetary_nebula';
  const pn = spawnWorldNebula(scene, b, 'planetary_nebula', {name: b.name + ' Nebula', visualR: (b.baseR||b.r)*(parent? 26 : 18), physMass: 0.4});
  pn._auScale = b._auScale||0;
  if(parent){ pn.parentId = parent.id; pn.lx=b.lx; pn.ly=b.ly; pn.lvx=b.lvx; pn.lvy=b.lvy; pn.x=0;pn.y=0;pn.vx=0;pn.vy=0; }
  pn.vr = pn.visualR*0.045; pn.vrMax = pn.visualR*2.1; pn.fade = true; pn.life = 55; pn.age = 0;
  transformToPhase(scene, b, 'white_dwarf', 'remnant', {mass: 0.62});
  b.name = b.name.replace(' (evolved)','') + (b.name.endsWith('Remnant')?'':' Remnant');
  b.glyph = Math.max(b.glyph||0, b.baseR||0.1); b.glyphCap = Math.max(6, (b.baseR||0.1)*16);
  U.flag(b.name.replace(' Remnant','') + ' shed a planetary nebula → white dwarf', 'evolution');
}

U.evolve = function(scene, dtSim){
  if(dtSim <= 0) return;
  const newBodies = [];
  // star evolution
  for(const b of scene.bodies){
    if(b.dead || b.decor) continue;
    if(b.cat === 'nebula'){ continue; } // handled below
    if(b.cat !== 'stars' && b.cat !== 'special') continue;
    if(b.type === 'brown_dwarf'){ b.ageFrac = Math.min(1.1, b.ageFrac + dtSim/(b.lifeSec*4)); continue; }
    if(U.isBH(b) || b.phase==='remnant' || b.phase==='bh'){ b.ageFrac += dtSim/(b.lifeSec*20); continue; }
    if(b.massMsun <= 0){ continue; }
    b.ageFrac += dtSim / Math.max(5, b.lifeSec);
    if(b.phase === 'protostar'){
      if(b.ageFrac >= 0.16){
        const ft = b.finalType || U.starTypeForMass(b.massMsun || 1);
        const d = T[ft];
        b.type = ft; b.finalType = null; b.massMsun = d.mass; b.rKm = d.radKm; b.color = d.c1; b.color2 = d.c2; b.tempK = d.temp;
        b.r = b.baseR = b.baseR*1.0; b.visualR = b.r; b.phase = U.starPhaseForMass(d.mass);
        b.lifeMyr = d.life; b.ageFrac = Math.max(0.01, (b.ageFrac-0.16)*0.8);
        b.lifeSec = U.lifeSecondsFor(d.life) * (d.mass>=8?1:1);
        U.flag(b.name + ' ignited → ' + d.short, 'evolution');
      }
      continue;
    }
    // Enter giant / supergiant phase
    const massive = b.massMsun >= 8;
    if(b.phase === 'main'){
      const giantAt = massive ? 0.9 : 0.86;
      if(b.ageFrac >= giantAt){
        let nt = massive ? (b.massMsun >= 18 || b.type==='star_o' ? 'red_supergiant' : 'blue_supergiant') : 'red_giant';
        if(massive && b.type==='star_b') nt = Math.random()<0.5 ? 'red_supergiant':'blue_supergiant';
        transformToPhase(scene, b, nt, massive ? 'super' : 'giant');
        b.ageFrac = giantAt + (b.ageFrac-giantAt)*0.75;
        U.flag(b.name + ' is swelling into a ' + T[nt].name.toLowerCase(), 'evolution');
      }
    }
    if(b.ageFrac >= 1 && b.phase !== 'remnant'){
      if(b.phase === 'super' || massive){
        if(!b._snDone){ b._snDone = true; newBodies.push({sn:b}); }
      } else {
        lowMassDeath(scene, b);
      }
      b.ageFrac = 1;
    }
    // cap leftover age of stars that are about to be processed
    if(b.ageFrac > 1.25) b.ageFrac = 1.25;
  }
  // process supernovae after loop (kills bodies & adds remnants)
  for(const item of newBodies){ if(item.sn){ const b=item.sn; if(!b.dead){ b.massMsun = Math.max(b.massMsun, 9); if(b.type==='red_supergiant'||b.type==='blue_supergiant') b.massMsun = Math.max(b.massMsun, 16); U.triggerSupernova(scene, b); } } }

  // gas clouds: collapse, merge; SNR/PN expansion
  U.evolveGas(scene, dtSim);
};

U.evolveGas = function(scene, dtSim){
  const clouds = [], stars = [];
  for(const b of scene.bodies){
    if(b.dead || b.decor) continue;
    if(b.type === 'gas_cloud') clouds.push(b);
    if(b.cat === 'stars' || b.cat === 'special') stars.push(b);
    if((b.type==='snr' || b.type==='planetary_nebula') && b.life > 0){
      b.age += dtSim;
      if(b.vr){ b.visualR = Math.min(b.vrMax||b.visualR*2, b.visualR + b.vr*dtSim); b.r = b.visualR; }
      if(b.age >= b.life && b.type==='snr'){ U.killBody(scene, b); }
      else if(b.age >= b.life && b.type==='planetary_nebula' && b.fade){ b.fadeAlpha = Math.max(0, 1 - (b.age-b.life*0.7)/(b.life*0.3)); }
    }
  }
  // merge overlapping gas clouds
  for(let i=0;i<clouds.length;i++){
    const a = clouds[i]; if(a.dead) continue;
    for(let j=i+1;j<clouds.length;j++){
      const b = clouds[j]; if(b.dead) continue;
      if(a.parentId !== b.parentId) continue;
      const dx = (a.parentId ? a.lx-b.lx : a.x-b.x), dy = (a.parentId ? a.ly-b.ly : a.y-b.y);
      if(Math.hypot(dx,dy) < 0.62*(a.visualR + b.visualR)){
        const big = a.physMass >= b.physMass ? a : b, small = big===a ? b : a;
        const mt = big.physMass + small.physMass;
        const vx = (big.physMass*(big.parentId?big.lvx:big.vx) + small.physMass*(small.parentId?small.lvx:small.vx))/mt;
        const vy = (big.physMass*(big.parentId?big.lvy:big.vy) + small.physMass*(small.parentId?small.lvy:small.vy))/mt;
        big.physMass = mt; big.visualR = Math.cbrt(big.visualR**3 + small.visualR**3); big.r = big.visualR;
        big.collapse = Math.min(big.collapse ?? 35, small.collapse ?? 35) * 0.72;
        if(big.parentId){ big.lvx=vx; big.lvy=vy; } else { big.vx=vx; big.vy=vy; }
        U.killBody(scene, small);
        U.flag('Gas clouds merged — collapse accelerating', 'gas');
      }
    }
  }
  for(const c of clouds){
    if(c.dead) continue;
    if(c.collapse === undefined) c.collapse = 38;
    let boost = 1, hotBoost = 0, cool = 0;
    const cx = c.x, cy = c.y;
    for(const s of stars){
      if(s.dead) continue;
      const dx = s.x-cx, dy = s.y-cy; const d = Math.hypot(dx,dy);
      const R = c.visualR*(c.parentId?1.6:1.5) + (s.parentId ? 0 : 0.5);
      if(d < R){
        const hot = (s.massMsun>=8 || s.type==='star_o'||s.type==='star_b'||s.type==='quasar' || s.cat==='special');
        if(hot) hotBoost = Math.max(hotBoost, s.type==='quasar'?3.2:2.4); else cool = Math.min(0.5, cool + 0.04);
      }
    }
    boost += hotBoost + cool;
    c.collapse -= dtSim * boost;
    // black holes feed on passing gas clouds
    for(const bh of scene.bodies){
      if(bh.dead || !U.isBH(bh) || bh.parentId !== c.parentId) continue;
      const d = Math.hypot(bh.x-c.x, bh.y-c.y);
      if(d < bh.r*1.15 + c.visualR*0.18){ consumeByBH(scene, bh, c, false, null); break; }
    }
    if(c.dead) continue;
    if(c.collapse <= 0) U.collapseCloud(scene, c);
  }
};

U.collapseCloud = function(scene, c){
  if(c.dead) return;
  const parent = frameParent(scene, c); const rnd = U.rng((Math.random()*1e9)|0);
  const n = U.clamp(Math.round(3 + Math.sqrt(Math.max(1, c.physMass))*0.9), 3, 8);
  const leftoverMass = c.physMass*0.25;
  const starPhys = (c.physMass-leftoverMass)/n;
  const firstMass = U.clamp(Math.pow(c.physMass, 0.55)*0.55, 1.2, 26);
  const baseVis = c.visualR*0.5, baseSimR = c.visualR*0.45;
  for(let i=0;i<n;i++){
    let m = i===0 ? firstMass : U.clamp(firstMass * (0.28 + rnd()*0.5), 0.2, 22);
    if(i>0) m = Math.min(m, 1.2 + rnd()*1.8);
    const type = U.starTypeForMass(m);
    const d = T[type];
    const dist = baseVis * (0.12 + 0.55*(i+0.5)/n) * (0.8+rnd()*0.5);
    const ang = rnd()*U.PI2;
    // visual radius for newborn star in the cloud's frame
    const rad = Math.min(c.visualR*0.16, Math.max(c.visualR*0.035, baseVis*0.085*(m>=8?1.6:1)));
    const vy = 0; // set below
    const nb = U.makeBody(type, {
      name: (type==='star_o'||type==='star_b'?'Massive Newborn ':'Newborn Star ') + (i+1), seed:(rnd()*1e9)|0,
      r: rad, visualR: rad, physMass: starPhys, massMsun: m, ageFrac: 0.02, phase: i===0 ? 'protostar' : (d.phase||'main'),
      finalType: i===0 ? type : null, galaxyId: c.galaxyId, _auScale: c._auScale||0
    });
    // recruitment: protostar life time; others start main
    if(i===0){ nb.type='protostar'; nb.cat='stars'; nb.phase='protostar'; nb.color='#ffb26b'; nb.color2='#ffe2bd'; nb.massMsun = 1; nb.finalType = type; nb.lifeSec = 60; nb.lifeMyr = d.life; nb.r=rad*1.25; nb.visualR=nb.r; nb.baseR=nb.r; }
    const ox = Math.cos(ang)*dist, oy = Math.sin(ang)*dist;
    const spd = Math.sqrt(scene.G * (c.physMass*0.7) / Math.max(dist, 1e-9)) * (0.55 + rnd()*0.3);
    const vx = -Math.sin(ang)*spd, vy2 = Math.cos(ang)*spd;
    if(c.parentId){
      nb.parentId = c.parentId; nb.lx = c.lx + ox; nb.ly = c.ly + oy; nb.lvx = (c.lvx||0) + vx; nb.lvy = (c.lvy||0) + vy2; nb.x=0;nb.y=0;
      nb.satG = parent ? parent.satG : undefined;
    } else { nb.x = c.x + ox; nb.y = c.y + oy; nb.vx = (c.vx||0)+vx; nb.vy = (c.vy||0)+vy2; }
    nb.glyph = Math.max(rad, 0.05); nb.glyphCap = Math.max(3.2, rad*8);
    U.addBody(scene, nb);
  }
  // cloud disperses into an emission nebula
  c.type = 'emission_nebula'; c.cat = 'nebula'; c.color = T.emission_nebula.c1; c.color2 = T.emission_nebula.c2;
  c.name = c.name + ' (nursery)'; c.physMass = leftoverMass; c.visualR *= 0.82; c.r = c.visualR; c.collapse = undefined; c.noCollide = true;
  c.kind = 'emission';
  U.spawnSparks(scene, c.x, c.y, 18, '#ffbfe6', Math.max(c.visualR*0.35, 0.1), 1.2, c.parentId||null);
  U.flag('Gas cloud collapsed → ' + n + ' new stars', 'collapse');
  scene.fx.push({kind:'ring', x:c.x, y:c.y, r:c.visualR*0.2, vr:Math.max(c.visualR*0.8,0.15), life:0, maxLife:1.5, color:'#ffb3dd', width:2, alpha:0.55, layer:c.parentId||null});
};

/* ---------- FX ---------- */
U.spawnSparks = function(scene, x, y, count, color, speed, life, layer, baseVx, baseVy){
  if(scene.fx.length > 900) return;
  const rnd = Math.random;
  for(let i=0;i<count;i++){
    const a = rnd()*U.PI2, s = speed*(0.25 + rnd()*0.95);
    scene.fx.push({kind:'spark', x, y, vx:Math.cos(a)*s + (baseVx||0), vy:Math.sin(a)*s + (baseVy||0), life:0, maxLife:life*(0.55+rnd()*0.8), color, size:1.2+rnd()*2.2, layer:layer||null});
  }
};
U.updateFx = function(scene, dtSim){
  const fx = scene.fx;
  for(let i=fx.length-1;i>=0;i--){
    const f = fx[i]; f.life += dtSim;
    if(f.life >= f.maxLife){ fx.splice(i,1); continue; }
    if(f.kind==='ring'){ f.r += f.vr*dtSim; f.vr *= Math.pow(0.986, dtSim*60); }
    else if(f.kind==='spark'){ f.x += f.vx*dtSim; f.y += f.vy*dtSim; f.vx *= Math.pow(0.975, dtSim*60); f.vy *= Math.pow(0.975, dtSim*60); }
  }
};

/* ---------- Collisions ---------- */
const GAS_TYPES = new Set(['emission_nebula','reflection_nebula','dark_nebula','planetary_nebula','snr','gas_cloud']);
U.GAS_TYPES = GAS_TYPES;

function mergeGalaxies(scene, keepBH, loseBH){
  const g1 = keepBH.galaxyId ? scene.galaxies.find(g=>g.id===keepBH.galaxyId) : null;
  const g2 = loseBH.galaxyId ? scene.galaxies.find(g=>g.id===loseBH.galaxyId) : null;
  if(g2 && g1){
    g1.coreId = keepBH.id;
    g1.radius = Math.max(g1.radius||10, g2.radius||10) * 1.05;
    g1.stars = (g1.stars||0) + (g2.stars||0);
    const drop = scene.galaxies.indexOf(g2); if(drop>=0) scene.galaxies.splice(drop,1);
    for(const b of scene.bodies){ if(b.galaxyId === g2.id) b.galaxyId = g1.id; }
    if((g1.name==='Milky Way' && g2.name==='Andromeda') || (g1.name==='Andromeda' && g2.name==='Milky Way')){
      g1.name = 'Milkomeda'; keepBH.name = 'Milkomeda Core';
    }
    U.flag('Galaxies merged: ' + g1.name, 'galaxy');
  } else if(g2 && !g1){
    g2.coreId = keepBH.id; keepBH.galaxyId = g2.id;
  } else if(g1 && !g2){ /* lose BH had no galaxy record */ }
}

function flushAccretion(scene, bh, other, isChild){
  bh.flare = 1;
  bh.accreted = (bh.accreted||0) + 1;
  const n = other.cat==='planets' || other.cat==='small' ? 5 : 12;
  U.spawnSparks(scene, bh.x, bh.y, n, other.color || '#ffd09a', Math.max((bh.r||0.3)*(isChild?9:3.4), 0.15), 0.95, isChild ? bh.parentId : null);
  if(!isChild && scene.fx.length < 800 && ((bh.accreted||0) % 4 === 1)) scene.fx.push({kind:'ring', x:bh.x, y:bh.y, r:bh.r*1.2, vr:Math.max(bh.r*2.2,0.2), life:0, maxLife:1.25, color:'#ffc27d', width:1.8, alpha:0.5, layer:null});
}

function consumeByBH(scene, bh, other, isChild, frameParent){
  if(other.dead || bh.dead) return bh;
  const mb = bh.physMass || 1, mo = other.physMass || 0.0001;
  // mergers of SMBH records
  if(U.isBH(other)){
    if(other.galaxyId) mergeGalaxies(scene, bh, other);
    else if(bh.galaxyId && !other.galaxyId) { /* nothing */ }
  }
  const mt = mb + mo;
  const bx = isChild ? bh.lx : bh.x, by = isChild ? bh.ly : bh.y;
  const ox = isChild ? other.lx : other.x, oy = isChild ? other.ly : other.y;
  const bvx = isChild ? bh.lvx : bh.vx, bvy = isChild ? bh.lvy : bh.vy;
  const ovx = isChild ? other.lvx : other.vx, ovy = isChild ? other.lvy : other.vy;
  const nx = (mb*bx + mo*ox)/mt, ny = (mb*by + mo*oy)/mt;
  const nvx = (mb*bvx + mo*ovx)/mt, nvy = (mb*bvy + mo*ovy)/mt;
  // display mass growth
  const oldPhys = bh.physMass || 1;
  bh.physMass = mt;
  let addMsun = 0;
  if(U.isBH(other) || other.massMsun > 0 && other.cat !== 'planets' && other.cat !== 'small' && other.cat !== 'nebula') addMsun = other.massMsun;
  else if(other.cat === 'planets') addMsun = (other.earthMass||1) * 3e-6;
  else if(other.cat === 'nebula') addMsun = 0.01;
  if(addMsun > 0 && bh.massMsun !== undefined){
    const oldM = bh.massMsun || 1;
    bh.massMsun = oldM + addMsun;
    // modest radius growth for real accretion (avoid visual ballooning)
    const grow = Math.pow(1 + addMsun/oldM, 0.16);
    bh.r *= grow; bh.visualR = bh.r; bh.baseR = bh.r;
    bh.rKm = bh.rKm * Math.pow(bh.massMsun/oldM, 0.34);
  }
  // type promotions
  if(bh.type === 'stellar_bh' && bh.massMsun >= 120){ bh.type='imbh'; bh.name = bh.name.replace('Stellar Black Hole','Intermediate Black Hole'); U.flag('Black hole grew into an Intermediate Black Hole', 'bh'); }
  if((bh.type === 'imbh' || bh.type==='primordial_bh') && bh.massMsun >= 1e5 && bh.type!=='quasar'){ bh.type='smbh'; if(bh.name.indexOf('Black Hole')>=0) bh.name = bh.name.replace(/.*Black Hole/,'Supermassive Black Hole'); }
  if(isChild){ bh.lx = nx; bh.ly = ny; bh.lvx = nvx; bh.lvy = nvy; } else { bh.x = nx; bh.y = ny; bh.vx = nvx; bh.vy = nvy; }
  const flashAt = {x: other.x, y: other.y};
  U.killBody(scene, other);
  flushAccretion(scene, bh, other, isChild);
  const size = Math.max(bh.r, 0.12);
  if(!isChild) scene.fx.push({kind:'ring', x:flashAt.x, y:flashAt.y, r:size*1.25, vr:size*3.2, life:0, maxLife:0.9, color:'#ffcf95', width:1.6, alpha:0.42, layer:null});
  return bh;
}

function chooseMergedStarType(m){
  if(m>=20) return 'star_o'; if(m>=8) return 'star_b'; if(m>=1.8) return 'star_a'; if(m>=1.15) return 'star_f'; if(m>=0.8) return 'star_g'; if(m>=0.45) return 'star_k'; return 'star_m';
}

function mergeStars(scene, a, b, isChild){
  // pick larger sim mass as survivor
  let keep = (a.physMass||0) >= (b.physMass||0) ? a : b, lose = keep===a?b:a;
  const mt = (keep.physMass||1) + (lose.physMass||1);
  const kx = isChild ? keep.lx : keep.x, ky = isChild ? keep.ly : keep.y, lx = isChild ? lose.lx : lose.x, ly = isChild ? lose.ly : lose.y;
  const kvx = isChild ? keep.lvx : keep.vx, kvy = isChild ? keep.lvy : keep.vy, lvx = isChild ? lose.lvx : lose.vx, lvy = isChild ? lose.lvy : lose.vy;
  const mk = keep.physMass||1, ml = lose.physMass||1;
  const nx = (mk*kx + ml*lx)/mt, ny = (mk*ky + ml*ly)/mt, nvx = (mk*kvx + ml*lvx)/mt, nvy = (mk*kvy + ml*lvy)/mt;
  const src = keep.x, srcY = keep.y;
  const mass = (keep.massMsun||0) + (lose.massMsun||0);
  U.killBody(scene, lose);
  if(isChild){ keep.lx=nx; keep.ly=ny; keep.lvx=nvx; keep.lvy=nvy; } else { keep.x=nx; keep.y=ny; keep.vx=nvx; keep.vy=nvy; }
  keep.physMass = mt;
  if(keep.galaxyId && lose.galaxyId && keep.origin==='galaxy' && lose.origin==='galaxy' && keep.type===lose.type && mass>60){ keep.massMsun = Math.min(mass, 60); return keep; }
  keep.massMsun = U.clamp(mass, 0.08, 120);
  const nt = chooseMergedStarType(keep.massMsun); const d = T[nt];
  const wasCompact = U.isCompact(keep) || U.isCompact(lose);
  keep.type = nt; keep.cat = 'stars'; keep.phase='main'; keep.ageFrac=0.01; keep.finalType=null;
  keep.color=d.c1; keep.color2=d.c2; keep.tempK=d.temp; keep.rKm=d.radKm; keep.lifeMyr=d.life; keep.lifeSec=U.lifeSecondsFor(d.life);
  keep.baseR = Math.max(keep.baseR||keep.r, (lose.baseR||lose.r)*0.8) * (wasCompact?1.2:1.08);
  keep.r = keep.baseR; keep.visualR = keep.r;
  keep.name = keep.name.replace(/ Remnant/g,'') + ' (merger)';
  keep._snDone = false;
  U.spawnSparks(scene, src, srcY, 16, '#fff2d8', Math.max((keep.baseR||0.3)*(isChild?45:14),0.25), 1.1, isChild ? keep.parentId : null);
  U.event('flash', {strength: isChild?0.22:0.28});
  U.flag('Stars collided and merged → ' + d.name, 'merge');
  if(keep.massMsun >= 32){ // runaway merger: immediate collapse
    keep.massMsun = Math.max(keep.massMsun, 40);
    U.triggerSupernova(scene, keep, {coreMass: 12});
  }
  return keep;
}

function mergeCompacts(scene, a, b, isChild){
  let keep = (a.physMass||0) >= (b.physMass||0) ? a : b, lose = keep===a?b:a;
  const nxRaw = isChild ? [keep.lx,keep.ly,keep.lvx,keep.lvy, lose.lx,lose.ly,lose.lvx,lose.lvy] : [keep.x,keep.y,keep.vx,keep.vy, lose.x,lose.y,lose.vx,lose.vy];
  const mk = keep.physMass||1, ml = lose.physMass||1, mt = mk+ml;
  const nx=(mk*nxRaw[0]+ml*nxRaw[4])/mt, ny=(mk*nxRaw[1]+ml*nxRaw[5])/mt, nvx=(mk*nxRaw[2]+ml*nxRaw[6])/mt, nvy=(mk*nxRaw[3]+ml*nxRaw[7])/mt;
  const srcX = keep.x, srcY = keep.y;
  const mass = (keep.massMsun||1) + (lose.massMsun||1);
  U.killBody(scene, lose);
  if(isChild){ keep.lx=nx; keep.ly=ny; keep.lvx=nvx; keep.lvy=nvy; } else { keep.x=nx; keep.y=ny; keep.vx=nvx; keep.vy=nvy; }
  keep.physMass=mt;
  if(mass >= 2.2 || (U.isBH(keep)||U.isBH(lose))){
    if(U.isBH(lose) && U.isBH(keep)){ if(lose.galaxyId) mergeGalaxies(scene, keep, lose); }
    else if(U.isBH(lose) && !U.isBH(keep)){ // swap roles handled by consumeByBH normally
    }
    keep.type='stellar_bh'; keep.cat='blackholes'; keep.color=T.stellar_bh.c1; keep.color2=T.stellar_bh.c2; keep.massMsun=Math.max(mass, 3.2); keep.rKm=30*Math.pow(keep.massMsun/10,1);
    const base = Math.min((keep.baseR||0.3)*0.75, 0.55); keep.baseR=base; keep.r=base; keep.visualR=base; keep.phase='bh'; keep.tempK=0; keep.name = keep.name.replace(/ Remnant| \(merger\)/g,'') + ' → Black Hole';
    U.flag('Neutron-star merger collapsed into a Black Hole', 'bh');
  } else if(keep.type==='white_dwarf' && lose.type==='white_dwarf'){
    keep.type = mass>=1.4 ? 'neutron_star' : 'white_dwarf';
    if(mass>=1.4){ keep.massMsun = 1.4; keep.name = keep.name + ' → Neutron Star'; U.flag('Type Ia supernova: white dwarfs merged', 'supernova'); }
    keep.r=keep.baseR; keep.visualR=keep.r;
  } else {
    keep.type='neutron_star'; keep.cat='special'; keep.color=T.neutron_star.c1; keep.color2=T.neutron_star.c2; keep.massMsun=Math.max(mass,2.0); keep.rKm=12; keep.r=Math.min(keep.r,keep.baseR||keep.r); keep.visualR=keep.r; keep.phase='remnant';
  }
  U.spawnSparks(scene, srcX, srcY, 20, '#d9ecff', Math.max((keep.baseR||0.3)*(isChild?60:18),0.3), 1.25, isChild?keep.parentId:null);
  U.event('flash',{strength:0.3});
  return keep;
}

function shatterPlanets(scene, a, b, isChild, frameParent){
  const mk = a.physMass||1, ml = b.physMass||1, mt = mk+ml;
  const ax = isChild?a.lx:a.x, ay=isChild?a.ly:a.y, bx=isChild?b.lx:b.x, by=isChild?b.ly:b.y;
  const avx=isChild?a.lvx:a.vx, avy=isChild?a.lvy:a.vy, bvx=isChild?b.lvx:b.vx, bvy=isChild?b.lvy:b.vy;
  const cx=(mk*ax+ml*bx)/mt, cy=(mk*ay+ml*by)/mt, cvx=(mk*avx+ml*bvx)/mt, cvy=(mk*avy+ml*bvy)/mt;
  const earth = (a.earthMass||0.1)+(b.earthMass||0.1);
  const n = U.clamp(Math.round(5 + Math.cbrt(earth)*2.2), 5, 12);
  const worldX = isChild ? (frameParent ? frameParent.x + ax : ax) : ax, worldY = isChild ? (frameParent ? frameParent.y + ay : ay) : ay;
  const rnd = U.rng(((a.seed||1) ^ (b.seed||2)) >>> 0);
  const spreadR = Math.max((a.r||0.2)+(b.r||0.2), 0.04);
  const colorBase = a.color;
  const debris = [];
  for(let i=0;i<n;i++){
    const ang = (i/n)*U.PI2 + rnd()*0.6;
    const d = spreadR*(1.25 + rnd()*1.1);
    const spd = Math.sqrt(scene.G * mt / Math.max(spreadR, 1e-9)) * (0.38 + rnd()*0.28);
    const em = Math.max(earth/n, 1e-7) * (0.5 + rnd());
    const rr = Math.max(spreadR*0.26*(0.7+rnd()*0.5), 1e-5);
    const ast = U.makeBody('asteroid', {name:'Debris', seed:(rnd()*1e9)|0, r:rr, visualR:rr, physMass:mt*(0.55+rnd()*0.8)/n, earthMass:em, color:colorBase, color2:'#b8aa9a',
      x: isChild?0:cx+Math.cos(ang)*d, y: isChild?0:cy+Math.sin(ang)*d, vx: isChild?0:cvx+Math.cos(ang)*spd, vy: isChild?0:cvy+Math.sin(ang)*spd});
    ast.baseR=rr; ast._auScale=a._auScale||0; ast.glyph=rr; ast.glyphCap=Math.max(1.0, Math.min(2.8, 0.8+earth*0.25));
    if(isChild){ ast.parentId = a.parentId; ast.lx = cx + Math.cos(ang)*d; ast.ly = cy + Math.sin(ang)*d; ast.lvx = cvx + Math.cos(ang)*spd; ast.lvy = cvy + Math.sin(ang)*spd; ast.x=0; ast.y=0; ast.vx=0; ast.vy=0; }
    ast.galaxyId = a.galaxyId || b.galaxyId || null;
    debris.push(ast);
  }
  U.killBody(scene, a); U.killBody(scene, b);
  for(const ast of debris) U.addBody(scene, ast);
  U.spawnSparks(scene, worldX, worldY, 22, colorBase, Math.max(spreadR * (isChild? 55: 6), 0.2), 1.35, isChild ? a.parentId : null);
  scene.fx.push({kind:'ring', x:worldX, y:worldY, r:spreadR*0.8, vr:Math.max(spreadR*(isChild?45:4),0.18), life:0, maxLife:1.2, color:'#ffd8b0', width:1.6, alpha:0.5, layer:isChild ? a.parentId : null});
  U.event('flash', {strength:0.16});
  U.flag((a.cat==='planets'? a.name : 'World') + ' shattered into ' + n + ' asteroids', 'collision');
}

function mergePlanets(scene, a, b, isChild){
  let keep = (a.physMass||0) >= (b.physMass||0) ? a : b, lose = keep===a?b:a;
  const mk=keep.physMass||1, ml=lose.physMass||1, mt=mk+ml;
  const kx=isChild?keep.lx:keep.x, ky=isChild?keep.ly:keep.y, lx=isChild?lose.lx:lose.x, ly=isChild?lose.ly:lose.y;
  const kvx=isChild?keep.lvx:keep.vx, kvy=isChild?keep.lvy:keep.vy, lvx=isChild?lose.lvx:lose.vx, lvy=isChild?lose.lvy:lose.vy;
  const nx=(mk*kx+ml*lx)/mt, ny=(mk*ky+ml*ly)/mt, nvx=(mk*kvx+ml*lvx)/mt, nvy=(mk*kvy+ml*lvy)/mt;
  const srcX=keep.x, srcY=keep.y;
  const em=(keep.earthMass||0)+(lose.earthMass||0);
  U.killBody(scene, lose);
  if(isChild){ keep.lx=nx; keep.ly=ny; keep.lvx=nvx; keep.lvy=nvy; } else { keep.x=nx; keep.y=ny; keep.vx=nvx; keep.vy=nvy; }
  keep.physMass=mt; keep.earthMass=em;
  const newR = Math.cbrt((keep.r||0.1)**3 + (lose.r||0.1)**3);
  keep.r = newR; keep.visualR = newR; keep.baseR = newR; keep.rKm = keep.rKm*Math.cbrt(em/Math.max(1e-9, keep.earthMass - (lose.earthMass||0)));
  const gas = keep.type==='gas_giant' || keep.type==='ringed_giant' || keep.type==='ice_giant' || lose.type==='gas_giant' || lose.type==='ringed_giant' || lose.type==='ice_giant';
  if(em >= 70 && gas){ keep.type='brown_dwarf'; keep.cat='stars'; keep.phase='failed'; keep.color=T.brown_dwarf.c1; keep.color2=T.brown_dwarf.c2; keep.tempK=1700; keep.massMsun=0.06; keep.name='Brown Dwarf (giant merger)'; U.flag('Gas giants merged into a Brown Dwarf', 'merge'); }
  else if(em >= 2.2 && !gas){ keep.type='super_earth'; keep.cat='planets'; keep.color=T.super_earth.c1; keep.color2=T.super_earth.c2; keep.name = keep.name.includes('Super') ? keep.name : 'Super-Earth (merged)'; }
  else if(keep.cat==='small' && em>0.05){ keep.type='planet_rocky'; keep.cat='planets'; keep.color=T.planet_rocky.c1; keep.color2=T.planet_rocky.c2; keep.name='Merged Protoplanet'; }
  if(keep.cat==='planets' || keep.cat==='small') keep.lifeMyr=0;
  U.spawnSparks(scene, srcX, srcY, 10, keep.color, Math.max((keep.r||0.3)*(isChild?45:6),0.18), 1.0, isChild?keep.parentId:null);
  U.flag((a.cat==='planets'||b.cat==='planets' ? 'Planets' : 'Bodies') + ' merged → ' + keep.name, 'merge');
  return keep;
}

function resolvePair(scene, a, b, isChild, parent){
  if(a.dead || b.dead) return;
  const aBH = U.isBH(a), bBH = U.isBH(b);
  if(aBH || bBH){
    if(aBH && bBH){ const keep = (a.physMass||0) >= (b.physMass||0) ? a : b, lose = keep===a?b:a; consumeByBH(scene, keep, lose, isChild, parent); if(!isChild){ scene.msg = 'Black holes merged'; } U.flag('Black holes merged — event horizon grows', 'bh'); return; }
    const bh = aBH ? a : b, other = aBH ? b : a;
    // gas clouds are not in grid, so other is solid
    consumeByBH(scene, bh, other, isChild, parent); return;
  }
  const aCompact = U.isCompact(a), bCompact = U.isCompact(b);
  const aStar = a.cat==='stars' || a.cat==='special', bStar = b.cat==='stars' || b.cat==='special';
  if(aCompact && bCompact){
    if(a.type==='brown_dwarf' && b.type==='brown_dwarf'){ mergePlanets(scene, a,b,isChild); return; }
    if((a.type==='brown_dwarf') !== (b.type==='brown_dwarf')){ // brown dwarf + compact => merge as planet-ish? treat compact merge
      mergeCompacts(scene,a,b,isChild); return;
    }
    mergeCompacts(scene, a, b, isChild); return;
  }
  if(aStar && bStar){
    // if one is brown dwarf treat with stars (survives as low mass star)
    mergeStars(scene, a, b, isChild); return;
  }
  if(aStar || bStar){
    const star = aStar ? a : b, other = aStar ? b : a;
    if(other.type==='brown_dwarf' && star.cat==='stars'){ mergeStars(scene, star, other, isChild); return; }
    // star swallows planet/asteroid/comet
    const starX = isChild ? star.lx : star.x, starY = isChild ? star.ly : star.y;
    const em = other.earthMass||0;
    star.massMsun = (star.massMsun||1) + em*3e-6; star.physMass = (star.physMass||1) + (other.physMass||0)*0.05;
    star.flare = 1;
    U.spawnSparks(scene, other.x, other.y, 6, '#ffd3a0', Math.max((other.r||0.2)*(isChild?35:6),0.15), 0.8, isChild?star.parentId:null);
    U.killBody(scene, other);
    if(other.cat==='planets') U.flag(other.name + ' was swallowed by ' + star.name, 'collision');
    return;
  }
  // planets / small bodies
  const aPl = a.cat==='planets' || a.type==='moon', bPl = b.cat==='planets' || b.type==='moon';
  const aAsteroid = a.type==='asteroid' || a.type==='comet', bAsteroid = b.type==='asteroid' || b.type==='comet';
  if(aAsteroid && bAsteroid){
    // merge coalescing debris
    if(Math.random() < 0.35){ // merge
      let keep = (a.physMass||0)>=(b.physMass||0)?a:b, lose = keep===a?b:a;
      const mt=(keep.physMass||1)+(lose.physMass||1);
      if(isChild){ keep.lvx=(keep.lvx*(keep.physMass||1)+lose.lvx*(lose.physMass||1))/mt; keep.lvy=(keep.lvy*(keep.physMass||1)+lose.lvy*(lose.physMass||1))/mt; keep.lx=(keep.lx*(keep.physMass||1)+lose.lx*(lose.physMass||1))/mt; keep.ly=(keep.ly*(keep.physMass||1)+lose.ly*(lose.physMass||1))/mt; } else { keep.vx=(keep.vx*(keep.physMass||1)+lose.vx*(lose.physMass||1))/mt; keep.vy=(keep.vy*(keep.physMass||1)+lose.vy*(lose.physMass||1))/mt; keep.x=(keep.x*(keep.physMass||1)+lose.x*(lose.physMass||1))/mt; keep.y=(keep.y*(keep.physMass||1)+lose.y*(lose.physMass||1))/mt; }
      keep.physMass=mt; keep.earthMass=(keep.earthMass||0)+(lose.earthMass||0); keep.r=Math.cbrt(keep.r**3+lose.r**3); keep.visualR=keep.r; keep.baseR=keep.r; U.killBody(scene, lose);
    }
    return;
  }
  if(aAsteroid || bAsteroid){
    const pl = aAsteroid ? b : a, ast = aAsteroid ? a : b;
    if(pl.cat==='planets'){ pl.earthMass=(pl.earthMass||1)+(ast.earthMass||0)*0.5; pl.physMass=(pl.physMass||1)+(ast.physMass||0)*0.3; U.killBody(scene, ast); U.spawnSparks(scene, ast.x, ast.y, 4, '#ffe0bd', Math.max((ast.r||0.2)*(isChild?30:5),0.1), 0.6, isChild?pl.parentId:null); }
    else { mergePlanets(scene, a, b, isChild); }
    return;
  }
  if(aPl || bPl){
    // decide merge vs shatter by relative speed vs mutual escape speed
    const G = isChild ? (parent ? (parent.satG||scene.G) : scene.G) : scene.G;
    const mt = (a.physMass||1)+(b.physMass||1);
    const rs = Math.max((a.r||0.1)+(b.r||0.1), 1e-9);
    const dvx = (isChild?(a.lvx||0)-(b.lvx||0):(a.vx||0)-(b.vx||0)), dvy = (isChild?(a.lvy||0)-(b.lvy||0):(a.vy||0)-(b.vy||0));
    const vesc = Math.sqrt(2*G*mt/rs);
    const vrel = Math.hypot(dvx,dvy);
    const giant = t=>t==='gas_giant'||t==='ringed_giant'||t==='ice_giant';
    const smash = (vrel > vesc*0.75) || ((a.cat==='planets' && b.cat==='planets') && Math.random() < (giant(a.type)&&giant(b.type) ? 0.12 : 0.5));
    if(smash) shatterPlanets(scene, a, b, isChild, parent);
    else mergePlanets(scene, a, b, isChild);
    return;
  }
}

U.handleCollisions = function(scene){
  if(!scene.collision || scene.noGravity) return;
  // root collisions via uniform spatial hash
  const cand = [];
  for(const b of scene.bodies){
    if(b.dead || b.parentId || b.decor || b.noCollide || GAS_TYPES.has(b.type) || b.phase==='protostar') continue;
    if(!(b.r > 0)) continue;
    cand.push(b);
  }
  if(cand.length > 1){
    let maxR = 0; for(const b of cand) if(b.r>maxR) maxR=b.r;
    const cell = Math.max(maxR*2, 1e-9);
    const grid = new Map();
    const key = (ix,iy)=> ix*73856093 ^ iy*19349663;
    for(const b of cand){ const ix=Math.floor(b.x/cell), iy=Math.floor(b.y/cell); const k=key(ix,iy); let a=grid.get(k); if(!a){a=[];grid.set(k,a);} a.push(b); }
    let pairs = 0;
    for(const b of cand){
      if(b.dead) continue;
      const ix=Math.floor(b.x/cell), iy=Math.floor(b.y/cell);
      for(let dx=-1;dx<=1;dx++) for(let dy=-1;dy<=1;dy++){
        const arr = grid.get(key(ix+dx, iy+dy)); if(!arr) continue;
        for(const o of arr){
          if(o===b || o.dead || b.dead) continue;
          // ensure pair processed once
          const cmp = (b.id < o.id);
          if(!cmp) continue;
          const rs = (b.r + o.r) * 0.92;
          const ddx=o.x-b.x, ddy=o.y-b.y;
          if(ddx*ddx+ddy*ddy <= rs*rs){
            if(++pairs > 2500) return;
            try{ resolvePair(scene, b, o, false, null); }catch(err){ console.warn('collision', err); }
          }
        }
      }
    }
  }
  // satellite frames: direct pairs + parent-star collisions
  const frames = new Map();
  for(const b of scene.bodies){ if(b.dead || !b.parentId) continue; let a=frames.get(b.parentId); if(!a){a=[];frames.set(b.parentId,a);} a.push(b); }
  for(const [pid, kids] of frames){
    const p = scene.bodyMap.get(pid); if(!p || p.dead) continue;
    for(const k of kids){
      if(k.dead) continue;
      // plunge into parent (star or planet)
      const rr = (k.r + p.r*0.9);
      if(k.lx*k.lx + k.ly*k.ly < rr*rr){
        if(U.isBH(p)){ consumeByBH(scene, p, k, true, null); continue; }
        if(p.cat==='stars' || p.cat==='special'){
          // star swallows satellite
          p.physMass += (k.physMass||0)*0.05; p.flare=1;
          U.spawnSparks(scene, k.x, k.y, 6, '#ffd3a0', Math.max((k.r||0.1)*35,0.12), 0.8, p.parentId||null);
          U.killBody(scene, k); if(k.cat==='planets') U.flag(k.name + ' fell into ' + p.name, 'collision');
          continue;
        }
      }
    }
    const kk = kids.filter(k=>!k.dead);
    if(kk.length < 2 || kk.length > 160) continue;
    for(let i=0;i<kk.length;i++){
      const a = kk[i]; if(a.dead) continue;
      for(let j=i+1;j<kk.length;j++){
        const b = kk[j]; if(b.dead || a.dead) continue;
        const rs = (a.r + b.r)*0.9; const dx=b.lx-a.lx, dy=b.ly-a.ly;
        if(dx*dx+dy*dy <= rs*rs){ try{ resolvePair(scene, a, b, true, p); }catch(err){ console.warn('sat collision', err); } }
      }
    }
  }
};

/* ---------- Gravity helper for spawning orbits ---------- */
U.circularVelocityAround = function(scene, x, y, vx, vy, massHint){
  // find strongest nearby root mass
  let best=null, bestScore=0;
  for(const b of scene.bodies){
    if(b.dead || b.parentId || b.decor || b.noCollide) continue;
    const m = b.physMass; if(!(m>0)) continue;
    const dx=b.x-x, dy=b.y-y, d2=dx*dx+dy*dy; if(d2 < 1e-14) continue;
    const d = Math.sqrt(d2); const score = (U.isBH(b)?m*1.4:m) / (d2 + 0.5);
    if(score > bestScore && d < scene.viewRadius*4){ bestScore=score; best={b,dx,dy,d}; }
  }
  if(!best) return {vx,vy,orbit:null};
  const G = scene.G, M = best.b.physMass;
  const v = Math.sqrt(G*M/best.d);
  // counter-clockwise perpendicular, blend with existing velocity (flick)
  const px = -best.dy/best.d, py = best.dx/best.d;
  return {vx: vx + px*v, vy: vy + py*v, orbit: best.b, circleSpeed:v};
};

window.U = U;
})();
