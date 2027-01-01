// Small shared helpers: math, seeded RNG, DOM + formatting.
export function hashStr(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function makeRng(seed) {
  let s = (typeof seed === 'number' ? seed : hashStr(String(seed))) >>> 0;
  return function rng() {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Serializable RNG that mutates a state field.
export function srand(state) {
  let x = state.rngState >>> 0 || 0x9e3779b9;
  x ^= x << 13; x >>>= 0;
  x ^= x >>> 17;
  x ^= x << 5; x >>>= 0;
  state.rngState = x >>> 0;
  return (x >>> 0) / 4294967296;
}
export const srange = (state, a, b) => a + srand(state) * (b - a);
export const srint = (state, a, b) => Math.floor(a + srand(state) * (b - a + 1));
export const spick = (state, arr) => arr[Math.floor(srand(state) * arr.length) % arr.length];
export const schance = (state, p) => srand(state) < p;

export const rand = (rng, a = 1, b) => (b === undefined ? rng() * a : a + rng() * (b - a));
export const randi = (rng, a, b) => Math.floor(a + rng() * (b - a + 1));
export const pick = (rng, arr) => arr[Math.floor(rng() * arr.length) % arr.length];
export const chance = (rng, p) => rng() < p;
export function shuffle(rng, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export function pickWeighted(rng, arr, weightFn) {
  let total = 0;
  for (const it of arr) total += weightFn(it);
  let roll = rng() * total;
  for (const it of arr) { roll -= weightFn(it); if (roll <= 0) return it; }
  return arr[arr.length - 1];
}

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));
export const dist2 = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz);
export const TAU = Math.PI * 2;
export function angleDelta(a, b) {
  let d = (b - a) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return d;
}

export function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function fmtNum(n) { return Math.round(n).toLocaleString('en-US'); }

export function fmtDate(ts) {
  try { return new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); }
  catch { return ''; }
}

let idCounter = 0;
export function uid(prefix = 'id') { idCounter++; return `${prefix}_${Date.now().toString(36)}_${idCounter}`; }

export function $(sel, root = document) { return root.querySelector(sel); }
export function $$(sel, root = document) { return Array.from(root.querySelectorAll(sel)); }
export function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
}
export function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

export function download(filename, text) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
