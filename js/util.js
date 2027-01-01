// PRIMORDIA — shared utilities, seeded randomness and isolated storage
export const TAU = Math.PI * 2;
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (cur, target, rate, dt) => cur + (target - cur) * (1 - Math.exp(-rate * dt));
export const dist2 = (ax, ay, bx, by) => { const dx = ax - bx, dy = ay - by; return dx * dx + dy * dy; };
export const fmt = n => Math.round(n).toLocaleString('en-US');
export const fmt3 = n => (n >= 0 ? '+' : '') + Number(n).toFixed(2);
export const uid = (p = 'id') => p + '_' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);

export function mulberry32(a) {
  a = (a >>> 0) || 1;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// FNV-1a string hash
export function hashStr(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return h >>> 0;
}
export function hashInts(...nums) {
  let h = 0x811c9dc5;
  for (const n of nums) {
    const v = (n | 0);
    for (let k = 0; k < 4; k++) { h ^= (v >>> (k * 8)) & 255; h = Math.imul(h, 0x01000193); }
  }
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16;
  return h >>> 0;
}
export function hashN(...nums) { return hashInts(...nums) / 4294967296; }
export function pick(rng, arr) { return arr[Math.floor(rng() * arr.length) % arr.length]; }
export function shuffle(rng, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
export function wrapAngle(a) { while (a > Math.PI) a -= TAU; while (a < -Math.PI) a += TAU; return a; }
export function angleLerp(a, b, t) { return a + wrapAngle(b - a) * t; }
export function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
export function rgbStr(r, g, b, a = 1) { return `rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},${a})`; }
export function mixHex(a, b, t) {
  const A = hexToRgb(a), B = hexToRgb(b);
  return '#' + [0, 1, 2].map(i => Math.round(lerp(A[i], B[i], t)).toString(16).padStart(2, '0')).join('');
}
export function shade(hex, amt) { // amt -1..1
  return mixHex(hex, amt < 0 ? '#000000' : '#ffffff', Math.abs(amt));
}
export function relLum(hex) { const [r, g, b] = hexToRgb(hex); return (0.299 * r + 0.587 * g + 0.114 * b); }
export function escapeHtml(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
export function deepClone(o) { return JSON.parse(JSON.stringify(o)); }
export function formatTime(sec) { const m = Math.floor(sec / 60), s = Math.floor(sec % 60); return `${m}:${String(s).padStart(2, '0')}`; }

// Isolated storage keys — each feature owns exactly one key.
export const KEYS = {
  saves: 'primordia_saves_v1',
  forge: 'primordia_custom_forge_v1',
  secret: 'primordia_secret_star_revealed',
  prefs: 'primordia_prefs_v1',
  scan: 'primordia_sector_scan_v1',
  mods: 'primordia_world_mods_v1'
};
export function loadJSON(key, fallback) {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }
}
export function saveJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}
export function readSecret() {
  try {
    const raw = localStorage.getItem(KEYS.secret);
    if (!raw) return false;
    if (raw === '1' || raw === 'true') return true;
    try { return !!JSON.parse(raw)?.revealed; } catch { return false; }
  } catch { return false; }
}
export function writeSecret() {
  // Strictly isolated: never reads or writes primordia_saves_v1 here.
  try { localStorage.setItem(KEYS.secret, JSON.stringify({ revealed: true, at: new Date().toISOString() })); } catch {}
}

// Lightweight event bus
export function bus() {
  const map = new Map();
  return {
    on(k, fn) { (map.get(k) || map.set(k, []).get(k)).push(fn); return () => { const a = map.get(k); const i = a.indexOf(fn); if (i >= 0) a.splice(i, 1); }; },
    emit(k, ...args) { (map.get(k) || []).forEach(fn => { try { fn(...args); } catch (e) { console.error(e); } }); }
  };
}
