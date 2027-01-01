// Shapeshift library. scale is relative to the hero's normal body height.
// speed / power / armor are multipliers. disguise is in seconds.
const F = (id, name, cat, icon, builder, o = {}) => ({
  id, name, cat, icon, builder, subtype: '', scale: 1, speed: 1, power: 1, armor: 1,
  flight: false, disguise: 0, desc: '', palette: ['#7c5cff', '#40e0ff', '#ffcf5a'], ...o,
});

export const FORM_CATS = [
  ['all', 'All Forms'], ['giants', 'Giants'], ['micro', 'Micro Life'], ['swarms', 'Swarms'],
  ['creatures', 'Creatures'], ['objects', 'Inanimate'], ['energy', 'Elemental'], ['custom', 'My Forms'],
];

export const FORMS = [
  // ── GIANTS (use your actual hero model, scaled!) ─────────────────────────
  F('giant', 'Giant', 'giants', '🦸', 'giant', { scale: 4, speed: 0.92, power: 2.2, armor: 1.3, desc: 'Grow to four times your height. Cars become toys, rooftops become stepping stones.' }),
  F('colossus', 'Colossus', 'giants', '🗿', 'giant', { scale: 8, speed: 0.78, power: 3.5, armor: 1.8, desc: 'An eight-fold titan. Every footstep sends tremors through the block.' }),
  F('kaiju', 'Kaiju', 'giants', '🌋', 'giant', { scale: 14, speed: 0.68, power: 5.2, armor: 2.4, desc: 'Skyscraper-scale apocalypse. The skyline is now at eye level.' }),

  // ── MICRO LIFE ───────────────────────────────────────────────────────────
  F('germ', 'Germ', 'micro', '🦠', 'microbe', { subtype: 'germ', scale: 0.07, speed: 1.9, power: 0.85, armor: 0.8, disguise: 6, palette: ['#6dff8a', '#1b7d52', '#e8ffb0'], desc: 'Shrink to the size of a germ. The pavement becomes a continent; every crack a canyon.' }),
  F('bacterium', 'Bacterium', 'micro', '🧫', 'microbe', { subtype: 'bacterium', scale: 0.09, speed: 2.0, power: 0.9, armor: 0.85, disguise: 6, palette: ['#ffb347', '#a83dff', '#ffe7a8'], desc: 'A rod-shaped bacterium with thrashing flagella. Zippy, slippery and nearly invisible.' }),
  F('virus', 'Virus', 'micro', '🧬', 'microbe', { subtype: 'virus', scale: 0.06, speed: 2.1, power: 0.8, armor: 0.75, disguise: 7, palette: ['#ff4f6d', '#ffa14a', '#fff0d0'], desc: 'A spiked viral particle. The ultimate infiltrator at six centimeters tall.' }),
  F('amoeba', 'Amoeba', 'micro', '🫧', 'microbe', { subtype: 'amoeba', scale: 0.12, speed: 1.7, power: 0.9, armor: 0.9, disguise: 5, palette: ['#5fe8ff', '#7c6bff', '#d8fbff'], desc: 'A translucent shape-shifting cell that flows around obstacles.' }),
  F('tardigrade', 'Tardigrade', 'micro', '🧸', 'microbe', { subtype: 'tardigrade', scale: 0.14, speed: 1.5, power: 1.05, armor: 1.05, disguises: 3, disguise: 3, palette: ['#e9b98a', '#b7774d', '#ffe6c2'], desc: 'The indestructible water bear. Eight stubby legs, unshakable survivability.' }),

  // ── SWARMS ───────────────────────────────────────────────────────────────
  F('locust_swarm', 'Locust Swarm', 'swarms', '🦗', 'swarm', { subtype: 'locust', scale: 0.6, speed: 1.8, power: 1.05, armor: 0.85, flight: true, palette: ['#b6c23a', '#5b6622', '#f0ffa8'], desc: 'Become a living cloud of ten thousand locusts. Blades cannot cut a storm.' }),
  F('hornet_swarm', 'Hornet Swarm', 'swarms', '🐝', 'swarm', { subtype: 'hornet', scale: 0.55, speed: 2.0, power: 1.15, armor: 0.85, flight: true, palette: ['#ffc21f', '#231a08', '#fff0a8'], desc: 'A furious cyclone of golden hornets with a single hive mind: yours.' }),
  F('fireant_swarm', 'Fire Ant Swarm', 'swarms', '🐜', 'swarm', { subtype: 'ant', scale: 0.45, speed: 1.6, power: 1.2, armor: 0.9, palette: ['#ff5a2a', '#58140a', '#ffb07a'], desc: 'A skittering crimson carpet of fire ants. They will remember you.' }),
  F('nanite_swarm', 'Nanite Storm', 'swarms', '⚙️', 'swarm', { subtype: 'nanite', scale: 0.55, speed: 2.2, power: 1.25, armor: 1.0, flight: true, palette: ['#38e8ff', '#8b93a8', '#ffffff'], desc: 'Dissolve into a self-assembling cloud of machine nanites.' }),

  // ── CREATURES ────────────────────────────────────────────────────────────
  F('dragon', 'Inferno Dragon', 'creatures', '🐉', 'dragon', { scale: 2.2, speed: 1.15, power: 2.2, armor: 1.5, flight: true, palette: ['#c21f2c', '#3b0b10', '#ffb52e'], desc: 'An apex wyrm of ember and scale, wings wide enough to eclipse the sun.' }),
  F('rex', 'Tyrant Rex', 'creatures', '🦖', 'rex', { scale: 1.9, speed: 0.98, power: 2.6, armor: 1.7, palette: ['#4c7c4a', '#243a24', '#f2dfa0'], desc: 'Sixty million years of apex predator, reborn in downtown.' }),
  F('raptor', 'Raptor', 'creatures', '🦕', 'raptor', { scale: 1.25, speed: 1.5, power: 1.45, armor: 1.1, palette: ['#c9772a', '#4a2a11', '#ffe0a6'], desc: 'Clever, feathered and blindingly fast. You were always the pack leader.' }),
  F('dire_wolf', 'Dire Wolf', 'creatures', '🐺', 'wolf', { scale: 1.25, speed: 1.55, power: 1.4, armor: 1.1, palette: ['#6b7280', '#232731', '#d7dbe3'], desc: 'A thunderous winter wolf with moonlight in its eyes.' }),
  F('silverback', 'Silverback', 'creatures', '🦍', 'gorilla', { scale: 1.5, speed: 1.05, power: 2.0, armor: 1.5, palette: ['#3a3f4a', '#15181e', '#c9ced8'], desc: 'A mountain of muscle. Good luck to whatever is in front of you.' }),
  F('griffin', 'Storm Griffin', 'creatures', '🦅', 'griffin', { scale: 1.8, speed: 1.35, power: 1.8, armor: 1.3, flight: true, palette: ['#d6a542', '#5d3c12', '#fff0c0'], desc: 'Eagle above, lion below. The storm itself answers your cry.' }),
  F('kraken', 'Void Kraken', 'creatures', '🐙', 'kraken', { scale: 2.0, speed: 1.05, power: 2.0, armor: 1.5, palette: ['#5a35c9', '#1d0d4a', '#ff5ad9'], desc: 'Eight restless tentacles dragging an ancient deep-sea mind across the land.' }),

  // ── INANIMATE OBJECTS ────────────────────────────────────────────────────
  F('park_bench', 'Park Bench', 'objects', '🪑', 'object', { subtype: 'bench', scale: 1.0, speed: 0.5, power: 0.6, armor: 1.3, disguise: 8, desc: 'An utterly ordinary park bench. Nobody will suspect a thing. Probably.' }),
  F('fire_hydrant', 'Fire Hydrant', 'objects', '🧯', 'object', { subtype: 'hydrant', scale: 0.95, speed: 0.55, power: 0.65, armor: 1.4, disguise: 8, desc: 'A bright red hydrant. Holds a pressurized surprise for anyone who kicks you.' }),
  F('street_lamp', 'Street Lamp', 'objects', '💡', 'object', { subtype: 'lamp', scale: 1.15, speed: 0.55, power: 0.7, armor: 1.2, disguise: 8, desc: 'Become a glowing street lamp. Illuminate the night, or bonk villains with your head.' }),
  F('sedan', 'Family Sedan', 'objects', '🚗', 'object', { subtype: 'sedan', scale: 1.0, speed: 0.95, power: 0.85, armor: 1.5, disguise: 8, desc: 'A sensible four-door sedan. Honk if you are about to save the city.' }),
  F('dumpster', 'Dumpster', 'objects', '🗑️', 'object', { subtype: 'dumpster', scale: 1.1, speed: 0.42, power: 0.8, armor: 1.7, disguise: 8, desc: 'Heavy steel, questionable aroma, exceptional armor.' }),
  F('traffic_cone', 'Traffic Cone', 'objects', '🚧', 'object', { subtype: 'cone', scale: 0.85, speed: 0.55, power: 0.5, armor: 1.0, disguise: 9, desc: 'An orange traffic cone. Small, stylish, extremely undercover.' }),
  F('mailbox', 'Mailbox', 'objects', '📮', 'object', { subtype: 'mailbox', scale: 0.9, speed: 0.55, power: 0.55, armor: 1.1, disguise: 9, desc: 'Special delivery: justice.' }),
  F('vending', 'Vending Machine', 'objects', '🥤', 'object', { subtype: 'vending', scale: 1.0, speed: 0.42, power: 0.75, armor: 1.5, disguise: 8, desc: 'A humming vending machine full of suspiciously weaponizable snacks.' }),
  F('boulder', 'Boulder', 'objects', '🪨', 'object', { subtype: 'boulder', scale: 1.35, speed: 0.5, power: 1.05, armor: 1.9, disguise: 6, desc: 'A big rock. Technically a geological formation. Practically a battering ram.' }),
  F('tire_stack', 'Tire Stack', 'objects', '🛞', 'object', { subtype: 'tire', scale: 1.0, speed: 0.6, power: 0.65, armor: 1.2, disguise: 8, desc: 'Three stacked tires, one rubbery will, surprisingly bouncy.' }),
  F('street_sign', 'Street Sign', 'objects', '🪧', 'object', { subtype: 'sign', scale: 1.0, speed: 0.55, power: 0.6, armor: 1.1, disguise: 9, desc: 'A street sign. You have strong opinions about jaywalking.' }),
  F('billboard', 'Billboard', 'objects', '📢', 'object', { subtype: 'billboard', scale: 1.7, speed: 0.38, power: 0.85, armor: 1.25, disguise: 7, desc: 'A walking billboard advertising the city\'s newest hero: you.' }),

  // ── ELEMENTAL / ENERGY ───────────────────────────────────────────────────
  F('fire_elemental', 'Flame Elemental', 'energy', '🔥', 'elemental', { subtype: 'fire', scale: 1.25, speed: 1.25, power: 1.85, armor: 1.1, palette: ['#ff7a1c', '#7a1c06', '#ffe38a'], desc: 'A walking wildfire wearing a human silhouette.' }),
  F('water_elemental', 'Tide Elemental', 'energy', '🌊', 'elemental', { subtype: 'water', scale: 1.25, speed: 1.35, power: 1.6, armor: 1.2, palette: ['#2ca8ff', '#0b3b8a', '#d5f6ff'], desc: 'A rushing column of living river water.' }),
  F('ice_elemental', 'Glacier Titan', 'energy', '🧊', 'elemental', { subtype: 'ice', scale: 1.4, speed: 0.95, power: 1.85, armor: 1.8, palette: ['#9fe9ff', '#2a6fbe', '#ffffff'], desc: 'A creaking glacier shaped like a giant, hungry for absolute zero.' }),
  F('crystal_golem', 'Crystal Golem', 'energy', '💎', 'elemental', { subtype: 'crystal', scale: 1.45, speed: 0.9, power: 1.95, armor: 2.0, palette: ['#b07cff', '#3b1b82', '#9ff7ff'], desc: 'A lattice of living crystal, refracting the city lights into rainbows.' }),
  F('energy_being', 'Pure Light', 'energy', '✨', 'elemental', { subtype: 'energy', scale: 1.15, speed: 1.6, power: 1.8, armor: 1.05, flight: true, palette: ['#fff3a8', '#ffb43a', '#ffffff'], desc: 'You are no longer flesh. You are a thought made of sunlight.' }),
  F('cosmic_avatar', 'Star-Born Avatar', 'energy', '🌠', 'elemental', { subtype: 'cosmic', scale: 1.35, speed: 1.5, power: 2.2, armor: 1.45, flight: true, palette: ['#7a4dff', '#1b0c52', '#ff7af5'], desc: 'A nebula stuffed into a hero-shaped body. The stars whisper your name.' }),
  F('storm_cloud', 'Living Storm', 'energy', '⛈️', 'cloud', { scale: 1.35, speed: 1.55, power: 2.05, armor: 1.0, flight: true, palette: ['#56627e', '#1b2238', '#7de8ff'], desc: 'Become a thunderhead with a bad attitude and excellent aim.' }),
  F('slime_king', 'Slime King', 'energy', '🟢', 'slime', { scale: 1.25, speed: 1.15, power: 1.45, armor: 1.25, palette: ['#6dff5a', '#177a3c', '#e4ffb0'], desc: 'A wobbly, acidic, cheerful mound of apex protoplasm.' }),
  F('shadow_wisp', 'Umbral Wisp', 'energy', '🌑', 'wisp', { scale: 1.0, speed: 1.75, power: 1.65, armor: 0.95, flight: true, palette: ['#7b2dff', '#140725', '#ff5ad9'], desc: 'A cloak of living shadow with two burning eyes and no discernible mass.' }),
];

export const FORM_BY_ID = Object.fromEntries(FORMS.map(f => [f.id, f]));
