// Core power library — part B: Psionic/Mystic, Cosmic, Tech/Bio
export const POWERS_B = [
  // ── PSIONIC / MYSTIC ─────────────────────────────────────────────────────
  {
    id: 'telekinesis', name: 'Telekinesis', cat: 'Psionic', icon: '🧠', fx: 'psychic', kind: 'lift', cd: 3.0,
    desc: 'Rip the nearest car, hunk of debris or enemy into the air and hurl it with your mind.',
    stats: [4, 0, 0, 2, 2], params: { dmg: 58, radius: 17, launch: 10 },
  },
  {
    id: 'telepathy', name: 'Telepathy', cat: 'Psionic', icon: '💭', fx: 'psychic', kind: 'stun', cd: 5.5,
    desc: 'Flood nearby minds with psychic static, leaving enemies dazed and helpless.',
    stats: [2, 0, 0, 2, 4], params: { dmg: 18, radius: 13, duration: 6 },
  },
  {
    id: 'precognition', name: 'Precognition', cat: 'Psionic', icon: '🔮', fx: 'arcane', kind: 'shield', cd: 11,
    desc: 'See every attack a heartbeat before it lands, gaining a barrier and uncanny focus.',
    stats: [1, 4, 1, 1, 1], params: { shield: 45, duration: 7, speedBuff: 4 },
  },
  {
    id: 'healing_light', name: 'Healing Light', cat: 'Psionic', icon: '✨', fx: 'light', kind: 'heal', cd: 9,
    desc: 'Radiate restorative light: mend your wounds and rescue trapped civilians nearby.',
    stats: [0, 3, 0, 4, 0], params: { healPct: 0.6, rescueRadius: 16 },
  },
  {
    id: 'illusion_copies', name: 'Illusion Copies', cat: 'Psionic', icon: '🎭', fx: 'arcane', kind: 'summon', cd: 12,
    desc: 'Conjure three mirror-phantoms that harass enemies with arcane bolts.',
    stats: [3, 0, 0, 3, 1], params: { count: 3, dmg: 14, duration: 12, fireRate: 0.8 },
  },
  {
    id: 'time_manipulation', name: 'Time Manipulation', cat: 'Psionic', icon: '⏳', fx: 'arcane', kind: 'slow', cd: 12,
    desc: 'Drag the entire city into slow motion while you move at full speed.',
    stats: [0, 1, 2, 1, 4], params: { duration: 7, factor: 0.3 },
  },
  {
    id: 'reality_warp', name: 'Reality Warp', cat: 'Psionic', icon: '🌈', fx: 'rainbow', kind: 'nova', cd: 9,
    desc: 'Rewrite the local rules of physics in a prismatic blast of impossible energy.',
    stats: [4, 1, 1, 2, 2], params: { dmg: 48, radius: 12, launch: 10, healPct: 0.12, slow: 2, shield: 25 },
  },
  {
    id: 'soul_fire', name: 'Soul Fire', cat: 'Psionic', icon: '🕯️', fx: 'shadow', kind: 'projectile', cd: 2.0,
    desc: 'Launch a relentless phantom flame that drinks the life force of its victims.',
    stats: [4, 0, 0, 1, 0], params: { dmg: 30, speed: 40, radius: 1.7, homing: 0.85, pierce: 2, lifesteal: 0.3 },
  },

  // ── COSMIC ───────────────────────────────────────────────────────────────
  {
    id: 'cosmic_energy', name: 'Cosmic Energy', cat: 'Cosmic', icon: '🌌', fx: 'cosmic', kind: 'beam', cd: 3.2,
    desc: 'Unleash a searing pillar of starlight from your hands, cutting across the skyline.',
    stats: [5, 0, 0, 0, 1], params: { dmg: 90, width: 1.8, length: 90, knockback: 8 },
  },
  {
    id: 'black_hole', name: 'Black Hole', cat: 'Cosmic', icon: '🕳️', fx: 'cosmic', kind: 'vortex', cd: 9,
    desc: 'Tear open a singular point in space that drags in everything nearby and crushes it.',
    stats: [4, 0, 0, 1, 4], params: { dmg: 14, radius: 9, duration: 4, pull: 16, tick: 0.45 },
  },
  {
    id: 'quasar_beam', name: 'Quasar Beam', cat: 'Cosmic', icon: '☄️', fx: 'plasma', kind: 'beam', cd: 5.5,
    desc: 'Channel the output of an entire galaxy into one devastating lance of plasma.',
    stats: [6, 0, 0, 0, 1], params: { dmg: 130, width: 2.8, length: 110, knockback: 14, burn: 3 },
  },
  {
    id: 'gravity_well', name: 'Gravity Well', cat: 'Cosmic', icon: '🪐', fx: 'plasma', kind: 'vortex', cd: 6,
    desc: 'Anchor a crushing gravity well ahead of you. Perfect for grouping up a crowd.',
    stats: [3, 0, 0, 2, 3], params: { dmg: 20, radius: 7.5, duration: 3.2, pull: 9, tick: 0.5 },
  },
  {
    id: 'starfall', name: 'Starfall', cat: 'Cosmic', icon: '⭐', fx: 'cosmic', kind: 'nova', cd: 6,
    desc: 'Call a meteor impact onto your position and ride the shockwave into the air.',
    stats: [5, 0, 1, 0, 1], params: { dmg: 60, radius: 8.5, launch: 12, knockback: 10, selfLaunch: 14 },
  },
  {
    id: 'astral_projection', name: 'Astral Projection', cat: 'Cosmic', icon: '👥', fx: 'cosmic', kind: 'summon', cd: 14,
    desc: 'Split your consciousness into three star-born echoes that fight at your side.',
    stats: [4, 0, 1, 3, 0], params: { count: 3, dmg: 16, duration: 15, fireRate: 0.75 },
  },

  // ── TECH / BIO ───────────────────────────────────────────────────────────
  {
    id: 'nanite_swarm', name: 'Nanite Swarm', cat: 'Tech/Bio', icon: '⚙️', fx: 'toxic', kind: 'rapid', cd: 1.4,
    desc: 'Release a cloud of self-guided nanites that chew through armor and electronics.',
    stats: [3, 1, 0, 1, 0], params: { count: 6, dmg: 12, speed: 46, spread: 0.42, radius: 1.0, homing: 0.95, slow: 1.2 },
  },
  {
    id: 'technopathy', name: 'Technopathy', cat: 'Tech/Bio', icon: '🖥️', fx: 'lightning', kind: 'tech', cd: 7,
    desc: 'Broadcast a kill-code that fries enemy machines and locks them down completely.',
    stats: [3, 0, 0, 2, 4], params: { dmg: 46, radius: 22, duration: 8 },
  },
  {
    id: 'gadget_barrage', name: 'Gadget Barrage', cat: 'Tech/Bio', icon: '🚀', fx: 'plasma', kind: 'rapid', cd: 2.2,
    desc: 'Empty a wrist-mounted micro-missile pod in a spectacular explosive salvo.',
    stats: [4, 0, 0, 1, 0], params: { count: 7, dmg: 18, speed: 40, spread: 0.3, radius: 1.2, explodeRadius: 2.8, homing: 0.35 },
  },
  {
    id: 'cloning', name: 'Cloning', cat: 'Tech/Bio', icon: '🧬', fx: 'bio', kind: 'summon', cd: 15,
    desc: 'Grow four battle-ready clones that lay down suppressing fire on your targets.',
    stats: [4, 1, 0, 3, 0], params: { count: 4, dmg: 16, duration: 14, fireRate: 0.65 },
  },
  {
    id: 'biomass', name: 'Biomass Surge', cat: 'Tech/Bio', icon: '🧫', fx: 'bio', kind: 'heal', cd: 9,
    desc: 'Flood your cells with living biomass. Heals you and permanently fortifies body and power.',
    stats: [1, 3, 0, 2, 0], params: { healPct: 0.4 }, passive: { hp: 25, power: 0.08 },
  },
  {
    id: 'acid_spit', name: 'Acid Spit', cat: 'Tech/Bio', icon: '☣️', fx: 'toxic', kind: 'projectile', cd: 1.3,
    desc: 'Lob a glob of hyper-corrosive acid that melts through armor in a sizzling pool.',
    stats: [3, 0, 0, 0, 1], params: { dmg: 24, speed: 36, radius: 1.8, explodeRadius: 3.6, burn: 4, slow: 1.5 },
  },
  {
    id: 'insect_control', name: 'Insect Control', cat: 'Tech/Bio', icon: '🐜', fx: 'nature', kind: 'storm', cd: 7,
    desc: 'Command a Biblical swarm of insects to strip and sting every enemy in range.',
    stats: [4, 0, 0, 2, 2], params: { dmg: 18, strikes: 8, radius: 16, swarm: true },
  },
  {
    id: 'pheromone_command', name: 'Pheromone Command', cat: 'Tech/Bio', icon: '💞', fx: 'bio', kind: 'stun', cd: 8,
    desc: 'Flood the air with irresistible pheromones that leave enemies blissfully docile.',
    stats: [0, 0, 0, 2, 5], params: { dmg: 8, radius: 13, duration: 8 },
  },
  {
    id: 'orbital_strike', name: 'Orbital Strike', cat: 'Tech/Bio', icon: '🛰️', fx: 'kinetic', kind: 'storm', cd: 11,
    desc: 'Paint targets with a laser designator and let the Twin Metro satellite grid do the rest.',
    stats: [6, 0, 0, 1, 1], params: { dmg: 62, strikes: 6, radius: 24 },
  },
];
