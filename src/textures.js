// Procedural canvas textures. Everything is cached and reused across scenes.
import * as THREE from 'three';

const cache = new Map();
function canvasTex(key, w, h, draw, opts = {}) {
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = opts.clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  t.wrapT = opts.clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  // Chunky pixel-art sampling: no bilinear smoothing on any procedural texture.
  t.magFilter = THREE.NearestFilter;
  t.minFilter = opts.mip ? THREE.NearestMipmapLinearFilter : THREE.NearestFilter;
  t.generateMipmaps = !!opts.mip;
  t.anisotropy = 1;
  if (opts.repeat) t.repeat.set(opts.repeat[0], opts.repeat[1]);
  t.needsUpdate = true;
  cache.set(key, t);
  return t;
}
function mulberry(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

export function asphaltTexture() {
  return canvasTex('asphalt', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#3a3d43'; ctx.fillRect(0, 0, w, h);
    const r = mulberry(11);
    for (let i = 0; i < 5000; i++) {
      const x = r() * w, y = r() * h, s = r() * 2 + 0.5;
      const v = 40 + Math.floor(r() * 45);
      ctx.fillStyle = `rgba(${v},${v + 2},${v + 6},${0.25 + r() * 0.35})`;
      ctx.fillRect(x, y, s, s);
    }
    ctx.strokeStyle = 'rgba(20,21,24,0.5)'; ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath(); let x = r() * w, y = r() * h; ctx.moveTo(x, y);
      for (let k = 0; k < 5; k++) { x += (r() - 0.5) * 40; y += (r() - 0.5) * 40; ctx.lineTo(x, y); }
      ctx.stroke();
    }
  });
}

export function grassTexture() {
  return canvasTex('grass', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#3d6238'; ctx.fillRect(0, 0, w, h);
    const r = mulberry(7);
    for (let i = 0; i < 4200; i++) {
      const x = r() * w, y = r() * h;
      const g = 70 + Math.floor(r() * 60), rr = 35 + Math.floor(r() * 35), b = 40 + Math.floor(r() * 30);
      ctx.strokeStyle = `rgba(${rr},${g},${b},${0.35 + r() * 0.4})`;
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (r() - 0.5) * 4, y - 2 - r() * 4); ctx.stroke();
    }
    for (let i = 0; i < 25; i++) {
      ctx.fillStyle = `rgba(${90 + r() * 40},${60 + r() * 30},30,0.12)`;
      ctx.beginPath(); ctx.ellipse(r() * w, r() * h, 10 + r() * 26, 6 + r() * 14, r() * 3, 0, 7); ctx.fill();
    }
  });
}

export function dirtTexture() {
  return canvasTex('dirt', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#6a563e'; ctx.fillRect(0, 0, w, h);
    const r = mulberry(21);
    for (let i = 0; i < 3200; i++) {
      const v = 70 + Math.floor(r() * 60);
      ctx.fillStyle = `rgba(${v + 20},${v},${v - 25},${0.2 + r() * 0.35})`;
      ctx.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 2);
    }
  });
}

export function snowTexture() {
  return canvasTex('snow', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#dfe8ef'; ctx.fillRect(0, 0, w, h);
    const r = mulberry(31);
    for (let i = 0; i < 2500; i++) {
      const v = 205 + Math.floor(r() * 50);
      ctx.fillStyle = `rgba(${v},${v + 4},${v + 10},0.5)`;
      ctx.fillRect(r() * w, r() * h, 2 + r() * 4, 2 + r() * 4);
    }
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = 'rgba(150,170,190,0.16)';
      ctx.beginPath(); ctx.ellipse(r() * w, r() * h, 20 + r() * 40, 10 + r() * 20, r() * 3, 0, 7); ctx.fill();
    }
  });
}

// 4-lane highway texture. U runs across the road, V runs along it.
export function highwayTexture() {
  return canvasTex('highway', 512, 512, (ctx, w, h) => {
    // asphalt base
    ctx.fillStyle = '#34373d'; ctx.fillRect(0, 0, w, h);
    const r = mulberry(41);
    for (let i = 0; i < 6000; i++) {
      const v = 38 + Math.floor(r() * 40);
      ctx.fillStyle = `rgba(${v},${v + 2},${v + 5},${0.2 + r() * 0.3})`;
      ctx.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2);
    }
    // worn wheel tracks
    for (const x of [0.14, 0.36, 0.64, 0.86]) {
      ctx.fillStyle = 'rgba(20,21,24,0.25)'; ctx.fillRect(x * w - 26, 0, 22, h); ctx.fillRect(x * w + 6, 0, 22, h);
    }
    // edge lines
    ctx.fillStyle = '#e8e6da'; ctx.fillRect(10, 0, 9, h); ctx.fillRect(w - 19, 0, 9, h);
    // center double yellow
    ctx.fillStyle = '#e0b23a'; ctx.fillRect(w / 2 - 9, 0, 6, h); ctx.fillRect(w / 2 + 3, 0, 6, h);
    // lane dashes
    ctx.fillStyle = '#e8e6da';
    for (const x of [0.25, 0.75]) {
      ctx.fillRect(x * w - 4, 40, 8, 220);
    }
    // cracks / patches
    ctx.strokeStyle = 'rgba(15,16,18,0.55)'; ctx.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath(); let x = r() * w, y = r() * h; ctx.moveTo(x, y);
      for (let k = 0; k < 6; k++) { x += (r() - 0.5) * 30; y += (r() - 0.5) * 50; ctx.lineTo(x, y); }
      ctx.stroke();
    }
  });
}

// Two-lane road strip for exploration locations (V tileable).
export function roadTexture() {
  return canvasTex('roadstrip', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#393c42'; ctx.fillRect(0, 0, w, h);
    const r = mulberry(51);
    for (let i = 0; i < 2500; i++) {
      const v = 42 + Math.floor(r() * 38);
      ctx.fillStyle = `rgba(${v},${v + 2},${v + 4},0.3)`; ctx.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2);
    }
    ctx.fillStyle = '#e6e2d4'; ctx.fillRect(8, 0, 7, h); ctx.fillRect(w - 15, 0, 7, h);
    ctx.fillStyle = '#e2b63c';
    for (let y = 0; y < h; y += 128) ctx.fillRect(w / 2 - 4, y + 20, 8, 76);
  });
}

export function sidewalkTexture() {
  return canvasTex('sidewalk', 128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#9a9b98'; ctx.fillRect(0, 0, w, h);
    const r = mulberry(61);
    for (let i = 0; i < 600; i++) { ctx.fillStyle = `rgba(${120 + r() * 50},${120 + r() * 50},${118 + r() * 50},0.25)`; ctx.fillRect(r() * w, r() * h, 2, 2); }
    ctx.strokeStyle = 'rgba(60,60,64,0.5)'; ctx.lineWidth = 3;
    ctx.strokeRect(0, 0, w, h); ctx.beginPath(); ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h); ctx.stroke();
  });
}

// Building facade with window grid. baseHex is CSS color.
export function facadeTexture(key, baseHex, opts = {}) {
  return canvasTex(`facade_${key}`, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = baseHex; ctx.fillRect(0, 0, w, h);
    const r = mulberry(opts.seed || 71);
    // subtle panel lines / bricks
    if (opts.brick) {
      for (let y = 0; y < h; y += 16) {
        ctx.fillStyle = 'rgba(0,0,0,0.08)'; ctx.fillRect(0, y, w, 2);
        for (let x = (y / 16 % 2) * 16; x < w; x += 32) { ctx.fillStyle = 'rgba(0,0,0,0.06)'; ctx.fillRect(x, y, 2, 16); }
      }
    } else {
      for (let y = 0; y < h; y += 64) { ctx.fillStyle = 'rgba(0,0,0,0.07)'; ctx.fillRect(0, y, w, 3); }
      for (let x = 0; x < w; x += 64) { ctx.fillStyle = 'rgba(0,0,0,0.05)'; ctx.fillRect(x, 0, 2, h); }
    }
    for (let i = 0; i < 1200; i++) { const v = r() > 0.5 ? 255 : 0; ctx.fillStyle = `rgba(${v},${v},${v},0.035)`; ctx.fillRect(r() * w, r() * h, 2 + r() * 5, 2 + r() * 5); }
    if (opts.windows !== false) {
      const cols = opts.cols || 4, rows = opts.rows || 3;
      const cw = w / cols, ch = h / rows;
      const pad = opts.pad ?? 16;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          if (opts.rubble && r() < 0.2) continue;
          const x = col * cw + pad, y = row * ch + (opts.topPad ?? 14), ww = cw - pad * 2, wh = ch - (opts.topPad ?? 14) - 14;
          // frame
          ctx.fillStyle = opts.frame || 'rgba(30,32,36,0.9)'; ctx.fillRect(x - 4, y - 4, ww + 8, wh + 8);
          // glass gradient
          const lit = r() < (opts.litChance ?? 0.18);
          const g = ctx.createLinearGradient(x, y, x + ww, y + wh);
          if (lit) { g.addColorStop(0, '#ffe9a8'); g.addColorStop(1, '#e3a84d'); }
          else { g.addColorStop(0, '#5d7f99'); g.addColorStop(0.5, '#2a3f52'); g.addColorStop(1, '#16222e'); }
          ctx.fillStyle = g; ctx.fillRect(x, y, ww, wh);
          // mullion
          ctx.fillStyle = opts.frame || 'rgba(30,32,36,0.9)';
          ctx.fillRect(x + ww / 2 - 2, y, 4, wh);
          if (wh > 46) ctx.fillRect(x, y + wh / 2 - 2, ww, 4);
          // reflection
          ctx.fillStyle = 'rgba(255,255,255,0.16)';
          ctx.beginPath(); ctx.moveTo(x + 4, y + wh - 4); ctx.lineTo(x + ww * 0.45, y + 4); ctx.lineTo(x + ww * 0.62, y + 4); ctx.lineTo(x + 4 + ww * 0.22, y + wh - 4); ctx.fill();
        }
      }
      if (opts.door) {
        const dw = cw * 0.34, dh = ch * 0.62, dx = w / 2 - dw / 2, dy = h - dh;
        ctx.fillStyle = '#2b2420'; ctx.fillRect(dx - 5, dy - 5, dw + 10, dh + 5);
        ctx.fillStyle = opts.doorColor || '#4b3a2c'; ctx.fillRect(dx, dy, dw, dh);
        ctx.fillStyle = '#c8b06a'; ctx.fillRect(dx + dw - 10, dy + dh * 0.5, 4, 10);
        ctx.fillStyle = '#1d2b36'; ctx.fillRect(dx + 6, dy + 8, dw - 12, dh * 0.35);
      }
    }
    if (opts.stripe) { ctx.fillStyle = opts.stripe; ctx.fillRect(0, 0, w, 14); ctx.fillRect(0, h - 14, w, 14); }
  }, { repeat: opts.repeat || [1, 1] });
}

// A storefront glass strip texture (big panes + door).
export function storefrontTexture(key, baseHex, glassHex, opts = {}) {
  return canvasTex(`front_${key}`, 512, 256, (ctx, w, h) => {
    ctx.fillStyle = baseHex; ctx.fillRect(0, 0, w, h);
    const r = mulberry(opts.seed || 99);
    // top sign band
    const bandH = 54;
    ctx.fillStyle = opts.band || '#1d2733'; ctx.fillRect(0, 0, w, bandH);
    if (opts.sign) {
      ctx.fillStyle = opts.signColor || '#f4e3b2';
      ctx.font = `bold 34px "Trebuchet MS", sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(opts.sign, w / 2, bandH / 2 + 2);
    }
    // glass panes
    const panes = 4, gap = 14, x0 = 18, pw = (w - x0 * 2 - gap * (panes - 1)) / panes, py = bandH + 16, ph = h - py - 46;
    for (let i = 0; i < panes; i++) {
      const x = x0 + i * (pw + gap);
      ctx.fillStyle = '#1b1d22'; ctx.fillRect(x - 4, py - 4, pw + 8, ph + 8);
      const g = ctx.createLinearGradient(x, py, x + pw, py + ph);
      g.addColorStop(0, glassHex); g.addColorStop(0.55, '#20303f'); g.addColorStop(1, '#111a23');
      ctx.fillStyle = g; ctx.fillRect(x, py, pw, ph);
      // reflection streak
      ctx.fillStyle = 'rgba(255,255,255,0.13)';
      ctx.beginPath(); ctx.moveTo(x + 10, py + ph); ctx.lineTo(x + pw * 0.55, py); ctx.lineTo(x + pw * 0.8, py); ctx.lineTo(x + 10 + pw * 0.25, py + ph); ctx.fill();
      // crack on random pane
      if (r() < 0.4) {
        ctx.strokeStyle = 'rgba(230,240,255,0.5)'; ctx.lineWidth = 1.5; ctx.beginPath();
        let cx = x + r() * pw, cy = py + r() * ph; ctx.moveTo(cx, cy);
        for (let k = 0; k < 5; k++) { cx += (r() - 0.5) * 40; cy += (r() - 0.5) * 40; ctx.lineTo(cx, cy); }
        ctx.stroke();
      }
      if (opts.shelves) {
        for (let s = 0; s < 3; s++) {
          const sy = py + 40 + s * 46;
          ctx.fillStyle = 'rgba(15,18,22,0.55)'; ctx.fillRect(x + 6, sy, pw - 12, 5);
          for (let k = 0; k < 5; k++) {
            if (r() < 0.35) continue;
            ctx.fillStyle = ['#c94f3d', '#d9a441', '#4d8f6b', '#5b7fb5', '#d0c7b0'][Math.floor(r() * 5)];
            ctx.fillRect(x + 10 + k * (pw - 20) / 5 + r() * 4, sy - 16, 12 + r() * 6, 16);
          }
        }
      }
    }
    // door
    const dx = w - x0 - 74, dy = bandH + 40, dh = h - dy - 8;
    ctx.fillStyle = '#15171b'; ctx.fillRect(dx - 5, dy - 5, 80, dh + 8);
    ctx.fillStyle = glassHex; ctx.fillRect(dx, dy, 70, dh - 4);
    ctx.fillStyle = 'rgba(255,255,255,0.2)'; ctx.fillRect(dx + 44, dy + dh * 0.5, 6, 22);
    // sidewalk / curb strip
    ctx.fillStyle = '#7f807d'; ctx.fillRect(0, h - 22, w, 22);
    ctx.fillStyle = 'rgba(0,0,0,0.15)'; for (let x = 0; x < w; x += 64) ctx.fillRect(x, h - 22, 2, 22);
  }, { clamp: true });
}

export function signTexture(text, opts = {}) {
  const key = `sign|${text}|${opts.bg || ''}|${opts.fg || ''}|${opts.w || 512}|${opts.h || 128}|${opts.sub || ''}`;
  const w = opts.w || 512, h = opts.h || 128;
  return canvasTex(key, w, h, (ctx) => {
    ctx.fillStyle = opts.bg || '#13212e'; ctx.fillRect(0, 0, w, h);
    if (opts.border !== false) { ctx.strokeStyle = opts.borderColor || 'rgba(255,255,255,0.25)'; ctx.lineWidth = Math.max(3, h * 0.04); ctx.strokeRect(ctx.lineWidth / 2, ctx.lineWidth / 2, w - ctx.lineWidth, h - ctx.lineWidth); }
    const r = mulberry(text.length * 77 + 5);
    for (let i = 0; i < 300; i++) { ctx.fillStyle = `rgba(255,255,255,${r() * 0.035})`; ctx.fillRect(r() * w, r() * h, 3 + r() * 8, 2 + r() * 4); }
    ctx.fillStyle = opts.fg || '#f6e7c1';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const fam = opts.font || `"Bebas Neue", "Arial Narrow", Impact, sans-serif`;
    const size = opts.sub ? h * 0.48 : h * 0.62;
    ctx.font = `${opts.weight || ''} ${size}px ${fam}`;
    ctx.fillText(text, w / 2, opts.sub ? h * 0.4 : h * 0.54, w * 0.92);
    if (opts.sub) { ctx.font = `${h * 0.2}px "Inter", Arial, sans-serif`; ctx.fillStyle = opts.subColor || opts.fg || '#f6e7c1'; ctx.fillText(opts.sub, w / 2, h * 0.78, w * 0.9); }
    if (opts.stripes) {
      ctx.fillStyle = opts.stripes;
      for (let x = -h; x < w; x += 40) { ctx.beginPath(); ctx.moveTo(x, h); ctx.lineTo(x + 20, h); ctx.lineTo(x + 20 + 30, h - 18); ctx.lineTo(x + 30, h - 18); ctx.fill(); }
    }
  }, { clamp: true });
}

export function glowTexture(hex = '#ffffff') {
  return canvasTex(`glow_${hex}`, 128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, hex); g.addColorStop(0.35, hex); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }, { clamp: true });
}

export function moonTexture() {
  return canvasTex('moon', 256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w * 0.42, h * 0.4, 10, w / 2, h / 2, w / 2);
    g.addColorStop(0, '#fffdf2'); g.addColorStop(0.7, '#e9e3c8'); g.addColorStop(1, '#cfc7a8');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(w / 2, h / 2, w / 2 - 2, 0, 7); ctx.fill();
    const r = mulberry(123);
    for (let i = 0; i < 14; i++) {
      ctx.fillStyle = `rgba(140,132,110,${0.1 + r() * 0.18})`;
      ctx.beginPath(); ctx.ellipse(w * 0.2 + r() * w * 0.6, h * 0.2 + r() * h * 0.6, 6 + r() * 26, 5 + r() * 20, r() * 3, 0, 7); ctx.fill();
    }
  }, { clamp: true });
}

export function warningStripeTexture() {
  return canvasTex('warnstripe', 128, 32, (ctx, w, h) => {
    ctx.fillStyle = '#e0b23a'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#22242a';
    for (let x = -h; x < w + h; x += 32) { ctx.beginPath(); ctx.moveTo(x, h); ctx.lineTo(x + 16, h); ctx.lineTo(x + 16 + h, 0); ctx.lineTo(x + h, 0); ctx.fill(); }
  });
}

export function flagCanadaTexture() {
  return canvasTex('flag_canada', 256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d52b1e'; ctx.fillRect(0, 0, w * 0.25, h); ctx.fillRect(w * 0.75, 0, w * 0.25, h);
    // maple leaf (simplified 11-point)
    ctx.save(); ctx.translate(w / 2, h / 2); ctx.scale(h / 100, h / 100);
    ctx.beginPath();
    const pts = [[0, -44], [9, -25], [24, -30], [19, -12], [33, -4], [15, 9], [20, 26], [4, 18], [0, 34], [-4, 18], [-20, 26], [-15, 9], [-33, -4], [-19, -12], [-24, -30], [-9, -25]];
    pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath();
    ctx.fillStyle = '#d52b1e'; ctx.fill(); ctx.fillRect(-3, 30, 6, 16); ctx.restore();
  }, { clamp: true });
}

export function zebraTexture() {
  return canvasTex('zebra', 256, 64, (ctx, w, h) => {
    ctx.fillStyle = '#33363c'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#e6e2d4';
    for (let x = 6; x < w; x += 34) ctx.fillRect(x, 4, 20, h - 8);
  });
}
