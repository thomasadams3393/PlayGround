// Hero forge option lists & presets
export const SKIN_TONES = [
  '#f6d7c3', '#eec3a5', '#d9a47c', '#c98a63', '#a96a47',
  '#7d4b2f', '#5b3421', '#3d2418', '#9fd6c2', '#c6b3ff', '#b7c7d9', '#e88f7a',
];

export const SWATCHES = [
  '#e9b84a', '#ff6b35', '#ff335f', '#c81e45', '#8f2dff', '#5127c9',
  '#1677ff', '#28d7ff', '#19e3b1', '#38c96a', '#b6e33a', '#f4ecd8',
  '#8b93a8', '#3a4359', '#141a2b', '#0a0d16', '#ff8fd8', '#8a5a3a',
];

export const HAIR_STYLES = [
  ['bald', 'Bald'], ['buzz', 'Buzz'], ['short', 'Short'], ['swept', 'Swept'],
  ['spiky', 'Spiky'], ['long', 'Long'], ['mohawk', 'Mohawk'], ['topknot', 'Topknot'],
  ['afro', 'Afro'], ['ponytail', 'Ponytail'], ['flame', 'Starfire'],
];

export const FACIAL_HAIR = [
  ['none', 'Clean'], ['stubble', 'Stubble'], ['goatee', 'Goatee'], ['beard', 'Beard'], ['mustache', 'Mustache'],
];

export const MASKS = [
  ['none', 'Unmasked'], ['domino', 'Domino'], ['cowl', 'Cowl'], ['helmet', 'Helmet'],
  ['crown', 'Circlet'], ['skull', 'Deathmask'], ['alien', 'Xeno'],
];

export const EMBLEMS = [
  ['none', 'None'], ['bolt', 'Bolt'], ['star', 'Star'], ['shield', 'Shield'], ['eagle', 'Wings'],
  ['crescent', 'Crescent'], ['atom', 'Atom'], ['flame', 'Flame'], ['diamond', 'Diamond'],
  ['crown', 'Crown'], ['monogram', 'Monogram'],
];

export const PATTERNS = [
  ['solid', 'Solid'], ['hex', 'Hex Weave'], ['carbon', 'Carbon'], ['stripes', 'Chevrons'],
  ['scales', 'Scales'], ['camo', 'Camo'], ['circuits', 'Circuits'],
];

export const FINISHES = [
  ['matte', 'Matte'], ['gloss', 'Gloss'], ['metallic', 'Liquid Metal'], ['carbon', 'Carbon'],
];

export const CAPES = [
  ['none', 'No Cape'], ['short', 'Short'], ['long', 'Long'], ['tattered', 'Tattered'], ['split', 'Split'], ['mantle', 'Mantle'],
];

export const MUTATIONS = [
  ['human', 'Human'], ['crystal', 'Crystal'], ['stone', 'Stone'], ['cosmic', 'Cosmic'],
  ['plant', 'Flora'], ['slime', 'Slime'], ['robotic', 'Android'],
];

export const WINGS = [
  ['none', 'No Wings'], ['feathered', 'Feathered'], ['bat', 'Bat'], ['energy', 'Hardlight'], ['insect', 'Insect'],
];

export const TAILS = [
  ['none', 'No Tail'], ['reptilian', 'Reptile'], ['demon', 'Devil'], ['scorpion', 'Scorpion'],
];

export const HORNS = [
  ['none', 'None'], ['demon', 'Demon'], ['antlers', 'Antlers'], ['crown', 'Crown'], ['unicorn', 'Unicorn'],
];

export const AURAS = [
  ['none', 'None'], ['cosmic', 'Cosmic'], ['fire', 'Ember'], ['electric', 'Voltaic'], ['ice', 'Frost'],
  ['toxic', 'Toxic'], ['holy', 'Radiant'], ['shadow', 'Umbral'], ['rainbow', 'Prismatic'], ['wind', 'Gale'],
];

export const ORIGINS = ['Cosmic', 'Mutant', 'Tech', 'Mystic', 'Alien', 'Experiment', 'Legacy', 'Bio-Engineered', 'Dimensional'];
export const ALIGNMENTS = ['Paragon', 'Vigilante', 'Renegade', 'Cosmic Guardian'];

export const SUIT_THEMES = [
  { name: 'Midnight Gold', primary: '#12234a', secondary: '#e9b84a', accent: '#28d7ff', trim: '#0b0f1b', cape: '#b51f3f', emblem: '#ffd15c' },
  { name: 'Solar Crimson', primary: '#b3152f', secondary: '#ffd15c', accent: '#fff1b8', trim: '#250a10', cape: '#6e0f22', emblem: '#ffe08a' },
  { name: 'Void Violet', primary: '#241341', secondary: '#8f5bff', accent: '#40f0ff', trim: '#080512', cape: '#3a1670', emblem: '#6ff4ff' },
  { name: 'Emerald Guard', primary: '#0c3b2e', secondary: '#d9b44a', accent: '#6dffb0', trim: '#06140f', cape: '#0f5c45', emblem: '#ffe18a' },
  { name: 'Arctic White', primary: '#e8eef7', secondary: '#2d7dff', accent: '#7df4ff', trim: '#16223d', cape: '#2d7dff', emblem: '#2d7dff' },
  { name: 'Obsidian Neon', primary: '#11131c', secondary: '#ff2e88', accent: '#38f2ff', trim: '#05060a', cape: '#ff2e88', emblem: '#38f2ff' },
  { name: 'Copper Storm', primary: '#3a2418', secondary: '#ff8a3c', accent: '#ffe28a', trim: '#150d08', cape: '#c24b16', emblem: '#ffd27a' },
  { name: 'Royal Teal', primary: '#0c3d55', secondary: '#f5efe2', accent: '#ffcf4a', trim: '#061824', cape: '#f5efe2', emblem: '#ffcf4a' },
];

export const DEFAULT_HERO = {
  name: 'APEX',
  alias: 'The Lone Star Sentinel',
  origin: 'Cosmic',
  alignment: 'Paragon',
  skinTone: '#c98a63',
  height: 1.88,
  build: 0.6,
  muscle: 0.72,
  shoulders: 0.66,
  chest: 0.68,
  waist: 0.36,
  arms: 0.7,
  legs: 0.64,
  muscleDef: 0.72,
  headScale: 1.0,
  jaw: 0.58,
  brow: 0.6,
  hair: 'swept',
  hairColor: '#1c1512',
  facialHair: 'none',
  eyeColor: '#42e6ff',
  eyeGlow: 0.85,
  mask: 'domino',
  maskColor: '#0d1426',
  suitPattern: 'hex',
  finish: 'metallic',
  primary: '#12234a',
  secondary: '#e9b84a',
  accent: '#28d7ff',
  trim: '#0b0f1b',
  emblem: 'bolt',
  emblemColor: '#ffd15c',
  emblemGlow: 0.9,
  cape: 'long',
  capeColor: '#b51f3f',
  capeTrim: '#f4c24b',
  pauldrons: true,
  gauntlets: true,
  chestArmor: true,
  belt: true,
  kneePads: true,
  collar: true,
  wings: 'none',
  tail: 'none',
  horns: 'none',
  extraArms: 0,
  antenna: false,
  halo: false,
  mutation: 'human',
  aura: 'cosmic',
  auraColor: '#36e3ff',
  auraIntensity: 0.55,
};

export const HERO_PRESETS = [
  {
    name: 'APEX', alias: 'The Lone Star Sentinel', origin: 'Cosmic', alignment: 'Paragon',
    config: {
      ...DEFAULT_HERO,
    },
    loadout: [
      { powerId: 'kinetic_barrage', stacks: 2, potency: 6 },
      { powerId: 'pyrokinesis', stacks: 3, potency: 7 },
      { powerId: 'flight', stacks: 1, potency: 5 },
      { powerId: 'super_strength', stacks: 2, potency: 6 },
      { powerId: 'telekinesis', stacks: 2, potency: 6 },
      { powerId: 'force_field', stacks: 2, potency: 5 },
    ],
  },
  {
    name: 'EMBER QUEEN', alias: 'Sovereign of the Burning Sky', origin: 'Mutant', alignment: 'Paragon',
    config: {
      ...DEFAULT_HERO,
      name: 'EMBER QUEEN', alias: 'Sovereign of the Burning Sky', origin: 'Mutant', alignment: 'Paragon',
      skinTone: '#e0a078', height: 1.8, build: 0.48, muscle: 0.6, shoulders: 0.5, chest: 0.56, waist: 0.28,
      arms: 0.56, legs: 0.62, muscleDef: 0.62, jaw: 0.36, brow: 0.5,
      hair: 'flame', hairColor: '#ff7a1c', eyeColor: '#ffd15c', eyeGlow: 1.1,
      mask: 'crown', maskColor: '#ffcf4a', suitPattern: 'scales', finish: 'metallic',
      primary: '#7a0f22', secondary: '#ffb21f', accent: '#ffe8a3', trim: '#1c070b',
      emblem: 'flame', emblemColor: '#ffe08a', cape: 'tattered', capeColor: '#3d0712', capeTrim: '#ffb21f',
      pauldrons: true, gauntlets: true, chestArmor: true, kneePads: true, collar: true,
      wings: 'feathered', tail: 'none', horns: 'crown', extraArms: 0, antenna: false, halo: false,
      mutation: 'human', aura: 'fire', auraColor: '#ff7a1c', auraIntensity: 0.8,
    },
    loadout: [
      { powerId: 'pyrokinesis', stacks: 4, potency: 8 },
      { powerId: 'solar_flare', stacks: 3, potency: 7 },
      { powerId: 'flight', stacks: 2, potency: 6 },
      { powerId: 'heat_vision', stacks: 2, potency: 7 },
      { powerId: 'teleportation', stacks: 2, potency: 5 },
      { powerId: 'regeneration', stacks: 2, potency: 6 },
    ],
  },
  {
    name: 'ABYSS', alias: 'He Who Waits Between Stars', origin: 'Dimensional', alignment: 'Vigilante',
    config: {
      ...DEFAULT_HERO,
      name: 'ABYSS', alias: 'He Who Waits Between Stars', origin: 'Dimensional', alignment: 'Vigilante',
      skinTone: '#9b86c9', height: 2.02, build: 0.5, muscle: 0.62, shoulders: 0.72, chest: 0.62, waist: 0.26,
      arms: 0.62, legs: 0.6, muscleDef: 0.58, jaw: 0.75, brow: 0.8,
      hair: 'bald', hairColor: '#2a1d48', facialHair: 'none', eyeColor: '#ff4fd8', eyeGlow: 1.25,
      mask: 'alien', maskColor: '#150b2c', suitPattern: 'circuits', finish: 'gloss',
      primary: '#160d2e', secondary: '#6a35d6', accent: '#ff3fd0', trim: '#06030f',
      emblem: 'atom', emblemColor: '#ff5ad9', cape: 'split', capeColor: '#2b1155', capeTrim: '#40f0ff',
      pauldrons: true, gauntlets: true, chestArmor: false, kneePads: true, collar: true,
      wings: 'energy', tail: 'scorpion', horns: 'antlers', extraArms: 2, antenna: true, halo: false,
      mutation: 'cosmic', aura: 'shadow', auraColor: '#c05cff', auraIntensity: 0.85,
    },
    loadout: [
      { powerId: 'black_hole', stacks: 3, potency: 7 },
      { powerId: 'soul_fire', stacks: 3, potency: 7 },
      { powerId: 'astral_projection', stacks: 2, potency: 6 },
      { powerId: 'teleportation', stacks: 3, potency: 6 },
      { powerId: 'telekinesis', stacks: 2, potency: 6 },
      { powerId: 'time_manipulation', stacks: 2, potency: 5 },
    ],
  },
  {
    name: 'TITAN PRIME', alias: 'The Walking Fortress', origin: 'Tech', alignment: 'Paragon',
    config: {
      ...DEFAULT_HERO,
      name: 'TITAN PRIME', alias: 'The Walking Fortress', origin: 'Tech', alignment: 'Paragon',
      skinTone: '#7d6a5f', height: 2.22, build: 0.95, muscle: 1.0, shoulders: 0.96, chest: 0.98, waist: 0.62,
      arms: 1.0, legs: 0.9, muscleDef: 0.9, jaw: 0.85, brow: 0.85,
      hair: 'bald', hairColor: '#222222', eyeColor: '#ffb347', eyeGlow: 1.2,
      mask: 'helmet', maskColor: '#29323f', suitPattern: 'carbon', finish: 'metallic',
      primary: '#3a4656', secondary: '#ff8a2a', accent: '#ffd15c', trim: '#12161d',
      emblem: 'shield', emblemColor: '#ffb347', cape: 'none', capeColor: '#2a3442', capeTrim: '#ff8a2a',
      pauldrons: true, gauntlets: true, chestArmor: true, belt: true, kneePads: true, collar: true,
      wings: 'none', tail: 'none', horns: 'none', extraArms: 0, antenna: false, halo: false,
      mutation: 'robotic', aura: 'electric', auraColor: '#ffb347', auraIntensity: 0.5,
    },
    loadout: [
      { powerId: 'super_strength', stacks: 5, potency: 8 },
      { powerId: 'invulnerability', stacks: 4, potency: 8 },
      { powerId: 'seismic_stomp', stacks: 3, potency: 7 },
      { powerId: 'gadget_barrage', stacks: 3, potency: 7 },
      { powerId: 'technopathy', stacks: 2, potency: 6 },
      { powerId: 'super_leap', stacks: 2, potency: 6 },
    ],
  },
  {
    name: 'VERDANT', alias: 'Voice of the Living City', origin: 'Bio-Engineered', alignment: 'Cosmic Guardian',
    config: {
      ...DEFAULT_HERO,
      name: 'VERDANT', alias: 'Voice of the Living City', origin: 'Bio-Engineered', alignment: 'Cosmic Guardian',
      skinTone: '#9fd6c2', height: 1.84, build: 0.55, muscle: 0.66, shoulders: 0.6, chest: 0.6, waist: 0.32,
      arms: 0.6, legs: 0.66, muscleDef: 0.6, jaw: 0.45, brow: 0.55,
      hair: 'mohawk', hairColor: '#38c96a', eyeColor: '#b6ff5c', eyeGlow: 1.0,
      mask: 'cowl', maskColor: '#143a2a', suitPattern: 'scales', finish: 'matte',
      primary: '#124d33', secondary: '#b78a4a', accent: '#a6ff4a', trim: '#0a2116',
      emblem: 'eagle', emblemColor: '#c9ff7a', cape: 'mantle', capeColor: '#2d6b3f', capeTrim: '#c9ff7a',
      pauldrons: true, gauntlets: true, chestArmor: false, kneePads: true, collar: true,
      wings: 'insect', tail: 'none', horns: 'antlers', extraArms: 2, antenna: true, halo: true,
      mutation: 'plant', aura: 'toxic', auraColor: '#a6ff4a', auraIntensity: 0.65,
    },
    loadout: [
      { powerId: 'natures_wrath', stacks: 4, potency: 7 },
      { powerId: 'insect_control', stacks: 3, potency: 7 },
      { powerId: 'biomass', stacks: 3, potency: 6 },
      { powerId: 'acid_spit', stacks: 2, potency: 6 },
      { powerId: 'healing_light', stacks: 2, potency: 6 },
      { powerId: 'stormcaller', stacks: 2, potency: 6 },
    ],
  },
];

export const CLASS_TITLES = {
  Elemental: 'Elementalist', Energy: 'Energy Paragon', Physical: 'Juggernaut', Mobility: 'Speedster',
  Psionic: 'Psion', Cosmic: 'Cosmic Avatar', 'Tech/Bio': 'Bio-Technician', Custom: 'Reality Breaker',
};
