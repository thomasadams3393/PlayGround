// PRIMORDIA — shared helpers for stage 2–5 controllers
import { TAU, clamp, hexToRgb } from './util.js';

export function fitCanvas(canvas, app, view) {
  const dpr = Math.min(window.devicePixelRatio || 1, app.quality === 'ultra' ? 2 : app.quality === 'balanced' ? 1.5 : 1.15);
  const w = Math.max(320, window.innerWidth), h = Math.max(320, window.innerHeight);
  view.w = w; view.h = h; view.dpr = dpr;
  canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
  return dpr;
}

export class TouchJoystick {
  constructor(zone, knob) {
    this.zone = zone; this.knob = knob; this.id = null; this.x = 0; this.y = 0; this.cx = 0; this.cy = 0;
    zone.addEventListener('pointerdown', e => {
      if (this.id !== null) return;
      e.preventDefault(); e.stopPropagation();
      this.id = e.pointerId; zone.setPointerCapture(e.pointerId);
      const base = zone.querySelector('.st-joy-base') || zone; const r = base.getBoundingClientRect();
      this.cx = r.left + r.width / 2; this.cy = r.top + r.height / 2; this.update(e.clientX, e.clientY);
    });
    zone.addEventListener('pointermove', e => { if (e.pointerId !== this.id) return; e.preventDefault(); this.update(e.clientX, e.clientY); });
    const end = e => { if (e.pointerId !== this.id) return; this.id = null; this.x = 0; this.y = 0; this.knob.style.transform = 'translate(-50%, -50%)'; };
    zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);
  }
  update(cx, cy) {
    let dx = (cx - this.cx) / 42, dy = (cy - this.cy) / 42; const m = Math.hypot(dx, dy);
    if (m > 1) { dx /= m; dy /= m; } if (m < 0.14) { dx = 0; dy = 0; }
    this.x = dx; this.y = dy;
    this.knob.style.transform = `translate(calc(-50% + ${(dx * 34).toFixed(1)}px), calc(-50% + ${(dy * 34).toFixed(1)}px))`;
  }
  reset() { this.id = null; this.x = 0; this.y = 0; if (this.knob) this.knob.style.transform = 'translate(-50%, -50%)'; }
}

export function keyVector(keys, map) {
  let x = 0, y = 0;
  const m = map || { up: ['KeyW', 'ArrowUp'], down: ['KeyS', 'ArrowDown'], left: ['KeyA', 'ArrowLeft'], right: ['KeyD', 'ArrowRight'] };
  if (m.left.some(k => keys.has(k))) x -= 1; if (m.right.some(k => keys.has(k))) x += 1;
  if (m.up.some(k => keys.has(k))) y -= 1; if (m.down.some(k => keys.has(k))) y += 1;
  const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; }
  return { x, y };
}

export function rgba(hex, a = 1) {
  const [r, g, b] = hexToRgb(hex || '#5cf2d6');
  return `rgba(${r},${g},${b},${a})`;
}

export function rr(ctx, x, y, w, h, r) {
  r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
}

export function ellipse(ctx, x, y, rx, ry, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); }

export function bar(ctx, x, y, w, h, pct, col, bg = 'rgba(0,0,0,.5)') {
  rr(ctx, x, y, w, h, h / 2); ctx.fillStyle = bg; ctx.fill();
  if (pct > 0) { rr(ctx, x, y, Math.max(h, w * clamp(pct, 0, 1)), h, h / 2); ctx.fillStyle = col; ctx.fill(); }
}

export function text(ctx, str, x, y, { size = 12, color = '#eaf4fa', align = 'center', weight = 600, font = 'Inter, system-ui, sans-serif', shadow = true, baseline = 'middle' } = {}) {
  ctx.save();
  ctx.font = `${weight} ${size}px ${font}`; ctx.textAlign = align; ctx.textBaseline = baseline;
  if (shadow) { ctx.fillStyle = 'rgba(0,0,0,.65)'; ctx.fillText(str, x + 1, y + 1.5); }
  ctx.fillStyle = color; ctx.fillText(str, x, y); ctx.restore();
}

export function glow(ctx, x, y, r, color, alpha = 0.5) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, rgba(color, alpha)); g.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
}

// A softly glowing star node used by cosmos-like maps
export function drawStarNode(ctx, x, y, r, color, t = 0, pulse = 1) {
  const pr = r * (1 + 0.08 * Math.sin(t * 2 + x * 0.03));
  const g = ctx.createRadialGradient(x, y, 0, x, y, pr * 5.5);
  g.addColorStop(0, rgba(color, 0.5)); g.addColorStop(0.35, rgba(color, 0.16)); g.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, pr * 5.5, 0, TAU); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, pr * 0.55, 0, TAU); ctx.fill();
  ctx.fillStyle = color; ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.arc(x, y, pr * 0.8, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
  if (pulse) { ctx.strokeStyle = rgba(color, 0.35 + 0.25 * Math.sin(t * 2.4 + x)); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y, pr * 2.2, 0, TAU); ctx.stroke(); }
}

export function fmtTime(sec) { const m = Math.floor(sec / 60), s = Math.floor(sec % 60); return `${m}:${String(s).padStart(2, '0')}`; }
