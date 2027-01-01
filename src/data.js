// All static game content: skills, perks, traits, weapons, cars, zombies,
// locations, events, banter and helpers that build random survivors.

export const SKILLS = ['strength', 'fitness', 'shooting', 'medical', 'mechanical', 'wits'];
export const PERSONALITY = ['attitude', 'composure', 'loyalty'];
export const STAT_LABELS = {
  strength: 'Strength', fitness: 'Fitness', shooting: 'Shooting', medical: 'Medical',
  mechanical: 'Mechanical', wits: 'Wits', attitude: 'Attitude', composure: 'Composure', loyalty: 'Loyalty',
};
export const STAT_DESC = {
  strength: 'Melee damage, knockback and shoving heavy things.',
  fitness: 'Stamina pool, sprinting and recovery.',
  shooting: 'Gun accuracy, handling and reload speed.',
  medical: 'Healing power and medical event outcomes.',
  mechanical: 'Car repairs, fuel economy and tinkering.',
  wits: 'Spotting traps, bandits and thinking fast.',
  attitude: 'Charm, trading and keeping the peace.',
  composure: 'Staying cool when everything goes wrong.',
  loyalty: 'Reliability under pressure.',
};

export const KITS = [
  { id: 'bat', name: 'Bat & Bandages', desc: 'Baseball Bat, +1 Medkit, +4 food.', icon: '🏏' },
  { id: 'pistol', name: 'Pistol & Rounds', desc: 'Pistol with 8 rounds. Loud, but persuasive.', icon: '🔫' },
  { id: 'wrench', name: 'Wrench & Spare Parts', desc: 'Wrench, +1 spare part, +10 gas.', icon: '🔧' },
];

export const DIFFICULTIES = [
  {
    id: 'normal', name: 'Road Trip', subtitle: 'The standard apocalypse',
    desc: 'A fair fight, mostly. Plenty of food and gas to get moving.',
    zombieMul: 1.0, dmgMul: 1.0, lootMul: 1.0, siegeMul: 1.0, foodStart: 18, gasStart: 72, zomboMul: 1.0, icon: '🚗',
  },
  {
    id: 'hard', name: 'Dead Run', subtitle: 'For seasoned survivors',
    desc: 'More zombies, tougher bites, thinner supplies. Canada feels far.',
    zombieMul: 1.35, dmgMul: 1.25, lootMul: 0.82, siegeMul: 1.15, foodStart: 14, gasStart: 62, zomboMul: 1.35, icon: '☠️',
  },
  {
    id: 'hell', name: 'Road to Hell', subtitle: 'Unlock: win once or pay 120 Zombo',
    desc: 'The highway is a meat grinder. Hordes are huge, loot is scarce.',
    zombieMul: 1.7, dmgMul: 1.5, lootMul: 0.65, siegeMul: 1.3, foodStart: 11, gasStart: 54, zomboMul: 1.8, icon: '🔥',
  },
];

export const LOOKS = {
  skins: ['#f2c9a5', '#e0a77c', '#c68a5e', '#9a6440', '#6e452c', '#4a2f20', '#8fd1c9', '#b7c4cc'],
  hairColors: ['#1b1410', '#3b2416', '#6b3f1d', '#a8642a', '#d9b25f', '#c9c4bb', '#e0562f', '#3d6fb5', '#e86fb0'],
  shirtColors: ['#c0392b', '#2f6fb5', '#2f8f6b', '#d98b2b', '#8e44ad', '#e2e2e2', '#2c3e50', '#c94f7c', '#4d8f2f', '#e6c84a'],
  pantsColors: ['#27364d', '#2b2b30', '#5a4632', '#3f4a3a', '#4b3a63', '#6b7078', '#7a2f2f'],
  hairStyles: ['short', 'spiky', 'long', 'mohawk', 'bun', 'bald', 'cap', 'beanie', 'afro'],
  accessories: ['none', 'glasses', 'sunglasses', 'headband', 'scarf', 'backpack', 'flower', 'eye-patch', 'cap'],
};

export const LOOK_LABELS = {
  hairStyles: { short: 'Short', spiky: 'Spiky', long: 'Long', mohawk: 'Mohawk', bun: 'Bun', bald: 'Bald', cap: 'Cap', beanie: 'Beanie', afro: 'Afro' },
  accessories: { none: 'None', glasses: 'Glasses', sunglasses: 'Shades', headband: 'Headband', scarf: 'Scarf', backpack: 'Backpack', flower: 'Flower', 'eye-patch': 'Eye Patch', cap: 'Ball Cap' },
};

// ---------------------------------------------------------------- PERKS ----
// Each perk has 3 levels. Level is raised permanently by using the perk in runs.
export const PERK_XP_LEVELS = [0, 30, 80]; // xp needed for level 2 and 3
export const PERKS = [
  {
    id: 'athlete', name: 'Athlete', cost: 0, default: true, icon: '🏃', xpKey: 'athlete',
    desc: ['Fitness +1, faster stamina recovery.', 'Fitness +2, sprint costs less stamina.', 'Fitness +3, +1 Strength, lightning recovery.'],
    apply(c, l) {
      c.stats.fitness += [0, 1, 2, 3][l];
      c.mod.staminaRegen += [0, 0.2, 0.35, 0.55][l];
      c.mod.sprintCost -= [0, 0, 0.12, 0.2][l];
      if (l >= 3) c.stats.strength += 1;
    },
  },
  {
    id: 'megabuff', name: 'Megabuff', cost: 0, default: true, icon: '💪', xpKey: 'megabuff',
    desc: ['Strength +1.', 'Strength +2.', 'Strength +2 and +1 max HP.'],
    apply(c, l) {
      c.stats.strength += [0, 1, 2, 2][l];
      if (l >= 3) c.mod.hp += 1;
    },
  },
  {
    id: 'bigbruiser', name: 'Big Bruiser', cost: 0, default: true, icon: '🦍', xpKey: 'bigbruiser',
    desc: ['+1 max HP.', '+1 max HP, +1 Strength.', '+2 max HP, +1 Strength.'],
    apply(c, l) {
      c.mod.hp += [0, 1, 1, 2][l];
      if (l >= 2) c.stats.strength += 1;
    },
  },
  {
    id: 'martialartist', name: 'Martial Artist', cost: 0, default: true, icon: '🥋', xpKey: 'martialartist',
    desc: ['Melee damage +15%.', 'Melee damage +30%.', 'Melee damage +50%, knockback +20%.'],
    apply(c, l) {
      c.mod.meleeMul += [0, 0.15, 0.3, 0.5][l];
      if (l >= 3) c.mod.knockback += 0.2;
    },
  },
  {
    id: 'gungineer', name: 'Gungineer', cost: 0, default: true, icon: '🎯', xpKey: 'gungineer',
    desc: ['Shooting +1.', 'Shooting +2, gun damage +15%.', 'Shooting +2, gun damage +30%.'],
    apply(c, l) {
      c.stats.shooting += [0, 1, 2, 2][l];
      c.mod.gunMul += [0, 0, 0.15, 0.3][l];
    },
  },
  {
    id: 'healthcare', name: 'Health Care', cost: 0, default: true, icon: '⚕️', xpKey: 'healthcare',
    desc: ['Medical +1.', 'Medical +2, medkits heal more.', 'Medical +2, medkits heal +1 extra HP.'],
    apply(c, l) {
      c.stats.medical += [0, 1, 2, 2][l];
      c.mod.heal += [0, 0, 1, 1][l];
    },
  },
  {
    id: 'mechanic', name: 'Mechanic', cost: 0, default: true, icon: '🔧', xpKey: 'mechanic',
    desc: ['Mechanical +1.', 'Mechanical +2, car uses 10% less gas.', 'Mechanical +2, car uses 20% less gas.'],
    apply(c, l) {
      c.stats.mechanical += [0, 1, 2, 2][l];
      c.mod.gasUse -= [0, 0, 0.1, 0.2][l];
    },
  },
  {
    id: 'friendofdog', name: 'Friend of Dog', cost: 0, default: true, icon: '🐕', xpKey: 'friendofdog',
    desc: ['Dogs trust you. +1 morale while a dog is in the party.', 'Dogs deal more damage and gain +1 HP.', 'Dogs are fierce allies and fetch extra loot.'],
    apply(c, l) {
      c.mod.dogBonus += [0, 0.25, 0.5, 0.8][l];
      c.mod.morale += l >= 1 ? 0.5 : 0;
    },
  },
  {
    id: 'chairmaster', name: 'Chairmaster', cost: 40, icon: '🪑', xpKey: 'chairmaster',
    desc: ['Knockback +25%.', 'Knockback +45%, Strength +1.', 'Knockback +70%, Strength +1, melee damage +15%.'],
    apply(c, l) {
      c.mod.knockback += [0, 0.25, 0.45, 0.7][l];
      if (l >= 2) c.stats.strength += 1;
      if (l >= 3) c.mod.meleeMul += 0.15;
    },
  },
  {
    id: 'naturalshot', name: 'Natural Shot', cost: 50, icon: '🏹', xpKey: 'naturalshot',
    desc: ['Shooting +1, slower gun noise.', 'Shooting +2, gun noise -25%.', 'Shooting +3, gun noise -40%.'],
    apply(c, l) {
      c.stats.shooting += [0, 1, 2, 3][l];
      c.mod.noise -= [0, 0.1, 0.25, 0.4][l];
    },
  },
  {
    id: 'carnut', name: 'Car Nut', cost: 45, icon: '🚙', xpKey: 'carnut',
    desc: ['Car durability +15%, start with a spare part.', 'Car durability +30%, start with 2 spare parts.', 'Car durability +45%, start with 3 spare parts.'],
    apply(c, l) {
      c.mod.carDurability += [0, 0.15, 0.3, 0.45][l];
    },
    start(c, l) { return { parts: l }; },
  },
  {
    id: 'topseller', name: 'Top Seller', cost: 40, icon: '💰', xpKey: 'topseller',
    desc: ['Attitude +1, +15 money.', 'Attitude +2, +30 money, 10% better trade prices.', 'Attitude +3, +45 money, 20% better trade prices.'],
    apply(c, l) {
      c.stats.attitude += [0, 1, 2, 3][l];
      c.mod.trade += [0, 0, 0.1, 0.2][l];
    },
    start(c, l) { return { money: 15 * l }; },
  },
  {
    id: 'shieldofhope', name: 'Shield of Hope', cost: 65, icon: '🛡️', xpKey: 'shieldofhope',
    desc: ['Party morale loss reduced by 25%.', 'Morale loss -40%, start with +1 morale.', 'Morale loss -60%, start with +1 morale, party max HP aura.'],
    apply(c, l) {
      c.mod.moraleLoss -= [0, 0.25, 0.4, 0.6][l];
      c.mod.morale += l >= 2 ? 1 : 0;
    },
  },
  {
    id: 'pyromaniac', name: 'Pyromaniac', cost: 60, icon: '🔥', xpKey: 'pyromaniac',
    desc: ['Start with a Fire Axe. Melee damage +10%.', 'Melee damage +20%, axe hits cleave wider.', 'Melee damage +35%, knockback +20%.'],
    apply(c, l) {
      c.mod.meleeMul += [0, 0.1, 0.2, 0.35][l];
      if (l >= 3) c.mod.knockback += 0.2;
    },
    start(c, l) { return { melee: 'fireaxe' }; },
  },
  {
    id: 'exwrestler', name: 'Ex-Wrestler', cost: 55, icon: '🤼', xpKey: 'exwrestler',
    desc: ['Strength +1, knockback +15%.', 'Strength +2, knockback +30%, dodge costs less.', 'Strength +2, +1 HP, knockback +45%, dodge costs much less.'],
    apply(c, l) {
      c.stats.strength += [0, 1, 2, 2][l];
      c.mod.knockback += [0, 0.15, 0.3, 0.45][l];
      c.mod.dodgeCost -= [0, 0, 0.2, 0.4][l];
      if (l >= 3) c.mod.hp += 1;
    },
  },
  {
    id: 'ranger', name: 'Ranger', cost: 60, icon: '🧭', xpKey: 'ranger',
    desc: ['Wits +1, Fitness +1.', 'Wits +2, Fitness +1, loot found +10%.', 'Wits +2, Fitness +2, loot found +20%, walking is safer.'],
    apply(c, l) {
      c.stats.wits += [0, 1, 2, 2][l];
      c.stats.fitness += [0, 1, 1, 2][l];
      c.mod.lootMul += [0, 0, 0.1, 0.2][l];
    },
  },
  {
    id: 'jackofalltrades', name: 'Jack of All Trades', cost: 85, icon: '🃏', xpKey: 'jackofalltrades',
    desc: ['Wits +1, Mechanical +1.', 'Also Medical +1, Fitness +1.', 'Also Strength +1, Shooting +1, all event rolls +1.'],
    apply(c, l) {
      c.stats.wits += 1; c.stats.mechanical += 1;
      if (l >= 2) { c.stats.medical += 1; c.stats.fitness += 1; }
      if (l >= 3) { c.stats.strength += 1; c.stats.shooting += 1; c.mod.roll += 1; }
    },
  },
];

// --------------------------------------------------------------- TRAITS ----
export const TRAITS = [
  { id: 'paranoid', name: 'Paranoid', icon: '👀', desc: 'Wits 6, Attitude 0. Sees the bandits coming.', set: { wits: 6, attitude: 0 } },
  { id: 'oblivious', name: 'Oblivious', icon: '🙃', desc: 'Wits 1, Composure 5. Bad news bounces right off.', set: { wits: 1, composure: 5 } },
  { id: 'charming', name: 'Charming', icon: '😎', desc: 'Attitude 6, Wits 5. People just want to help.', set: { attitude: 6, wits: 5 } },
  { id: 'irritating', name: 'Irritating', icon: '😤', desc: 'Attitude 0, Composure? Everyone grates on each other.', set: { attitude: 0 }, add: { composure: 1 } },
  { id: 'bandit', name: 'Bandit', icon: '🪓', desc: 'Composure 0, Loyalty 0, Strength +1. Takes what it wants.', set: { composure: 0, loyalty: 0 }, add: { strength: 1 }, flags: { bandit: true } },
  { id: 'mysteriouspast', name: 'Mysterious Past', icon: '🕵️', desc: 'Shooting +1, Wits +1. Nobody asks questions.', add: { shooting: 1, wits: 1 } },
  { id: 'practical', name: 'Practical', icon: '🧰', desc: 'Mechanical +1, Wits +1. Duct tape solves most things.', add: { mechanical: 1, wits: 1 } },
  { id: 'warrior', name: 'Warrior', icon: '⚔️', desc: 'Strength +2. Talks softly, carries a big stick.', add: { strength: 2 } },
  { id: 'fiercetempered', name: 'Fierce Tempered', icon: '🌋', desc: 'Composure 1, Strength +2. Anger is fuel.', set: { composure: 1 }, add: { strength: 2 } },
  { id: 'calmunderfire', name: 'Calm Under Fire', icon: '🧘', desc: 'Composure 6. Never raises their voice.', set: { composure: 6 } },
  { id: 'nurturing', name: 'Nurturing', icon: '🫶', desc: 'Medical +2, Attitude +1. Carries snacks for everyone.', add: { medical: 2, attitude: 1 } },
  { id: 'inventive', name: 'Inventive', icon: '💡', desc: 'Mechanical +2, Wits +1. Built a radio from a toaster.', add: { mechanical: 2, wits: 1 } },
  { id: 'franticwhiner', name: 'Frantic Whiner', icon: '😱', desc: 'Composure 1, Fitness +2. Runs fast, complains faster.', set: { composure: 1 }, add: { fitness: 2 } },
  { id: 'resilienttype', name: 'Resilient Type', icon: '🩹', desc: '+1 max HP. Walks it off.', hp: 1 },
  { id: 'berserk', name: 'BERSERK!', icon: '🤬', desc: 'Strength +4, Fitness +2, Shooting +1 — but only 1 HP.', add: { strength: 4, fitness: 2, shooting: 1 }, hpSet: 1, flags: { berserk: true } },
  { id: 'civilized', name: 'Civilized', icon: '🎩', desc: 'Attitude 5, Composure 5, Loyalty 5, Wits 5. Uses the right fork.', set: { attitude: 5, composure: 5, loyalty: 5, wits: 5 } },
  { id: 'hyperfixated', name: 'Hyperfixated', icon: '🔬', desc: 'Shooting +2, Attitude -1. Has a very specific interest.', add: { shooting: 2, attitude: -1 } },
  { id: 'dink', name: 'D.I.N.K.', icon: '💵', desc: 'Double income, no kids. Starts with +25 money.', flags: { dink: true } },
  { id: 'craftsman', name: 'Craftsman', icon: '🪚', desc: 'Mechanical +2. Owns three drills and a tiny lathe.', add: { mechanical: 2 } },
  { id: 'soundsleeper', name: 'Sound Sleeper', icon: '😴', desc: 'Resting at camp restores +1 extra HP.', flags: { soundsleeper: true } },
  { id: 'gourmand', name: 'Gourmand', icon: '🍖', desc: 'Meals boost party morale by +1 when food is plentiful.', flags: { gourmand: true } },
  { id: 'cityseeker', name: 'City Seeker', icon: '🏙️', desc: 'Finds +25% loot at shops, stations and hospitals.', flags: { cityseeker: true } },
  { id: 'travel-light', name: 'Travel Light', icon: '🎒', desc: 'Gas use -10%, dodge costs less stamina.', add: { fitness: 1 }, flags: { travellight: true } },
  { id: 'herotype', name: 'Hero Type', icon: '🦸', desc: 'Strength +1, Attitude +1, Loyalty +2. Runs toward the screaming.', add: { strength: 1, attitude: 1, loyalty: 2 }, flags: { hero: true } },
  { id: 'tinyeater', name: 'Tiny Eater', icon: '🥄', desc: 'Eats half rations. More food for everyone else.', flags: { tinyeater: true } },
  { id: 'animefan', name: 'Anime Fan', icon: '🌸', desc: 'Wits +1, Attitude +1. Starts with a Katana.', add: { wits: 1, attitude: 1 }, flags: { animefan: true } },
  { id: 'specialist', name: 'Specialist', icon: '🎓', desc: 'Doubles down: +2 to their best skill.', apply(c) { let best = 'strength', v = -1; for (const s of SKILLS) if (c.stats[s] > v) { v = c.stats[s]; best = s; } c.stats[best] += 2; } },
  { id: 'grappler', name: 'Grappler', icon: '🤼', desc: 'Strength +1, knockback +15%.', add: { strength: 1 }, flags: { grappler: true } },
  { id: 'phoenix', name: 'Phoenix', icon: '🔥', desc: 'Once per run, survives a killing blow with 1 HP.', flags: { phoenix: true } },
  { id: 'dingusavant', name: 'Dingus Savant', icon: '🤓', desc: 'Wits +2, Mechanical +1, Attitude -1. Somehow knows things.', add: { wits: 2, mechanical: 1, attitude: -1 } },
  { id: 'fastlearner', name: 'Fast Learner', icon: '📈', desc: 'Skills level up 50% faster.', flags: { fastlearner: true } },
  { id: 'unpredictable', name: 'Unpredictable', icon: '🎲', desc: 'Attitude -1, Shooting +1. Nobody knows what they will do.', add: { attitude: -1, shooting: 1 }, flags: { unpredictable: true } },
  { id: 'backtowall', name: 'Back to the Wall', icon: '🧱', desc: 'Strength +2, Composure -1. Strongest at 1 HP.', add: { strength: 2, composure: -1 }, flags: { backtowall: true } },
];

// -------------------------------------------------------------- WEAPONS ----
// type: 'melee' | 'gun'. Melee weapons have durability; guns use shared ammo pools.
export const WEAPONS = {
  fists: { id: 'fists', name: 'Fists', type: 'melee', kind: 'blunt', dmg: 1, cd: 0.42, range: 1.75, arc: 70, kb: 2.5, stam: 6, dur: Infinity, tier: 0, noise: 1, icon: '👊' },
  bat: { id: 'bat', name: 'Baseball Bat', type: 'melee', kind: 'blunt', dmg: 3, cd: 0.56, range: 2.35, arc: 78, kb: 6, stam: 10, dur: 26, tier: 1, noise: 2, icon: '🏏' },
  pan: { id: 'pan', name: 'Frying Pan', type: 'melee', kind: 'blunt', dmg: 2.5, cd: 0.46, range: 2.05, arc: 72, kb: 5, stam: 8, dur: 20, tier: 1, noise: 3, icon: '🍳' },
  wrench: { id: 'wrench', name: 'Wrench', type: 'melee', kind: 'blunt', dmg: 3, cd: 0.58, range: 2.15, arc: 74, kb: 5, stam: 9, dur: 30, tier: 1, noise: 2, icon: '🔧' },
  crowbar: { id: 'crowbar', name: 'Crowbar', type: 'melee', kind: 'blunt', dmg: 4, cd: 0.62, range: 2.3, arc: 76, kb: 7, stam: 10, dur: 34, tier: 2, noise: 2, icon: '🪛' },
  board: { id: 'board', name: '2x4', type: 'melee', kind: 'blunt', dmg: 3, cd: 0.55, range: 2.2, arc: 74, kb: 6, stam: 9, dur: 16, tier: 1, noise: 2, icon: '🪵' },
  hockey: { id: 'hockey', name: 'Hockey Stick', type: 'melee', kind: 'blunt', dmg: 3.2, cd: 0.5, range: 2.5, arc: 72, kb: 5, stam: 8, dur: 22, tier: 1, noise: 2, icon: '🏒' },
  shovel: { id: 'shovel', name: 'Shovel', type: 'melee', kind: 'blunt', dmg: 4, cd: 0.68, range: 2.5, arc: 76, kb: 7, stam: 11, dur: 30, tier: 2, noise: 2, icon: '⛏️' },
  tireiron: { id: 'tireiron', name: 'Tire Iron', type: 'melee', kind: 'blunt', dmg: 4, cd: 0.6, range: 2.2, arc: 72, kb: 6, stam: 10, dur: 35, tier: 2, noise: 2, icon: '🔩' },
  sledge: { id: 'sledge', name: 'Sledgehammer', type: 'melee', kind: 'blunt', dmg: 7, cd: 0.95, range: 2.6, arc: 82, kb: 12, stam: 20, dur: 28, tier: 3, noise: 4, icon: '🔨' },
  knife: { id: 'knife', name: 'Kitchen Knife', type: 'melee', kind: 'sharp', dmg: 3, cd: 0.33, range: 1.95, arc: 62, kb: 2, stam: 6, dur: 18, tier: 1, noise: 1, icon: '🔪' },
  machete: { id: 'machete', name: 'Machete', type: 'melee', kind: 'sharp', dmg: 5, cd: 0.5, range: 2.35, arc: 72, kb: 4, stam: 9, dur: 30, tier: 2, noise: 2, icon: '🗡️' },
  fireaxe: { id: 'fireaxe', name: 'Fire Axe', type: 'melee', kind: 'sharp', dmg: 7, cd: 0.8, range: 2.5, arc: 76, kb: 9, stam: 16, dur: 40, tier: 3, noise: 3, icon: '🪓' },
  katana: { id: 'katana', name: 'Otaku Katana', type: 'melee', kind: 'sharp', dmg: 8, cd: 0.52, range: 2.75, arc: 70, kb: 5, stam: 10, dur: 45, tier: 4, noise: 2, icon: '⚔️' },
  chainsaw: { id: 'chainsaw', name: 'Chainsaw', type: 'melee', kind: 'sharp', dmg: 11, cd: 0.38, range: 2.45, arc: 64, kb: 3, stam: 5, dur: 70, tier: 4, noise: 12, icon: '🪚' },
  // guns
  pistol: { id: 'pistol', name: 'Pistol', type: 'gun', dmg: 4, cd: 0.38, range: 26, ammo: 'ammoPistol', noise: 30, spread: 2.2, pellets: 1, tier: 1, icon: '🔫' },
  snub: { id: 'snub', name: 'Snubnose Revolver', type: 'gun', dmg: 5.5, cd: 0.55, range: 18, ammo: 'ammoPistol', noise: 34, spread: 3.2, pellets: 1, tier: 2, icon: '🔫' },
  silenced: { id: 'silenced', name: 'Silenced Pistol', type: 'gun', dmg: 3.2, cd: 0.4, range: 24, ammo: 'ammoPistol', noise: 6, spread: 2, pellets: 1, tier: 2, icon: '🔫' },
  uzi: { id: 'uzi', name: 'Uzi', type: 'gun', dmg: 2.6, cd: 0.13, range: 18, ammo: 'ammoPistol', noise: 30, spread: 5, pellets: 1, tier: 3, auto: true, icon: '🔫' },
  hunting: { id: 'hunting', name: 'Hunting Rifle', type: 'gun', dmg: 10, cd: 1.1, range: 60, ammo: 'ammoRifle', noise: 45, spread: 0.7, pellets: 1, pierce: 2, tier: 3, icon: '🎯' },
  ak47: { id: 'ak47', name: 'AK-47', type: 'gun', dmg: 6, cd: 0.3, range: 45, ammo: 'ammoRifle', noise: 44, spread: 3.2, pellets: 1, tier: 4, icon: '🔫' },
  battlerifle: { id: 'battlerifle', name: 'Battle Rifle', type: 'gun', dmg: 8.5, cd: 0.45, range: 55, ammo: 'ammoRifle', noise: 46, spread: 2, pellets: 1, tier: 4, icon: '🎯' },
  shotgun: { id: 'shotgun', name: 'Shotgun', type: 'gun', dmg: 3.2, cd: 0.95, range: 13, ammo: 'shells', noise: 48, spread: 11, pellets: 6, kb: 6, tier: 2, icon: '💥' },
  autoshotgun: { id: 'autoshotgun', name: 'Autoshotgun', type: 'gun', dmg: 2.6, cd: 0.5, range: 13, ammo: 'shells', noise: 48, spread: 13, pellets: 6, kb: 5, tier: 4, auto: true, icon: '💥' },
  bigdawg: { id: 'bigdawg', name: 'BIG DAWG', type: 'gun', dmg: 5, cd: 1.3, range: 16, ammo: 'shells', noise: 56, spread: 10, pellets: 8, kb: 10, tier: 4, icon: '💥' },
  minigun: { id: 'minigun', name: 'Minigun', type: 'gun', dmg: 3.6, cd: 0.07, range: 30, ammo: 'ammoRifle', noise: 56, spread: 6.5, pellets: 1, tier: 4, auto: true, icon: '🌀' },
};
export const MELEE_IDS = Object.values(WEAPONS).filter(w => w.type === 'melee' && w.id !== 'fists').map(w => w.id);
export const GUN_IDS = Object.values(WEAPONS).filter(w => w.type === 'gun').map(w => w.id);
export const AMMO_LABELS = { ammoPistol: 'Pistol Ammo', ammoRifle: 'Rifle Ammo', shells: 'Shells' };

// ----------------------------------------------------------------- CARS ----
export const CARS = {
  sedan: { id: 'sedan', name: 'Family Sedan', durability: 100, gasUse: 8, speed: 23, color: 0x4f7fa8, desc: 'Balanced. The A-to-B of the apocalypse.', icon: '🚗' },
  pickup: { id: 'pickup', name: 'Rusty Pickup', durability: 135, gasUse: 11, speed: 21, color: 0xa8503a, desc: 'Tough as nails, drinks like a fish.', icon: '🛻' },
  sports: { id: 'sports', name: 'Maple GT', durability: 75, gasUse: 6, speed: 27, color: 0xc9302c, desc: 'Fast and frugal. Made of tissue paper.', icon: '🏎️' },
  rv: { id: 'rv', name: 'The Rolling Moose', durability: 160, gasUse: 15, speed: 18, color: 0xd9c9a3, desc: 'A house on wheels. Terrible mileage.', icon: '🚐' },
};

// -------------------------------------------------------------- ZOMBIES ----
export const ZOMBIES = {
  shambler: { id: 'shambler', name: 'Shambler', hp: 2.2, speed: 1.7, dmg: 1, range: 1.4, atkCd: 1.25, scale: 1, kbResist: 0, zombo: 1, skin: 0x7e9a6a, shirt: 0x4a5a52, eye: 0xd8ff6a },
  runner: { id: 'runner', name: 'Runner', hp: 1.4, speed: 4.2, dmg: 1, range: 1.35, atkCd: 1.05, scale: 0.94, kbResist: 0, zombo: 1, lean: true, skin: 0x9b8f7a, shirt: 0x8a2f2a, eye: 0xff5a3a },
  brute: { id: 'brute', name: 'Brute', hp: 10, speed: 1.45, dmg: 2, range: 2.0, atkCd: 1.7, scale: 1.42, kbResist: 0.75, bulky: true, zombo: 4, skin: 0x6f7f5c, shirt: 0x3c3f35, eye: 0xff3b2f },
  hound: { id: 'hound', name: 'Zombie Hound', hp: 1.5, speed: 5.0, dmg: 1, range: 1.3, atkCd: 1.0, scale: 0.8, kbResist: 0, dog: true, zombo: 1, skin: 0x7b7f6b, shirt: 0x554433, eye: 0xff6a3a },
  raider: { id: 'raider', name: 'Raider', hp: 4.5, speed: 3.1, dmg: 1, range: 1.55, atkCd: 1.15, scale: 1.0, kbResist: 0.15, human: true, zombo: 2, skin: 0xe0a77c, shirt: 0x7a2f2a, eye: 0x201510 },
};

// ------------------------------------------------------------ LOCATIONS ----
export const LOCATIONS = {
  gas: {
    label: 'Gas Station', danger: 2, lootBias: { gas: 4, food: 2, parts: 1.2, money: 1.5, ammoPistol: 0.4 }, canSiege: true,
    names: ['Rusty Pump Gas & Go', 'Last Drop Fuel', 'Moose & Go Station', 'Half Tank Fuel', 'Dusty Nozzle Gas'],
    desc: 'Pumps dry, mini-mart ransacked. Maybe someone left a jerrycan.',
  },
  store: {
    label: 'Convenience Store', danger: 2, lootBias: { food: 5, med: 1, money: 1.2, ammoPistol: 0.5, gas: 0.6, parts: 0.4 }, canSiege: true, urban: true,
    names: ['Quick Stop Mart', 'Zombo Mart', 'Corner Bodega', 'Friendly Local Grocer', 'Sunny Flats Market'],
    desc: 'Shelves knocked over, dumpster untouched. Jackpot, if you like beans.',
  },
  house: {
    label: 'Suburban House', danger: 2, lootBias: { food: 3, med: 2.2, ammoPistol: 1.2, ammoRifle: 0.6, shells: 0.6, money: 1.4, parts: 1 }, canSiege: true, urban: true,
    names: ['Maple Lane Residence', 'Picket Fence House', 'Quiet Oak Holdout', 'Sun-dried Suburbia', 'The Yellow Door House'],
    desc: 'A family home frozen mid-dinner. The basement door is rattling.',
  },
  farm: {
    label: 'Farm', danger: 2, lootBias: { food: 5, gas: 1.2, parts: 1.4, med: 0.8, ammoRifle: 1 }, canSiege: false,
    names: ['Barley Brothers Farm', 'Windmill Homestead', 'Cornfield Farm', 'Dusty Tractor Farm', 'Old Mill Acres'],
    desc: 'Fresh air, questionable silage, and a barn full of shuffling noises.',
  },
  pharmacy: {
    label: 'Pharmacy', danger: 2, lootBias: { med: 6, food: 1.2, money: 1, ammoPistol: 0.4 }, canSiege: false, urban: true,
    names: ["Doc's Pharmacy", 'Wellness Rx', 'Corner Remedies', 'Pill Box Pharmacy'],
    desc: 'The good painkillers are behind the counter. So is something else.',
  },
  police: {
    label: 'Police Station', danger: 4, lootBias: { ammoPistol: 4, ammoRifle: 2.6, shells: 2, med: 1.2, money: 1.2 }, canSiege: true,
    names: ['Precinct 13', 'County Sheriff Post', 'Highway Patrol Station', 'Maple County Lockup'],
    desc: 'Evidence locker, vending machine, and a holding cell someone forgot to empty.',
  },
  motel: {
    label: 'Motel', danger: 2, lootBias: { food: 2.2, med: 2, money: 2, ammoPistol: 1, parts: 0.7 }, canSiege: false,
    names: ['Starlite Motel', 'Vacancy Motor Lodge', 'North Star Inn', 'Roach Rest Motel'],
    desc: 'No vacancy. The ice machine is still humming. That is somehow worse.',
  },
  gunstore: {
    label: 'Gun Store', danger: 4, lootBias: { ammoPistol: 4, ammoRifle: 3, shells: 3.4, money: 1 }, canSiege: true,
    names: ['Lock & Load Outfitters', 'Ammo Depot', 'Trigger Happy Supplies', 'Second Amendment Shack'],
    desc: 'A lot of empty racks and one very patient owner behind the counter.',
  },
  hardware: {
    label: 'Hardware Store', danger: 3, lootBias: { parts: 5, med: 0.8, gas: 1.2, ammoPistol: 0.4 }, canSiege: true,
    names: ['Hammer Time Hardware', 'Build-Rite Supply', 'Nuts & Bolts Depot', 'Aisle Seven Hardware'],
    desc: 'Everything you need to fix a car, build a barricade, or both.',
  },
  diner: {
    label: 'Diner', danger: 2, lootBias: { food: 5, med: 1.2, money: 1.4 }, canSiege: false,
    names: ["Rosie's Roadside Diner", 'Pancake Palace', 'The Trucker Spoon', 'Maple Syrup Diner'],
    desc: 'Coffee still warm. Pie still on the counter. Do not ask how.',
  },
  warehouse: {
    label: 'Warehouse', danger: 3, lootBias: { parts: 2.6, food: 2.4, gas: 1.6, med: 1, money: 1.6, ammoPistol: 0.8 }, canSiege: true, urban: true,
    names: ['Megastore Distribution', 'Dock 9 Warehouse', 'Boxes R Us Depot', 'Northbound Freight'],
    desc: 'Cardboard towers and forklifts. Lots of places for things to hide.',
  },
  camp: {
    label: 'Survivor Camp', danger: 0, trade: true, lootBias: { food: 2, med: 1.4 }, canSiege: false,
    names: ['Camp Hope', 'Maple Leaf Outpost', 'Friendly Fire Camp', 'The Waystation', 'Good Neighbours Camp'],
    desc: 'A circle of trailers, a campfire, and people who have not eaten your kind yet.',
  },
  bandit: {
    label: 'Bandit Camp', danger: 5, lootBias: { food: 4, ammoPistol: 3, ammoRifle: 2, shells: 2.4, med: 2, money: 4, gas: 2.4, parts: 2 }, canSiege: false,
    names: ['Rust Fang Camp', 'Skull Ridge Hideout', 'The Toll Collectors', 'Bad Neighbours Camp'],
    desc: 'Tough customers with a stash. They will not just hand it over.',
  },
  hospital: {
    label: 'Hospital', danger: 4, lootBias: { med: 7, food: 1, ammoPistol: 0.6, money: 0.8 }, canSiege: true, urban: true,
    names: ['St. Mercy General', 'County Hospital', 'Northside Medical', 'Grace Memorial Hospital'],
    desc: 'The generators are dying one by one. The halls are very full.',
  },
  border: {
    label: 'Canadian Border', danger: 5, trade: false, lootBias: { med: 2, food: 2 }, canSiege: true, final: true,
    names: ['Canadian Border Crossing — Peace Bridge'],
    desc: 'The sign says CANADA. The gate is jammed. The horde has followed you here.',
  },
};

export const LAYER_POOLS = [
  ['gas', 'store', 'house', 'diner', 'farm'],
  ['gas', 'store', 'house', 'pharmacy', 'motel', 'farm'],
  ['store', 'police', 'motel', 'hardware', 'diner', 'camp'],
  ['warehouse', 'police', 'gunstore', 'hospital', 'camp', 'hardware'],
  ['farm', 'hardware', 'gunstore', 'camp', 'warehouse', 'house'],
  ['police', 'hospital', 'bandit', 'camp', 'motel', 'gunstore'],
  ['warehouse', 'hospital', 'bandit', 'camp', 'gunstore', 'gas'],
  ['police', 'hardware', 'camp', 'bandit', 'store', 'farm'],
  ['camp', 'gunstore', 'hospital', 'warehouse', 'gas', 'police'],
];

export const TIPS = [
  'Guns are loud. Every shot brings friends you did not invite.',
  'Sprinting and swinging burn stamina. Tired survivors hit like wet noodles.',
  'Camp at campfires to trade. Camping on the map costs food but heals wounds.',
  'Zombies cannot open doors, but they can absolutely stand outside them moaning.',
  'A broken car means walking. Walking means more zombies and worse snacks.',
  'If someone turns, they stay turned. Permadeath means permadeath.',
  'Canada is rumoured to be zombie-free. Rumours are doing a lot of work here.',
  'Caches make noise. Fill up, then get back to the car before the street fills up.',
  'The Brute is slow. You are not. Use that information wisely.',
  'Co-op: P1 uses WASD + mouse, P2 uses arrows + comma/period/slash, P3-P4 grab a gamepad.',
  'You can rotate the camera by dragging, with Z/X, or with the right stick.',
  'Dodge through a grabby zombie with Space. You cannot be hurt mid-dodge.',
];

export const HOW_TO_PLAY = {
  loop: [
    'Pick a route stop on the map. Driving costs gas and a day; running out means walking.',
    'On the road, steer around wrecks, flatten zombies if you must, and grab supplies.',
    'At each stop, loot caches and get back to the car. Some stops are sieges: survive the timer.',
    'Everyone eats daily. Empty food means hunger, hurt survivors and bad morale.',
    'Recruit survivors, trade at camps, and keep morale from hitting zero.',
    'Reach the Canadian border and survive the final horde to win the run.',
  ],
  controls: [
    ['Move', 'P1: WASD · P2: Arrow Keys · P3/P4: Gamepad stick · Touch: joystick'],
    ['Melee', 'P1: F / Left Click · P2: , (comma) · Gamepad: X · Touch: HIT'],
    ['Shoot', 'P1: R / Right Click · P2: . (period) · Gamepad: Y · Touch: FIRE'],
    ['Interact / Loot / Trade', 'P1: E · P2: / (slash) · Gamepad: B · Touch: USE'],
    ['Dodge', 'P1: Space · P2: Right Ctrl · Gamepad: A · Touch: DODGE'],
    ['Sprint', 'P1: Shift · P2: Right Shift · Gamepad: RT · Touch: hold SPRINT'],
    ['Camera', 'Mouse drag · Z / X · Gamepad right stick'],
    ['Heal (Medkit)', 'P1: H · P2: Right Alt · Gamepad: D-pad Up · Touch: MED'],
    ['Squad order (Hold / Follow)', 'P1: G · Gamepad: D-pad Down · Touch: SQUAD'],
    ['Drive', 'P1: A/D · P2: ←/→ · any gamepad stick · Touch: ◀ ▶ (auto-cruise)'],
  ],
};

// ------------------------------------------------------------- RARE HEROES ----
export const RARE_CHARACTERS = [
  {
    id: 'rare_chad', name: 'Chad Thunderjock', icon: '🏈', desc: 'All-conference quarterback, all-vibes human. Throws a mean football-shaped rock.',
    stats: { strength: 5, fitness: 6, shooting: 2, medical: 0, mechanical: 1, wits: 1 }, personality: { attitude: 5, composure: 5, loyalty: 4 },
    perk: 'athlete', trait: 'herotype', look: { skin: '#e0a77c', hairColor: '#d9b25f', shirtColor: '#c0392b', pantsColor: '#27364d', hairStyle: 'spiky', accessory: 'headband' }, kit: 'bat',
  },
  {
    id: 'rare_karl', name: 'K-4RL', icon: '🤖', desc: 'A prototype road-trip robot. Runs on AA batteries and spite. Cannot be healed by medkits, but spares are easy to find.',
    stats: { strength: 4, fitness: 3, shooting: 5, medical: 0, mechanical: 6, wits: 5 }, personality: { attitude: 2, composure: 6, loyalty: 5 },
    perk: 'gungineer', trait: 'calmunderfire', look: { skin: '#b7c4cc', hairColor: '#7f8c99', shirtColor: '#2c3e50', pantsColor: '#5b6770', hairStyle: 'bald', accessory: 'eye-patch' }, kit: 'pistol', robot: true, weapon: 'silenced',
  },
  {
    id: 'rare_sensei', name: 'Sensei Yuki', icon: '🥋', desc: 'Retired stunt double and part-time sushi chef. Believes every problem can be solved with patience or a katana.',
    stats: { strength: 5, fitness: 5, shooting: 1, medical: 2, mechanical: 1, wits: 4 }, personality: { attitude: 3, composure: 6, loyalty: 5 },
    perk: 'martialartist', trait: 'calmunderfire', look: { skin: '#f2c9a5', hairColor: '#1b1410', shirtColor: '#2c3e50', pantsColor: '#2b2b30', hairStyle: 'bun', accessory: 'headband' }, kit: 'bat', weapon: 'katana',
  },
  {
    id: 'rare_granny', name: 'Granny Maple', icon: '👵', desc: 'Everyone calls her Granny. She packed snacks, bandages, and a frying pan for the road trip.',
    stats: { strength: 1, fitness: 2, shooting: 2, medical: 5, mechanical: 3, wits: 5 }, personality: { attitude: 6, composure: 5, loyalty: 6 },
    perk: 'healthcare', trait: 'nurturing', look: { skin: '#f2c9a5', hairColor: '#c9c4bb', shirtColor: '#c94f7c', pantsColor: '#5a4632', hairStyle: 'bun', accessory: 'glasses' }, kit: 'bat', weapon: 'pan', bonus: { food: 6, med: 2 },
  },
  {
    id: 'rare_duke', name: 'Duke Slaprock', icon: '🕶️', desc: 'Action movie star. Has never done his own stunts, but has definitely punched a real zombie.',
    stats: { strength: 6, fitness: 5, shooting: 4, medical: 0, mechanical: 1, wits: 2 }, personality: { attitude: 4, composure: 5, loyalty: 3 },
    perk: 'megabuff', trait: 'herotype', look: { skin: '#c68a5e', hairColor: '#3b2416', shirtColor: '#2c3e50', pantsColor: '#27364d', hairStyle: 'short', accessory: 'sunglasses' }, kit: 'pistol', weapon: 'sledge',
  },
];

export const DOG_NAMES = ['Barnaby', 'Waffles', 'Sergeant Pickles', 'Maple', 'Chompy'];
export const DOG_LOOKS = [
  { skin: '#b5793f', hairColor: '#7a4a1f', shirtColor: '#c0392b', pantsColor: '#3b2416', hairStyle: 'short', accessory: 'scarf' },
  { skin: '#d8c08a', hairColor: '#a98652', shirtColor: '#2f8f6b', pantsColor: '#5a4632', hairStyle: 'short', accessory: 'none' },
  { skin: '#6e655d', hairColor: '#3a342f', shirtColor: '#e0562f', pantsColor: '#2b2b30', hairStyle: 'short', accessory: 'bandana' },
];

// ------------------------------------------------------------- NAME POOLS ----
export const FIRST_NAMES = [
  'Avery', 'Blake', 'Casey', 'Devon', 'Ellis', 'Frankie', 'Gabe', 'Harper', 'Indie', 'Jules', 'Kai', 'Lane',
  'Marlow', 'Nico', 'Oakley', 'Parker', 'Quinn', 'Riley', 'Sage', 'Tatum', 'Uma', 'Vale', 'Wren', 'Xen',
  'Yuki', 'Zephyr', 'Bex', 'Chip', 'Dot', 'Eddie', 'Fern', 'Gus', 'Hattie', 'Ike', 'Jo', 'Kit', 'Lou', 'Moe',
  'Nell', 'Otis', 'Pia', 'Rex', 'Sue', 'Tex', 'Ursa', 'Vic', 'Wade', 'Ziggy', 'Trish', 'Boyd', 'Lacey', 'Duke',
];
export const LAST_NAMES = [
  'Bramble', 'Carter', 'Dunlop', 'Everett', 'Frost', 'Grimsby', 'Holloway', 'Ingram', 'Jett', 'Kowalski', 'Lund',
  'Mercer', 'Nash', 'Okafor', 'Pike', 'Quill', 'Rook', 'Sable', 'Thorn', 'Underhill', 'Vance', 'Whitlock', 'Yates',
  'Zeller', 'Maple', 'Moose', 'Beaver', 'Syrup', 'Poutine', 'Toque', 'Loonie', 'Tundra', 'Hoser',
];

// ---------------------------------------------------------------- EVENTS ----
// Each event: { id, title, icon, tone, text(state), choices: [{ label, tag, show(state), disabled(state), resolve(state, ctx) }] }
// resolve() returns { text, effects?, tone? }. Game.applyEffects handles the effects object.
const ev = (o) => o;

export const ROAD_EVENTS = [
  ev({
    id: 'hitchhiker', title: 'The Optimist', icon: '👍', tone: 'mystery',
    text: () => 'A man in a bright orange poncho waves from the shoulder. He is holding a sign that reads "ANYWHERE BUT HERE".',
    choices: [
      {
        label: 'Pick him up and hear him out', tag: 'Attitude', hint: 'Attitude 4+',
        resolve: (s, ctx) => {
          if (ctx.check(s, 'attitude', 4)) {
            const name = ctx.recruit(s, { quality: 1.05 });
            return { text: name ? `His name is ${name}. He shares his trail mix and tells terrible jokes the whole way. Everyone cheers up.` : 'The car is already full. He hands you a bag of trail mix and wishes you luck.', effects: { morale: 1, food: 3 }, tone: 'good' };
          }
          return { text: 'He talks non-stop for twenty minutes about his ex-roommate\'s pyramid scheme. The party quietly loses the will to live.', effects: { morale: -1 }, tone: 'bad' };
        },
      },
      { label: 'Slow down just enough to high-five him', tag: 'Fun', resolve: (s, ctx) => ({ text: 'The high-five echoes across the empty highway. It is, genuinely, the highlight of everyone\'s week.', effects: { morale: 1 }, tone: 'good' }) },
      { label: 'Keep driving', tag: 'Safe', resolve: () => ({ text: 'In the mirror he keeps waving until he is a tiny orange dot. You feel a little bad. Mostly you feel hungry.', tone: 'neutral' }) },
    ],
  }),
  ev({
    id: 'roadblock', title: 'Toll Booth of Thieves', icon: '🚧', tone: 'danger',
    text: () => 'A pickup truck blocks the road. Three men with crowbars and matching mullets step out. "Road maintenance fee," says the one with the mustache. "It\'s ten food. Or your hubcaps."',
    choices: [
      {
        label: 'Meet them in the middle of the road', tag: 'Strength', hint: 'Strength 5+',
        resolve: (s, ctx) => {
          if (ctx.check(s, 'strength', 5)) return { text: 'Your strongest survivor cracks their knuckles. The mullets reconsider their fee schedule and drive away, leaving a cooler behind.', effects: { food: 5, money: 10 }, tone: 'good' };
          return { text: 'It goes badly. Fists fly, then crowbars. The bandits peel out with some of your supplies and everyone is a bit bruised.', effects: { food: -3, hurt: 1, morale: -1 }, tone: 'bad' };
        },
      },
      {
        label: 'Outsmart them', tag: 'Wits', hint: 'Wits 4+',
        resolve: (s, ctx) => {
          if (ctx.check(s, 'wits', 4)) return { text: 'You point frantically at the horizon and yell "HORDE!" In the confusion you take their unattended cooler and go.', effects: { food: 4, morale: 1 }, tone: 'good' };
          return { text: 'They do not fall for it. You pay the toll in snacks and dignity.', effects: { food: -3 }, tone: 'bad' };
        },
      },
      { label: 'Pay the toll in food', tag: 'Trade', resolve: () => ({ text: 'Ten food units disappear into a truck bed. The mustache guy gives a little salute. Honest banditry, at least.', effects: { food: -5 }, tone: 'neutral' }) },
      {
        label: 'Ram the truck', tag: 'Reckless',
        resolve: (s) => ({ text: 'Metal meets metal. You burst through in a shower of sparks, but the car took a beating.', effects: { carDamage: 14, morale: 1 }, tone: 'bad' }),
      },
    ],
  }),
  ev({
    id: 'injured', title: 'The Best Driver in Florida', icon: '🩸', tone: 'mystery',
    text: () => 'A woman with a bandaged leg sits against a mile marker. Beside her is a photograph of a very fast sports car. "I can drive anything," she says. "I just need a little fix-me-up."',
    choices: [
      {
        label: 'Patch her up and recruit her', tag: 'Medical', hint: 'Needs 1 Medkit · Medical 3+',
        disabled: (s) => (s.supplies.med < 1 ? 'Needs a medkit' : null),
        resolve: (s, ctx) => {
          if (ctx.check(s, 'medical', 3)) {
            const name = ctx.recruit(s, { quality: 1.1, skill: 'mechanical' });
            return { text: name ? `You bandage her leg. ${name} takes the wheel for a while and shaves hours off the trip.` : 'She is patched up. The car is full, so she gives you gas money and a wave.', effects: { med: -1, gas: 8, carFix: 8 }, tone: 'good' };
          }
          return { text: 'The bandaging is... creative. She leaves in a huff, but tips you a jerrycan for the effort.', effects: { med: -1, gas: 8 }, tone: 'neutral' };
        },
      },
      {
        label: 'Ask her to hotwire a better ride', tag: 'Mechanical', hint: 'Mechanical 4+',
        resolve: (s, ctx) => {
          if (ctx.check(s, 'mechanical', 4)) return { text: 'She limps to a nearby parking lot and returns with the keys to a car. Your trunk now has a spare part in it, somehow.', effects: { parts: 1, carFix: 10 }, tone: 'good' };
          return { text: 'She says she is a driver, not a mechanic. Fair enough.', tone: 'neutral' };
        },
      },
      { label: 'Give her some food and move on', tag: 'Kind', resolve: () => ({ text: 'She blesses your car and tells you to watch out for the moose. You feel warm inside.', effects: { food: -2, morale: 1 }, tone: 'good' }) },
      { label: 'Take her photograph and drive off', tag: 'Rude', resolve: () => ({ text: 'You now own a photograph of a sports car. The party is not impressed.', effects: { morale: -1 }, tone: 'bad' }) },
    ],
  }),
  ev({
    id: 'dog', title: 'A Very Good Boy', icon: '🐕', tone: 'comedy',
    text: () => 'A scruffy dog trots out of the tall grass carrying an entire loaf of bread in its mouth. It sits down in front of your car and waits, tail thumping.',
    choices: [
      {
        label: 'Offer it some food and make a friend', tag: 'Food', hint: 'Costs 2 food',
        disabled: (s) => (s.supplies.food < 2 ? 'Needs 2 food' : null),
        resolve: (s, ctx) => {
          const name = ctx.dog(s);
          return name
            ? { text: `The dog inhales the food, burps, and climbs into the car. The party names him ${name}. He is a very good boy.`, effects: { food: -2, morale: 1 }, tone: 'good' }
            : { text: 'The dog enjoys the food and trots off with its loaf. A fair trade.', effects: { food: -2, morale: 1 }, tone: 'good' };
        },
      },
      {
        label: 'Take the bread while it is distracted', tag: 'Rude',
        resolve: () => ({ text: 'You grab the loaf. The dog stares at you with the cold, ancient disappointment of a betrayed god.', effects: { food: 3, morale: -1 }, tone: 'neutral' }),
      },
      { label: 'Let sleeping dogs lie', tag: 'Safe', resolve: () => ({ text: 'The dog finishes its loaf and wanders off. A clean, bread-based interaction.', tone: 'neutral' }) },
    ],
  }),
  ev({
    id: 'herd', title: 'Herd Crossing', icon: '🧟‍♂️', tone: 'danger',
    text: () => 'The road ahead is a wall of shambling bodies. A few hundred, maybe. They have not noticed you yet, mostly because they are facing the other way.',
    choices: [
      {
        label: 'Thread the needle', tag: 'Fitness', hint: 'Fitness 4+',
        resolve: (s, ctx) => {
          if (ctx.check(s, 'fitness', 4)) return { text: 'Your driver finds a gap and glides through at speed. A few zombies bounce off the hood. Nobody talks for a minute.', effects: { carDamage: 3, morale: 1 }, tone: 'good' };
          return { text: 'A zombie goes through the windshield. Well, through the windshield wiper area. It is messy and the car is dented.', effects: { carDamage: 12, hurt: 1 }, tone: 'bad' };
        },
      },
      { label: 'Honk and wait it out', tag: 'Slow', resolve: () => ({ text: 'You honk. They turn. You wait four hours. Everyone eats a meal they did not earn, but nobody gets bitten.', effects: { food: -3, morale: -1 }, tone: 'neutral' }) },
      { label: 'Lean on the horn and floor it', tag: 'Chaos', resolve: () => ({ text: 'You plow through like a bowling ball through a very disgusting set of pins. The car is dented, but the party has never been more awake.', effects: { carDamage: 16, morale: 2, gas: -4 }, tone: 'bad' }) },
    ],
  }),
  ev({
    id: 'cult', title: 'The Order of the Gentle Apocalypse', icon: '🕯️', tone: 'comedy',
    text: () => 'A group in matching beige robes waves you down. Their leader smiles and offers you a pamphlet titled "Zombies: A Metaphor". They would love you to join their potluck.',
    choices: [
      {
        label: 'Attend the potluck', tag: 'Food', hint: 'Costs 1 food',
        resolve: () => ({ text: 'The casserole is surprisingly good and nobody mentions the apocalypse once. You feel spiritually refreshed and slightly gassy.', effects: { food: -1, morale: 2 }, tone: 'good' }),
      },
      {
        label: 'Trade with them', tag: 'Attitude', hint: 'Attitude 4+',
        resolve: (s, ctx) => {
          if (ctx.check(s, 'attitude', 4)) return { text: 'You charm them out of a medkit and some gas. They invite you to the next potluck. You do not commit.', effects: { med: 1, gas: 10 }, tone: 'good' };
          return { text: 'They try to convert you for an hour. You leave with a pamphlet and a headache.', effects: { morale: -1 }, tone: 'bad' };
        },
      },
      { label: 'Hit them with the sermon of the open road', tag: 'Berserk', hint: 'Berserk trait', show: (s) => ctxHasTrait(s, 'berserk'), resolve: () => ({ text: 'You scream about the coming highway. They nod thoughtfully. One of them presses a medkit into your hands to make you go away.', effects: { med: 1, morale: 1 }, tone: 'good' }) },
      { label: 'Politely decline', tag: 'Safe', resolve: () => ({ text: 'You take the pamphlet. It is mostly ads for a juice cleanse.', tone: 'neutral' }) },
    ],
  }),
  ev({
    id: 'bandit_toll', title: 'The Polite Extortionists', icon: '🪙', tone: 'danger',
    text: () => 'Two teenagers with a rusty shotgun and a lot of confidence have set up a "charity car wash" on the bridge. The charity is them. The wash is not a wash.',
    choices: [
      {
        label: 'Intimidate them', tag: 'Strength', hint: 'Strength 4+',
        resolve: (s, ctx) => {
          if (ctx.check(s, 'strength', 4)) return { text: 'Your survivor steps out and cracks their neck. The teenagers suddenly remember somewhere else they need to be. Their donation jar stays.', effects: { money: 18 }, tone: 'good' };
          return { text: 'They call your bluff and take your wallet. The shotgun was not loaded, but the humiliation was.', effects: { money: -10, morale: -1 }, tone: 'bad' };
        },
      },
      {
        label: 'Out-negotiate them', tag: 'Attitude', hint: 'Attitude 5+',
        resolve: (s, ctx) => {
          if (ctx.check(s, 'attitude', 5)) return { text: 'You explain that you are a scout for a massive convoy with a working ice cream truck. They pay YOU for safe passage.', effects: { money: 12, food: 2 }, tone: 'good' };
          return { text: 'They charge you extra for "talking fees".', effects: { money: -8 }, tone: 'bad' };
        },
      },
      { label: 'Pay them to go away', tag: 'Trade', resolve: () => ({ text: 'They take your money with tremendous professionalism and wave you through.', effects: { money: -6 }, tone: 'neutral' }) },
      { label: 'Drive straight through the car wash', tag: 'Reckless', resolve: () => ({ text: 'Soap everywhere. The windshield is a bubble bath. You sideswipe a streetlight and keep going.', effects: { carDamage: 8, morale: 1 }, tone: 'bad' }) },
    ],
  }),
  ev({
    id: 'engine', title: 'The Engine Is Making a Noise', icon: '🔧', tone: 'comedy',
    text: () => '"It\'s a clicking," someone says. "No, it\'s a clonking," says someone else. "It has always been a clonking," says the car, through vibrations.',
    choices: [
      {
        label: 'Open the hood and fix it', tag: 'Mechanical', hint: 'Mechanical 3+',
        resolve: (s, ctx) => {
          if (ctx.check(s, 'mechanical', 3)) return { text: 'A hose is loose and a squirrel had moved into the air filter. The squirrel is relocated. The car purrs like a kitten with a mortgage.', effects: { carFix: 14, gas: 4, morale: 1 }, tone: 'good' };
          return { text: 'You tighten everything you can reach. Something else pops loose. The car now clicks AND clonks.', effects: { carDamage: 6 }, tone: 'bad' };
        },
      },
      { label: 'Turn the radio up', tag: 'Composure', resolve: () => ({ text: 'If you cannot hear the clonk, does the clonk exist? The party sings along to static for an hour.', effects: { morale: 1 }, tone: 'good' }) },
      { label: 'Add a spare part and pray', tag: 'Parts', hint: 'Needs 1 spare part', disabled: (s) => (s.supplies.parts < 1 ? 'Needs a spare part' : null), resolve: () => ({ text: 'You replace a mystery component with a different mystery component. It works. Do not ask why.', effects: { parts: -1, carFix: 18 }, tone: 'good' }) },
    ],
  }),
  ev({
    id: 'radio', title: 'Radio Free Canada', icon: '📻', tone: 'comedy',
    text: () => 'The radio crackles to life: "...repeat, the border is open for nice people with snacks. Maple syrup rations guaranteed for the first...zzzzzt... and that was the weather."',
    choices: [
      { label: 'Believe the broadcast', tag: 'Hope', resolve: () => ({ text: 'Snacks for the border! Everyone starts planning what they will do in Canada. The morale boost is immediate.', effects: { morale: 2 }, tone: 'good' }) },
      { label: 'Analyze the broadcast', tag: 'Wits', hint: 'Wits 4+', resolve: (s, ctx) => (ctx.check(s, 'wits', 4) ? { text: 'You realize it is a recording loop designed to lure survivors east. Also, it tells you where a supply cache is hidden near the transmitter.', effects: { food: 4, gas: 8, morale: 1 }, tone: 'good' } : { text: 'It sounds like a trap. It is probably fine. You spend the next hour arguing about it.', effects: { morale: -1 }, tone: 'neutral' }) },
      { label: 'Change the station to a music channel', tag: 'Fun', resolve: () => ({ text: 'Celine Dion? No. Nickelback? Somehow no. It is a smooth jazz station. The party nods along, deeply content.', effects: { morale: 1 }, tone: 'good' }) },
    ],
  }),
  ev({
    id: 'moose', title: 'The Great Canadian Moose', icon: '🫎', tone: 'comedy',
    text: () => 'A moose the size of a small barn is standing in the middle of the highway. It looks at you with the calm authority of a creature that has never been wrong.',
    choices: [
      {
        label: 'Honk politely', tag: 'Attitude', hint: 'Attitude 4+',
        resolve: (s, ctx) => {
          if (ctx.check(s, 'attitude', 4)) return { text: 'The moose nods, slowly, and steps aside. Respect has been established. It even nudges a dropped crate toward you.', effects: { food: 3, morale: 1 }, tone: 'good' };
          return { text: 'The moose does not move. You wait. Eventually it wanders off after eating some road signs. You are late, hungry, and humbled.', effects: { food: -2, morale: -1 }, tone: 'neutral' };
        },
      },
      { label: 'Offer it a snack', tag: 'Food', hint: 'Costs 2 food', disabled: (s) => (s.supplies.food < 2 ? 'Needs 2 food' : null), resolve: () => ({ text: 'The moose accepts your offering with regal indifference and lets you pass. In Canada, this counts as a binding agreement.', effects: { food: -2, morale: 1 }, tone: 'good' }) },
      { label: 'Try to shoo it away', tag: 'Reckless', resolve: () => ({ text: 'You shoo. It does not shoo. The car does a somersault in its soul and loses its side mirror. The moose remains undefeated.', effects: { carDamage: 12, morale: -1 }, tone: 'bad' }) },
    ],
  }),
  ev({
    id: 'bunker', title: 'Door in the Hill', icon: '🚪', tone: 'mystery',
    text: () => 'A rusty blast door is set into the hillside, propped open with a hockey stick. The sign reads "GOVERNMENT SURPLUS — KEEP OUT — FREE STUFF".',
    choices: [
      {
        label: 'Investigate carefully', tag: 'Wits', hint: 'Wits 4+',
        resolve: (s, ctx) => {
          if (ctx.check(s, 'wits', 4)) return { text: 'You spot a tripwire, step over it, and loot an untouched stockpile of canned food and ammo. The hockey stick is also yours now, spiritually.', effects: { food: 6, ammoPistol: 4, med: 1 }, tone: 'good' };
          return { text: 'You trip the wire. A smoke grenade goes off. In the confusion you grab expired crackers and a first-aid kit.', effects: { food: 2, med: 1, morale: -1 }, tone: 'neutral' };
        },
      },
      {
        label: 'Send in the mechanically inclined', tag: 'Mechanical', hint: 'Mechanical 4+',
        resolve: (s, ctx) => {
          if (ctx.check(s, 'mechanical', 4)) return { text: 'The generator still works. The lights come on, the vending machines hum, and nobody has to fight anything for a warm soda.', effects: { food: 4, gas: 10, parts: 1, morale: 1 }, tone: 'good' };
          return { text: 'They open a panel and get covered in dust and a family of spiders. A can of beans falls on someone\'s head.', effects: { food: 2, hurt: 1 }, tone: 'neutral' };
        },
      },
      { label: 'Nope. Keep driving.', tag: 'Safe', resolve: () => ({ text: 'Some doors are meant to stay propped open with hockey sticks. You leave it exactly as you found it.', tone: 'neutral' }) },
    ],
  }),
  ev({
    id: 'cosplayer', title: 'Warrior of the Wasteland', icon: '🗡️', tone: 'comedy',
    text: () => 'A person in a full foam knight costume stands dramatically on a hill. "Halt, travellers! I am Sir Clanks-a-Lot, and I require snacks to continue my quest!"',
    choices: [
      {
        label: 'Recruit Sir Clanks-a-Lot', tag: 'Recruit', hint: 'Costs 2 food',
        disabled: (s) => (s.supplies.food < 2 ? 'Needs 2 food' : null),
        resolve: (s, ctx) => {
          const name = ctx.recruit(s, { quality: 1.0, look: { skin: '#e0a77c', hairColor: '#6e655d', shirtColor: '#9aa3ad', pantsColor: '#5b6770', hairStyle: 'cap', accessory: 'headband' }, weapon: 'machete', rename: 'Sir Clanks-a-Lot' });
          return name
            ? { text: 'The knight removes the helmet. Beneath it is a very enthusiastic person holding a machete. They join the party, still talking in Olde English.', effects: { food: -2, morale: 1 }, tone: 'good' }
            : { text: 'The knight accepts your tribute and blesses your car with a foam sword.', effects: { food: -2, morale: 1 }, tone: 'good' };
        },
      },
      { label: 'Ask them to join the quest for Canada', tag: 'Attitude', hint: 'Attitude 4+', resolve: (s, ctx) => (ctx.check(s, 'attitude', 4) ? { text: 'They hand you a "royal decree" (a napkin) that convinces the next trader you meet. Also, they know where a cache is buried.', effects: { food: 4, money: 10, morale: 1 }, tone: 'good' } : { text: 'Sir Clanks-a-Lot declares you unworthy and challenges you to a duel with pool noodles. You lose.', effects: { morale: -1 }, tone: 'bad' }) },
      { label: 'Wave and keep driving', tag: 'Safe', resolve: () => ({ text: 'Sir Clanks-a-Lot salutes solemnly as you pass. You feel a little like royalty.', effects: { morale: 1 }, tone: 'good' }) },
    ],
  }),
  ev({
    id: 'trader_road', title: 'The Station Wagon Merchant', icon: '⚖️', tone: 'trade',
    text: () => 'A station wagon overflowing with hubcaps and garden gnomes idles on the shoulder. Its owner, a man in a bucket hat, offers to trade "at extremely reasonable prices, for the end of the world".',
    choices: [
      { label: 'Trade 6 food for a medkit and pistol ammo', tag: 'Trade', hint: 'Needs 6 food', disabled: (s) => (s.supplies.food < 6 ? 'Needs 6 food' : null), resolve: () => ({ text: 'He wraps the medkit in a garden gnome pamphlet. "Keep the gnome," he says. You do not keep the gnome.', effects: { food: -6, med: 1, ammoPistol: 6 }, tone: 'good' }) },
      { label: 'Trade 20 money for a jerrycan of gas', tag: 'Trade', hint: 'Needs 20 money', disabled: (s) => (s.supplies.money < 20 ? 'Needs 20 money' : null), resolve: () => ({ text: 'The gas smells mostly like gas. That is the best you can hope for these days.', effects: { money: -20, gas: 18 }, tone: 'good' }) },
      { label: 'Trade 10 money for a mystery weapon', tag: 'Gamble', hint: 'Needs 10 money', disabled: (s) => (s.supplies.money < 10 ? 'Needs 10 money' : null), resolve: (s, ctx) => { const w = ctx.addWeapon(s, 1, 3); return { text: `He rummages around and hands over a ${w}. "No refunds," he says cheerfully.`, effects: { money: -10 }, tone: 'good' }; } },
      { label: 'Decline politely', tag: 'Safe', resolve: () => ({ text: 'He gives you a free garden gnome. You leave it on the shoulder. It watches you go.', effects: { morale: 1 }, tone: 'good' }) },
    ],
  }),
  ev({
    id: 'storm', title: 'Freak Snowstorm', icon: '🌨️', tone: 'danger',
    text: () => 'The sky turns the colour of a dirty dishwasher and the temperature drops twenty degrees in a minute. Snow in this season is not normal. Nothing about this trip is normal.',
    choices: [
      {
        label: 'Push through carefully', tag: 'Composure', hint: 'Composure 4+',
        resolve: (s, ctx) => {
          if (ctx.check(s, 'composure', 4)) return { text: 'Your driver keeps a cool head and eases through the whiteout. You even spot a supply crate someone abandoned in the ditch.', effects: { food: 3, gas: 4, morale: 1 }, tone: 'good' };
          return { text: 'The car slides into a snowbank. Everyone has to push. It takes hours and everyone is soaked and grumpy.', effects: { carDamage: 8, morale: -1, food: -2 }, tone: 'bad' };
        },
      },
      { label: 'Pull over and wait it out', tag: 'Rest', resolve: () => ({ text: 'You share blankets, tell stories, and eat a meal while the storm passes. Honestly? Not the worst afternoon.', effects: { food: -3, morale: 1, heal: 1 }, tone: 'good' }) },
      { label: 'Turn on the heater and blast the radio', tag: 'Fun', resolve: () => ({ text: 'The heater works! You sing along to Canadian folk music for an hour. The storm passes. Everyone feels Canadian already.', effects: { morale: 1, gas: -3 }, tone: 'good' }) },
    ],
  }),
  ev({
    id: 'argument', title: 'Backseat Politics', icon: '🗯️', tone: 'comedy',
    text: (s) => `${ctxPick(s)} wants to listen to a podcast about mushrooms. ${ctxPickOther(s)} wants to play "I Spy" with road signs. Voices are rising. Someone has been holding the map upside down for two states.`,
    choices: [
      {
        label: 'Talk them down', tag: 'Attitude', hint: 'Attitude 4+',
        resolve: (s, ctx) => (ctx.check(s, 'attitude', 4) ? { text: 'You broker a peace deal: mushroom podcast during the day, I Spy after dark. Everyone gets a turn. Democracy survives the apocalypse.', effects: { morale: 1 }, tone: 'good' } : { text: 'Both of them turn on you. You spend the next hour being lectured about fungi and also road signs.', effects: { morale: -1 }, tone: 'bad' }),
      },
      { label: 'Settle it with rock-paper-scissors', tag: 'Fair', resolve: () => ({ text: 'Rock beats scissors. Scissors beats paper. Paper is eaten by the dog if there is one, or blown out the window if not. It is a whole thing.', effects: { morale: 1 }, tone: 'good' }) },
      { label: 'Turn up the radio and ignore it', tag: 'Composure', hint: 'Composure 5+', resolve: (s, ctx) => (ctx.check(s, 'composure', 5) ? { text: 'Your calm is so profound that everyone falls quiet out of sheer embarrassment. Someone apologizes. Someone else shares jerky.', effects: { morale: 1 }, tone: 'good' } : { text: 'The argument escalates into a full debate about the merits of turning up the radio. Nobody wins.', effects: { morale: -1 }, tone: 'bad' }) },
    ],
  }),
  ev({
    id: 'juice', title: 'Suspicious Energy Drink Truck', icon: '⚡', tone: 'comedy',
    text: () => 'A delivery truck is tipped on its side, spilling pallets of "ZOOM! Energy — Now With 40% More Legal Ingredients!" The driver is long gone. The cans are still cold. Somehow.',
    choices: [
      { label: 'Take as many as you can carry', tag: 'Food', resolve: () => ({ text: 'You load up on ZOOM! Everyone is jittery, talking fast, and inexplicably optimistic. The next few hours fly by.', effects: { food: 5, morale: 2 }, tone: 'good' }) },
      { label: 'Let the party try a can each', tag: 'Chaos', resolve: () => ({ text: 'Your hands are shaking. The walls are humming. Everyone sprints for a while, for no reason, and then takes a nap.', effects: { morale: 2, heal: 1 }, tone: 'good' }) },
      { label: 'Loot the truck manifest for cash', tag: 'Wits', hint: 'Wits 3+', resolve: (s, ctx) => (ctx.check(s, 'wits', 3) ? { text: 'Inside the cab you find the deposit bag, a medkit, and a note that says "DO NOT DRINK THE BLUE ONES".', effects: { money: 22, med: 1 }, tone: 'good' } : { text: 'You drink a blue one. Time stops for nine minutes. You are fine. You are pretty sure you are fine.', effects: { food: 2, morale: 1 }, tone: 'neutral' }) },
    ],
  }),
  ev({
    id: 'schoolbus', title: 'The Short Bus', icon: '🚌', tone: 'mystery',
    text: () => 'A yellow school bus blocks one lane. Its door is open. From inside comes a single, hopeful "braaaains?" No. Wait. It is a radio. "...any survivors near Route 9, we have fuel and need mechanical help..."',
    choices: [
      {
        label: 'Offer mechanical help', tag: 'Mechanical', hint: 'Mechanical 4+',
        resolve: (s, ctx) => {
          if (ctx.check(s, 'mechanical', 4)) return { text: 'You fix their fuel pump in twenty minutes. In exchange they top off your tank and toss in a box of snack cakes and a spare tire.', effects: { gas: 16, food: 4, parts: 1, morale: 1 }, tone: 'good' };
          return { text: 'You poke around under the hood and achieve nothing but grease stains. They give you a granola bar for effort.', effects: { food: 1 }, tone: 'neutral' };
        },
      },
      {
        label: 'Ask them to join the convoy', tag: 'Attitude', hint: 'Attitude 4+',
        resolve: (s, ctx) => {
          if (ctx.check(s, 'attitude', 4)) { const name = ctx.recruit(s, { quality: 1.0 }); return { text: name ? `A cheerful former bus driver named ${name} joins your party. They brought snacks and an encyclopedic knowledge of back roads.` : 'They are flattered but must stay with their bus. They send you off with a wave and some gas.', effects: { gas: 8, morale: 1 }, tone: 'good' }; }
          return { text: 'They thank you for stopping and quickly roll up the window.', tone: 'neutral' };
        },
      },
      { label: 'Keep moving', tag: 'Safe', resolve: () => ({ text: 'You leave the bus and its hopeful radio behind. The signal fades after a mile.', tone: 'neutral' }) },
    ],
  }),
  ev({
    id: 'lottery', title: 'Scratch Ticket Windfall', icon: '🎟️', tone: 'comedy',
    text: () => 'A gas station dumpster is full of untouched scratch tickets. The apocalypse apparently interrupted someone\'s very specific hobby.',
    choices: [
      { label: 'Scratch them all', tag: 'Luck', resolve: (s, ctx) => (ctx.roll(s, 'wits', 3) ? { text: 'You win! Well, you match three maple leaves, which the back of the ticket says is worth "one free hug and $25 in Canadian Tire money". You also find a $20 bill stuck to one.', effects: { money: 30, morale: 1 }, tone: 'good' } : { text: 'You scratch for an hour. You win nothing. Your thumbs hurt. The party stares at you in silence.', effects: { morale: -1 }, tone: 'bad' }) },
      { label: 'Use them as kindling', tag: 'Practical', resolve: () => ({ text: 'They burn nicely. Someone warms up a can of soup. It is a small, cozy moment in a large, uncaring world.', effects: { food: 2, morale: 1 }, tone: 'good' }) },
      { label: 'Keep one for luck', tag: 'Hope', resolve: () => ({ text: 'You tuck an unscratched ticket into your pocket. Possibility is a kind of food.', effects: { morale: 1 }, tone: 'good' }) },
    ],
  }),
  ev({
    id: 'alien', title: 'The Lights Ahead', icon: '🛸', tone: 'mystery',
    text: () => 'Strange green lights hover over the road. A calm voice speaks directly into everyone\'s teeth: "GREETINGS, ROAD TRAVELLERS. WE HAVE BEEN TRYING TO REACH YOU ABOUT YOUR CAR\'S EXTENDED WARRANTY."',
    choices: [
      {
        label: 'Hear them out', tag: 'Wits', hint: 'Wits 5+',
        resolve: (s, ctx) => {
          if (ctx.check(s, 'wits', 5)) return { text: 'You point out the fine print. The aliens confer, apologize, and beam down an "apology basket" of fruit, gas, and a medkit before leaving.', effects: { food: 6, gas: 12, med: 1, morale: 2 }, tone: 'good' };
          return { text: 'You sign something. You black out. You wake up three hours later with a lighter wallet, a full tank, and a strange certainty that you now owe someone named Gary.', effects: { money: -10, gas: 10, morale: -1 }, tone: 'neutral' };
        },
      },
      { label: 'Pretend to be interested and steal their snacks', tag: 'Bandit', hint: 'Bandit trait', show: (s) => ctxHasTrait(s, 'bandit'), resolve: () => ({ text: 'While the alien dims the lights for a slideshow, you raid the snack console. You escape with glowing trail mix. It is delicious and possibly radioactive.', effects: { food: 8, morale: 1 }, tone: 'good' }) },
      { label: 'Close your eyes and drive', tag: 'Composure', hint: 'Composure 5+', resolve: (s, ctx) => (ctx.check(s, 'composure', 5) ? { text: 'You keep your eyes on the road. The lights get bored and buzz off toward a cow. Everyone agrees never to discuss this again.', effects: { morale: 1 }, tone: 'good' } : { text: 'You look directly into the light. It is very bright. Your eyes hurt for an hour and you feel vaguely calendar-invited.', effects: { morale: -1 }, tone: 'bad' }) },
    ],
  }),
  ev({
    id: 'permits', title: 'The Permit Office', icon: '📋', tone: 'comedy',
    text: () => 'A hastily assembled border pre-check booth stands by the road. A sign reads "CANADA: PLEASE HAVE YOUR ZOMBIE-FREE PAPERWORK READY". A very tired clerk waves you down.',
    choices: [
      { label: 'Wait in the queue', tag: 'Slow', resolve: () => ({ text: 'You wait. A sign flips to "BACK IN 20 MINUTES" and stays that way for two hours. Someone in the party eats an emergency lunch.', effects: { food: -3, morale: -1 }, tone: 'bad' }) },
      { label: 'Schmooze the clerk', tag: 'Attitude', hint: 'Attitude 5+', resolve: (s, ctx) => (ctx.check(s, 'attitude', 5) ? { text: 'The clerk stamps your forehead "PROVISIONALLY UNZOMBIFIED" and slips you a gas voucher and a granola bar. "Don\'t tell the others," they whisper.', effects: { gas: 12, food: 3, morale: 1 }, tone: 'good' } : { text: 'The clerk sighs and hands you Form Z-44B. It asks for your blood type, favourite pancake topping, and the date of your last morality check. You fill out most of it.', effects: { morale: -1 }, tone: 'neutral' }) },
      { label: 'Point out the office is just a shed with a fax machine', tag: 'Wits', hint: 'Wits 4+', resolve: (s, ctx) => (ctx.check(s, 'wits', 4) ? { text: 'The clerk bursts into tears and admits they have no idea what they are doing. They give you the office supply budget in cash and wish you luck.', effects: { money: 20, morale: 1 }, tone: 'good' } : { text: 'The clerk asks you to leave, very slowly and formally.', effects: { morale: -1 }, tone: 'bad' }) },
    ],
  }),
  ev({
    id: 'shrine', title: 'Roadside Shrine to a Hockey Player', icon: '🏒', tone: 'comedy',
    text: () => 'A roadside shrine is decorated with hockey sticks, pucks, and a faded poster of a mustachioed legend. A sign reads "HE SCORED FOR US. LEAVE AN OFFERING."',
    choices: [
      { label: 'Leave 5 food as an offering', tag: 'Faith', hint: 'Needs 5 food', disabled: (s) => (s.supplies.food < 5 ? 'Needs 5 food' : null), resolve: () => ({ text: 'The wind picks up. A loose brick in the shrine reveals a tin box with a medkit, ammo, and a coupon for discounted gas. The legend provides.', effects: { food: -5, med: 1, ammoPistol: 4, gas: 10, morale: 2 }, tone: 'good' }) },
      { label: 'Pay your respects and take a puck', tag: 'Fun', resolve: () => ({ text: 'You take a puck and promise to score one for the road. Everyone cheers. It is a weird, wonderful moment.', effects: { morale: 1 }, tone: 'good' }) },
      { label: 'Take the offerings', tag: 'Rude', resolve: () => ({ text: 'You grab some canned goods from the shrine. Somewhere, a puck falls off a shelf. You feel a chill.', effects: { food: 3, morale: -1 }, tone: 'neutral' }) },
    ],
  }),
];

// helpers used inside ROAD_EVENTS
function ctxHasTrait(state, traitId) {
  return state.party.some(c => c.alive && c.trait === traitId);
}
function ctxPick(state) {
  const alive = state.party.filter(c => c.alive);
  if (!alive.length) return 'Someone';
  return alive[Math.floor((state.rngState || 7) % alive.length) % alive.length]?.name || 'Someone';
}
function ctxPickOther(state) {
  const alive = state.party.filter(c => c.alive);
  if (alive.length < 2) return 'Somebody Else';
  const used = ctxPick(state);
  const other = alive.filter(c => c.name !== used);
  return other[Math.floor(((state.rngState || 7) * 3) % Math.max(1, other.length)) % Math.max(1, other.length)]?.name || 'Somebody Else';
}

// --------------------------------------------------------------- BANTER ----
export const BANTER = {
  drive: [
    'Canada cannot be worse than Florida. Statistically. Probably.',
    'I once ate a whole poutine on a dare. I am ready for anything.',
    'Does anyone else think the trees are looking at us?',
    'If we see a Tim Hortons, we stop. That is not a discussion.',
    'The road trip playlist is just the engine now.',
    'I miss traffic jams. Actual traffic jams. With cars.',
    'Remind me why we did not just move to a nicer part of Florida?',
    'My feet are asleep. My soul is also asleep.',
    'If you see a moose, do not honk. Or do honk. I forget.',
    'I have decided to survive purely out of spite. It is working so far.',
    'Zombies cannot drive stick. That is my entire survival strategy.',
    'Who keeps leaving half-eaten sandwiches in the glove compartment?',
    'I bet Canada has universal healthcare for, like, regular injuries too.',
    'Look, all I am saying is that the apocalypse would be nicer with a sunroof.',
    'I can smell maple syrup. Or burning radiator fluid. One of those.',
  ],
  lowFood: [
    'I am so hungry I could eat a turnip. I hate turnips.',
    'Who had the last granola bar? Own up or I will investigate.',
    'If we run out of food, who here is the most marbled?',
    'I dreamed about a sandwich last night. It had feelings. I ate it anyway.',
  ],
  lowMorale: [
    'Everything is terrible and the radio only plays static.',
    'I am not saying we should turn back. I am saying we should have turned back.',
    'If one more person says "at least we have each other" I will scream.',
    'We are all going to die in a minivan and my socks are wet.',
  ],
  highMorale: [
    'You know what? We might actually make it.',
    'When we get to Canada, first round of hot chocolate is on me.',
    'I feel unstoppable! Or maybe that is the gas fumes.',
    'Banter is at an all-time high. Morale is technically a resource.',
  ],
  combat: [
    'Hold the line! Or a circle. A line is fine too.',
    'Swing first, apologize never!',
    'They are coming from everywhere! Everywhere is so much!',
    'I did not sign up for cardio!',
    'Aim for the head! Wait, we have been doing that. Aim for the everything!',
  ],
  driveHit: ['Oops.', 'That one had a hat.', 'Bump!', 'They were already having a bad day.', 'I felt that in my teeth.'],
  walk: [
    'Walking is character-building. I am becoming a very strong character.',
    'My calves are going to be legendary.',
    'If we find a working car, I call not-pushing.',
  ],
};

export const ENDINGS = {
  victory: [
    'The gate screeches open. Maple leaves drift across the road. A Mountie — somehow, still on duty — waves you through.',
    'A friendly border guard hands everyone a warm beaver tail and a tiny Canadian flag. "Welcome home, eh."',
    'You made it. There is a Tim Hortons sign glowing in the distance. Behind you, the horde stops at the line, confused by the politeness.',
  ],
  death: [
    'The party falls silent. Somewhere, a loon cries. The road goes on without you.',
    'And so the road trip ends, not with a maple leaf, but with a groan and a thud.',
    'Canada remains a rumour. Your survivors become a cautionary tale told at campfires.',
  ],
};

export function randomLook(rng) {
  const R = (arr) => arr[Math.floor(rng() * arr.length) % arr.length];
  return {
    skin: R(LOOKS.skins), hairColor: R(LOOKS.hairColors), shirtColor: R(LOOKS.shirtColors),
    pantsColor: R(LOOKS.pantsColors), hairStyle: R(LOOKS.hairStyles.slice(0, 7)), accessory: R(LOOKS.accessories),
  };
}

export function randomName(rng) {
  const R = (arr) => arr[Math.floor(rng() * arr.length) % arr.length];
  return `${R(FIRST_NAMES)} ${R(LAST_NAMES)}`;
}

export function allEventsForState(state) {
  return ROAD_EVENTS.filter(e => !(state.seenEvents || []).includes(e.id) && e.choices.some(c => !c.show || c.show(state)));
}
