import { POWERS_A } from './powers_a.js';
import { POWERS_B } from './powers_b.js';

export const POWERS = [...POWERS_A, ...POWERS_B];
export const POWER_BY_ID = Object.fromEntries(POWERS.map(p => [p.id, p]));
export const POWER_CATS = ['All', 'Elemental', 'Energy', 'Physical', 'Mobility', 'Psionic', 'Cosmic', 'Tech/Bio', 'Custom'];

export const FX_PALETTES = {
  fire: { main: '#ff7a1a', hot: '#ffe08a', glow: '#ff3d00' },
  ice: { main: '#6fe6ff', hot: '#ffffff', glow: '#2b8cff' },
  lightning: { main: '#ffe45c', hot: '#ffffff', glow: '#4b8dff' },
  energy: { main: '#38e8ff', hot: '#eaffff', glow: '#2b7bff' },
  cosmic: { main: '#b07cff', hot: '#ff9df5', glow: '#5b2bff' },
  toxic: { main: '#8dff5a', hot: '#e9ffc0', glow: '#2bd44a' },
  nature: { main: '#6bff8e', hot: '#fff5a8', glow: '#1e9e4a' },
  water: { main: '#3fb6ff', hot: '#c9f4ff', glow: '#1769ff' },
  light: { main: '#fff0a8', hot: '#ffffff', glow: '#ffb43a' },
  shadow: { main: '#a94cff', hot: '#ff8ce8', glow: '#4b158f' },
  plasma: { main: '#ff4fd8', hot: '#ffe3ff', glow: '#8a2bff' },
  rainbow: { main: '#ff5ad1', hot: '#fff7a8', glow: '#40d9ff' },
  kinetic: { main: '#ffd36a', hot: '#ffffff', glow: '#ff8f2b' },
  arcane: { main: '#c18cff', hot: '#f4e6ff', glow: '#6a3bff' },
  psychic: { main: '#ff7ad9', hot: '#fff0ff', glow: '#7f3bff' },
  bio: { main: '#91ff5e', hot: '#f2ffd0', glow: '#1c9a55' },
  wind: { main: '#c9f7ff', hot: '#ffffff', glow: '#5bd7ff' },
  earth: { main: '#e8b06b', hot: '#ffe9c4', glow: '#8f5a24' },
};

export function fxColors(fx, tint) {
  const p = FX_PALETTES[fx] || FX_PALETTES.energy;
  if (!tint) return p;
  return { ...p, main: tint };
}

// ── Custom power forge metadata ─────────────────────────────────────────────
// Every effect kind, visual style, focus & modifier multiplies into unlimited combinations.
export const CUSTOM_KINDS = [
  { id: 'projectile', name: 'Projectile', icon: '☄️', bases: { cd: 1.6, dmg: 36, speed: 40, radius: 2.0, explodeRadius: 3.0 }, stats: { off: 4, def: 0, mob: 0, util: 1, ctrl: 0 }, desc: 'One heavy, tunable projectile.' },
  { id: 'rapid', name: 'Multi-Shot', icon: '🎯', bases: { cd: 1.5, dmg: 14, speed: 52, radius: 1.1, count: 4, spread: 0.16 }, stats: { off: 4, def: 0, mob: 0, util: 0, ctrl: 0 }, desc: 'A fan of fast projectiles.' },
  { id: 'beam', name: 'Beam', icon: '🔆', bases: { cd: 3.0, dmg: 78, width: 1.8, length: 78 }, stats: { off: 5, def: 0, mob: 0, util: 0, ctrl: 1 }, desc: 'An instant piercing ray.' },
  { id: 'nova', name: 'Nova Burst', icon: '🌟', bases: { cd: 4.2, dmg: 44, radius: 9, launch: 8, knockback: 8 }, stats: { off: 4, def: 1, mob: 0, util: 0, ctrl: 1 }, desc: 'A radial explosion around you.' },
  { id: 'shield', name: 'Barrier', icon: '🛡️', bases: { cd: 10, shield: 65, duration: 8 }, stats: { off: 0, def: 5, mob: 0, util: 1, ctrl: 0 }, desc: 'A hard-light defensive shell.' },
  { id: 'dash', name: 'Blink Dash', icon: '💨', bases: { cd: 3.0, distance: 18, alongDmg: 30 }, stats: { off: 1, def: 0, mob: 4, util: 1, ctrl: 0 }, desc: 'Teleport-dash along your aim.' },
  { id: 'lift', name: 'Hurl', icon: '🧠', bases: { cd: 3.5, dmg: 60, radius: 16 }, stats: { off: 4, def: 0, mob: 0, util: 1, ctrl: 2 }, desc: 'Crush and throw nearby objects.' },
  { id: 'summon', name: 'Summon', icon: '👥', bases: { cd: 13, count: 2, dmg: 15, duration: 13, fireRate: 0.85 }, stats: { off: 3, def: 0, mob: 0, util: 3, ctrl: 0 }, desc: 'Conjure loyal attacking echoes.' },
  { id: 'storm', name: 'Storm', icon: '⛈️', bases: { cd: 8, dmg: 34, strikes: 5, radius: 18 }, stats: { off: 5, def: 0, mob: 0, util: 0, ctrl: 1 }, desc: 'Repeated strikes from above.' },
  { id: 'vortex', name: 'Singularity', icon: '🕳️', bases: { cd: 9, dmg: 14, radius: 8, duration: 4, pull: 14, tick: 0.45, speed: 26 }, stats: { off: 4, def: 0, mob: 0, util: 1, ctrl: 4 }, desc: 'A pulling singularity at your aim point.' },
  { id: 'stun', name: 'Mind Lock', icon: '💭', bases: { cd: 6, dmg: 14, radius: 13, duration: 6 }, stats: { off: 1, def: 0, mob: 0, util: 2, ctrl: 5 }, desc: 'Stun every enemy in a wide radius.' },
  { id: 'heal', name: 'Restoration', icon: '💚', bases: { cd: 9, healPct: 0.5 }, stats: { off: 0, def: 4, mob: 0, util: 4, ctrl: 0 }, desc: 'Heal yourself and nearby civilians.' },
];

export const CUSTOM_STYLES = [
  ['fire', 'Inferno', '🔥'], ['ice', 'Cryo', '❄️'], ['lightning', 'Voltaic', '⚡'], ['energy', 'Hardlight', '💠'],
  ['cosmic', 'Cosmic', '🌌'], ['toxic', 'Toxic', '☣️'], ['nature', 'Verdant', '🌿'], ['water', 'Tidal', '🌊'],
  ['light', 'Radiant', '✨'], ['shadow', 'Umbral', '🌑'], ['plasma', 'Plasma', '✴️'], ['rainbow', 'Prismatic', '🌈'],
  ['kinetic', 'Kinetic', '🌀'], ['arcane', 'Arcane', '🔮'],
];

export const CUSTOM_FOCUS = [
  { id: 'offense', name: 'Devastator', icon: '⚔️', stats: { off: 3, def: 0, mob: 0, util: 0, ctrl: 0 } },
  { id: 'defense', name: 'Bulwark', icon: '🛡️', stats: { off: 0, def: 3, mob: 0, util: 1, ctrl: 0 } },
  { id: 'mobility', name: 'Racer', icon: '🏃', stats: { off: 1, def: 0, mob: 3, util: 0, ctrl: 0 } },
  { id: 'utility', name: 'Architect', icon: '🧰', stats: { off: 1, def: 1, mob: 0, util: 3, ctrl: 0 } },
  { id: 'control', name: 'Dominator', icon: '👁️', stats: { off: 1, def: 0, mob: 0, util: 0, ctrl: 3 } },
];

export const CUSTOM_MODS = [
  { id: 'explosive', name: 'Explosive', icon: '💥', desc: 'Impacts detonate in an area.' },
  { id: 'homing', name: 'Homing', icon: '🎯', desc: 'Projectiles hunt their targets.' },
  { id: 'piercing', name: 'Piercing', icon: '🏹', desc: 'Shots punch through several foes.' },
  { id: 'chain', name: 'Chain', icon: '🔗', desc: 'Effects arc to nearby enemies.' },
  { id: 'burn', name: 'Incendiary', icon: '🔥', desc: 'Victims keep burning.' },
  { id: 'freeze', name: 'Cryo-Lock', icon: '🧊', desc: 'Victims are slowed dramatically.' },
  { id: 'lifesteal', name: 'Vampiric', icon: '🩸', desc: 'Damage heals you.' },
  { id: 'crushing', name: 'Crushing', icon: '🪨', desc: 'Massive knockback and launch.' },
  { id: 'multi', name: 'Multi-Shot', icon: '🔱', desc: 'Extra projectiles / strikes.' },
  { id: 'stunning', name: 'Paralytic', icon: '💫', desc: 'Hits briefly stun enemies.' },
  { id: 'aegis', name: 'Aegis', icon: '🔰', desc: 'Casting also grants a personal shield.' },
  { id: 'giant', name: 'Colossal', icon: '📈', desc: 'Potency and area are supercharged.' },
];

export const POWER_STATS_META = [
  ['off', 'Offense', '#ff6b4a'], ['def', 'Defense', '#4ea8ff'], ['mob', 'Mobility', '#5de0a0'],
  ['util', 'Utility', '#ffd15c'], ['ctrl', 'Control', '#b98cff'],
];

export function slugId(s) {
  return Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-3) + (s || '');
}
