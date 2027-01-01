// PRIMORDIA — shaded 2D cell illustration shared by Cellbound gameplay and the Cell Creator
import { CELL_PARTS } from './data.js';
import { TAU, clamp, mixHex, shade, hexToRgb } from './util.js';

function normT(t) { return t % 1000; }

export function drawHelixCrown(ctx, x, y, s, time, opts = {}) {
  const { split = false, glow = 1 } = opts;
  const positions = split ? [[-8 * s, 0], [8 * s, 0]] : [[0, 0]];
  const scale = split ? s * 0.72 : s;
  for (const [ox, oy] of positions) {
    ctx.save();
    ctx.translate(x + ox, y + oy);
    ctx.scale(scale, scale);
    ctx.globalCompositeOperation = 'lighter';
    const grd = ctx.createRadialGradient(0, -16, 1, 0, -16, 24);
    grd.addColorStop(0, `rgba(255,214,110,${0.34 * glow})`);
    grd.addColorStop(0.45, `rgba(90,255,230,${0.15 * glow})`);
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(0, -16, 24, 0, TAU); ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    const turns = 2.2, height = 31, width = 7.2, N = 46, phase = time * 1.1;
    const pt = (t, side) => {
      const a = t * turns * TAU + phase + (side ? Math.PI : 0);
      return [Math.cos(a) * width * (0.72 + 0.28 * Math.sin(t * Math.PI)), -height + 2 + t * height + Math.sin(a) * 1.1];
    };
    // rungs first
    for (let i = 0; i <= 12; i++) {
      const t = i / 12; const [ax, ay] = pt(t, 0), [bx, by] = pt(t, 1);
      ctx.strokeStyle = i % 2 ? 'rgba(255,222,154,0.9)' : 'rgba(120,255,236,0.88)';
      ctx.lineWidth = 1.05; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
    }
    for (const side of [0, 1]) {
      ctx.beginPath();
      for (let i = 0; i <= N; i++) { const [px, py] = pt(i / N, side); if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
      ctx.strokeStyle = side ? '#7ff9e3' : '#ffd66e'; ctx.lineWidth = 2.3; ctx.lineCap = 'round';
      ctx.shadowColor = side ? '#61ffe6' : '#ffbb45'; ctx.shadowBlur = 8; ctx.stroke(); ctx.shadowBlur = 0;
    }
    ctx.fillStyle = '#fff2c4'; ctx.beginPath(); ctx.arc(0, -height - 1, 2.2, 0, TAU); ctx.fill();
    ctx.restore();
  }
}

export function drawCell(ctx, spec, x, y, radius, time, opts = {}) {
  const parts = spec.parts || [];
  const R = 22;
  const col = spec.color || '#45e0c0';
  const accent = spec.accent || '#ffc65c';
  const biolum = spec.biolum !== false;
  const bioCol = spec.biolumColor || '#6fffe8';
  const heading = opts.heading ?? spec.heading ?? 0;
  const t = normT(time || 0);
  const energy = opts.energy ?? 0;
  const alpha = opts.alpha ?? 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(heading);
  ctx.scale(radius / R, radius / R);
  ctx.globalAlpha = alpha;

  // soft bioluminescent halo
  if (biolum || spec.genesis) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const halo = ctx.createRadialGradient(0, 0, R * 0.5, 0, 0, R * 3.1);
    halo.addColorStop(0, rgba(bioCol, 0.24 + energy * 0.12));
    halo.addColorStop(0.4, rgba(bioCol, 0.1 + energy * 0.06));
    halo.addColorStop(1, rgba(bioCol, 0));
    ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(0, 0, R * 3.1, 0, TAU); ctx.fill();
    ctx.restore();
  }

  const flagella = parts.filter(p => p.type === 'flagellum');
  const cilia = parts.filter(p => p.type === 'cilia');
  const jets = parts.filter(p => p.type === 'jet');
  const spikes = parts.filter(p => p.type === 'spike');
  const poisons = parts.filter(p => p.type === 'poison');
  const electrics = parts.filter(p => p.type === 'electric');
  const eyes = parts.filter(p => p.type === 'eye');
  const mouths = parts.filter(p => p.type.startsWith('mouth_'));
  const crowns = parts.filter(p => p.type === 'crown');

  // 1. appendages behind the body
  for (const p of flagella) {
    const a = p.angle, len = 42 + 5 * Math.sin(t * 2 + (p.isMirror ? 1 : 0));
    ctx.save(); ctx.rotate(a);
    const wob = Math.sin(t * 6.2 + (p.isMirror ? 1.7 : 0)) * 5.5;
    ctx.beginPath(); ctx.moveTo(R * 0.86, 0);
    ctx.bezierCurveTo(R * 1.25, wob, R * 0.7 + len * 0.55, -wob * 1.4, R * 0.8 + len, wob * 1.1);
    ctx.strokeStyle = shade(col, -0.18); ctx.lineWidth = 4.6; ctx.lineCap = 'round';
    ctx.shadowColor = biolum ? bioCol : 'transparent'; ctx.shadowBlur = biolum ? 6 : 0;
    ctx.stroke(); ctx.shadowBlur = 0;
    ctx.strokeStyle = rgba(mixHex(col, '#ffffff', 0.55), 0.55); ctx.lineWidth = 1.4; ctx.stroke();
    ctx.restore();
  }
  for (const p of cilia) {
    const a = p.angle;
    for (let k = -4; k <= 4; k++) {
      const aa = a + k * 0.065, base = R * 0.94, len = 8 + Math.sin(t * 8 + k + (p.isMirror ? 1.3 : 0)) * 2.5;
      ctx.beginPath(); ctx.moveTo(Math.cos(aa) * base, Math.sin(aa) * base);
      ctx.lineTo(Math.cos(aa + Math.sin(t * 7 + k) * 0.22) * (base + len), Math.sin(aa + Math.sin(t * 7 + k) * 0.22) * (base + len));
      ctx.strokeStyle = rgba(mixHex(col, '#ffffff', 0.35), 0.78); ctx.lineWidth = 1.7; ctx.lineCap = 'round'; ctx.stroke();
    }
  }
  for (const p of spikes) {
    ctx.save(); ctx.rotate(p.angle); ctx.translate(R * 0.92, 0);
    const len = 15, w = 4.4;
    const g = ctx.createLinearGradient(0, 0, len, 0); g.addColorStop(0, shade(accent, -0.05)); g.addColorStop(1, '#fff6d9');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-2, -w); ctx.quadraticCurveTo(len * 0.62, -w * 0.55, len, 0); ctx.quadraticCurveTo(len * 0.62, w * 0.55, -2, w); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = shade(accent, -0.35); ctx.lineWidth = 1; ctx.stroke();
    ctx.restore();
  }
  for (const p of poisons) {
    ctx.save(); ctx.rotate(p.angle); ctx.translate(R * 1.04, 0);
    ctx.fillStyle = rgba('#b6ff5a', 0.82); ctx.beginPath(); ctx.arc(3, 0, 6.2, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#5c9a2e'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = 'rgba(230,255,160,0.75)';
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(1 + k * 2, Math.sin(t * 3 + k * 2) * 2.4, 1.5, 0, TAU); ctx.fill(); }
    ctx.restore();
  }
  for (const p of jets) {
    ctx.save(); ctx.rotate(p.angle); ctx.translate(R * 0.9, 0);
    ctx.fillStyle = shade(accent, -0.1); ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(9, -3.6); ctx.lineTo(9, 3.6); ctx.lineTo(0, 5); ctx.closePath(); ctx.fill();
    if (energy > 0.02) {
      ctx.globalCompositeOperation = 'lighter';
      const len = 14 + 22 * energy + Math.sin(t * 30) * 3;
      const g = ctx.createLinearGradient(8, 0, 8 + len, 0); g.addColorStop(0, 'rgba(255,255,255,0.95)'); g.addColorStop(0.35, rgba(bioCol, 0.75)); g.addColorStop(1, rgba(bioCol, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(8, -4.5); ctx.lineTo(8 + len, 0); ctx.lineTo(8, 4.5); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  for (const p of electrics) {
    ctx.save(); ctx.rotate(p.angle); ctx.translate(R * 0.98, 0);
    ctx.strokeStyle = rgba('#9be8ff', 0.85); ctx.lineWidth = 2; ctx.lineJoin = 'round';
    const arcs = 3;
    for (let k = 0; k < arcs; k++) {
      const ph = t * 12 + k * 2.1; if (Math.sin(ph) < -0.25) continue;
      ctx.beginPath(); let px = 0, py = (k - 1) * 5;
      ctx.moveTo(0, py * 0.5);
      for (let s = 1; s <= 4; s++) { px = s * 6.2 + Math.random() * 3 - 1.5; py = py + (Math.random() - 0.5) * 8; ctx.lineTo(px, py); }
      ctx.shadowColor = '#59d8ff'; ctx.shadowBlur = 7; ctx.stroke(); ctx.shadowBlur = 0;
    }
    ctx.restore();
  }

  // 2. body blob
  const pulse = 1 + Math.sin(t * 2.6) * 0.018;
  const bodyGrad = ctx.createRadialGradient(-R * 0.34, -R * 0.4, R * 0.1, 0, 0, R * 1.25);
  bodyGrad.addColorStop(0, shade(col, 0.42)); bodyGrad.addColorStop(0.4, col); bodyGrad.addColorStop(0.82, shade(col, -0.28)); bodyGrad.addColorStop(1, shade(col, -0.52));
  ctx.beginPath();
  const N = 26;
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * TAU;
    const wob = 1 + Math.sin(a * 3 + t * 1.7) * 0.035 + Math.sin(a * 5 - t * 1.1) * 0.018;
    const rx = R * 1.06 * pulse * wob, ry = R * 0.9 * pulse * wob;
    const px = Math.cos(a) * rx, py = Math.sin(a) * ry;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = bodyGrad; ctx.fill();
  ctx.save(); ctx.clip();
  // membrane depth
  const rim = ctx.createRadialGradient(-R * 0.25, -R * 0.3, R * 0.5, 0, 0, R * 1.2);
  rim.addColorStop(0.55, 'rgba(0,0,0,0)'); rim.addColorStop(1, 'rgba(0,10,16,0.42)');
  ctx.fillStyle = rim; ctx.fillRect(-R * 1.3, -R * 1.3, R * 2.6, R * 2.6);
  // patterns
  const pat = spec.pattern || 'spots';
  if (pat === 'spots') {
    const seedR = (spec.seed || 1) % 100;
    for (let i = 0; i < 13; i++) {
      const a = i * 2.399 + seedR, rr = Math.sqrt((i + 0.5) / 13) * R * 0.82;
      ctx.fillStyle = rgba(accent, 0.34 + (i % 3) * 0.1);
      ctx.beginPath(); ctx.ellipse(Math.cos(a) * rr, Math.sin(a) * rr * 0.8, 3 + (i % 3) * 1.2, 2.2 + (i % 2) * 1.2, a, 0, TAU); ctx.fill();
    }
  } else if (pat === 'stripes') {
    ctx.strokeStyle = rgba(accent, 0.38); ctx.lineWidth = 4.2;
    for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.ellipse(i * 9.5, 0, 3.6, R * 1.06, 0, 0, TAU); ctx.stroke(); }
  } else if (pat === 'veins') {
    ctx.strokeStyle = rgba(mixHex(accent, col, 0.35), 0.55); ctx.lineWidth = 1.5;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath(); ctx.moveTo(-R * 0.2, (i - 2) * 4.6);
      ctx.quadraticCurveTo(R * 0.3, (i - 2) * 7 + Math.sin(i) * 5, R * 0.95, (i - 2) * 5.5); ctx.stroke();
    }
  }
  // bioluminescent specks
  if (biolum) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 16; i++) {
      const a = i * 2.1 + t * 0.12, rr = (0.2 + ((i * 37) % 70) / 100) * R;
      const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 2 + i * 1.8));
      ctx.fillStyle = rgba(bioCol, 0.5 * tw); ctx.beginPath(); ctx.arc(Math.cos(a) * rr, Math.sin(a) * rr * 0.8, 1.25 + (i % 3) * 0.4, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();
  // membrane outline and highlight
  ctx.strokeStyle = rgba(mixHex(col, '#ffffff', 0.5), 0.55); ctx.lineWidth = 1.7; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.42)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.ellipse(-2, -1, R * 0.76, R * 0.62, 0, Math.PI * 1.08, Math.PI * 1.48); ctx.stroke();

  // 3. organelles
  ctx.fillStyle = rgba(shade(col, -0.48), 0.72); ctx.beginPath(); ctx.ellipse(-4, 2, 8.2, 6.4, -0.4, 0, TAU); ctx.fill();
  ctx.fillStyle = rgba(shade(col, -0.25), 0.9); ctx.beginPath(); ctx.arc(-5.5, 0.4, 3.1, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.beginPath(); ctx.arc(-6.5, -0.7, 1.1, 0, TAU); ctx.fill();
  for (let i = 0; i < 4; i++) {
    const a = t * 0.28 + i * 1.7, rr = 10 + (i % 2) * 3;
    ctx.fillStyle = rgba(mixHex(accent, '#ffffff', 0.15), 0.55);
    ctx.beginPath(); ctx.ellipse(Math.cos(a) * rr - 1, Math.sin(a) * rr * 0.7 + 2, 3.2, 1.9, a, 0, TAU); ctx.fill();
  }

  // 4. facial parts
  for (const m of mouths) {
    ctx.save(); ctx.rotate(m.angle); ctx.translate(R * 0.84, 0);
    const open = 0.55 + 0.3 * Math.sin(t * 3.2);
    if (m.type === 'mouth_carn') {
      ctx.fillStyle = '#3a0f1e'; ctx.beginPath(); ctx.ellipse(0, 0, 8.2, 6.8 * open, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#ffeede';
      for (let k = -2; k <= 2; k++) {
        ctx.beginPath(); ctx.moveTo(3 + Math.abs(k) * -1.2, k * 2.6 * open - 1); ctx.lineTo(0.3, k * 2.6 * open); ctx.lineTo(3, k * 2.6 * open + 1); ctx.closePath(); ctx.fill();
      }
      ctx.strokeStyle = '#ff7c8a'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.ellipse(0, 0, 8.2, 6.8 * open, 0, 0, TAU); ctx.stroke();
    } else if (m.type === 'mouth_herb') {
      ctx.fillStyle = '#1b4a44'; ctx.beginPath(); ctx.ellipse(0, 0, 6, 4.6 * open, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#b9ffe2'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(0, 0, 6, 4.6 * open, 0, 0, TAU); ctx.stroke();
      for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(1, k * 2.4); ctx.lineTo(5.5, k * 2.9 * open); ctx.stroke(); }
    } else {
      ctx.fillStyle = '#31152c'; ctx.beginPath(); ctx.ellipse(0, 0, 7.4, 6.2 * open, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#ffd08a'; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.ellipse(0, 0, 7.4, 6.2 * open, 0, 0, TAU); ctx.stroke();
      ctx.fillStyle = '#fff1dc';
      ctx.beginPath(); ctx.moveTo(3.5, -4.2 * open); ctx.lineTo(0.5, -1.3 * open); ctx.lineTo(3.5, -0.5 * open); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(3.5, 4.2 * open); ctx.lineTo(0.5, 1.3 * open); ctx.lineTo(3.5, 0.5 * open); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  if (!mouths.length) {
    // tiny pore if mouth was removed
    ctx.fillStyle = 'rgba(10,20,25,0.45)'; ctx.beginPath(); ctx.ellipse(R * 0.74, 0, 3, 1.6, 0, 0, TAU); ctx.fill();
  }
  for (const e of eyes) {
    ctx.save(); ctx.rotate(e.angle * 0.55); ctx.translate(R * 0.62, Math.sin(e.angle) * R * 0.28);
    ctx.fillStyle = '#f4fbff'; ctx.beginPath(); ctx.ellipse(0, 0, 5.2, 4.2, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#0a1a22'; ctx.beginPath(); ctx.arc(1.7, 0.2, 2.45, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0.9, -0.8, 0.9, 0, TAU); ctx.fill();
    ctx.restore();
  }

  // 5. Genesis Helix Crown (true double helix, merged or split across the dorsal ridge)
  for (const c of crowns) {
    const split = !!c.split;
    drawHelixCrown(ctx, 6, -R * 0.82, 0.86, t, { split, glow: 1 });
  }

  ctx.restore();
}

function rgba(hex, a) { const [r, g, b] = hexToRgb(hex); return `rgba(${r},${g},${b},${a})`; }
