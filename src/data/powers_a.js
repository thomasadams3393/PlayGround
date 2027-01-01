// Core power library — part A: Elemental, Energy, Physical, Mobility
export const POWERS_A = [
  // ── ELEMENTAL ────────────────────────────────────────────────────────────
  {
    id: 'pyrokinesis', name: 'Pyrokinesis', cat: 'Elemental', icon: '🔥', fx: 'fire', kind: 'projectile', cd: 1.6,
    desc: 'Hurl a roaring fireball that detonates on impact and sets targets ablaze.',
    stats: [4, 0, 0, 1, 0], params: { dmg: 34, speed: 34, radius: 2.2, explodeRadius: 4.2, burn: 4, homing: 0.18 },
  },
  {
    id: 'cryokinesis', name: 'Cryokinesis', cat: 'Elemental', icon: '❄️', fx: 'ice', kind: 'projectile', cd: 1.5,
    desc: 'Flash-freeze a shard of absolute zero that shatters into a chilling burst.',
    stats: [3, 1, 0, 1, 2], params: { dmg: 26, speed: 40, radius: 1.8, explodeRadius: 3.2, slow: 3.2, homing: 0.25 },
  },
  {
    id: 'electrokinesis', name: 'Electrokinesis', cat: 'Elemental', icon: '⚡', fx: 'lightning', kind: 'projectile', cd: 1.8,
    desc: 'A bolt of living lightning that arcs between up to four enemies.',
    stats: [4, 0, 0, 0, 1], params: { dmg: 28, speed: 62, radius: 1.2, chain: 3, knockback: 5 },
  },
  {
    id: 'aerokinesis', name: 'Aerokinesis', cat: 'Elemental', icon: '🌪️', fx: 'wind', kind: 'nova', cd: 3.6,
    desc: 'Unleash a howling cyclone that hurls everything around you into the sky.',
    stats: [2, 1, 2, 1, 2], params: { dmg: 18, radius: 9, launch: 14, knockback: 12 },
  },
  {
    id: 'geokinesis', name: 'Geokinesis', cat: 'Elemental', icon: '🪨', fx: 'earth', kind: 'nova', cd: 4.2,
    desc: 'Shatter the ground into jagged tectonic spikes, launching foes upward.',
    stats: [4, 2, 0, 0, 1], params: { dmg: 36, radius: 7.5, launch: 11, knockback: 6 },
  },
  {
    id: 'hydrokinesis', name: 'Hydrokinesis', cat: 'Elemental', icon: '🌊', fx: 'water', kind: 'projectile', cd: 1.8,
    desc: 'Compress a crushing torrent of water that pierces through a whole crowd.',
    stats: [3, 1, 0, 1, 1], params: { dmg: 28, speed: 38, radius: 2.0, pierce: 4, knockback: 11, explodeRadius: 2.4 },
  },
  {
    id: 'stormcaller', name: 'Stormcaller', cat: 'Elemental', icon: '⛈️', fx: 'lightning', kind: 'storm', cd: 8,
    desc: 'Call down five thunderbolts on every hostile in a wide radius.',
    stats: [5, 0, 0, 1, 1], params: { dmg: 34, strikes: 5, radius: 18 },
  },
  {
    id: 'natures_wrath', name: "Nature's Wrath", cat: 'Elemental', icon: '🌿', fx: 'nature', kind: 'nova', cd: 5,
    desc: 'Living vines erupt around you, skewering foes and knitting your wounds shut.',
    stats: [3, 2, 0, 2, 1], params: { dmg: 26, radius: 9, launch: 7, slow: 1.8, healPct: 0.15 },
  },

  // ── ENERGY ───────────────────────────────────────────────────────────────
  {
    id: 'kinetic_barrage', name: 'Kinetic Barrage', cat: 'Energy', icon: '💥', fx: 'energy', kind: 'rapid', cd: 0.95,
    desc: 'Fan out a volley of supercharged concussive bolts.',
    stats: [3, 0, 0, 0, 0], params: { count: 4, dmg: 15, speed: 58, spread: 0.14, radius: 1.1, knockback: 3 },
  },
  {
    id: 'heat_vision', name: 'Heat Vision', cat: 'Energy', icon: '👁️', fx: 'fire', kind: 'beam', cd: 2.4,
    desc: 'Twin beams of white-hot solar energy slice straight through anything.',
    stats: [5, 0, 0, 0, 0], params: { dmg: 72, width: 1.5, length: 72, burn: 3, knockback: 6 },
  },
  {
    id: 'plasma_nova', name: 'Plasma Nova', cat: 'Energy', icon: '✴️', fx: 'plasma', kind: 'nova', cd: 5,
    desc: 'Detonate a miniature star around your body in a storm of superheated plasma.',
    stats: [5, 0, 0, 0, 1], params: { dmg: 54, radius: 8.5, launch: 8, knockback: 10 },
  },
  {
    id: 'force_field', name: 'Force Field', cat: 'Energy', icon: '🛡️', fx: 'energy', kind: 'shield', cd: 10,
    desc: 'Wrap yourself in a kinetic barrier that soaks up incoming damage.',
    stats: [1, 5, 0, 1, 0], params: { shield: 70, duration: 9 },
  },
  {
    id: 'hard_light', name: 'Hard-Light Sentinels', cat: 'Energy', icon: '🔷', fx: 'light', kind: 'summon', cd: 12,
    desc: 'Forge two blazing hard-light constructs that hunt down your enemies.',
    stats: [3, 1, 0, 2, 0], params: { count: 2, dmg: 14, duration: 14, fireRate: 0.9 },
  },
  {
    id: 'graviton_pulse', name: 'Graviton Pulse', cat: 'Energy', icon: '🌀', fx: 'plasma', kind: 'nova', cd: 4.2,
    desc: 'Crush local gravity inward, dragging enemies together before a violent release.',
    stats: [3, 0, 0, 1, 3], params: { dmg: 28, radius: 10, pull: 9, slow: 2.5 },
  },
  {
    id: 'solar_flare', name: 'Solar Flare', cat: 'Energy', icon: '🌟', fx: 'light', kind: 'nova', cd: 6.5,
    desc: 'Go supernova in a blinding flash. Scorches foes and recharges your cells.',
    stats: [4, 2, 0, 1, 1], params: { dmg: 42, radius: 9.5, healPct: 0.2, knockback: 8 },
  },
  {
    id: 'kinetic_aegis', name: 'Kinetic Aegis', cat: 'Energy', icon: '🔰', fx: 'energy', kind: 'shield', cd: 8.5,
    desc: 'Absorb incoming punishment and convert it into a retaliatory shockwave.',
    stats: [1, 4, 0, 1, 0], params: { shield: 48, duration: 7, retaliate: 48 },
  },

  // ── PHYSICAL ─────────────────────────────────────────────────────────────
  {
    id: 'super_strength', name: 'Super Strength', cat: 'Physical', icon: '💪', fx: 'kinetic', kind: 'nova', cd: 4.5,
    desc: 'Slam the ground with titanic force. Permanently amplifies all your damage.',
    stats: [4, 1, 0, 1, 0], params: { dmg: 42, radius: 8.5, launch: 11, knockback: 9 }, passive: { power: 0.28 },
  },
  {
    id: 'invulnerability', name: 'Invulnerability', cat: 'Physical', icon: '💎', fx: 'kinetic', kind: 'shield', cd: 12,
    desc: 'Turn your skin to living diamond. Greatly reduces all incoming damage.',
    stats: [0, 5, 0, 0, 0], params: { shield: 85, duration: 8 }, passive: { armor: 0.14, hp: 12 },
  },
  {
    id: 'super_speed', name: 'Super Speed', cat: 'Physical', icon: '💨', fx: 'lightning', kind: 'dash', cd: 3.5,
    desc: 'Blur forward in a sonic boom, tearing through anything in your path.',
    stats: [2, 0, 5, 0, 0], params: { distance: 14, alongDamage: 30, speedBuff: 9 }, passive: { speed: 0.12 },
  },
  {
    id: 'regeneration', name: 'Regeneration', cat: 'Physical', icon: '💚', fx: 'nature', kind: 'heal', cd: 8,
    desc: 'Instantly knit your wounds and keep healing while in combat.',
    stats: [0, 3, 0, 2, 0], params: { healPct: 0.45 }, passive: { regen: 1.8, hp: 8 },
  },
  {
    id: 'sonic_scream', name: 'Sonic Scream', cat: 'Physical', icon: '🔊', fx: 'kinetic', kind: 'nova', cd: 4,
    desc: 'Release a deafening shockwave that staggers and throws back everything nearby.',
    stats: [3, 0, 0, 1, 3], params: { dmg: 34, radius: 10, launch: 13, knockback: 15, slow: 1.5 },
  },
  {
    id: 'seismic_stomp', name: 'Seismic Stomp', cat: 'Physical', icon: '🌋', fx: 'earth', kind: 'nova', cd: 4,
    desc: 'Stomp with the weight of a mountain. Fissures rupture and enemies take flight.',
    stats: [4, 1, 0, 0, 1], params: { dmg: 38, radius: 9, launch: 12, knockback: 8 },
  },
  {
    id: 'adrenal_surge', name: 'Adrenal Surge', cat: 'Physical', icon: '❤️‍🔥', fx: 'kinetic', kind: 'shield', cd: 9,
    desc: 'Ignite your metabolism: temporary barrier, speed and unstoppable momentum.',
    stats: [2, 2, 2, 0, 0], params: { shield: 30, duration: 7, speedBuff: 7 }, passive: { power: 0.1 },
  },

  // ── MOBILITY ─────────────────────────────────────────────────────────────
  {
    id: 'flight', name: 'Flight', cat: 'Mobility', icon: '🕊️', fx: 'wind', kind: 'flight', cd: 3,
    desc: 'Soar through the Twin Metro skyline. Hold jump in the air to fly; use this to rocket upward.',
    stats: [0, 0, 5, 1, 0], params: { launch: 15 }, passive: { flight: true, speed: 0.08 },
  },
  {
    id: 'teleportation', name: 'Teleportation', cat: 'Mobility', icon: '💫', fx: 'arcane', kind: 'dash', cd: 2.2,
    desc: 'Fold space and reappear 26 meters ahead in a flash of violet light.',
    stats: [1, 0, 4, 2, 0], params: { distance: 26, blink: true },
  },
  {
    id: 'super_leap', name: 'Super Leap', cat: 'Mobility', icon: '🦘', fx: 'kinetic', kind: 'dash', cd: 2.0,
    desc: 'Explode off the pavement. Anyone beneath you gets cratered on landing.',
    stats: [2, 0, 4, 0, 1], params: { distance: 6, jump: 20, landSlam: 34 }, passive: { jump: 0.2 },
  },
  {
    id: 'web_slinging', name: 'Web-Slinging', cat: 'Mobility', icon: '🕸️', fx: 'energy', kind: 'dash', cd: 1.7,
    desc: 'Snap a hyper-tensile line and yank yourself across the block in a heartbeat.',
    stats: [1, 0, 4, 1, 1], params: { distance: 19, alongDamage: 16 },
  },
  {
    id: 'phase_walk', name: 'Phase Walk', cat: 'Mobility', icon: '🌫️', fx: 'wind', kind: 'stealth', cd: 8,
    desc: 'Shift out of phase with reality: invisible, untouchable and impossible to track.',
    stats: [0, 2, 3, 2, 0], params: { duration: 4.5, invuln: true },
  },
  {
    id: 'invisibility', name: 'Invisibility', cat: 'Mobility', icon: '👤', fx: 'wind', kind: 'stealth', cd: 10,
    desc: 'Bend light around your body and vanish from sight for eight seconds.',
    stats: [0, 0, 1, 3, 2], params: { duration: 8 },
  },
  {
    id: 'time_dash', name: 'Time Dash', cat: 'Mobility', icon: '⏱️', fx: 'arcane', kind: 'slow', cd: 9,
    desc: 'Stutter the flow of time. Enemies crawl while you keep full speed.',
    stats: [1, 0, 3, 1, 3], params: { duration: 3.2, factor: 0.25 },
  },
];
