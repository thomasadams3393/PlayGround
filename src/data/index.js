export * from './options.js';
export * from './powers.js';
export * from './forms.js';

export const WORLD = {
  half: 232,
  roadSpacing: 42,
  roadHalf: 4,
  blockHalf: 17,
  roadCoords: [-210, -168, -126, -84, -42, 0, 42, 84, 126, 168, 210],
  blockCenters: [-189, -147, -105, -63, -21, 21, 63, 105, 147, 189],
  riverX(z) { return 21 + 3.5 * Math.sin(z * 0.025) + 1.2 * Math.sin(z * 0.06); },
  riverHalf: 7,
  waterY: -0.5,
};

export function districtAt(x, z) {
  if (z > 132) return x < 0 ? 'South Dallas' : 'Tulsa Hills';
  if (z < -126) return x < 0 ? 'Uptown Dallas' : 'Brookside';
  if (x < -128) return z > 42 ? 'Deep Ellum' : z < -42 ? 'Uptown Dallas' : 'West End';
  if (x < -38) return z > 42 ? 'Farmers Market' : z < -38 ? 'Downtown Dallas' : 'Dallas Arts District';
  if (x < 10) return z > 38 ? 'Klyde Warren Park' : z < -30 ? 'Dallas Arts District' : 'Twin Metro Plaza';
  if (x < 40) return 'Arkansas-Trinity Riverfront';
  if (x < 84) return z > 42 ? 'Blue Dome District' : z < -20 ? 'Cain\'s District' : 'Tulsa Riverwalk';
  if (x < 130) return z > 42 ? 'Tulsa Arts District' : z < -45 ? 'Downtown Tulsa' : 'BOK District';
  return z > 38 ? 'Golden Driller Plaza' : 'Tulsa East End';
}

export const TIME_PRESETS = [
  { id: 'golden', name: 'Golden Hour', icon: '🌇', desc: 'Sunset over the Twin Metro' },
  { id: 'night', name: 'Neon Night', icon: '🌃', desc: 'The skyline comes alive' },
  { id: 'dawn', name: 'Crimson Dawn', icon: '🌅', desc: 'A new day for heroes' },
];
