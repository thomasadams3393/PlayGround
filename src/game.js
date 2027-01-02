// Core game state, rules, route generation, events, loot, trading, saving.
import {
  SKILLS, PERSONALITY, PERKS, TRAITS, WEAPONS, MELEE_IDS, GUN_IDS, CARS, ZOMBIES, LOCATIONS,
  LAYER_POOLS, DIFFICULTIES, ROAD_EVENTS, RARE_CHARACTERS, DOG_NAMES, DOG_LOOKS,
  KITS, AMMO_LABELS, PERK_XP_LEVELS, THROWABLES, THROWABLE_IDS, COSMETICS, SECRET_UNLOCKS,
  LOCKED_LOOKS, LOOKS, ZOMBO_NPCS, randomLook, randomName, allEventsForState,
} from './data.js';
import {
  makeRng, srand, srange, srint, spick, schance, clamp, uid, pick, chance, shuffle, hashStr,
} from './utils.js';

const META_KEY = 'drn_meta_v2';
const SAVE_KEY = 'drn_save_v2';
let memoryStore = {};

function storeGet(key) {
  try { const v = localStorage.getItem(key); if (v !== null) return v; } catch { /* ignore */ }
  return memoryStore[key] ?? null;
}
function storeSet(key, val) {
  memoryStore[key] = val;
  try { localStorage.setItem(key, val); } catch { /* ignore */ }
}
function storeDel(key) {
  delete memoryStore[key];
  try { localStorage.removeItem(key); } catch { /* ignore */ }
}

// ------------------------------------------------------------------ META ----
export function defaultMeta() {
  return {
    version: 3, zombo: 0, unlocked: PERKS.filter(p => p.default).map(p => p.id),
    unlockedTraits: [], cosmetics: [], secrets: [], modeUnlocks: [], npcGifts: {},
    perkXp: {}, customChars: [], wins: 0, runs: 0, bestScore: 0, bestDistance: 0, totalKills: 0,
    difficultyCleared: [], hellUnlocked: false, nightmareUnlocked: false, seenTutorial: false,
    settings: { music: 0.55, sfx: 0.7, muted: false, quality: 'auto', shake: 1, blood: true, scale: 1 },
  };
}

export function loadMeta() {
  try {
    const raw = storeGet(META_KEY);
    if (!raw) return defaultMeta();
    const m = { ...defaultMeta(), ...JSON.parse(raw) };
    m.unlocked = Array.from(new Set([...PERKS.filter(p => p.default).map(p => p.id), ...(m.unlocked || [])]));
    m.settings = { ...defaultMeta().settings, ...(m.settings || {}) };
    for (const k of ['unlockedTraits', 'cosmetics', 'secrets', 'modeUnlocks', 'customChars', 'difficultyCleared']) {
      if (!Array.isArray(m[k])) m[k] = [];
    }
    if (!m.npcGifts || typeof m.npcGifts !== 'object') m.npcGifts = {};
    if (!m.perkXp || typeof m.perkXp !== 'object') m.perkXp = {};
    if (m.hellUnlocked && !m.modeUnlocks.includes('hell')) m.modeUnlocks.push('hell');
    if (m.nightmareUnlocked && !m.modeUnlocks.includes('nightmare')) m.modeUnlocks.push('nightmare');
    return m;
  } catch { return defaultMeta(); }
}
export function saveMeta(meta) { try { storeSet(META_KEY, JSON.stringify(meta)); } catch { /* ignore */ } }

export function hasSavedRun() { return !!storeGet(SAVE_KEY); }
export function saveRun(state) {
  if (!state || state.finished) return;
  try {
    const copy = { ...state, pending: state.pending || null };
    storeSet(SAVE_KEY, JSON.stringify(copy));
  } catch { /* ignore */ }
}
export function loadRun() {
  try {
    const raw = storeGet(SAVE_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw);
    if (!s || !s.party || !s.route) return null;
    s.pending = null;
    return s;
  } catch { return null; }
}
export function clearSavedRun() { storeDel(SAVE_KEY); }

// ------------------------------------------------------------- CHARACTERS ----
export function perkLevel(meta, perkId) {
  const xp = (meta?.perkXp?.[perkId]) || 0;
  let lvl = 1;
  if (xp >= PERK_XP_LEVELS[1]) lvl = 2;
  if (xp >= PERK_XP_LEVELS[2]) lvl = 3;
  return lvl;
}
export function perkById(id) { return PERKS.find(p => p.id === id) || PERKS[0]; }
export function traitById(id) { return TRAITS.find(t => t.id === id) || null; }
export function difficultyById(id) { return DIFFICULTIES.find(d => d.id === id) || DIFFICULTIES[0]; }

export function emptyMod() {
  return { hp: 0, meleeMul: 0, gunMul: 0, knockback: 0, staminaRegen: 0, sprintCost: 0, dodgeCost: 0, heal: 0, gasUse: 0, noise: 0, carDurability: 0, moraleLoss: 0, trade: 0, lootMul: 0, roll: 0, dogBonus: 0, morale: 0 };
}

export function createCharacter(cfg, meta, opts = {}) {
  const look = { ...(cfg.look || randomLook(makeRng(cfg.name || 'x'))) };
  const stats = {};
  for (const s of SKILLS) stats[s] = clamp(Math.round(cfg.stats?.[s] ?? 1), 0, 5);
  stats.attitude = 3; stats.composure = 3; stats.loyalty = 3;
  const c = {
    id: opts.id || uid('ch'), name: (cfg.name || 'Survivor').slice(0, 22), look,
    stats, mod: emptyMod(), perk: cfg.perk || 'athlete', perkLvl: 1, trait: cfg.trait || null, flags: {},
    hp: 3, maxHp: 3, alive: true, isDog: !!opts.dog, isRobot: !!(cfg.robot || opts.robot), kit: cfg.kit || 'bat',
    melee: { id: 'fists', dur: Infinity }, gun: null, xp: {}, playerIndex: opts.playerIndex ?? -1, isCompanion: opts.playerIndex === undefined || opts.playerIndex === null,
    bonus: { ...(cfg.bonus || {}) }, kitBonus: null, phoenixUsed: false, rare: cfg.rareId || null, custom: !!opts.custom,
  };
  for (const s of SKILLS) c.xp[s] = 0;

  if (c.isDog) {
    c.stats = { strength: 3, fitness: 6, shooting: 0, medical: 0, mechanical: 0, wits: 4, attitude: 6, composure: 6, loyalty: 6 };
    c.maxHp = 2; c.hp = 2; c.perk = null; c.trait = null; c.kit = 'dog'; c.melee = { id: 'fists', dur: Infinity }; c.flags = { dog: true };
    return c;
  }

  // Rare characters can carry a fixed personality profile.
  if (cfg.persona) for (const s of PERSONALITY) c.stats[s] = cfg.persona[s] ?? c.stats[s];

  // Trait first (sets personality stats / flags). Locked traits fall back to Practical.
  if (c.trait) {
    let t = traitById(c.trait);
    if (t && t.cost && !(meta?.unlockedTraits || []).includes(t.id)) t = traitById('practical');
    if (t) {
      c.trait = t.id;
      if (t.set) for (const [k, v] of Object.entries(t.set)) c.stats[k] = v;
      if (t.add) for (const [k, v] of Object.entries(t.add)) c.stats[k] = (c.stats[k] ?? 0) + v;
      if (t.flags) Object.assign(c.flags, t.flags);
      c._hp = 3;
      if (t.hp) c._hp += t.hp;
      if (t.hpSet) c._hp = t.hpSet;
      if (typeof t.apply === 'function') t.apply(c);
    }
  }
  c._hp = c._hp ?? 3;

  // Perk
  const p = perkById(c.perk);
  c.perk = p.id;
  c.perkLvl = perkLevel(meta, p.id);
  if (!p.default && !(meta?.unlocked || []).includes(p.id)) { c.perk = 'athlete'; c.perkLvl = 1; }
  const usedPerk = perkById(c.perk);
  usedPerk.apply(c, c.perkLvl);
  if (usedPerk.start) {
    const b = usedPerk.start(c, c.perkLvl) || {};
    for (const [k, v] of Object.entries(b)) {
      if (k === 'melee') equipMelee(c, v);
      else c.bonus[k] = (c.bonus[k] || 0) + v;
    }
  }
  for (const s of SKILLS) c.stats[s] = clamp(c.stats[s], 0, 9);
  for (const s of PERSONALITY) c.stats[s] = clamp(c.stats[s], 0, 9);
  c.maxHp = Math.max(1, c._hp + c.mod.hp);
  c.hp = c.maxHp;

  // Trait special starting kit
  if (c.flags.animefan) equipMelee(c, 'katana');
  if (c.flags.dink) c.bonus.money = (c.bonus.money || 0) + 25;

  // Starting kit weapons
  if (c.kit === 'bat') equipMelee(c, 'bat');
  else if (c.kit === 'wrench') equipMelee(c, 'wrench');
  else if (c.kit === 'pistol') equipGun(c, 'pistol');

  if (cfg.weapon) {
    const w = WEAPONS[cfg.weapon];
    if (w) { if (w.type === 'gun') equipGun(c, cfg.weapon, true); else equipMelee(c, cfg.weapon, true); }
  }
  delete c._hp;
  return c;
}

export function equipMelee(c, id, force = false) {
  const w = WEAPONS[id]; if (!w || w.type !== 'melee') return false;
  const cur = c.melee ? WEAPONS[c.melee.id] : null;
  if (!force && cur && (cur.tier > w.tier || (cur.id !== 'fists' && cur.tier === w.tier))) return false;
  if (cur && cur.id === w.id && !force) return false;
  c.melee = { id, dur: w.dur };
  return true;
}
export function equipGun(c, id, force = false) {
  const w = WEAPONS[id]; if (!w || w.type !== 'gun') return false;
  const cur = c.gun ? WEAPONS[c.gun.id] : null;
  if (!force && cur && cur.tier >= w.tier) return false;
  c.gun = { id };
  return true;
}

export function makeCustomCharConfig(base = {}) {
  const rng = makeRng(Date.now() + Math.random() * 1e9);
  return {
    name: base.name ?? randomName(rng), look: base.look ?? randomLook(rng),
    stats: base.stats ?? { strength: 2, fitness: 2, shooting: 2, medical: 1, mechanical: 1, wits: 2 },
    perk: base.perk ?? 'athlete', trait: base.trait ?? 'practical', kit: base.kit ?? 'bat',
  };
}

// Save / update a custom survivor in the profile (used by the Character Maker).
export function saveCustomChar(meta, cfg, id) {
  meta.customChars = meta.customChars || [];
  const name = String(cfg.name || 'Survivor').trim().slice(0, 22) || 'Survivor';
  const rawTrait = traitById(cfg.trait);
  const trait = rawTrait && traitAvailable(meta, rawTrait) ? rawTrait.id : 'practical';
  const perkId = PERKS.some(p => p.id === cfg.perk) ? cfg.perk : 'athlete';
  const look = { ...(cfg.look || {}) };
  look.size = Math.max(0.88, Math.min(1.12, Number(look.size) || 1));
  look.accent = look.accent || '#e0b23a';
  const entry = {
    id: id || uid('cc'), name, look, stats: { ...(cfg.stats || {}) },
    perk: perkId, trait, kit: cfg.kit || 'bat', savedAt: Date.now(),
  };
  const idx = meta.customChars.findIndex(c => c.id === entry.id);
  if (idx >= 0) meta.customChars[idx] = entry;
  else {
    if (meta.customChars.length >= 12) meta.customChars.shift();
    meta.customChars.push(entry);
  }
  return entry;
}
export function deleteCustomChar(meta, id) {
  const before = (meta.customChars || []).length;
  meta.customChars = (meta.customChars || []).filter(c => c.id !== id);
  return meta.customChars.length < before;
}

export function traitAvailable(meta, t) { return !t.cost || (meta?.unlockedTraits || []).includes(t.id); }
export function cosmeticAvailable(meta, kind, id) {
  const cost = LOCKED_LOOKS[kind]?.[id];
  return !cost || (meta?.cosmetics || []).includes(id);
}
// Combat/support skill pools used by the Character Maker (arrays filtered by unlocks).
export function availableLooks(meta, kind) {
  return LOOKS[kind].filter(id => cosmeticAvailable(meta, kind, id));
}

export function randomSurvivorConfig(rng, meta, opts = {}) {
  const customs = (meta?.customChars || []).filter(c => !(opts.excludeCustom || []).includes(c.id));
  // Familiar Characters: saved custom survivors show up as recruits and strangers.
  if (customs.length && opts.familiar && rng() < opts.familiar) {
    const c = customs[Math.floor(rng() * customs.length) % customs.length];
    return { name: c.name, look: { ...c.look }, stats: { ...c.stats }, perk: c.perk, trait: c.trait, kit: c.kit, customId: c.id };
  }
  // Rare characters
  if (opts.rare && rng() < opts.rare) {
    const pool = RARE_CHARACTERS.filter(r => !(opts.exclude || []).includes(r.id));
    if (pool.length) {
      const r = pool[Math.floor(rng() * pool.length)];
      return { name: r.name, look: { ...r.look }, stats: { ...r.stats }, persona: { ...r.personality }, perk: r.perk, trait: r.trait, kit: r.kit, weapon: r.weapon || r.weapon, robot: r.robot, rareId: r.id, bonus: r.bonus || {}, rareDesc: r.desc, rareIcon: r.icon };
    }
  }
  const quality = opts.quality ?? 1;
  const r = makeRng(Math.floor(rng() * 1e9));
  const name = opts.rename || randomName(r);
  const stats = {}; for (const s of SKILLS) stats[s] = 1;
  const picks = Math.round(5 + quality * 3.5);
  const fav = opts.skill || pick(r, listSkills());
  for (let i = 0; i < picks; i++) {
    const s = i < 2 ? fav : pick(r, listSkills());
    stats[s] = Math.min(5, stats[s] + 1);
  }
  if (opts.rename) stats[fav] = Math.min(6, stats[fav] + 1);
  const traitPool = TRAITS.filter(t => !['berserk', 'phoenix'].includes(t.id) || chance(r, 0.15));
  const trait = pick(r, traitPool).id;
  const perkPool = PERKS.filter(p => p.default);
  const perk = pick(r, perkPool).id;
  const kit = pick(r, KITS).id;
  const look = opts.look ? { ...opts.look } : randomLook(r);
  return { name, look, stats, perk, trait, kit, weapon: opts.weapon || null, bonus: opts.bonus || {} };
}
function listSkills() { return SKILLS; }

export function buildSurvivor(rng, meta, opts = {}) {
  const cfg = randomSurvivorConfig(rng, meta, opts);
  return createCharacter(cfg, meta, { id: opts.id, playerIndex: opts.playerIndex });
}

export function livingParty(state) { return state.party.filter(c => c.alive); }
export function humansAlive(state) { return state.party.filter(c => c.alive && !c.isCompanion); }
export function livingCount(state) { return state.party.filter(c => c.alive).length; }
export function partyStat(state, stat) {
  let best = 0;
  for (const c of state.party) if (c.alive) best = Math.max(best, c.stats[stat] || 0);
  return best;
}
export function bestChar(state, stat) {
  let best = null, v = -1;
  for (const c of state.party) if (c.alive && (c.stats[stat] || 0) > v) { best = c; v = c.stats[stat] || 0; }
  return { char: best, value: Math.max(0, v) };
}
export function bestMod(state, key) {
  let v = 0;
  for (const c of state.party) if (c.alive) v = Math.max(v, c.mod?.[key] || 0);
  return v;
}
export function sumMod(state, key) {
  let v = 0;
  for (const c of state.party) if (c.alive) v += c.mod?.[key] || 0;
  return v;
}
export function hasTrait(state, traitId) { return state.party.some(c => c.alive && c.trait === traitId); }
export function hasFlag(state, flag) { return state.party.some(c => c.alive && c.flags?.[flag]); }

// ------------------------------------------------------------- NEW RUN ----
export function partyCap(state) {
  if (state?.maxParty) return Math.max(1, Math.min(4, state.maxParty));
  const seats = CARS[state?.car?.type]?.seats || 4;
  const humans = (state?.party || []).filter(c => c && !c.isCompanion && c.playerIndex >= 0).length;
  return Math.max(humans, Math.min(4, seats));
}

export function newRun({ difficulty = 'normal', players = [], addCompanion = true, carId = 'sedan', meta, seed, companionCfg = null } = {}) {
  const diff = difficultyById(difficulty);
  const seeds = meta?.secrets || [];
  const seedNum = (seed ?? Math.floor(Math.random() * 0x7fffffff)) >>> 0;
  const carKey = carId in CARS ? carId : 'sedan';
  const carDef = CARS[carKey];
  const state = {
    version: 3, id: uid('run'), difficulty: diff.id, seed: seedNum, rngState: (seedNum ^ 0x5bd1e995) >>> 0 || 1,
    day: 1, km: 0, totalKm: 4300, morale: 4,
    supplies: { food: diff.foodStart, gas: diff.gasStart, med: 1, money: 20, parts: 0, ammoPistol: 0, ammoRifle: 0, shells: 0 },
    throwables: { grenade: 0, molotov: 1, pipebomb: 0, throwing_axe: 0 },
    car: { type: carKey, durability: carDef.durability, maxDurability: carDef.durability, broken: false },
    maxParty: Math.min(4, carDef.seats || 4),
    party: [], kills: 0, bonusZombo: 0, nodesCleared: 0, siegesWon: 0, recruits: 0,
    route: null, edges: [], currentNodeId: 'n0_0', pending: null, seenEvents: [], log: [], perkUse: {}, stats: { damageTaken: 0, looted: 0, distanceWalked: 0, eventsResolved: 0 },
    finished: false, victory: false, endingReason: null,
  };
  const rng = makeRng(seedNum);
  // Secret unlocks from Zombo Town
  if (seeds.includes('roadside_toolkit')) state.supplies.parts += 2;
  if (seeds.includes('maple_stash')) { state.supplies.food += 10; state.supplies.gas += 15; }
  if (seeds.includes('lucky_coin')) state.supplies.money += 20;
  // Trunk space: roomier cars carry extra rations at the start.
  state.supplies.food += Math.floor((carDef.storage || 6) / 3);
  // Human players
  for (let i = 0; i < players.length; i++) {
    const char = createCharacter(players[i], meta, { playerIndex: i, id: uid('ch'), custom: !!players[i].customId });
    if (players[i].customId) char.customId = players[i].customId;
    state.party.push(char);
  }
  // AI companion for solo runs (or explicit)
  if ((players.length === 1 && addCompanion) || companionCfg) {
    let cfg = companionCfg;
    if (!cfg) {
      const customs = meta?.customChars || [];
      const useFamiliar = diff.familiarMul >= 0.5 && customs.length > 0;
      cfg = useFamiliar
        ? randomSurvivorConfig(rng, meta, { quality: 1.05, familiar: 1 })
        : randomSurvivorConfig(rng, meta, { quality: 1.05, rare: 0.1 * (diff.rareMul || 1) });
    }
    const comp = createCharacter(cfg, meta, { id: uid('ch'), custom: !!cfg.customId });
    if (cfg.customId) comp.customId = cfg.customId;
    state.party.push(comp);
  }
  // Good Dog Whistle secret: a very good dog rides along (or waits for the first stop if the car is full).
  if (seeds.includes('dog_whistle')) {
    if (state.party.length < state.maxParty) addDogChar(state, meta, rng);
    else state.dogAtStart = true;
  }
  // Apply kits to shared supplies
  for (const c of state.party) {
    if (c.isDog) continue;
    if (c.kit === 'bat') { state.supplies.med += 1; state.supplies.food += 4; }
    if (c.kit === 'wrench') { state.supplies.parts += 1; state.supplies.gas += 10; }
    if (c.kit === 'pistol') state.supplies.ammoPistol += 8;
    for (const [k, v] of Object.entries(c.bonus || {})) {
      if (k in state.supplies) state.supplies[k] += v;
    }
  }
  // Friend of Dog: dogs in the party get +1 HP at perk level 2+.
  const dogBonus = bestMod(state, 'dogBonus');
  if (dogBonus >= 0.25) for (const c of state.party) if (c.isDog) { c.maxHp += 1; c.hp = c.maxHp; }
  // Car durability with perks and the Roadside Toolkit secret
  const car = CARS[state.car.type];
  const durMul = 1 + Math.min(1, bestMod(state, 'carDurability')) + (seeds.includes('roadside_toolkit') ? 0.1 : 0);
  state.car.maxDurability = Math.round(car.durability * durMul);
  state.car.durability = state.car.maxDurability;
  // Morale
  state.morale = clamp(4 + bestMod(state, 'morale') + (seeds.includes('lucky_coin') ? 1 : 0), 1, 6);
  // Persist meta references for recruits, twists and discovery on the road.
  if (meta) attachMeta(state, meta);
  // Route
  generateRoute(state);
  // Familiar Characters mode: make sure at least one saved custom can be found on the road.
  if (diff.familiarMul >= 0.5 && (meta?.customChars || []).length) {
    const candidates = allNodes(state).filter(n => n.layer >= 2 && n.layer <= 4 && n.objective !== 'trade' && n.objective !== 'siege');
    if (candidates.length) candidates[0].rescue = true;
  }
  return state;
}

export function addDogChar(state, meta, rng = Math.random) {
  const name = DOG_NAMES[Math.floor(rng() * DOG_NAMES.length) % DOG_NAMES.length];
  const look = DOG_LOOKS[Math.floor(rng() * DOG_LOOKS.length) % DOG_LOOKS.length];
  const ch = createCharacter({ name, look, kit: 'dog' }, meta, { dog: true, id: uid('ch') });
  if (state.party.some(c => c.name === ch.name)) ch.name += ' II';
  if (bestMod(state, 'dogBonus') >= 0.25) { ch.maxHp += 1; ch.hp = ch.maxHp; }
  state.party.push(ch);
  return ch;
}

// --------------------------------------------------------------- ROUTE ----
export function generateRoute(state) {
  const layers = [];
  const rngState = { rngState: (state.seed ^ 0xa53c9e1) >>> 0 || 7 };
  const R = () => srand(rngState);
  const RI = (a, b) => Math.floor(a + R() * (b - a + 1));
  const PE = (arr) => arr[Math.floor(R() * arr.length)];

  layers.push([makeNode(state, { id: 'n0_0', layer: 0, idx: 0, type: 'start', title: 'Sunny Palms, Florida', desc: 'Where the trip begins. The palm trees are on fire. It is fine.', danger: 0, objective: 'start', km: 0, caches: 2, quality: 1, seed: (state.seed ^ 0x57a47) >>> 0 })]);
  const typesGrid = [];
  // Explorer perk adds extra route choices (Lv 1: +1 per layer, Lv 2/3: even more).
  const expN = Math.floor(bestMod(state, 'explorer'));
  for (let L = 1; L <= 9; L++) {
    const pool = LAYER_POOLS[L - 1];
    let count = L === 9 ? 2 : (L <= 2 ? 2 : (R() < 0.45 ? 3 : 2));
    if (expN > 0) count += 1 + (expN >= 2 && L % 2 === 0 ? 1 : 0) + (expN >= 3 && L % 2 === 1 ? 1 : 0);
    count = Math.min(5, count);
    const chosen = [];
    let guard = 0;
    while (chosen.length < count && guard++ < 60) {
      const t = PE(pool);
      if (chosen.includes(t)) continue;
      // Avoid duplicate camps, put at most one camp per layer
      if (t === 'camp' && chosen.includes('camp')) continue;
      chosen.push(t);
    }
    while (chosen.length < count) chosen.push(PE(pool));
    typesGrid.push(chosen);
  }
  // Guarantee at least 2 camps and at least 2 sieges across the trip
  const flat = typesGrid.flat();
  if (!flat.includes('camp')) typesGrid[2][0] = 'camp';
  if (!flat.includes('siegeable')) { /* handled below */ }

  let anySiege = false;
  for (let L = 1; L <= 9; L++) {
    const types = typesGrid[L - 1];
    const layerNodes = [];
    for (let i = 0; i < types.length; i++) {
      const type = types[i];
      const meta = LOCATIONS[type];
      const title = PE(meta.names);
      let objective = 'loot';
      if (type === 'camp') objective = 'trade';
      else if (L >= 3 && meta.canSiege && R() < (type === 'police' || type === 'hospital' ? 0.42 : 0.3)) objective = 'siege';
      if (L === 1 || L === 2) objective = type === 'camp' ? 'trade' : 'loot';
      if (objective === 'siege') anySiege = true;
      const urban = !!meta.urban;
      let caches = objective === 'trade' ? 2 : objective === 'siege' ? 4 + (L >= 6 ? 1 : 0) : 5 + RI(0, 2) + (urban ? 1 : 0);
      if (type === 'bandit') caches = 7;
      const danger = Math.round((meta.danger + L * 0.24 + (objective === 'siege' ? 1 : 0)) * 10) / 10;
      const node = makeNode(state, {
        id: `n${L}_${i}`, layer: L, idx: i, type, title, desc: meta.desc, danger, objective, km: L * 430,
        gasFactor: Math.round((0.85 + R() * 0.35) * 100) / 100,
        caches, quality: 0.8 + L * 0.05, seed: Math.floor(R() * 0x7fffffff),
        rescue: L >= 3 && L <= 8 && objective !== 'trade' && R() < 0.3,
        lootBias: meta.lootBias, urban,
      });
      layerNodes.push(node);
    }
    layers.push(layerNodes);
  }
  // Guarantee at least one siege before the border
  if (!anySiege) {
    for (let L = 9; L >= 3 && !anySiege; L--) {
      for (const n of layers[L]) {
        if (n.objective === 'loot' && LOCATIONS[n.type].canSiege) {
          n.objective = 'siege'; n.caches = 4; n.danger = Math.round((n.danger + 0.8) * 10) / 10; anySiege = true; break;
        }
      }
    }
  }
  // Border (final)
  const borderMeta = LOCATIONS.border;
  layers.push([makeNode(state, {
    id: 'n10_0', layer: 10, idx: 0, type: 'border', title: borderMeta.names[0], desc: borderMeta.desc,
    danger: 5, objective: 'border', km: 4300, gasFactor: 1, caches: 5, quality: 1.45, seed: Math.floor(R() * 0x7fffffff),
    rescue: false, lootBias: borderMeta.lootBias, isFinal: true, urban: false,
  })]);

  // Edges
  const edges = [];
  const all = layers.flat();
  for (const n of layers[1]) edges.push(['n0_0', n.id]);
  for (let L = 1; L <= 8; L++) {
    const cur = layers[L], next = layers[L + 1];
    for (const a of cur) {
      const targets = shuffle(R, next).slice(0, Math.min(next.length, next.length === 1 ? 1 : 2));
      for (const b of targets) if (!edges.some(e => e[0] === a.id && e[1] === b.id)) edges.push([a.id, b.id]);
    }
    for (const b of next) {
      if (!edges.some(e => e[1] === b.id)) {
        const a = PE(cur);
        edges.push([a.id, b.id]);
      }
    }
  }
  for (const a of layers[9]) edges.push([a.id, 'n10_0']);

  state.route = { layers, edges, totalLayers: 10 };
  state.edges = edges;
  state.currentNodeId = 'n0_0';
  state.nodesById = null;
}

function makeNode(state, data) {
  const meta = LOCATIONS[data.type] || {};
  return {
    id: data.id, layer: data.layer, idx: data.idx, type: data.type, title: data.title, desc: data.desc,
    danger: data.danger, objective: data.objective, km: data.km, gasFactor: data.gasFactor ?? 1,
    caches: data.caches ?? 0, quality: data.quality ?? 1, seed: data.seed ?? 1, rescue: !!data.rescue,
    lootBias: data.lootBias || meta.lootBias || {}, urban: !!data.urban, isFinal: !!data.isFinal,
    label: data.type === 'start' ? 'Starting Point' : (meta.label || data.type), visited: false, cleared: false,
  };
}

export function allNodes(state) { return state.route.layers.flat(); }
export function nodeById(state, id) { return allNodes(state).find(n => n.id === id); }
export function currentNode(state) { return nodeById(state, state.currentNodeId); }
export function reachableNodes(state) {
  const cur = currentNode(state);
  const ids = state.edges.filter(e => e[0] === cur.id).map(e => e[1]);
  return ids.map(id => nodeById(state, id)).filter(Boolean);
}

// ------------------------------------------------------------- TRAVEL ----
export function travelCost(state, node) {
  const carDef = CARS[state.car.type];
  const cur = currentNode(state);
  const legFrac = clamp((node.km - cur.km) / 430, 0.5, 1.5);
  const broken = state.car.broken || state.car.durability <= 0;
  let reduction = clamp(bestMod(state, 'gasUse') + (hasFlag(state, 'travellight') ? 0.1 : 0), 0, 0.6);
  if (state.car.durability < state.car.maxDurability * 0.25) reduction = Math.max(-0.15, reduction - 0.15);
  const gasCost = Math.max(2, Math.round(carDef.gasUse * node.gasFactor * legFrac * (1 - reduction)));
  let mode = 'drive', reason = '';
  if (broken) { mode = 'walk'; reason = 'The car is busted.'; }
  else if (state.supplies.gas < gasCost) { mode = 'walk'; reason = `Not enough gas (need ${gasCost}).`; }
  return { mode, gasCost, broken, reason, legKm: node.km - cur.km, seconds: mode === 'walk' ? 38 : Math.round(34 * (23 / carDef.speed) + 6) };
}

export function prepareTravel(state, nodeId) {
  const node = nodeById(state, nodeId);
  if (!node) return null;
  const cost = travelCost(state, node);
  state.pending = { nodeId, mode: cost.mode, gasCost: cost.gasCost, driverId: null, eventId: null, arrived: false };
  // Choose a road event for this leg
  if (schance(state, cost.mode === 'walk' ? 0.72 : 0.55)) {
    const pool = allEventsForState(state).filter(e => e.tone !== 'trade');
    if (pool.length) state.pending.eventId = spick(state, pool).id;
  }
  return { node, ...cost, eventId: state.pending.eventId };
}

// Daily upkeep once a leg is done. Returns log lines.
export function commitTravel(state) {
  const pending = state.pending;
  if (!pending) return [];
  const node = nodeById(state, pending.nodeId);
  const lines = [];
  if (pending.mode === 'drive') {
    state.supplies.gas = Math.max(0, state.supplies.gas - pending.gasCost);
  } else {
    state.stats.distanceWalked += pending.legKm || 0;
  }
  state.currentNodeId = pending.nodeId;
  state.day += 1;
  state.km = node.km;
  node.visited = true;
  if (state.car.durability <= 0 && !state.car.broken) {
    state.car.durability = 0; state.car.broken = true; lines.push('The car sputters, clonks, and dies. It is officially busted.');
  }
  lines.push(...consumeDaily(state));
  state.pending = null;
  return lines;
}

export function foodNeeded(state) {
  let n = 0;
  for (const c of state.party) {
    if (!c.alive) continue;
    if (c.isDog) n += 1;
    else if (c.flags?.tinyeater) n += 1;
    else n += 2;
  }
  return n;
}

export function consumeDaily(state) {
  const lines = [];
  const need = foodNeeded(state);
  if (state.supplies.food >= need) {
    state.supplies.food -= need;
    lines.push(`The party eats ${need} food.`);
    if (state.supplies.food >= need && hasTrait(state, 'gourmand') && state.morale < 6) {
      changeMorale(state, 1); lines.push(`${bestGourmand(state)} is delighted by the generous portions. Morale rises.`);
    }
  } else {
    const short = need - state.supplies.food;
    state.supplies.food = 0;
    changeMorale(state, -2);
    lines.push(`Only ${need - short} of ${need} food to go around. Everyone goes hungry. Morale drops.`);
    for (const c of livingParty(state)) {
      if (schance(state, 0.42)) {
        const r = damageChar(state, c, 1, 'starvation');
        lines.push(`${c.name} is weak with hunger${r.died ? ' and collapses. They do not get up.' : ' and loses 1 HP.'}`);
      }
    }
  }
  // Low morale consequences
  if (state.morale <= 0) {
    const comps = state.party.filter(c => c.alive && c.isCompanion);
    if (comps.length && schance(state, 0.3)) {
      const c = spick(state, comps);
      c.alive = false; c.hp = 0; c.left = true;
      lines.push(`${c.name} has had enough. They take a backpack and walk off into the trees.`);
    } else if (schance(state, 0.45)) {
      const c = spick(state, livingParty(state));
      const r = damageChar(state, c, 1, 'despair');
      lines.push(`The mood is poisonous. An argument turns physical — ${c.name} is hurt${r.died ? ' badly' : ''}.`);
    }
  }
  return lines;
}

function bestGourmand(state) { return state.party.find(c => c.alive && c.trait === 'gourmand')?.name || 'Someone'; }

export function changeMorale(state, delta) {
  if (delta < 0) delta = delta * (1 - clamp(bestMod(state, 'moraleLoss'), 0, 0.85));
  const before = state.morale;
  state.morale = clamp(state.morale + delta, 0, 6 + Math.max(0, Math.ceil(bestMod(state, 'morale'))));
  return Math.round((state.morale - before) * 10) / 10;
}

// -------------------------------------------------------- LOCATION CONFIG ----
export function getLocation(state, node) {
  if (!node) return null;
  const lite = {
    id: node.id, type: node.type, title: node.title, desc: node.desc, danger: node.danger, objective: node.objective,
    km: node.km, caches: node.caches, seed: node.seed, rescue: node.rescue, quality: node.quality, urban: node.urban,
    isFinal: node.isFinal, label: node.label, lootBias: node.lootBias, trade: node.type === 'camp',
  };
  if (node.type === 'start') return lite;
  const diff = difficultyById(state.difficulty);
  const partyN = Math.max(1, livingCount(state));
  const partyScale = 1 + 0.28 * Math.max(0, partyN - 2);
  const zm = diff.zombieMul * partyScale;
  const L = node.layer;
  let shamblers = Math.round((4 + node.danger * 2.1 + L * 0.5) * zm);
  if (node.objective === 'trade') shamblers = 0;
  else if (node.objective === 'siege') shamblers = Math.round(shamblers * 0.6);
  else if (node.objective === 'border') shamblers = Math.round(shamblers * 0.45);
  let runners = L >= 2 && node.objective !== 'trade' ? Math.round((1 + L * 0.35) * diff.zombieMul) : 0;
  let brutes = (L >= 5 && node.objective !== 'trade' ? Math.round((L - 4) * 0.55 * diff.zombieMul) : 0) + (node.objective === 'siege' && L >= 6 ? 1 : 0);
  let raiders = node.type === 'bandit' ? Math.round((3 + L * 0.45) * diff.zombieMul) : 0;
  if (node.objective === 'trade') { runners = 0; brutes = 0; }
  if (node.objective === 'border') { brutes += 2; runners += 2; }
  let siegeTime = 0;
  if (node.objective === 'siege') siegeTime = Math.round(50 * diff.siegeMul);
  if (node.objective === 'border') siegeTime = Math.round(70 * diff.siegeMul);
  const hordeSize = Math.round((node.objective === 'border' ? 9 : 6) * diff.zombieMul) + Math.floor(partyN * 0.6);
  return { ...lite, shamblers, runners, brutes, raiders, siegeTime, hordeSize, diffMul: diff, partyScale };
}

// ---------------------------------------------------------- DAMAGE / HEAL ----
export function damageChar(state, char, amount, source = '') {
  if (!char || !char.alive || amount <= 0) return { saved: false, died: false, dealt: 0 };
  if (char.flags?.phoenix && !char.phoenixUsed && amount >= char.hp) {
    char.phoenixUsed = true; char.hp = 1;
    return { saved: true, died: false, dealt: char.maxHp - 1 };
  }
  const before = char.hp;
  char.hp = Math.max(0, char.hp - amount);
  state.stats.damageTaken = (state.stats.damageTaken || 0) + (before - char.hp);
  if (char.hp <= 0) {
    char.alive = false; char.dead = true;
    return { saved: false, died: true, dealt: before, source };
  }
  return { saved: false, died: false, dealt: before - char.hp, source };
}

export function healParty(state, amount) {
  const lines = [];
  for (const c of livingParty(state)) {
    if (c.hp < c.maxHp) {
      const h = Math.min(amount, c.maxHp - c.hp);
      c.hp += h; lines.push(`${c.name} recovers ${h} HP.`);
    }
  }
  return lines;
}

export function useMedkit(state, char) {
  if (!char || !char.alive) return { ok: false, msg: 'They are beyond help.' };
  if (char.hp >= char.maxHp) return { ok: false, msg: 'Already at full health.' };
  if (char.isRobot) {
    if (state.supplies.parts < 1) return { ok: false, msg: 'Robots need a spare part to repair.' };
    state.supplies.parts -= 1; char.hp = Math.min(char.maxHp, char.hp + 2);
    addSkillXp(state, char, 'mechanical', 2);
    return { ok: true, msg: `${char.name} patches a loose servo with a spare part (+2 HP).` };
  }
  if (state.supplies.med < 1) return { ok: false, msg: 'No medkits left.' };
  state.supplies.med -= 1;
  const heal = 2 + clamp(bestMod(state, 'heal'), 0, 2) + (char.stats.medical >= 4 ? 1 : 0);
  char.hp = Math.min(char.maxHp, char.hp + heal);
  addSkillXp(state, char, 'medical', 2);
  return { ok: true, msg: `${char.name} uses a medkit and recovers HP.` };
}

export function addSkillXp(state, char, stat, amount = 1) {
  if (!char || !char.alive) return null;
  const mul = (char.flags?.fastlearner ? 1.5 : 1) * (1 + clamp(char.mod?.trainMul || 0, 0, 1.5));
  char.xp[stat] = char.xp[stat] || 0;
  char.xp[stat] += amount * mul;
  const cap = 6 + (char.perk === 'megabuff' && char.perkLvl >= 3 ? 1 : 0);
  const need = 6 + (char.stats[stat] - 1) * 5;
  if (char.stats[stat] < cap && char.xp[stat] >= need) {
    char.xp[stat] -= need;
    char.stats[stat] += 1;
    if (stat === 'fitness') char.maxHp = char.maxHp; // stamina handled via stats
    return { stat, value: char.stats[stat] };
  }
  return null;
}

export function addPerkUse(state, char, amount = 1) {
  if (!char || !char.perk) return;
  state.perkUse[char.perk] = (state.perkUse[char.perk] || 0) + amount;
}

// ------------------------------------------------------------ EVENT CTX ----
export function makeCtx() {
  return {
    roll(state, stat, dc) {
      const { char, value } = bestChar(state, stat);
      const bonus = (bestMod(state, 'roll') || 0) * 0.06;
      const p = clamp(0.36 + (value - dc) * 0.16 + bonus, 0.06, 0.96);
      const ok = srand(state) < p;
      return { ok, char, value, p };
    },
    check(state, stat, dc) { return this.roll(state, stat, dc).ok; },
    best(state, stat) { return bestChar(state, stat); },
    recruit(state, opts = {}) {
      if (livingCount(state) >= partyCap(state)) {
        // Party full: small consolation
        state.supplies.food += 2;
        return null;
      }
      const rng = makeRng(state.rngState ^ Math.floor(srand(state) * 0x7fffffff));
      const diff = difficultyById(state.difficulty);
      const metaStub = {
        perkXp: state._metaPerkXp || {}, unlocked: state._metaUnlocked || PERKS.filter(p => p.default).map(p => p.id),
        unlockedTraits: state._metaUnlockedTraits || [], customChars: state._metaCustomChars || [],
      };
      const exclude = state.party.map(c => c.rare).filter(Boolean);
      const excludeCustom = state.party.map(c => c.customId).filter(Boolean);
      const cfg = randomSurvivorConfig(rng, metaStub, {
        ...opts,
        rare: opts.rare ?? 0.12 * (diff.rareMul || 1),
        familiar: opts.familiar ?? (diff.familiarMul || 0),
        exclude, excludeCustom, quality: opts.quality ?? 0.9,
      });
      const ch = createCharacter(cfg, metaStub, { id: uid('ch'), custom: !!cfg.customId });
      if (cfg.customId) ch.customId = cfg.customId;
      if (ch.isDog) { state.party.push(ch); changeMorale(state, 1); return ch.name; }
      state.party.push(ch);
      state.recruits = (state.recruits || 0) + 1;
      return ch.name;
    },
    dog(state) {
      if (livingCount(state) >= partyCap(state)) { state.supplies.food += 3; return null; }
      const rng = makeRng(state.rngState ^ Math.floor(srand(state) * 0x7fffffff));
      const ch = addDogChar(state, null, rng);
      changeMorale(state, 1);
      return ch.name;
    },
    addWeapon(state, minTier = 1, maxTier = 3) {
      const pool = [...MELEE_IDS, ...GUN_IDS].filter(id => WEAPONS[id].tier >= minTier && WEAPONS[id].tier <= maxTier);
      const rng = makeRng(state.rngState ^ Math.floor(srand(state) * 0x7fffffff));
      const id = pool[Math.floor(rng() * pool.length)];
      const w = WEAPONS[id];
      // Equip on the best user
      let target = livingParty(state)[0];
      if (w.type === 'melee') {
        let best = -1;
        for (const c of livingParty(state)) {
          if (c.isDog) continue;
          const cur = c.melee ? WEAPONS[c.melee.id] : null;
          const score = c.stats.strength - (cur ? cur.tier : 0);
          if (score > best) { best = score; target = c; }
        }
        if (target && !target.isDog) equipMelee(target, id, true);
      } else {
        let best = -1;
        for (const c of livingParty(state)) {
          if (c.isDog) continue;
          const cur = c.gun ? WEAPONS[c.gun.id] : null;
          const score = c.stats.shooting - (cur ? cur.tier : 0);
          if (score > best) { best = score; target = c; }
        }
        if (target && !target.isDog) equipGun(target, id, true);
      }
      return w.name;
    },
  };
}

// Attach meta references for ctx.recruit (non-serialized helper)
export function attachMeta(state, meta) {
  if (!meta) return;
  state._metaPerkXp = meta.perkXp || {};
  state._metaUnlocked = meta.unlocked || PERKS.filter(p => p.default).map(p => p.id);
  state._metaUnlockedTraits = meta.unlockedTraits || [];
  state._metaCustomChars = meta.customChars || [];
}

// ------------------------------------------------------------- EFFECTS ----
export function applyEffects(state, effects = {}) {
  const lines = [];
  const S = state.supplies;
  const add = (key, label) => {
    if (effects[key] === undefined) return;
    const v = Math.round(effects[key]);
    if (!v) return;
    S[key] = Math.max(0, (S[key] || 0) + v);
    lines.push(`${v > 0 ? '+' : ''}${v} ${label}`);
  };
  add('food', 'Food'); add('gas', 'Gas'); add('med', 'Medkits'); add('money', 'Money'); add('parts', 'Spare Parts');
  add('ammoPistol', 'Pistol Ammo'); add('ammoRifle', 'Rifle Ammo'); add('shells', 'Shells');
  if (effects.morale) {
    const applied = changeMorale(state, effects.morale);
    if (applied) lines.push(`Morale ${applied > 0 ? '+' : ''}${applied}`);
  }
  if (effects.heal) lines.push(...healParty(state, effects.heal));
  if (effects.hurt) {
    for (let i = 0; i < effects.hurt; i++) {
      const alive = livingParty(state);
      if (!alive.length) break;
      const victim = alive[Math.floor(srand(state) * alive.length)];
      const r = damageChar(state, victim, 1, 'event');
      lines.push(`${victim.name} loses 1 HP${r.died ? ' and dies.' : '.'}`);
      if (r.saved) lines.push(`${victim.name} somehow shrugs off a killing blow!`);
      if (r.died) changeMorale(state, -1);
    }
  }
  if (effects.carFix) {
    const b = state.car.durability;
    state.car.durability = Math.min(state.car.maxDurability, state.car.durability + effects.carFix);
    if (state.car.durability > 0) state.car.broken = false;
    lines.push(`Car +${Math.round(state.car.durability - b)}% condition`);
  }
  if (effects.carDamage) {
    state.car.durability = Math.max(0, state.car.durability - effects.carDamage);
    if (state.car.durability <= 0) state.car.broken = true;
    lines.push(`Car -${effects.carDamage}% condition`);
  }
  if (effects.zombo) { state.bonusZombo = (state.bonusZombo || 0) + effects.zombo; lines.push(`+${effects.zombo} Zombo Points`); }
  return lines;
}

export function resolveEventChoice(state, event, choice, ctx = makeCtx()) {
  const res = choice.resolve(state, ctx) || { text: '', effects: {}, tone: 'neutral' };
  const effects = res.effects || {};
  // Remove event-specific keys before generic apply
  const extra = [];
  if (effects.recruitCfg) { /* not used */ }
  const lines = applyEffects(state, effects);
  state.seenEvents = state.seenEvents || [];
  if (!state.seenEvents.includes(event.id)) state.seenEvents.push(event.id);
  state.stats.eventsResolved = (state.stats.eventsResolved || 0) + 1;
  return { text: res.text, tone: res.tone || 'neutral', lines, effects };
}

export function pickRoadEvent(state) {
  const pool = allEventsForState(state).filter(e => e.tone !== 'trade');
  if (!pool.length) return null;
  return spick(state, pool);
}
export function eventById(id) { return ROAD_EVENTS.find(e => e.id === id) || null; }

// ---------------------------------------------------------------- LOOT ----
export function rollContainerLoot(state, loc, kind = 'crate', force = false) {
  const diff = difficultyById(state.difficulty);
  const bias = { ...(loc.lootBias || {}), food: (loc.lootBias?.food ?? 0) + 1 };
  const biasMul = diff.lootMul;
  let lootMul = diff.lootMul * (1 + clamp(bestMod(state, 'lootMul'), 0, 0.5));
  if (loc.urban && hasFlag(state, 'cityseeker')) lootMul *= 1.25;
  if (loc.isFinal) lootMul *= 1.35;
  const entries = Object.entries(bias).filter(([, w]) => w > 0);
  const weightedPick = () => {
    let total = entries.reduce((a, [, w]) => a + w, 0);
    let roll = srand(state) * total;
    for (const [k, w] of entries) { roll -= w; if (roll <= 0) return k; }
    return entries[0][0];
  };
  const items = [];
  const stacks = 2;
  for (let i = 0; i < stacks; i++) {
    const type = weightedPick();
    if (type === 'food') items.push({ type: 'food', amount: Math.max(1, Math.round(srint(state, 3, 7) * lootMul)) });
    else if (type === 'gas') items.push({ type: 'gas', amount: Math.max(2, Math.round(srint(state, 7, 13) * lootMul)) });
    else if (type === 'med') items.push({ type: 'med', amount: srand(state) < 0.3 * biasMul + 0.05 ? 2 : 1 });
    else if (type === 'money') items.push({ type: 'money', amount: Math.max(1, Math.round(srint(state, 7, 20) * lootMul)) });
    else if (type === 'parts') items.push({ type: 'parts', amount: 1 });
    else if (type === 'ammoPistol') items.push({ type: 'ammoPistol', amount: Math.max(1, Math.round(srint(state, 4, 9) * biasMul)) });
    else if (type === 'ammoRifle') items.push({ type: 'ammoRifle', amount: Math.max(1, Math.round(srint(state, 3, 7) * biasMul)) });
    else if (type === 'shells') items.push({ type: 'shells', amount: Math.max(1, Math.round(srint(state, 3, 6) * biasMul)) });
  }
  // Throwable chance (grenades, Molotovs, pipe bombs, hatchets)
  if (schance(state, 0.14 + (force ? 0.25 : 0))) {
    items.push({ type: 'throwable', throwableId: spick(state, THROWABLE_IDS), amount: 1 });
  }
  // Weapon chance
  const wChance = (0.13 + (loc.quality || 1) * 0.04) * (statModLoot(state) ? 1 : 1) * (force ? 3 : 1);
  if (schance(state, wChance) || loc.isFinal) {
    const cap = clamp(Math.floor((loc.quality || 1) * 2.2), 1, 4);
    const min = loc.layer >= 5 ? 2 : 1;
    const pool = [...MELEE_IDS, ...GUN_IDS].filter(id => WEAPONS[id].tier >= min && WEAPONS[id].tier <= cap);
    if (pool.length) items.push({ type: 'weapon', weaponId: spick(state, pool) });
  }
  if (force && !items.length) items.push({ type: 'food', amount: 4 });
  return items;
}
function statModLoot() { return true; }

export function applyItem(state, item) {
  const S = state.supplies;
  if (!item) return '';
  if (item.type === 'throwable') {
    const def = THROWABLES[item.throwableId]; if (!def) return '';
    state.throwables = state.throwables || {};
    const n = item.amount || 1;
    state.throwables[def.id] = (state.throwables[def.id] || 0) + n;
    return `${def.icon} ${def.name} +${n}`;
  }
  if (item.type === 'weapon') {
    const w = WEAPONS[item.weaponId]; if (!w) return '';
    let target = null, best = 99;
    if (w.type === 'melee') {
      for (const c of livingParty(state)) {
        if (c.isDog) continue;
        const cur = c.melee ? WEAPONS[c.melee.id] : null;
        const diff = (cur ? cur.tier : 0) - w.tier;
        if (diff < best) { best = diff; target = c; }
      }
      if (target && !equipMelee(target, item.weaponId, true)) return `Found ${w.name}`;
    } else {
      for (const c of livingParty(state)) {
        if (c.isDog) continue;
        const cur = c.gun ? WEAPONS[c.gun.id] : null;
        const diff = (cur ? cur.tier : 0) - w.tier;
        if (diff < best) { best = diff; target = c; }
      }
      if (target && !equipGun(target, item.weaponId, true)) return `Found ${w.name}`;
    }
    return `${w.name} → ${target ? target.name : 'party'}`;
  }
  const label = { food: 'Food', gas: 'Gas', med: 'Medkit', money: 'Money', parts: 'Spare Part', ammoPistol: 'Pistol Ammo', ammoRifle: 'Rifle Ammo', shells: 'Shells' }[item.type] || item.type;
  const n = item.amount || 1;
  S[item.type] = (S[item.type] || 0) + n;
  return `+${n} ${label}${n > 1 && ['med', 'parts'].includes(item.type) ? 's' : ''}`;
}

export function itemLabel(item) {
  if (item.type === 'throwable') return THROWABLES[item.throwableId]?.name || 'Throwable';
  if (item.type === 'weapon') return WEAPONS[item.weaponId]?.name || 'Weapon';
  const label = { food: 'Food', gas: 'Gas', med: 'Medkit', money: 'Money', parts: 'Spare Part', ammoPistol: 'Pistol Ammo', ammoRifle: 'Rifle Ammo', shells: 'Shells' }[item.type] || item.type;
  return `${label}${item.amount > 1 && ['med', 'parts'].includes(item.type) ? 's' : ''} +${item.amount}`;
}

// ----------------------------------------------------------- MAP ACTIONS ----
export function campRest(state) {
  const need = foodNeeded(state);
  if (state.supplies.food < need) return { ok: false, msg: `Not enough food to camp (need ${need}).` };
  state.supplies.food -= need;
  const heal = hasTrait(state, 'soundsleeper') ? 2 : 1;
  const lines = [`The party camps for the night and eats ${need} food.`];
  lines.push(...healParty(state, heal));
  changeMorale(state, 1);
  if (hasTrait(state, 'gourmand')) changeMorale(state, 1);
  state.day += 1;
  lines.push('The fire is warm. Morale improves. (+1 day)');
  return { ok: true, lines };
}

export function repairCar(state) {
  if (state.supplies.parts < 1) return { ok: false, msg: 'No spare parts. Find some in hardware stores, garages or events.' };
  if (state.car.durability >= state.car.maxDurability) return { ok: false, msg: 'The car is already in one piece.' };
  state.supplies.parts -= 1;
  const mech = partyStat(state, 'mechanical');
  const gain = Math.round(22 + mech * 5);
  state.car.durability = Math.min(state.car.maxDurability, state.car.durability + gain);
  if (state.car.durability > 0) state.car.broken = false;
  for (const c of livingParty(state)) addPerkUse(state, c, 2);
  return { ok: true, msg: `Spent 1 spare part. Car condition +${gain}%${state.car.broken ? '' : ' — back on the road!'}` };
}

// --------------------------------------------------------------- TRADING ----
export function generateTradeStock(state) {
  const rng = makeRng((state.rngState ^ 0x71ade) >>> 0 || 11);
  const priceMul = 1 - clamp(bestMod(state, 'trade'), 0, 0.4);
  const P = (n) => Math.max(1, Math.round(n * priceMul));
  const pool = [
    { id: 'med', icon: '🩹', title: 'Medkit', desc: 'Field dressing and questionable painkillers.', give: { money: P(14) }, get: { med: 1 } },
    { id: 'gas', icon: '⛽', title: 'Jerrycan', desc: 'Fourteen units of something flammable.', give: { money: P(19) }, get: { gas: 14 } },
    { id: 'pistol', icon: '🔫', title: 'Pistol Ammo Box', desc: '10 rounds, mostly not corroded.', give: { money: P(16) }, get: { ammoPistol: 10 } },
    { id: 'shells', icon: '💥', title: 'Shell Box', desc: '6 shotgun shells.', give: { money: P(15) }, get: { shells: 6 } },
    { id: 'rifle', icon: '🎯', title: 'Rifle Rounds', desc: '7 rifle cartridges.', give: { money: P(17) }, get: { ammoRifle: 7 } },
    { id: 'food', icon: '🥫', title: 'Ration Pack', desc: '5 food of questionable origin.', give: { money: P(11) }, get: { food: 5 } },
    { id: 'parts', icon: '🔩', title: 'Spare Part', desc: 'It fits something. Probably your car.', give: { money: P(17) }, get: { parts: 1 } },
    { id: 'barter_med', icon: '🔄', title: 'Barter: 5 Food → Medkit', desc: 'They are hungry. You need bandages.', give: { food: 5 }, get: { med: 1 } },
    { id: 'barter_gas', icon: '🔄', title: 'Barter: 6 Food → 12 Gas', desc: 'A classic swap.', give: { food: 6 }, get: { gas: 12 } },
    { id: 'barter_ammo', icon: '🔄', title: 'Barter: 5 Food → 8 Pistol Ammo', desc: 'Snacks for bullets.', give: { food: 5 }, get: { ammoPistol: 8 } },
    { id: 'weapon', icon: '⚔️', title: 'Mystery Weapon', desc: 'Wrapped in a tarp. Could be great. Could be a golf club.', give: { money: P(32) }, get: { weaponMystery: 1 } },
    { id: 'throw_grenade', icon: '💣', title: 'Grenade', desc: 'One (1) loud problem solver.', give: { money: P(20) }, get: { 'throw:grenade': 1 } },
    { id: 'throw_molotov', icon: '🔥', title: 'Molotov', desc: 'Bottle, rag, poor decisions.', give: { money: P(15) }, get: { 'throw:molotov': 1 } },
    { id: 'throw_pipebomb', icon: '🧨', title: 'Pipe Bomb', desc: 'Big boom. Very big noise.', give: { money: P(27) }, get: { 'throw:pipebomb': 1 } },
    { id: 'throw_axe', icon: '🪓', title: 'Throwing Hatchet', desc: 'Quiet and pointy. Barter special.', give: { food: 3 }, get: { 'throw:throwing_axe': 1 } },
    { id: 'train', icon: '📚', title: 'Training Session', desc: 'A grizzled survivor drills the party. Everyone gains skill XP in their best skill.', give: { money: P(26) }, get: { train: 1 } },
  ];
  const offers = shuffle(rng, pool).slice(0, 7);
  // Guarantee at least one ammo and one med or gas
  const ensure = ['med', 'pistol'];
  for (const id of ensure) if (!offers.some(o => o.id === id)) offers[offers.length - 1] = pool.find(o => o.id === id);
  return offers.map((o, i) => ({ ...o, uid: `offer_${i}`, bought: false }));
}

export function canAfford(state, cost) {
  return Object.entries(cost).every(([k, v]) => (state.supplies[k] || 0) >= v);
}
export function applyTrade(state, offer) {
  if (offer.bought) return { ok: false, msg: 'Already bought.' };
  if (!canAfford(state, offer.give)) return { ok: false, msg: 'You cannot afford that.' };
  for (const [k, v] of Object.entries(offer.give)) state.supplies[k] -= v;
  const lines = [];
  for (const [k, v] of Object.entries(offer.get)) {
    if (k === 'weaponMystery') {
      const name = makeCtx().addWeapon(state, 2, 3);
      lines.push(`Received: ${name}`);
    } else if (k.startsWith('throw:')) {
      const id = k.slice(6); const def = THROWABLES[id]; if (!def) continue;
      state.throwables = state.throwables || {};
      state.throwables[id] = (state.throwables[id] || 0) + v;
      lines.push(`Received: +${v} ${def.name}`);
    } else if (k === 'train') {
      for (const c of livingParty(state)) {
        if (c.isDog) continue;
        let bestSkill = SKILLS[0], bestV = -1;
        for (const s of SKILLS) if ((c.stats[s] || 0) > bestV) { bestV = c.stats[s] || 0; bestSkill = s; }
        const up = addSkillXp(state, c, bestSkill, 6);
        lines.push(up ? `${c.name}: ${bestSkill} → ${up.value}!` : `${c.name}: +skill XP (${bestSkill})`);
      }
    } else {
      state.supplies[k] = (state.supplies[k] || 0) + v;
      lines.push(`Received: +${v} ${({ food: 'Food', gas: 'Gas', med: 'Medkit', parts: 'Spare Part', ammoPistol: 'Pistol Ammo', ammoRifle: 'Rifle Ammo', shells: 'Shells' })[k] || k}`);
    }
  }
  offer.bought = true;
  return { ok: true, lines };
}

// ------------------------------------------------------------- FINISHING ----
export function finishNode(state, result = {}) {
  const node = currentNode(state);
  const lines = [];
  if (node && !node.cleared) {
    node.cleared = true; state.nodesCleared = (state.nodesCleared || 0) + 1;
    if (node.objective === 'siege' || node.objective === 'border') {
      state.siegesWon = (state.siegesWon || 0) + 1;
    }
  }
  // Remove dead / departed from party list (keep permadeath stats)
  state.deadCount = (state.deadCount || 0) + state.party.filter(c => !c.alive && !c.left).length;
  state.party = state.party.filter(c => c.alive);
  state.party.forEach((c, i) => { if (!c.isCompanion) c.playerIndex = c.playerIndex; });
  saveRun(state);
  return lines;
}

export function endRun(state, victory, reason, meta) {
  if (state.finished) return state.endSummary || null;
  state.finished = true; state.victory = !!victory; state.endingReason = reason || '';
  const diff = difficultyById(state.difficulty);
  const alive = state.party.filter(c => c.alive);
  const supplyVal = ['food', 'gas', 'med', 'money', 'parts', 'ammoPistol', 'ammoRifle', 'shells'].reduce((a, k) => a + (state.supplies[k] || 0), 0);
  const dayBonus = Math.max(0, 4000 - state.day * 110);
  const parts = [
    { label: 'Distance travelled', value: Math.round(state.km), detail: `${state.km} km` },
    { label: 'Zombies & raiders put down', value: (state.kills || 0) * 15, detail: `${state.kills || 0} kills` },
    { label: 'Survivors still standing', value: alive.length * 90, detail: `${alive.length} alive` },
    { label: 'Speed bonus (fewer days)', value: victory ? Math.round(dayBonus) : 0, detail: `${state.day} days` },
    { label: 'Supplies & cash on hand', value: supplyVal * 2, detail: `${supplyVal} units` },
    { label: 'Crossed into Canada', value: victory ? 2000 : 0, detail: victory ? 'Yes, eh!' : 'Not this time' },
  ];
  const score = parts.reduce((a, p) => a + p.value, 0);
  const zombo = Math.round(((state.kills || 0) * 2 + state.km / 40 + alive.length * 12 + (state.bonusZombo || 0) + (victory ? 130 : 0) + (state.siegesWon || 0) * 8) * diff.zomboMul);
  const summary = {
    score, zomboEarned: Math.max(5, zombo), victory: !!victory, reason: reason || '', parts, days: state.day, km: Math.round(state.km),
    kills: state.kills || 0, survivors: alive.map(c => ({ name: c.name, hp: c.hp, maxHp: c.maxHp })), difficulty: state.difficulty,
    dead: state.deadCount || 0, endingText: (victory ? pickEnding('victory', state) : pickEnding('death', state)),
    newBest: false, unlockedHell: false, unlockedNightmare: false,
  };
  if (meta) {
    const prevBest = meta.bestScore || 0;
    meta.zombo = (meta.zombo || 0) + summary.zomboEarned;
    meta.runs = (meta.runs || 0) + 1;
    meta.totalKills = (meta.totalKills || 0) + (state.kills || 0);
    if (score > prevBest) { meta.bestScore = score; summary.newBest = true; }
    meta.bestDistance = Math.max(meta.bestDistance || 0, Math.round(state.km));
    meta.modeUnlocks = meta.modeUnlocks || []; meta.difficultyCleared = meta.difficultyCleared || [];
    if (victory) {
      meta.wins = (meta.wins || 0) + 1;
      if (!meta.difficultyCleared.includes(state.difficulty)) meta.difficultyCleared.push(state.difficulty);
      if (!meta.hellUnlocked) { meta.hellUnlocked = true; meta.modeUnlocks.push('hell'); summary.unlockedHell = true; }
      // Beating Extreme Road unlocks Horde Highway.
      if (state.difficulty === 'hell' && !meta.nightmareUnlocked) {
        meta.nightmareUnlocked = true; meta.modeUnlocks.push('nightmare'); summary.unlockedNightmare = true;
      }
    }
    // Perk XP from use
    let leveledPerks = [];
    for (const [perkId, uses] of Object.entries(state.perkUse || {})) {
      const before = perkLevel(meta, perkId);
      meta.perkXp[perkId] = (meta.perkXp[perkId] || 0) + Math.round(uses + (victory ? 12 : 3));
      const after = perkLevel(meta, perkId);
      if (after > before) leveledPerks.push(`${perkById(perkId).name} → Lv ${after}`);
    }
    summary.leveledPerks = leveledPerks;
    saveMeta(meta);
  }
  clearSavedRun();
  state.pending = null;
  state.endSummary = summary;
  return summary;
}

function pickEnding(kind, state) {
  const arr = kind === 'victory' ? [
    'The gate screeches open. Maple leaves drift across the road. A Mountie — somehow, still on duty — waves you through.',
    'A friendly border guard hands everyone a warm beaver tail and a tiny Canadian flag. "Welcome home, eh."',
    'You made it. There is a coffee shop sign glowing in the distance. Behind you, the horde stops at the line, confused by the politeness.',
  ] : [
    'The party falls silent. Somewhere, a loon cries. The road goes on without you.',
    'And so the road trip ends — not with a maple leaf, but with a groan and a thud.',
    'Canada remains a rumour. Your survivors become a cautionary tale told at campfires.',
  ];
  return arr[Math.floor(srand(state) * arr.length) % arr.length];
}

export function buyPerk(meta, perkId) {
  const p = perkById(perkId);
  if (meta.unlocked.includes(perkId)) return { ok: false, msg: 'Already unlocked.' };
  if ((meta.zombo || 0) < p.cost) return { ok: false, msg: `Need ${p.cost} Zombo Points.` };
  meta.zombo -= p.cost;
  meta.unlocked.push(perkId);
  saveMeta(meta);
  return { ok: true, msg: `${p.name} unlocked!` };
}

export function buyTrait(meta, traitId) {
  const t = traitById(traitId);
  if (!t) return { ok: false, msg: 'Unknown trait.' };
  meta.unlockedTraits = meta.unlockedTraits || [];
  if (meta.unlockedTraits.includes(traitId)) return { ok: false, msg: 'Already unlocked.' };
  if ((meta.zombo || 0) < (t.cost || 0)) return { ok: false, msg: `Need ${t.cost} Zombo Points.` };
  meta.zombo -= t.cost || 0;
  meta.unlockedTraits.push(traitId);
  saveMeta(meta);
  return { ok: true, msg: `${t.name} unlocked!` };
}

export function buyCosmetic(meta, cosmeticId) {
  const c = COSMETICS.find(x => x.id === cosmeticId);
  if (!c) return { ok: false, msg: 'Unknown cosmetic.' };
  meta.cosmetics = meta.cosmetics || [];
  if (meta.cosmetics.includes(c.id)) return { ok: false, msg: 'Already owned.' };
  if ((meta.zombo || 0) < c.cost) return { ok: false, msg: `Need ${c.cost} Zombo Points.` };
  meta.zombo -= c.cost;
  meta.cosmetics.push(c.id);
  saveMeta(meta);
  return { ok: true, msg: `${c.name} unlocked for the Character Maker!` };
}

export function buySecret(meta, secretId) {
  const s = SECRET_UNLOCKS.find(x => x.id === secretId);
  if (!s) return { ok: false, msg: 'Unknown secret.' };
  meta.secrets = meta.secrets || [];
  if (meta.secrets.includes(s.id)) return { ok: false, msg: 'Already owned.' };
  if ((meta.zombo || 0) < s.cost) return { ok: false, msg: `Need ${s.cost} Zombo Points.` };
  meta.zombo -= s.cost;
  meta.secrets.push(s.id);
  saveMeta(meta);
  return { ok: true, msg: `Secret unlocked: ${s.name}!` };
}

export function unlockMode(meta, modeId) {
  meta.modeUnlocks = meta.modeUnlocks || [];
  const info = { hell: { name: 'Extreme Road', cost: 120 }, nightmare: { name: 'Horde Highway', cost: 180 } }[modeId];
  if (!info) return { ok: false, msg: 'Unknown mode.' };
  if (difficultyAvailable(meta, modeId)) return { ok: false, msg: 'Already unlocked.' };
  if ((meta.zombo || 0) < info.cost) return { ok: false, msg: `Need ${info.cost} Zombo Points.` };
  meta.zombo -= info.cost;
  if (!meta.modeUnlocks.includes(modeId)) meta.modeUnlocks.push(modeId);
  if (modeId === 'hell') meta.hellUnlocked = true;
  if (modeId === 'nightmare') meta.nightmareUnlocked = true;
  saveMeta(meta);
  return { ok: true, msg: `${info.name} unlocked!` };
}

export function claimNpcGift(meta, npcId) {
  const npc = ZOMBO_NPCS.find(n => n.id === npcId);
  if (!npc) return { ok: false, msg: 'Nobody is home.' };
  meta.npcGifts = meta.npcGifts || {};
  if (meta.npcGifts[npcId]) return { ok: false, msg: 'Already claimed.' };
  meta.npcGifts[npcId] = true;
  meta.zombo = (meta.zombo || 0) + (npc.gift || 0);
  saveMeta(meta);
  return { ok: true, msg: `${npc.name} hands you ${npc.gift} Zombo Points!` };
}

export function unlockHell(meta) { return unlockMode(meta, 'hell'); }

export function difficultyAvailable(meta, diffId) {
  if (diffId === 'hell') return !!(meta?.hellUnlocked || (meta?.modeUnlocks || []).includes('hell'));
  if (diffId === 'nightmare') return !!(meta?.nightmareUnlocked || (meta?.modeUnlocks || []).includes('nightmare'));
  return true;
}

export { ROAD_EVENTS, PERKS, TRAITS };
