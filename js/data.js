// PRIMORDIA — game data, deterministic procedural worlds, save model and genome math
import { TAU, mulberry32, hashInts, hashStr, hashN, pick, clamp, lerp, deepClone, uid, wrapAngle, loadJSON, saveJSON, KEYS } from './util.js';

export const STAGES = [
  { n: 1, key: 'cell', name: 'Cellbound', tag: 'Microscopic Origins', icon: 'cell' },
  { n: 2, key: 'evol', name: 'Evolia', tag: 'Age of Creatures', icon: 'paw' },
  { n: 3, key: 'tribe', name: 'Spawnia', tag: 'Tribal Awakening', icon: 'flame' },
  { n: 4, key: 'civ', name: 'Genesia', tag: 'Civilization', icon: 'city' },
  { n: 5, key: 'darwin', name: "Darwin's Playground", tag: 'Galactic Frontier', icon: 'rocket' }
];
export const stageDef = n => STAGES[clamp(n, 1, 5) - 1];

// Nine evolutionary paths. Environment (aquatic / land) is chosen independently.
export const PATHS = [
  { id: 'grazer', name: 'Grazer', glyph: '❧', desc: 'Peaceful herds that turn sunlight into societies.', bonus: 'Food & growth +20%', trait: 'Herbivore' },
  { id: 'predator', name: 'Predator', glyph: '⚔', desc: 'Apex hunters guided by instinct and pack cunning.', bonus: 'Hunt power +25%', trait: 'Carnivore' },
  { id: 'scavenger', name: 'Scavenger', glyph: '♻', desc: 'Resourceful survivors who waste nothing.', bonus: 'Gather yield +20%', trait: 'Omnivore' },
  { id: 'ambusher', name: 'Ambusher', glyph: '◈', desc: 'Patient stalkers striking from the unseen edges.', bonus: 'Dash & crit +20%', trait: 'Stealth' },
  { id: 'filter', name: 'Filter Feeder', glyph: '≋', desc: 'Gentle giants sifting abundance from the current.', bonus: 'Health +25%', trait: 'Tank' },
  { id: 'armored', name: 'Armored', glyph: '⬢', desc: 'Fortress-bodied lineages that outlast every age.', bonus: 'Defense +30%', trait: 'Bulwark' },
  { id: 'swift', name: 'Swift', glyph: '➤', desc: 'Restless sprinters forever chasing the horizon.', bonus: 'Movement +20%', trait: 'Speed' },
  { id: 'symbiont', name: 'Symbiont', glyph: '✿', desc: 'Life that flourishes through kinship and song.', bonus: 'Social bond +25%', trait: 'Charisma' },
  { id: 'mystic', name: 'Mystic', glyph: '✦', desc: 'Dreamers who sense the hidden music of the cosmos.', bonus: 'Brain growth +15%', trait: 'Insight' }
];
export const pathDef = id => PATHS.find(p => p.id === id) || PATHS[0];

// ───────────────────────────── Cell genome ─────────────────────────────
export const CELL_PARTS = {
  flagellum: { name: 'Flagellum', cat: 'Mobility', cost: 15, stats: { speed: 14 }, base: Math.PI - 0.38, desc: 'Undulating tail — propels the cell through the soup.' },
  cilia: { name: 'Cilia', cat: 'Mobility', cost: 10, stats: { speed: 7, agility: 8 }, base: 0.92, desc: 'A shimmering fringe for quick turns.' },
  jet: { name: 'Water Jet', cat: 'Mobility', cost: 25, stats: { speed: 8, dash: 24 }, base: 2.55, desc: 'Pressurised siphon — empowers PULSE dash.' },
  spike: { name: 'Spike', cat: 'Defense', cost: 20, stats: { attack: 12, defense: 4 }, base: 1.58, desc: 'Keratine barb — damages rivals on contact.' },
  poison: { name: 'Poison Sac', cat: 'Defense', cost: 30, stats: { attack: 8, defense: 6, venom: 14 }, base: 2.05, desc: 'Toxic vesicles that wear down attackers.' },
  electric: { name: 'Electric Organ', cat: 'Defense', cost: 35, stats: { attack: 15, sense: 6, shock: 12 }, base: 1.05, desc: 'Bio-electric discharge stuns nearby cells.' },
  mouth_herb: { name: 'Herbivore Mouth', cat: 'Diet', cost: 20, center: true, unique: true, stats: { health: 6 }, desc: 'Filters algae and plant motes. Cannot digest meat.' },
  mouth_carn: { name: 'Carnivore Jaw', cat: 'Diet', cost: 20, center: true, unique: true, stats: { attack: 8 }, desc: 'Serrated jaw for hunting rival cells.' },
  mouth_omni: { name: 'Omnivore Mouth', cat: 'Diet', cost: 35, center: true, unique: true, stats: { health: 3, attack: 3 }, desc: 'Versatile feeder — digests both algae and meat.' },
  eye: { name: 'Eyespot', cat: 'Sense', cost: 15, stats: { sense: 18 }, base: 0.55, desc: 'Light-sensitive eyespots reveal nutrients farther away.' },
  crown: { name: 'Genesis Helix Crown', cat: 'Genesis', cost: 0, center: true, unique: true, special: true, stats: { sense: 22, health: 28, attack: 6 }, desc: 'Forged in a reborn galaxy. A true double helix, merged or split. Mirrored pair charged once.' }
};
export const PART_ORDER = ['flagellum', 'cilia', 'jet', 'spike', 'poison', 'electric', 'mouth_herb', 'mouth_carn', 'mouth_omni', 'eye', 'crown'];

export function starterSpecies(genesis = false) {
  const parts = [];
  const addPair = (type, angle, mirror = true, costPaid = 0, pairId = uid('p')) => {
    parts.push({ id: uid('pt'), type, angle, pairId, isMirror: false, costPaid });
    if (mirror) parts.push({ id: uid('pt'), type, angle: -angle, pairId, isMirror: true, costPaid: 0 });
  };
  parts.push({ id: uid('pt'), type: 'mouth_omni', angle: 0, pairId: uid('p'), isMirror: false, costPaid: 0 });
  addPair('flagellum', 2.76, true, 0);
  addPair('eye', 0.55, true, 0);
  if (genesis) {
    parts.push({ id: uid('pt'), type: 'crown', angle: 0, pairId: uid('crown'), isMirror: false, costPaid: 0, split: false });
  }
  return {
    name: 'Primus', genesis: !!genesis, color: '#45e0c0', accent: '#ffc65c', pattern: 'spots',
    biolum: true, biolumColor: '#6fffe8',
    parts,
    path: null, environment: null,
    creatorInvest: { limbs: 0, fins: 0, crest: 0, eyes: 0 },
    creature: { spine: 3, bulk: 1, limbs: 2, fins: 1, crest: 1, wingsLand: true }
  };
}

export function nextPartAngle(species, type) {
  const def = CELL_PARTS[type];
  const same = species.parts.filter(p => p.type === type && !p.isMirror).length;
  if (def.center) return def.center ? 0 : 0;
  if (type === 'spike' || type === 'poison' || type === 'eye' || type === 'cilia') {
    return clamp(def.base + Math.floor(same / 2) * (type === 'cilia' ? 0.42 : 0.34) * 1, 0.12, 1.48);
  }
  return wrapAngle(def.base + (same % 3) * 0.2);
}

export function addCellPart(species, type, opts = {}) {
  const def = CELL_PARTS[type];
  if (!def) return { ok: false, error: 'Unknown part.' };
  if (def.special && !species.genesis) return { ok: false, error: 'The Genesis Helix Crown only answers to Genesis Prime lineages.' };
  if (def.unique && species.parts.some(p => p.type === type && !p.isMirror)) {
    return { ok: false, error: `${def.name} already occupies its specialised slot.` };
  }
  let angle = opts.angle;
  const mirror = opts.mirror !== false && !def.center;
  if (def.center) angle = 0;
  else if (angle == null) angle = nextPartAngle(species, type);
  angle = wrapAngle(angle);
  // If mirroring across the x axis would stack both parts at the same bearing, fan them apart.
  let mirrorAngle = wrapAngle(-angle);
  if (mirror && Math.abs(wrapAngle(mirrorAngle - angle)) < 0.2) {
    const sign = angle >= 0 ? 1 : -1;
    angle = wrapAngle(angle - sign * 0.12);
    mirrorAngle = wrapAngle(-angle);
  }
  const pairId = uid('p');
  const part = { id: uid('pt'), type, angle, pairId, isMirror: false, costPaid: def.cost };
  if (type === 'crown') part.split = false;
  species.parts.push(part);
  if (mirror) species.parts.push({ id: uid('pt'), type, angle: mirrorAngle, pairId, isMirror: true, costPaid: 0 });
  return { ok: true, cost: def.cost, pairId };
}

export function movePartPair(species, partId, angle) {
  const p = species.parts.find(x => x.id === partId);
  if (!p) return;
  const def = CELL_PARTS[p.type];
  if (!def || def.center) return;
  const pair = species.parts.filter(x => x.pairId === p.pairId);
  const a = wrapAngle(angle);
  pair.forEach(x => { x.angle = x.isMirror ? wrapAngle(-a) : a; });
}

export function removePartPair(species, pairId) {
  const pair = species.parts.filter(x => x.pairId === pairId);
  if (!pair.length) return { ok: false, refund: 0 };
  const main = pair.find(p => !p.isMirror) || pair[0];
  if (CELL_PARTS[main.type].special) return { ok: false, error: 'The Genesis Helix Crown cannot be removed.' };
  const refund = pair.reduce((s, p) => s + (p.costPaid || 0), 0);
  const keep = species.parts.filter(x => x.pairId !== pairId);
  species.parts.length = 0; species.parts.push(...keep);
  return { ok: true, refund };
}

export function computeCellStats(species) {
  const s = { health: 62, speed: 64, attack: 7, defense: 5, sense: 16, agility: 55, dash: 0, venom: 0, shock: 0 };
  let hasOmni = false, hasHerb = false, hasCarn = false;
  for (const p of species.parts) {
    const def = CELL_PARTS[p.type];
    if (!def) continue;
    for (const [k, v] of Object.entries(def.stats)) s[k] = (s[k] || 0) + v;
    if (p.type === 'mouth_omni') hasOmni = true;
    if (p.type === 'mouth_herb') hasHerb = true;
    if (p.type === 'mouth_carn') hasCarn = true;
  }
  s.diet = hasOmni || (hasHerb && hasCarn) ? 'Omnivore' : hasCarn ? 'Carnivore' : 'Herbivore';
  if (species.path === 'armored') s.defense += 12;
  if (species.path === 'swift') s.speed += 12;
  if (species.path === 'filter') s.health += 22;
  if (species.path === 'predator') s.attack += 6;
  s.health = Math.round(s.health); s.speed = Math.round(s.speed); s.attack = Math.round(s.attack);
  s.defense = Math.round(s.defense); s.sense = Math.round(s.sense); s.agility = Math.round(s.agility);
  return s;
}

export function partGroups(species) {
  const map = new Map();
  for (const p of species.parts) {
    if (!map.has(p.pairId)) map.set(p.pairId, { pairId: p.pairId, type: p.type, main: null, mirrors: [], costPaid: 0 });
    const g = map.get(p.pairId);
    if (!p.isMirror && !g.main) g.main = p;
    else g.mirrors.push(p);
    g.costPaid += p.costPaid || 0;
  }
  return [...map.values()].sort((a, b) => PART_ORDER.indexOf(a.type) - PART_ORDER.indexOf(b.type));
}

// ───────────────────────────── Stars, planets, systems ─────────────────────────────
export const STAR_TYPES = {
  O: { label: 'O-type Blue Giant', short: 'O', color: '#9fc4ff', glow: '#6da4ff', lum: 5.2, mass: 22, radius: 1.85, pool: 2 },
  B: { label: 'B-type Blue Star', short: 'B', color: '#b4d2ff', glow: '#7cb0ff', lum: 3.1, mass: 9, radius: 1.55, pool: 3 },
  A: { label: 'A-type White Star', short: 'A', color: '#e3edff', glow: '#bcd6ff', lum: 1.9, mass: 2.3, radius: 1.32, pool: 5 },
  F: { label: 'F-type Yellow-White', short: 'F', color: '#fff3d6', glow: '#ffe7b0', lum: 1.35, mass: 1.35, radius: 1.18, pool: 7 },
  G: { label: 'G-type Yellow Dwarf', short: 'G', color: '#ffe6a3', glow: '#ffcb63', lum: 1.0, mass: 1.0, radius: 1.05, pool: 11 },
  K: { label: 'K-type Orange Dwarf', short: 'K', color: '#ffbd73', glow: '#ff9d4a', lum: 0.68, mass: 0.78, radius: 0.92, pool: 15 },
  M: { label: 'M-type Red Dwarf', short: 'M', color: '#ff7a5c', glow: '#ff5a3c', lum: 0.44, mass: 0.42, radius: 0.78, pool: 24 },
  RedSupergiant: { label: 'Red Supergiant', short: 'RSG', color: '#ff6a48', glow: '#ff4a2a', lum: 2.4, mass: 16, radius: 2.35, pool: 2 },
  WhiteDwarf: { label: 'White Dwarf', short: 'WD', color: '#d8f2ff', glow: '#a9dcff', lum: 0.5, mass: 0.65, radius: 0.62, pool: 3 },
  BrownDwarf: { label: 'Brown Dwarf', short: 'BD', color: '#c86a4d', glow: '#8f3b2b', lum: 0.3, mass: 0.06, radius: 0.72, pool: 3 },
  Pulsar: { label: 'Neutron Pulsar', short: 'PSR', color: '#bfe9ff', glow: '#76c8ff', lum: 0.55, mass: 1.6, radius: 0.55, pool: 0 },
  BlackHole: { label: 'Stellar Black Hole', short: 'BH', color: '#ffb365', glow: '#ff7a2d', lum: 0.4, mass: 9, radius: 1.05, pool: 0 },
  TTauri: { label: 'T-Tauri Protostar', short: 'TT', color: '#ffc48a', glow: '#ff9250', lum: 1.1, mass: 1.1, radius: 1.1, pool: 3 }
};
export const CLASS_KEYS = Object.keys(STAR_TYPES);
const POOL = [];
for (const k of CLASS_KEYS) for (let i = 0; i < STAR_TYPES[k].pool; i++) POOL.push(k);
function pickStarClass(rng) { return POOL[Math.floor(rng() * POOL.length)]; }
function pickCompanionClass(rng) { return ['K', 'M', 'G', 'F', 'M', 'A', 'BrownDwarf', 'WhiteDwarf'][Math.floor(rng() * 8)]; }

const STAR_PREFIX = ['Kepler', 'Gliese', 'HD', 'HIP', 'TOI', 'TRAPPIST', 'LHS', 'K2', 'Wolf', 'Ross', 'Tau', 'Luyten', 'Teegarden', 'Kapteyn', 'Lacaille', 'Struve', 'Xi', 'Zeta', 'Theta', 'Omicron', 'Vega', 'Altair', 'Rigel', 'Procyon', 'Alhena', 'Mira', 'Thuban', 'Izar', 'Cebalrai', 'Sadr'];
const STAR_SUFFIX = ['Majoris', 'Minoris', 'Borealis', 'Australis', 'Ceti', 'Draconis', 'Lyrae', 'Cygni', 'Eridani', 'Orionis', 'Pavonis', 'Volantis', 'Aquilae', 'Serpentis', 'Corvi', 'Leonis', 'Ursae', 'Carinae', 'Velorum', 'Aurigae'];
export function starName(rng) {
  const r = rng();
  if (r < 0.55) return `${pick(rng, STAR_PREFIX)}-${Math.floor(100 + rng() * 8900)}`;
  if (r < 0.8) return `${pick(rng, STAR_PREFIX)} ${String.fromCharCode(65 + Math.floor(rng() * 26))}${Math.floor(rng() * 9)}`;
  return `${pick(rng, STAR_PREFIX)} ${pick(rng, STAR_SUFFIX)}`;
}

const PLANET_LETTERS = 'bcdefghijklmnop';
const GAS_COLORS = ['#d9b38c', '#b78b6a', '#e0c9a6', '#8fa7c9', '#b7a0d6', '#7fb5b0', '#e6b07a', '#a9c2d8'];
const TERRAN_COLORS = ['#7b6b58', '#9b7a5a', '#8a8f7d', '#586b78', '#77685f', '#a88d6f'];

export function orbitRadius(au, lum = 1) {
  const a = Math.max(0.08, au) / Math.max(0.25, Math.pow(lum, 0.25));
  return clamp(11.5 + Math.pow(a, 0.52) * 7.2, 8.5, 88);
}
export function habitableZone(lum = 1) {
  // visual orbital radii of the conservative habitable zone
  return [orbitRadius(0.86 * Math.sqrt(lum), lum), orbitRadius(1.28 * Math.sqrt(lum), lum)];
}

export function basePlanet(extra = {}) {
  return Object.assign({
    id: uid('pl'), name: 'World', kind: 'terrestrial', seed: (Math.random() * 1e9) | 0,
    orbitAU: 1, mass: 1, size: 1, water: 40, co2: 12, oxygen: 8, volcanism: 15,
    phase: Math.random() * TAU, orbitSpeed: 0.3, ring: false, moons: [], moonOf: null,
    dist: 0, period: 365, color: '#7b6b58', desc: '', custom: false
  }, extra);
}

export function classifyPlanet(p, starLum = 1) {
  if (p.kind === 'gas' || p.kind === 'ice') {
    const cls = p.kind === 'ice' ? 'Ice Giant' : 'Gas Giant';
    return { cls, habitable: 0, temp: p.kind === 'ice' ? 58 : 112, biome: 'barren', palette: ['#0b1430', '#1d3d63', '#ffd28a'], note: 'No solid surface. Gravity well is extreme.' };
  }
  const lum = Math.max(0.2, starLum || 1);
  const au = Math.max(0.15, p.orbitAU || 1);
  const temp = Math.round(255 * Math.pow(lum, 0.25) / Math.sqrt(au) + 55 * (1 - Math.exp(-(p.co2 || 0) / 35)) + (p.water || 0) * 0.06 + (p.volcanism || 0) * 0.15);
  const w = p.water || 0, o = p.oxygen || 0, c = p.co2 || 0, v = p.volcanism || 0;
  let cls = 'Barren Rock', biome = 'land', palette = ['#0a1420', '#22384a', '#d9c9a8'], note = 'A quiet, rocky world.';
  if (v > 68 || temp > 470) { cls = 'Molten Magma'; biome = 'volcanic'; palette = ['#180706', '#7a1d0c', '#ffae52']; note = 'Oceans of lava under a crushing volcanic sky.'; }
  else if (temp < 228) { cls = 'Snowball World'; biome = 'snow'; palette = ['#cfe7f5', '#8fb9d6', '#2a4b6b', '#f4fbff']; note = 'Frozen pole to pole, its water locked in ancient ice.'; }
  else if (w > 45 && c > 52 && temp >= 300) { cls = 'Toxic Greenhouse'; biome = 'toxic'; palette = ['#8f7f3a', '#b6a24a', '#4f4a22', '#e2d06a']; note = 'A runaway greenhouse with acidic clouds and scalding pressure.'; }
  else if (w > 48 && o > 11 && temp >= 262 && temp <= 342) { cls = 'Lush Biosphere'; biome = 'lush'; palette = ['#0f4d70', '#1b87a8', '#2d6a3e', '#c9b078', '#f2f7f8']; note = 'A living world of oceans, forests and breathable air.'; }
  else if (w > 38 && temp >= 245 && temp <= 350) { cls = 'Ocean World'; biome = 'ocean'; palette = ['#082a4d', '#0f5c8f', '#3a9fc4', '#d7eef6']; note = 'Vast global seas cover most of the crust.'; }
  else if (w > 22 && o > 3 && temp >= 250 && temp <= 350) { cls = 'Garden World'; biome = 'lush'; palette = ['#17536b', '#2f8ba0', '#4d7a48', '#c2b17a']; note = 'Young ecosystems are taking hold along the coasts.'; }
  else if (w < 12 && c > 40 && temp >= 280) { cls = 'Desert World'; biome = 'desert'; palette = ['#6e4c2d', '#c49a64', '#e0c28c', '#8f6a45']; note = 'Wind-scoured dunes beneath a pale, dusty sky.'; }
  else if (w < 12) { cls = 'Barren Rock'; biome = 'land'; palette = ['#24262b', '#525760', '#8a8375', '#c2b69f']; note = 'Cratered highlands and a thin, silent atmosphere.'; }
  else { cls = 'Steppe World'; biome = 'land'; palette = ['#345449', '#5b8162', '#9c946a', '#c9b884']; note = 'Cold grasslands and shallow seas await a spark.'; }
  const tempFit = Math.exp(-Math.pow((temp - 289) / 34, 2));
  const waterFit = clamp(1 - Math.abs(w - 66) / 48, 0, 1);
  const oxyFit = clamp(o / 21, 0, 1) * (o <= 32 ? 1 : Math.max(0, 1 - (o - 32) / 20));
  const co2Fit = clamp(1 - Math.max(0, c - 25) / 60, 0, 1);
  const volcFit = clamp(1 - Math.max(0, v - 38) / 50, 0, 1);
  const hostile = ['Molten Magma', 'Toxic Greenhouse'].includes(cls) || cls === 'Snowball World';
  const raw = (tempFit * 0.36 + waterFit * 0.26 + oxyFit * 0.24 + co2Fit * 0.09 + volcFit * 0.05) * 100;
  const habitable = Math.round(hostile ? Math.min(raw, 14) : clamp(raw, 0, 100));
  return { cls, habitable, temp, biome, palette, note };
}

function makeMoon(rng, name, idx, parentSize = 1) {
  return {
    id: 'm_' + Math.floor(rng() * 1e9).toString(36) + idx, name, dist: 1.5 + idx * 0.72 + rng() * 0.25,
    size: 0.2 + rng() * 0.2 + (parentSize > 1.4 ? 0.06 : 0), color: pick(rng, ['#c2c0b8', '#a9b7c4', '#d8c8b0', '#8e8d95', '#e3e8ee']),
    speed: 0.6 + rng() * 0.7, phase: rng() * TAU, kind: 'moon'
  };
}

function generatedPlanet(rng, i, star, opts = {}) {
  const lum = opts.lum || 1;
  const hz = Math.sqrt(lum);
  const letter = PLANET_LETTERS[i] || String(i + 1);
  const n = opts.count || 6;
  let kind = 'terrestrial';
  if (i >= n - 2 && n >= 4 && rng() < 0.75) kind = rng() < 0.5 ? 'gas' : 'ice';
  else if (rng() < 0.09 && i > 1) kind = 'gas';
  let orbitAU = kind === 'gas' || kind === 'ice' ? 5.2 + (i - (n - 3)) * 3.8 + rng() * 2.2 : 0.3 * Math.pow(1.56, i) * (0.82 + rng() * 0.36);
  if (opts.habitable && i === opts.habIndex) orbitAU = hz * (0.9 + rng() * 0.24);
  if (kind === 'gas' || kind === 'ice') orbitAU = Math.max(orbitAU, hz * 2.6);
  else if (!(opts.habitable && i === opts.habIndex)) orbitAU = Math.max(orbitAU, hz * 0.32);
  orbitAU = Math.round(clamp(orbitAU, 0.18, 75) * 100) / 100;
  const p = basePlanet({
    id: `${star.key || star.name}:p${i}`, name: `${star.name} ${letter}`, kind, seed: (rng() * 1e9) | 0, orbitAU,
    phase: rng() * TAU, custom: false
  });
  if (kind === 'gas' || kind === 'ice') {
    p.mass = 40 + rng() * 280; p.size = 1.6 + rng() * 0.75; p.water = 0; p.oxygen = 0; p.co2 = kind === 'ice' ? 20 : 8; p.volcanism = rng() * 8;
    p.ring = rng() < (kind === 'gas' ? 0.62 : 0.35);
    p.color = pick(rng, GAS_COLORS);
    const mc = Math.floor(rng() * 4);
    const mnames = ['Io', 'Europa', 'Ganymede', 'Callisto', 'Titan', 'Enceladus', 'Rhea', 'Triton', 'Miranda', 'Ariel', 'Larissa', 'Proteus'];
    for (let m = 0; m < mc; m++) p.moons.push(makeMoon(rng, pick(rng, mnames), m, p.size));
  } else if (opts.habitable && i === opts.habIndex) {
    p.mass = 0.7 + rng() * 0.9; p.size = 0.9 + rng() * 0.22; p.water = 55 + rng() * 28; p.co2 = 6 + rng() * 15; p.oxygen = 15 + rng() * 9; p.volcanism = 8 + rng() * 22;
    p.color = '#52766b'; if (rng() < 0.55) p.moons.push(makeMoon(rng, planetMoonName(rng), 0, p.size));
  } else {
    p.mass = 0.2 + rng() * 3.2; p.size = 0.62 + Math.min(0.55, Math.log10(1 + p.mass) * 0.42);
    const cold = orbitAU > hz * 2.1, hot = orbitAU < hz * 0.62;
    p.water = clamp(Math.round((cold ? 30 : hot ? 2 : 40) + (rng() - 0.5) * 55), 0, 92);
    p.co2 = Math.round(clamp((hot ? 55 : 18) + (rng() - 0.5) * 55, 0, 96));
    p.oxygen = clamp(Math.round(cold || hot ? rng() * 3 : rng() * 18), 0, 30);
    p.volcanism = Math.round(clamp((hot ? 45 : 16) + (rng() - 0.5) * 48, 0, 94));
    p.color = pick(rng, TERRAN_COLORS);
    if (rng() < 0.32) p.moons.push(makeMoon(rng, planetMoonName(rng), 0, p.size));
  }
  p.orbitSpeed = 0.42 / Math.pow(p.orbitAU, 0.52);
  return p;
}
function planetMoonName(rng) {
  return pick(rng, ['Luna', 'Thalassa', 'Cinder', 'Oberon', 'Vesper', 'Nyx', 'Kael', 'Ione', 'Brume', 'Tarn', 'Sable', 'Orin', 'Pell', 'Marrow', 'Halcyon', 'Rime', 'Eos', 'Umbriel']);
}

export function sectorDensity(sx, sy, sz) {
  const r = Math.hypot(sx, sy * 1.4, sz);
  return clamp(1.12 - r / 9000, 0.32, 1.15);
}
export const TOTAL_EXPLORABLE_SYSTEMS = 214_387_520_000;

// Deterministic star descriptor for a deep-sector slot.
export function sectorStarMeta(sx, sy, sz, index) {
  const seed = hashInts(sx, sy, sz, index, 0x51f15e);
  const rng = mulberry32(seed);
  let starClass = pickStarClass(rng);
  let tags = [];
  let habitable = false, multi = false;
  if (index === 2 || index === 7) { habitable = true; starClass = ['G', 'K', 'F', 'K', 'G'][index === 7 ? 3 : 0]; tags.push('Habitable World'); }
  else if (index === 13) { starClass = 'BlackHole'; tags.push('Black Hole'); }
  else if (index === 19) { starClass = 'Pulsar'; tags.push('Pulsar'); }
  else if (index === 25) { multi = true; tags.push('Multi-Star'); }
  if (multi) starClass = starClass === 'M' || starClass === 'K' ? starClass : 'G';
  return { seed, starClass, habitable, multi, tags, name: starName(rng) };
}

export function sectorSystemList(sx, sy, sz) {
  const seed = hashInts(sx, sy, sz, 0x5ec70a);
  const rng = mulberry32(seed);
  const density = sectorDensity(sx, sy, sz);
  const count = Math.round(42 + density * 20 + rng() * 5); // always >= 48, so special slots exist
  const stars = [];
  for (let i = 0; i < count; i++) {
    const meta = sectorStarMeta(sx, sy, sz, i);
    // Even scatter with seeded jitter inside the 20×20×20 ly sector volume
    const gx = (i % 5), gy = (Math.floor(i / 5) % 4), gz = Math.floor(i / 20);
    const jx = (rng() - 0.5) * 2.6, jy = (rng() - 0.5) * 2.4, jz = (rng() - 0.5) * 2.6;
    const pos = { x: -8.2 + gx * 4.1 + jx, y: -7.4 + gy * 4.6 + jy, z: -8.2 + (i % 5 + (i % 7)) * 0.15 + gz * 3.4 + jz };
    stars.push({
      id: `${sx},${sy},${sz}:${i}`, kind: 'sector-star', index: i, sector: [sx, sy, sz], pos, ...meta,
      systemKey: `${sx},${sy},${sz}:${i}`, color: STAR_TYPES[meta.starClass].color
    });
  }
  return stars;
}

export function generateSystemForStar(star) {
  const meta = sectorStarMeta(...(star.sector || [0, 0, 0]), star.index ?? 0);
  // Spread star positions inside the sector volume
  const ll = (a, b) => ({ x: a.x, y: a.y, z: b });
  const p = star.pos ? { x: star.pos.x, y: star.pos.y, z: star.pos.z } : { x: -8, y: -4, z: 0 };
  return generateSystem({
    key: star.systemKey || star.id, name: star.name, starClass: meta.starClass, seed: meta.seed,
    sector: star.sector || [0, 0, 0], index: star.index ?? 0, habitable: meta.habitable, multi: meta.multi,
    tags: meta.tags, sectorPos: p
  });
}

export function generateSystem(opts) {
  const starClass = opts.starClass || 'G';
  const st = STAR_TYPES[starClass] || STAR_TYPES.G;
  const seed = opts.seed ?? hashInts(...(opts.sector || [0, 0, 0]), opts.index || 0);
  const rng = mulberry32(seed);
  const key = opts.key || `${(opts.sector || [0, 0, 0]).join(',')}:${opts.index ?? 0}`;
  const name = opts.name || starName(rng);
  const count = opts.planetCount ?? Math.max(1, Math.floor(rng() * (opts.habitable ? 9 : 13)) + 1);
  const planets = [];
  const hzIdx = opts.habitable ? 1 + Math.floor(rng() * Math.min(3, count)) : -1;
  const lum = opts.lum ?? st.lum;
  for (let i = 0; i < count; i++) {
    const pl = generatedPlanet(rng, i, { key, name }, { lum, count, habitable: opts.habitable, habIndex: hzIdx });
    if (opts.habitable && i === hzIdx) { pl.isHabitable = true; pl.name = `${name} ${rng() < 0.35 ? pick(rng, ['Reach', 'Haven', 'Prime', 'Eden', 'Dawn']) : PLANET_LETTERS[i]}`; }
    planets.push(pl);
  }
  // Hunting for main-sequence habitability should be accessible on special worlds.
  let companions = [];
  if (opts.multi) {
    const cc = pickCompanionClass(rng);
    companions.push({ id: uid('comp'), name: starName(rng), starClass: cc, orbitAU: 0.15 + rng() * 0.3, phase: rng() * TAU, separation: 16 + rng() * 8, angle: rng() * TAU });
  }
  // A hidden outer world ("Planet X") drifts beyond the charted orbits of some systems.
  let hiddenBody = null;
  if (!opts.noHidden && opts.kind !== 'sgrA' && rng() < 0.3) {
    const hAu = 46 + rng() * 70;
    hiddenBody = basePlanet({
      id: key + ':x', name: `${name} X`, kind: rng() < 0.18 ? 'gas' : 'terrestrial', seed: (rng() * 1e9) | 0, orbitAU: Math.round(hAu * 100) / 100,
      mass: 0.4 + rng() * 6, size: 0.72 + rng() * 0.55, water: Math.round(8 + rng() * 62), co2: Math.round(8 + rng() * 55),
      oxygen: Math.round(rng() * 14), volcanism: Math.round(rng() * 62), color: pick(rng, ['#4c5a6a', '#6a4c5a', '#4c6a5c', '#5a5a7a']),
      hidden: true, orbitSpeed: 0.05, moons: [], desc: 'A rogue world on a steeply inclined orbit, hiding in the glare of its star.'
    });
    if (rng() < 0.5) hiddenBody.moons.push(makeMoon(rng, pick(rng, ['Xithra', 'Nyx', 'Vesper', 'Orin']), 0, hiddenBody.size));
  }
  const ruins = opts.hasRuins ?? (rng() < 0.16 || starClass === 'BlackHole' && opts.key === 'sgrA');
  const sys = {
    key, name, starClass, seed, sector: opts.sector || [0, 0, 0], index: opts.index ?? 0, kind: opts.kind || 'generated',
    star: { name, starClass, color: st.color, glow: st.glow, radius: st.radius, lum, mass: opts.starMass ?? st.mass },
    planets, companions, hiddenBody, hasRuins: ruins, ruinName: null, lore: null, tags: opts.tags || [],
    sectorPos: opts.sectorPos || null, custom: !!opts.custom, description: opts.description || ''
  };
  if (ruins) assignRuin(sys);
  return sys;
}

const RUIN_LORES = [
  { name: 'The Ashen Archive', text: 'Vaults of a vanished cephalopod civilisation. Their star charts point toward a structure orbiting Sagittarius A* — a ring older than the galaxy itself.' },
  { name: 'Cradle of the First Choir', text: 'Resonant crystal pillars hum in nine harmonic intervals. The last inscription reads: “We sang until the stars sang back.”' },
  { name: 'The Nibiru Threshold', text: 'On a world that should not exist, black monoliths form an orbital gate. Glyphs depict five ascendant species, four of them erased.' },
  { name: 'Tomb of the Spiral Kings', text: 'Petrified titans sit upon thrones of magnetised iron. A single sentence survives: “Every empire believes it is the exception.”' },
  { name: 'The Quiet Observatory', text: 'An ancient telescope points toward the galactic core. Its final log entry is dated seven billion years in the future — today.' },
  { name: 'Garden of Frozen Seeds', text: 'Terraced biospheres preserve the genomes of ten thousand extinct worlds. One empty chamber is labelled with your species’ name.' }
];
export function assignRuin(sys) {
  if (sys.key === 'sol') { sys.ruinName = 'The Nibiru Threshold'; sys.lore = RUIN_LORES[2].text; return; }
  const r = mulberry32(hashStr(sys.key + ':ruin'));
  const pickIdx = Math.floor(r() * RUIN_LORES.length);
  sys.ruinName = sys.key === 'sgrA' ? 'The Core Vault' : RUIN_LORES[pickIdx].name;
  sys.lore = sys.key === 'sgrA'
    ? 'At the heart of the galaxy, the accretion disk bends starlight into a message. It is a key — and it fits the Nibiru Threshold.'
    : RUIN_LORES[pickIdx].text;
}

// Anchored Sol system with every required body.
let _sol = null;
let _solPlanetId = 0;
function solMoon(name, dist, size, color, idx) {
  return { id: `sol:moon:${idx}`, name, dist, size, color, speed: 0.75 + idx * 0.07, phase: idx * 1.31, kind: 'moon' };
}
function buildSol() {
  if (_sol) return deepClone(_sol);
  const mk = (id, data) => basePlanet(Object.assign({ id: 'sol:' + id, seed: hashStr('sol:' + id) }, data));
  const p = [
    mk('mercury', { name: 'Mercury', kind: 'terrestrial', orbitAU: 0.39, mass: 0.055, size: 0.42, water: 0, co2: 0, oxygen: 0, volcanism: 6, color: '#8b8478', desc: 'Scorched, cratered and swift.' }),
    mk('venus', { name: 'Venus', kind: 'terrestrial', orbitAU: 0.72, mass: 0.82, size: 0.76, water: 0, co2: 96, oxygen: 0, volcanism: 64, color: '#c9a56c', desc: 'A veiled furnace world.' }),
    mk('earth', { name: 'Earth', kind: 'terrestrial', orbitAU: 1.0, mass: 1.0, size: 1.02, water: 71, co2: 12, oxygen: 21, volcanism: 18, color: '#3b7bb5', desc: 'The cradle of life. Blue oceans, white clouds and a breathable sky.', moons: [solMoon('Moon', 1.75, 0.24, '#c7c5bd', 0)] }),
    mk('mars', { name: 'Mars', kind: 'terrestrial', orbitAU: 1.52, mass: 0.107, size: 0.62, water: 2, co2: 62, oxygen: 0.4, volcanism: 14, color: '#a65432', desc: 'The rust-red frontier.', moons: [solMoon('Phobos', 1.36, 0.16, '#9b8f84', 1), solMoon('Deimos', 1.86, 0.13, '#b3a595', 2)] }),
    mk('jupiter', { name: 'Jupiter', kind: 'gas', orbitAU: 5.2, mass: 318, size: 2.05, water: 0, co2: 4, oxygen: 0, volcanism: 2, color: '#d6b28a', ring: false, desc: 'A storm-wracked gas giant and its four great moons.', moons: [solMoon('Io', 3.0, 0.25, '#e5cf68', 3), solMoon('Europa', 3.62, 0.23, '#d6d9dc', 4), solMoon('Ganymede', 4.3, 0.32, '#a99986', 5), solMoon('Callisto', 5.05, 0.3, '#77706c', 6)] }),
    mk('saturn', { name: 'Saturn', kind: 'gas', orbitAU: 9.54, mass: 95, size: 1.78, water: 0, co2: 4, oxygen: 0, volcanism: 2, color: '#e0c58f', ring: true, desc: 'Jewel of the solar system, crowned by ice rings.', moons: [solMoon('Enceladus', 2.7, 0.22, '#eef4f4', 7), solMoon('Rhea', 3.35, 0.24, '#c8c3b8', 8), solMoon('Titan', 4.2, 0.34, '#d9a24e', 9)] }),
    mk('uranus', { name: 'Uranus', kind: 'ice', orbitAU: 19.2, mass: 14.5, size: 1.42, water: 0, co2: 14, oxygen: 0, volcanism: 1, color: '#93d5dc', ring: true, desc: 'A tilted ice giant rolling around the Sun.', moons: [solMoon('Titania', 2.6, 0.25, '#b9b5b0', 10), solMoon('Oberon', 3.35, 0.23, '#9f9792', 11)] }),
    mk('neptune', { name: 'Neptune', kind: 'ice', orbitAU: 30.05, mass: 17.1, size: 1.38, water: 0, co2: 12, oxygen: 0, volcanism: 1, color: '#3d67d6', ring: false, desc: 'A windswept deep-blue ice giant.', moons: [solMoon('Triton', 3.0, 0.28, '#cfd6dc', 12)] })
  ];
  const dwarf = [
    mk('ceres', { name: 'Ceres', kind: 'dwarf', dwarf: true, orbitAU: 2.77, mass: 0.016, size: 0.38, water: 25, co2: 12, oxygen: 0, volcanism: 4, color: '#8f8a82', desc: 'The largest object in the asteroid belt.' }),
    mk('pluto', { name: 'Pluto', kind: 'dwarf', dwarf: true, orbitAU: 39.5, mass: 0.0022, size: 0.42, water: 30, co2: 30, oxygen: 1, volcanism: 8, color: '#c7ac8e', desc: 'A heart-shaped glacier adorns the dwarf planet.', moons: [solMoon('Charon', 1.75, 0.22, '#a5a4a3', 13)] }),
    mk('eris', { name: 'Eris', kind: 'dwarf', dwarf: true, orbitAU: 67.7, mass: 0.0027, size: 0.44, water: 35, co2: 24, oxygen: 1, volcanism: 5, color: '#d7d9df', desc: 'A distant, gleaming world of methane ice.', moons: [solMoon('Dysnomia', 1.65, 0.16, '#94959d', 14)] })
  ];
  // Insert dwarf planets in orbital order
  const all = [...p.slice(0, 4), dwarf[0], ...p.slice(4), dwarf[1], dwarf[2]];
  for (const pl of all) pl.orbitSpeed = 0.46 / Math.pow(pl.orbitAU, 0.52);
  const nix = mk('nibiru', { name: 'Nibiru', kind: 'terrestrial', orbitAU: 118, mass: 4.8, size: 1.3, water: 38, co2: 22, oxygen: 12, volcanism: 27, color: '#6d4d78', desc: 'Planet Nine. Its orbit is tilted and its surface carries impossible ruins.', ring: true, hidden: true });
  nix.orbitSpeed = 0.05; nix.inclination = 0.28; nix.moons = [solMoon('Xithra', 2.4, 0.2, '#9b8fb0', 15)];
  _sol = {
    key: 'sol', name: 'Sol', starName: 'Sol', starClass: 'G', seed: 20250101, kind: 'sol', sector: [0, 0, 0], index: 0,
    star: { name: 'Sol', starClass: 'G', color: STAR_TYPES.G.color, glow: STAR_TYPES.G.glow, radius: 1.0, lum: 1.0, mass: 1.0 },
    planets: all, companions: [], hiddenBody: nix, hasRuins: true, ruinName: 'The Nibiru Threshold', lore: RUIN_LORES[2].text,
    tags: ['Habitable World', 'Anchored System'], description: 'The ancestral home of humanity, and a living laboratory of worlds.', custom: false
  };
  return deepClone(_sol);
}
export function solSystem() { return buildSol(); }

export function systemTitle(sys) {
  if (!sys) return 'Unknown System';
  const st = STAR_TYPES[sys.starClass] || STAR_TYPES.G;
  return `${sys.name}`;
}
export function systemKeyFor(sys) { return sys.key; }

export function getPlanetSysKey(sysKey, planetId) { return sysKey + '//' + planetId; }

export function generateForgeSystem(entry) {
  const sys = generateSystem({
    key: 'forge:' + entry.id, name: entry.name, starClass: entry.starClass, seed: entry.seed,
    sector: [entry.sector[0], entry.sector[1], entry.sector[2]], index: 900 + (hashStr(entry.id) % 90),
    planetCount: clamp(entry.planets || 4, 1, 14), habitable: !!entry.habitable, kind: 'forge', custom: true,
    tags: entry.habitable ? ['Habitable World', 'Forged'] : ['Forged'], description: 'A star system forged by your own hand in the Cosmic Forge.'
  });
  sys.name = entry.name; sys.star.name = entry.name;
  sys.customBodies = entry.customBodies || [];
  return sys;
}

export function applyCustomBodies(sys, customBodies) {
  const lum = sys.star.lum || 1;
  for (const cb of customBodies || []) {
    if (cb.anchorPlanetId) {
      const parent = [...sys.planets, sys.hiddenBody].find(p => p && p.id === cb.anchorPlanetId);
      if (parent) {
        parent.moons.push({ id: cb.id, name: cb.name, dist: parent.moons.length ? Math.max(...parent.moons.map(m => m.dist)) + 0.65 : 1.55, size: cb.size || 0.25, color: cb.color || '#d5d2cb', speed: 0.7, phase: 0.4, kind: 'moon', custom: true });
        continue;
      }
    }
    if (cb.type === 'companion') {
      sys.companions.push({ id: cb.id, name: cb.name, starClass: cb.starClass || 'K', orbitAU: 0.4, phase: 1.1, separation: 17, angle: 0.8 });
      continue;
    }
    if (sys.planets.some(p => p.id === cb.id)) continue;
    const p = basePlanet({
      id: cb.id, name: cb.name, kind: cb.kind || 'terrestrial', seed: cb.seed ?? hashStr(cb.id), orbitAU: cb.orbitAU || 2.2,
      mass: cb.mass ?? 1.2, size: cb.size ?? 1.0, water: cb.water ?? 48, co2: cb.co2 ?? 14, oxygen: cb.oxygen ?? 16, volcanism: cb.volcanism ?? 15,
      ring: !!cb.ring, color: cb.color || '#5a8f82', moons: [], phase: 0.8 + sys.planets.length, custom: true,
      desc: 'A world shaped in the Cosmic Forge.', orbitSpeed: 0.4 / Math.pow(cb.orbitAU || 2.2, 0.52)
    });
    if (cb.moons?.length) p.moons = cb.moons.map((m, i) => ({ ...m, kind: 'moon', dist: 1.55 + i * 0.62, speed: 0.7 + i * 0.1, phase: i * 1.2 }));
    sys.planets.push(p);
  }
  sys.planets.sort((a, b) => a.orbitAU - b.orbitAU);
  return sys;
}

// ───────────────────────────── Save slots & world seeds ─────────────────────────────
export const GALAXY_WORLDS = {
  sol: { id: 'sol_earth', markerId: 'sol', label: 'SOL · EARTH', gx: 39, gz: 17.5, systemKey: 'sol', planetId: 'sol:earth', hint: 'Homeworld' },
  new_01: { id: 'new_01', markerId: 'new_01', label: 'NEW WORLD', gx: -31, gz: 27, name: 'Aster Reach', starName: 'Aster', sector: [12, 2, -8], color: '#37d5d2', water: 68, oxygen: 19, co2: 14, volcanism: 16, seed: 441102 },
  new_02: { id: 'new_02', markerId: 'new_02', label: 'NEW WORLD', gx: 13, gz: -45, name: 'Velara', starName: 'Velara', sector: [-18, 1, 9], color: '#6f8dff', water: 74, oxygen: 16, co2: 18, volcanism: 22, seed: 819377 },
  genesis: { id: 'genesis_prime', markerId: 'genesis_prime', label: 'GENESIS PRIME', gx: 14.5, gz: 7.5, name: 'Genesis Prime', starName: 'Genesis', sector: [3, 0, 1], color: '#ffd36b', water: 64, oxygen: 22, co2: 10, volcanism: 12, seed: 999001 }
};

export function buildWorldDescriptor(worldId) {
  if (worldId === 'sol' || worldId === 'sol_earth') {
    const sys = solSystem();
    const earth = sys.planets.find(p => p.id === 'sol:earth');
    return { saveId: 'sol_earth', worldId: 'sol', galaxyPos: { x: GALAXY_WORLDS.sol.gx, z: GALAXY_WORLDS.sol.gz }, worldName: 'Earth', starName: 'Sol', systemKey: 'sol', planetId: 'sol:earth', planet: earth, sector: [0, 0, 0], seed: 20250101, genesis: false };
  }
  if (GALAXY_WORLDS[worldId]) {
    const w = GALAXY_WORLDS[worldId];
    const p = basePlanet({ id: worldId + ':world', name: w.name, kind: 'terrestrial', seed: w.seed, orbitAU: 1, mass: 1.05, size: 1.05, water: w.water, co2: w.co2, oxygen: w.oxygen, volcanism: w.volcanism, color: w.color, desc: w.id === 'genesis_prime' ? 'A impossible world born from the reborn heart of the galaxy.' : 'An unclaimed living world at the edge of the charted spiral.' });
    return { saveId: w.id, worldId: w.id, galaxyPos: { x: w.gx, z: w.gz }, worldName: w.name, starName: w.starName, systemKey: 'world:' + w.id, planetId: p.id, planet: p, sector: w.sector.slice(), seed: w.seed, genesis: w.id === 'genesis_prime' };
  }
  return null;
}

export function makeNewSave(desc) {
  const planet = deepClone(desc.planet);
  const cls = classifyPlanet(planet, 1);
  planet.cls = cls.cls; planet.biome = cls.biome;
  const species = starterSpecies(!!desc.genesis);
  const now = Date.now();
  return {
    version: 1, id: desc.saveId, worldId: desc.worldId || desc.saveId || desc.galaxyId || null, galaxyPos: desc.galaxyPos || null, worldName: desc.worldName, starName: desc.starName, systemKey: desc.systemKey,
    planetId: desc.planetId, planet, sector: desc.sector || [0, 0, 0], seed: desc.seed || 1,
    stage: 1, unlockedStage: 1, dna: desc.genesis ? 620 : 120, genesis: !!desc.genesis, genesisBonusClaimed: !!desc.genesis,
    species, createdAt: now, updatedAt: now, playSeconds: 0, playTime: 0,
    progress: {
      cell: { brain: 0, biomass: 0, kills: 0, motes: 0, mateCalls: 0, completed: false },
      evol: { brain: 0, pack: 0, social: 0, hunts: 0, pets: 0, migrations: 0, epicDefeated: false, nest: 0, completed: false },
      tribe: { food: 38, wood: 32, tools: 0, pop: 5, huts: 1, pets: 0, relation: 18, ally: false, conquered: false, rivalHp: 100, totem: 0, totemBuilding: false, completed: false },
      civ: { influence: 62, production: 48, science: 12, culture: 14, spice: 0, unification: 0, geysers: [], cities: [], vehicles: [], path: null, founded: 0, completed: false },
      darwin: { energy: 150, spice: 6, science: 18, influence: 26, colonies: [], routes: [], uplifted: [], ruins: [], empire: null, sgr: false, victory: false, terraform: {} }
    }
  };
}

export function normalizeSave(save) {
  if (!save) return save;
  save.species ||= starterSpecies(!!save.genesis);
  save.species.creatorInvest ||= { limbs: 0, fins: 0, crest: 0, eyes: 0 };
  save.species.creature ||= { spine: 3, bulk: 1, limbs: 2, fins: 1, crest: 1, wingsLand: true };
  save.species.parts ||= starterSpecies(!!save.genesis).parts;
  if (save.genesis && !save.species.parts.some(p => p.type === 'crown')) {
    save.species.parts.push({ id: uid('pt'), type: 'crown', angle: 0, pairId: uid('crown'), isMirror: false, costPaid: 0, split: false });
  }
  const defProg = makeNewSave({ planet: save.planet || basePlanet(), worldName: save.worldName || 'World', starName: save.starName || 'Star', saveId: save.id || 'x', planetId: 'x', systemKey: 'x' }).progress;
  save.progress ||= {};
  for (const k of Object.keys(defProg)) save.progress[k] = Object.assign(defProg[k], save.progress[k] || {});
  if (!save.progress.cell) save.progress.cell = defProg.cell;
  save.dna ??= 120; save.stage ||= 1; save.unlockedStage ||= save.stage;
  save.planet ||= basePlanet();
  if (!save.planet.cls) { const c = classifyPlanet(save.planet, 1); save.planet.cls = c.cls; save.planet.biome = c.biome; }
  return save;
}

export function loadSaves() {
  const raw = loadJSON(KEYS.saves, {});
  const out = {};
  if (raw && typeof raw === 'object') for (const [id, s] of Object.entries(raw)) { if (s && typeof s === 'object') out[id] = normalizeSave(s); }
  return out;
}
export function persistSaves(saves) { return saveJSON(KEYS.saves, saves); }
export function loadForge() {
  const f = loadJSON(KEYS.forge, null);
  return { systems: Array.isArray(f?.systems) ? f.systems : [], bodies: Array.isArray(f?.bodies) ? f.bodies : [], bookmarks: Array.isArray(f?.bookmarks) ? f.bookmarks : [] };
}
export function persistForge(forge) { return saveJSON(KEYS.forge, forge); }

export function saveSummary(save) {
  const st = stageDef(save.stage);
  return { name: save.species?.name || 'Primus', world: save.worldName, stage: save.stage, stageName: st.name, dna: save.dna, genesis: save.genesis, updatedAt: save.updatedAt || 0 };
}

export function worldCardForSave(save) {
  const cls = classifyPlanet(save.planet, 1);
  return { cls: cls.cls, habitable: cls.habitable, temp: cls.temp, biome: cls.biome, palette: cls.palette };
}

export { RUIN_LORES };
