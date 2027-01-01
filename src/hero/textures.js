import * as THREE from 'three';

let softTex = null;
export function softCircleTexture() {
  if (softTex) return softTex;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.25, 'rgba(255,255,255,0.85)');
  grd.addColorStop(0.55, 'rgba(255,255,255,0.3)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  softTex = new THREE.CanvasTexture(c);
  softTex.colorSpace = THREE.SRGBColorSpace;
  return softTex;
}

export function makePatternTexture(pattern, primary) {
  if (!pattern || pattern === 'solid') return null;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = primary;
  g.fillRect(0, 0, 256, 256);
  g.lineCap = 'round';
  g.lineJoin = 'round';
  if (pattern === 'hex') {
    g.strokeStyle = 'rgba(255,255,255,0.14)';
    g.lineWidth = 2;
    const r = 22, h = r * Math.sqrt(3);
    for (let row = -1; row < 9; row++) {
      for (let col = -1; col < 8; col++) {
        const cx = col * r * 1.5, cy = row * h + (col % 2 ? h / 2 : 0);
        g.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = Math.PI / 3 * i;
          const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
          if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
        }
        g.closePath(); g.stroke();
      }
    }
    g.fillStyle = 'rgba(255,255,255,0.035)';
    for (let i = 0; i < 40; i++) g.fillRect(Math.random() * 256, Math.random() * 256, 16, 16);
  } else if (pattern === 'carbon') {
    for (let i = -256; i < 512; i += 16) {
      g.strokeStyle = i % 32 === 0 ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.2)';
      g.lineWidth = 6;
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 256, 256); g.stroke();
      g.beginPath(); g.moveTo(i + 256, 0); g.lineTo(i, 256); g.stroke();
    }
  } else if (pattern === 'stripes') {
    g.strokeStyle = 'rgba(255,255,255,0.13)';
    g.lineWidth = 18;
    for (let i = -256; i < 512; i += 64) {
      g.beginPath(); g.moveTo(i, 256); g.lineTo(i + 128, 128); g.lineTo(i + 256, 256); g.stroke();
    }
  } else if (pattern === 'scales') {
    g.strokeStyle = 'rgba(255,255,255,0.16)';
    g.lineWidth = 2.5;
    for (let row = 0; row < 10; row++) {
      for (let col = 0; col < 10; col++) {
        const cx = col * 32 + (row % 2 ? 16 : 0), cy = row * 28;
        g.beginPath(); g.arc(cx, cy, 19, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
      }
    }
    g.fillStyle = 'rgba(0,0,0,0.08)';
    for (let row = 0; row < 10; row++) for (let col = 0; col < 10; col++) {
      const cx = col * 32 + (row % 2 ? 16 : 0), cy = row * 28 + 14;
      g.beginPath(); g.arc(cx, cy, 12, 0, Math.PI); g.fill();
    }
  } else if (pattern === 'camo') {
    const cols = ['rgba(255,255,255,0.13)', 'rgba(0,0,0,0.24)', 'rgba(255,255,255,0.06)'];
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 34; i++) {
      g.fillStyle = cols[i % 3];
      const x = rnd() * 256, y = rnd() * 256, rx = 18 + rnd() * 34, ry = 8 + rnd() * 18;
      g.beginPath(); g.ellipse(x, y, rx, ry, rnd() * 3, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(x + 300 - 256 * 0, y, rx, ry, 0, 0, Math.PI * 2); g.fill();
    }
  } else if (pattern === 'circuits') {
    g.strokeStyle = 'rgba(255,255,255,0.18)';
    g.lineWidth = 2.5;
    for (let i = 0; i < 16; i++) {
      let x = 16 + (i * 53) % 224, y = 16 + (i * 97) % 224;
      g.beginPath(); g.moveTo(x, y);
      for (let s = 0; s < 4; s++) {
        if (s % 2 === 0) x += (i % 2 ? 1 : -1) * (16 + (i * 7) % 28); else y += (i % 3 ? 1 : -1) * (16 + (i * 5) % 24);
        g.lineTo(x, y);
      }
      g.stroke();
      g.fillStyle = 'rgba(255,255,255,0.32)';
      g.beginPath(); g.arc(x, y, 4, 0, Math.PI * 2); g.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function starPath(g, cx, cy, outer, inner, points = 5) {
  g.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 ? inner : outer;
    const a = -Math.PI / 2 + i * Math.PI / points;
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
    if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
  }
  g.closePath();
}

export function makeEmblemTexture(emblem, color, letter = 'A') {
  if (!emblem || emblem === 'none') return null;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 256, 256);
  g.save();
  g.translate(128, 128);
  const grad = g.createLinearGradient(-100, -110, 100, 110);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.22, color);
  grad.addColorStop(0.8, color);
  grad.addColorStop(1, '#5c3c0a');
  // soft dark backing so emblems pop on bright suits
  g.shadowColor = 'rgba(0,0,0,0.65)';
  g.shadowBlur = 12;
  g.shadowOffsetY = 4;
  g.fillStyle = grad;
  g.strokeStyle = 'rgba(10,10,20,0.65)';
  g.lineWidth = 8;
  g.lineJoin = 'round';
  if (emblem === 'bolt') {
    g.beginPath();
    g.moveTo(24, -112); g.lineTo(-56, 8); g.lineTo(-6, 8); g.lineTo(-30, 112); g.lineTo(62, -22); g.lineTo(8, -22); g.closePath();
    g.fill(); g.stroke();
  } else if (emblem === 'star') {
    starPath(g, 0, 2, 108, 46, 5); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.3)'; starPath(g, 0, 2, 48, 22, 5); g.fill();
  } else if (emblem === 'shield') {
    g.beginPath(); g.moveTo(0, -112); g.lineTo(92, -78); g.lineTo(80, 20); g.quadraticCurveTo(60, 84, 0, 118); g.quadraticCurveTo(-60, 84, -80, 20); g.lineTo(-92, -78); g.closePath();
    g.fill(); g.stroke();
    g.fillStyle = 'rgba(8,12,30,0.75)'; g.beginPath(); g.moveTo(0, -76); g.lineTo(56, -54); g.lineTo(48, 10); g.quadraticCurveTo(36, 54, 0, 78); g.quadraticCurveTo(-36, 54, -48, 10); g.lineTo(-56, -54); g.closePath(); g.fill();
    g.fillStyle = grad; starPath(g, 0, -8, 40, 17, 5); g.fill();
  } else if (emblem === 'eagle') {
    const wing = (s) => {
      g.beginPath();
      g.moveTo(s * 16, -4); g.quadraticCurveTo(s * 62, -80, s * 122, -70);
      g.quadraticCurveTo(s * 96, -46, s * 92, -34);
      g.quadraticCurveTo(s * 112, -36, s * 118, -14);
      g.quadraticCurveTo(s * 88, -16, s * 80, -4);
      g.quadraticCurveTo(s * 98, 0, s * 98, 16);
      g.quadraticCurveTo(s * 60, 2, s * 30, 24); g.lineTo(s * 12, 46); g.closePath();
      g.fill(); g.stroke();
    };
    wing(1); wing(-1);
    g.beginPath(); g.ellipse(0, 6, 22, 66, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    g.beginPath(); g.arc(0, -76, 24, 0, Math.PI * 2); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(-10, -92); g.lineTo(0, -122); g.lineTo(12, -92); g.closePath(); g.fill(); g.stroke();
  } else if (emblem === 'crescent') {
    g.beginPath(); g.arc(0, 0, 104, 0.28 * Math.PI, 1.72 * Math.PI, false);
    g.arc(28, 0, 86, 1.6 * Math.PI, 0.4 * Math.PI, true); g.closePath(); g.fill(); g.stroke();
    starPath(g, 50, -8, 34, 14, 5); g.fill();
  } else if (emblem === 'atom') {
    g.lineWidth = 14; g.strokeStyle = grad;
    for (let i = 0; i < 3; i++) {
      g.save(); g.rotate(i * Math.PI / 3);
      g.beginPath(); g.ellipse(0, 0, 112, 42, 0, 0, Math.PI * 2); g.stroke(); g.restore();
    }
    g.fillStyle = grad; g.beginPath(); g.arc(0, 0, 24, 0, Math.PI * 2); g.fill();
  } else if (emblem === 'flame') {
    g.beginPath();
    g.moveTo(0, -118); g.bezierCurveTo(24, -62, 86, -44, 76, 26); g.bezierCurveTo(70, 82, 30, 112, 0, 114);
    g.bezierCurveTo(-40, 110, -86, 72, -78, 12); g.bezierCurveTo(-72, -26, -30, -34, -18, -74);
    g.bezierCurveTo(-4, -48, 2, -70, 0, -118); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,248,200,0.85)';
    g.beginPath(); g.moveTo(2, 4); g.bezierCurveTo(30, 32, 42, 62, 14, 90); g.bezierCurveTo(-16, 96, -42, 68, -24, 38); g.bezierCurveTo(-10, 26, 0, 18, 2, 4); g.closePath(); g.fill();
  } else if (emblem === 'diamond') {
    g.beginPath(); g.moveTo(0, -112); g.lineTo(94, 0); g.lineTo(0, 112); g.lineTo(-94, 0); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = 'rgba(8,12,30,0.65)';
    g.beginPath(); g.moveTo(0, -64); g.lineTo(52, 0); g.lineTo(0, 64); g.lineTo(-52, 0); g.closePath(); g.fill();
    g.fillStyle = grad; g.beginPath(); g.moveTo(0, -34); g.lineTo(28, 0); g.lineTo(0, 34); g.lineTo(-28, 0); g.closePath(); g.fill();
  } else if (emblem === 'crown') {
    g.beginPath(); g.moveTo(-102, 52); g.lineTo(-114, -54); g.lineTo(-58, -8); g.lineTo(-30, -90); g.lineTo(0, -28); g.lineTo(30, -90); g.lineTo(58, -8); g.lineTo(114, -54); g.lineTo(102, 52); g.closePath();
    g.fill(); g.stroke();
    g.fillRect(-100, 66, 200, 28);
    g.fillStyle = 'rgba(8,12,30,0.7)';
    for (const x of [-60, 0, 60]) { g.beginPath(); g.arc(x, 34, 11, 0, Math.PI * 2); g.fill(); }
  } else if (emblem === 'monogram') {
    g.font = '900 176px Impact, "Arial Black", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = 14; g.strokeStyle = 'rgba(8,10,22,0.75)';
    g.strokeText(letter, 0, 8); g.fillText(letter, 0, 8);
  } else {
    starPath(g, 0, 0, 104, 44, 6); g.fill(); g.stroke();
  }
  g.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
