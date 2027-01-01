import * as THREE from 'three';
import { add, RoundedBoxGeometry, V, TAU, std, glow, emit, cone, disposeTree } from './util.js';

function signTexture(name, bg = '#1b7a4c', fg = '#ffffff', w = 512, h = 128, border = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  if (border) { g.strokeStyle = fg; g.lineWidth = 8; g.strokeRect(8, 8, w - 16, h - 16); }
  g.fillStyle = fg; g.font = `800 ${Math.floor(h * 0.5)}px Inter, Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(name, w / 2, h / 2 + 2);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function buildObject(subtype, palette = ['#7c5cff', '#40e0ff', '#ffcf5a']) {
  const root = new THREE.Group(), v = new THREE.Group();
  root.add(v);
  const [pa, pb, pc] = palette;
  root.userData.formHeight = 1.6;
  let upd = () => {};
  const S = (color, o) => std(color, o);
  const rubber = S('#14151a', { roughness: 0.9, metalness: 0.05 });
  const chrome = S('#b9c2cf', { roughness: 0.25, metalness: 0.9 });
  const darkMetal = S('#2b303a', { roughness: 0.45, metalness: 0.7 });
  const glass = S('#16253b', { roughness: 0.1, metalness: 0.6, transparent: true, opacity: 0.86 });

  if (subtype === 'bench') {
    const wood = S('#9a6239', { roughness: 0.78, metalness: 0.02 }), iron = S('#262a33', { roughness: 0.4, metalness: 0.75 });
    for (let i = 0; i < 4; i++) add(v, new RoundedBoxGeometry(2.0, 0.07, 0.15, 2, 0.025), wood, [0, 0.56, -0.24 + i * 0.17]);
    for (let i = 0; i < 3; i++) add(v, new RoundedBoxGeometry(2.0, 0.14, 0.065, 2, 0.025), wood, [0, 0.8 + i * 0.165, -0.33 - i * 0.022], [-0.14, 0, 0]);
    add(v, new RoundedBoxGeometry(2.02, 0.035, 0.08, 2, 0.012), iron, [0, 0.62, 0.31]);
    for (const s of [-1, 1]) {
      add(v, new RoundedBoxGeometry(0.08, 0.56, 0.56, 2, 0.02), iron, [s * 0.82, 0.28, -0.03]);
      add(v, new RoundedBoxGeometry(0.09, 0.7, 0.09, 2, 0.025), iron, [s * 0.82, 0.93, -0.38], [-0.14, 0, 0]);
      add(v, new RoundedBoxGeometry(0.09, 0.08, 0.62, 2, 0.025), iron, [s * 0.95, 0.83, -0.02]);
      add(v, new RoundedBoxGeometry(0.07, 0.32, 0.07, 2, 0.02), iron, [s * 0.95, 0.67, 0.25]);
      add(v, RoundedBoxGeometry ? new RoundedBoxGeometry(0.1, 0.025, 0.5, 2, 0.01) : new THREE.BoxGeometry(0.1, 0.025, 0.5), pc, [s * 0.82, 0.7, 0], [0, 0, 0]);
    }
    root.userData.formHeight = 1.3;
  } else if (subtype === 'hydrant') {
    const red = S('#d33126', { roughness: 0.35, metalness: 0.55 }), cap = S('#a31f18', { roughness: 0.35, metalness: 0.6 });
    add(v, new THREE.CylinderGeometry(0.27, 0.3, 0.12, 16), cap, [0, 0.08, 0]);
    add(v, new THREE.CylinderGeometry(0.2, 0.23, 0.72, 16), red, [0, 0.48, 0]);
    add(v, new THREE.SphereGeometry(0.21, 16, 10, 0, TAU, 0, Math.PI / 2), red, [0, 0.84, 0]);
    add(v, new THREE.CylinderGeometry(0.06, 0.08, 0.12, 10), cap, [0, 1.0, 0]);
    add(v, new THREE.ConeGeometry(0.085, 0.1, 6), chrome, [0, 1.08, 0]);
    for (const s of [-1, 1]) {
      add(v, new THREE.CylinderGeometry(0.1, 0.12, 0.22, 12), red, [s * 0.24, 0.58, 0], [0, 0, Math.PI / 2]);
      add(v, new THREE.CylinderGeometry(0.115, 0.115, 0.05, 12), chrome, [s * 0.36, 0.58, 0], [0, 0, Math.PI / 2]);
    }
    add(v, new THREE.CylinderGeometry(0.13, 0.15, 0.2, 12), red, [0, 0.46, 0.24], [Math.PI / 2, 0, 0]);
    add(v, new THREE.CylinderGeometry(0.145, 0.145, 0.05, 12), pc === '#ffcf5a' ? S(pc, { metalness: 0.8, roughness: 0.3 }) : chrome, [0, 0.46, 0.36], [Math.PI / 2, 0, 0]);
    add(v, new THREE.CylinderGeometry(0.208, 0.22, 0.05, 16), cap, [0, 0.72, 0]);
    root.userData.formHeight = 1.2;
  } else if (subtype === 'lamp') {
    const metal = S('#252a34', { roughness: 0.4, metalness: 0.8 });
    add(v, new THREE.CylinderGeometry(0.17, 0.23, 0.16, 14), metal, [0, 0.08, 0]);
    add(v, new THREE.CylinderGeometry(0.055, 0.085, 2.25, 12), metal, [0, 1.2, 0]);
    add(v, new THREE.CylinderGeometry(0.095, 0.095, 0.08, 12), metal, [0, 0.5, 0]);
    add(v, new RoundedBoxGeometry(0.9, 0.07, 0.08, 2, 0.03), metal, [0.36, 2.3, 0]);
    add(v, new RoundedBoxGeometry(0.5, 0.14, 0.28, 3, 0.06), metal, [0.78, 2.24, 0]);
    add(v, new RoundedBoxGeometry(0.4, 0.045, 0.2, 2, 0.02), emit(pc || '#ffd58a', 2.2), [0.78, 2.16, 0], [0, 0, 0], [1, 1, 1], false);
    add(v, new THREE.ConeGeometry(0.22, 0.12, 12), pc ? S(pc, { metalness: 0.7, roughness: 0.3 }) : chrome, [0, 2.4, 0]);
    root.userData.formHeight = 2.35;
  } else if (subtype === 'sedan') {
    const bodyM = S(pa, { roughness: 0.22, metalness: 0.7 });
    add(v, new RoundedBoxGeometry(1.3, 0.42, 2.6, 4, 0.17), bodyM, [0, 0.62, 0]);
    add(v, new RoundedBoxGeometry(1.12, 0.38, 1.35, 4, 0.16), glass, [0, 1.0, -0.08]);
    add(v, new RoundedBoxGeometry(1.04, 0.085, 1.0, 3, 0.04), bodyM, [0, 1.2, -0.14]);
    add(v, new RoundedBoxGeometry(1.34, 0.15, 0.18, 2, 0.06), darkMetal, [0, 0.44, 1.28]);
    add(v, new RoundedBoxGeometry(1.34, 0.15, 0.18, 2, 0.06), darkMetal, [0, 0.44, -1.28]);
    for (const s of [-1, 1]) {
      add(v, new RoundedBoxGeometry(0.06, 0.44, 0.1, 2, 0.025), bodyM, [s * 0.62, 1.01, -0.08]);
      add(v, new RoundedBoxGeometry(0.34, 0.13, 0.05, 2, 0.02), emit('#fff4cf', 1.7), [s * 0.4, 0.69, 1.3], [0, 0, 0], [1, 1, 1], false);
      add(v, new RoundedBoxGeometry(0.34, 0.11, 0.05, 2, 0.02), emit('#ff2c3a', 1.6), [s * 0.4, 0.7, -1.3], [0, 0, 0], [1, 1, 1], false);
      for (const z of [-0.82, 0.82]) {
        add(v, new THREE.CylinderGeometry(0.31, 0.31, 0.22, 18), rubber, [s * 0.63, 0.32, z], [0, 0, Math.PI / 2]);
        add(v, new THREE.CylinderGeometry(0.17, 0.17, 0.235, 12), chrome, [s * 0.63, 0.32, z], [0, 0, Math.PI / 2]);
      }
    }
    add(v, new THREE.BoxGeometry(0.36, 0.14, 0.02), S('#e8e8e8'), [0, 0.5, 1.31]);
    add(v, new RoundedBoxGeometry(1.0, 0.05, 0.2, 2, 0.02), bodyM, [0, 1.0, -1.0], [0.2, 0, 0]);
    add(v, RoundedBoxGeometry ? new RoundedBoxGeometry(0.5, 0.03, 0.03, 1, 0.01) : new THREE.BoxGeometry(0.5, 0.03, 0.03), pc ? S(pc, { metalness: 0.6, roughness: 0.25 }) : chrome, [0, 0.85, 1.31]);
    root.userData.formHeight = 1.35;
  } else if (subtype === 'dumpster') {
    const green = S('#2f6b48', { roughness: 0.55, metalness: 0.5 }), lid = S('#204c34', { roughness: 0.5, metalness: 0.55 });
    add(v, new RoundedBoxGeometry(1.7, 0.95, 1.05, 3, 0.06), green, [0, 0.66, 0]);
    add(v, new RoundedBoxGeometry(1.8, 0.1, 1.15, 3, 0.04), lid, [0, 1.2, -0.02], [-0.09, 0, 0]);
    add(v, new RoundedBoxGeometry(1.82, 0.08, 1.02, 2, 0.03), darkMetal, [0, 1.13, 0.05]);
    for (const x of [-0.56, 0, 0.56]) add(v, new RoundedBoxGeometry(0.1, 0.9, 0.06, 2, 0.02), lid, [x, 0.66, 0.53]);
    for (const s of [-1, 1]) {
      add(v, new RoundedBoxGeometry(0.07, 0.12, 0.65, 2, 0.03), darkMetal, [s * 0.9, 0.97, 0]);
      add(v, new THREE.CylinderGeometry(0.12, 0.12, 0.1, 12), rubber, [s * 0.65, 0.12, 0.38], [0, 0, Math.PI / 2]);
    }
    add(v, new RoundedBoxGeometry(0.42, 0.13, 0.025, 2, 0.02), S(pc || '#ffcf5a', { roughness: 0.4, metalness: 0.5 }), [0, 0.74, 0.535]);
    root.userData.formHeight = 1.4;
  } else if (subtype === 'cone') {
    const orange = emit('#ff6a1a', 0.28, { roughness: 0.55, metalness: 0.05 });
    add(v, new RoundedBoxGeometry(0.64, 0.09, 0.64, 3, 0.05), S('#e45510', { roughness: 0.6 }), [0, 0.06, 0]);
    add(v, new THREE.ConeGeometry(0.235, 0.98, 20, 1), orange, [0, 0.58, 0]);
    add(v, new THREE.CylinderGeometry(0.128, 0.168, 0.19, 20, 1, true), S('#f6f2e8', { roughness: 0.4, metalness: 0.1, side: THREE.DoubleSide }), [0, 0.63, 0]);
    add(v, new THREE.CylinderGeometry(0.085, 0.105, 0.1, 20, 1, true), S('#f6f2e8', { roughness: 0.4, side: THREE.DoubleSide }), [0, 0.83, 0]);
    root.userData.formHeight = 1.1;
  } else if (subtype === 'mailbox') {
    const blue = S(pa && pa !== '#7c5cff' ? '#2d5fb8' : '#2d5fb8', { roughness: 0.3, metalness: 0.55 });
    add(v, new RoundedBoxGeometry(0.11, 1.18, 0.11, 2, 0.03), S('#5b4632', { roughness: 0.8 }), [0, 0.62, 0]);
    add(v, new RoundedBoxGeometry(0.58, 0.34, 0.8, 4, 0.15), blue, [0, 1.38, 0.06]);
    add(v, new THREE.CylinderGeometry(0.29, 0.29, 0.8, 18, 1, false, 0, Math.PI), blue, [0, 1.52, 0.06], [Math.PI / 2, 0, Math.PI / 2]);
    add(v, new RoundedBoxGeometry(0.44, 0.22, 0.04, 2, 0.03), S('#224a96', { metalness: 0.5 }), [0, 1.42, 0.47]);
    add(v, new RoundedBoxGeometry(0.2, 0.035, 0.05, 2, 0.015), chrome, [0, 1.43, 0.5]);
    add(v, new THREE.CylinderGeometry(0.018, 0.018, 0.42, 6), S('#d02a2a'), [-0.3, 1.6, 0.08]);
    add(v, new RoundedBoxGeometry(0.03, 0.17, 0.22, 2, 0.02), S('#e22f2f'), [-0.32, 1.78, 0.18]);
    root.userData.formHeight = 1.8;
  } else if (subtype === 'vending') {
    const red = S(pa && pa !== '#7c5cff' ? '#c6283a' : '#c6283a', { roughness: 0.3, metalness: 0.55 });
    add(v, new RoundedBoxGeometry(1.08, 1.9, 0.8, 3, 0.07), red, [0, 0.98, 0]);
    add(v, new RoundedBoxGeometry(0.66, 1.22, 0.06, 2, 0.03), glass, [-0.13, 1.2, 0.395]);
    const snackCols = ['#ffd15c', '#ff5a3c', '#40e0ff', '#8dff5a', '#ff8fd8', '#f4ecd8'];
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 4; col++) {
        const sc = snackCols[(row * 4 + col) % snackCols.length];
        add(v, new RoundedBoxGeometry(0.1, 0.19, 0.07, 1, 0.025), emit(sc, 0.35), [-0.34 + col * 0.14, 0.77 + row * 0.27, 0.43], [0, 0, 0], [1, 1, 1], false);
      }
      add(v, new RoundedBoxGeometry(0.6, 0.025, 0.05, 1, 0.01), chrome, [-0.13, 0.64 + row * 0.27, 0.43]);
    }
    add(v, new RoundedBoxGeometry(0.2, 1.25, 0.05, 2, 0.025), S('#191d26', { metalness: 0.5, roughness: 0.3 }), [0.36, 1.18, 0.4]);
    add(v, new RoundedBoxGeometry(0.16, 0.25, 0.035, 2, 0.015), emit('#4affc8', 1.0), [0.36, 1.55, 0.43], [0, 0, 0], [1, 1, 1], false);
    add(v, new RoundedBoxGeometry(0.13, 0.24, 0.035, 2, 0.015), emit('#ffd15c', 0.8), [0.36, 1.21, 0.43], [0, 0, 0], [1, 1, 1], false);
    add(v, new RoundedBoxGeometry(0.12, 0.06, 0.04, 2, 0.02), chrome, [0.36, 1.02, 0.43]);
    add(v, new RoundedBoxGeometry(0.62, 0.18, 0.06, 2, 0.03), S('#181b22', { roughness: 0.5 }), [-0.13, 0.32, 0.4]);
    add(v, new RoundedBoxGeometry(0.95, 0.08, 0.65, 2, 0.03), darkMetal, [0, 0.04, 0]);
    add(v, new RoundedBoxGeometry(0.92, 0.18, 0.06, 2, 0.03), emit('#ffe9b0', 0.9), [0, 1.82, 0.39], [0, 0, 0], [1, 1, 1], false);
    root.userData.formHeight = 2.0;
  } else if (subtype === 'boulder') {
    const rock = std('#7d7a78', { roughness: 0.95, metalness: 0.04, flatShading: true });
    add(v, new THREE.IcosahedronGeometry(0.98, 1), rock, [0, 0.84, 0], [0.2, 0.4, 0.1], [1.1, 0.92, 1.0]);
    add(v, new THREE.IcosahedronGeometry(0.55, 0), S('#6c6967', { roughness: 1, flatShading: true }), [0.72, 0.36, 0.28], [0.4, 0.2, 0.1]);
    add(v, new THREE.IcosahedronGeometry(0.4, 0), S('#8b8784', { roughness: 1, flatShading: true }), [-0.72, 0.27, 0.22], [0.1, 0.7, 0.2]);
    for (let i = 0; i < 4; i++) add(v, new THREE.OctahedronGeometry(0.075, 0), emit(pc || '#ffcf5a', 1.2), [Math.cos(i * 2.4) * 0.72, 0.62 + (i % 2) * 0.34, Math.sin(i * 2.4) * 0.68 + 0.2], [0, 0, 0], [1, 1, 0.4], false);
    root.userData.formHeight = 1.75;
  } else if (subtype === 'tire') {
    for (let i = 0; i < 3; i++) {
      add(v, new THREE.TorusGeometry(0.46, 0.2, 12, 24), rubber, [Math.sin(i * 2.1) * 0.05, 0.24 + i * 0.37, Math.cos(i * 1.7) * 0.05], [Math.PI / 2, i * 0.4, 0]);
      add(v, new THREE.CylinderGeometry(0.24, 0.24, 0.18, 16), i === 1 ? S(pc || '#ffcf5a', { metalness: 0.6, roughness: 0.35 }) : chrome, [Math.sin(i * 2.1) * 0.05, 0.24 + i * 0.37, Math.cos(i * 1.7) * 0.05], [0, i * 0.4, 0]);
    }
    root.userData.formHeight = 1.45;
  } else if (subtype === 'sign') {
    const metal = S('#8c95a3', { roughness: 0.35, metalness: 0.85 });
    add(v, new THREE.CylinderGeometry(0.055, 0.075, 2.25, 12), metal, [0, 1.15, 0]);
    add(v, new THREE.CylinderGeometry(0.14, 0.18, 0.1, 12), darkMetal, [0, 0.05, 0]);
    const t1 = signTexture('KLYDE WARREN AVE', '#1f7a4c', '#ffffff', 512, 128);
    const t2 = signTexture('TWIN METRO BLVD', '#1f7a4c', '#ffffff', 512, 128);
    const m1 = new THREE.MeshStandardMaterial({ map: t1, roughness: 0.45, metalness: 0.4, emissive: '#ffffff', emissiveMap: t1, emissiveIntensity: 0.08 });
    const m2 = m1.clone(); m2.map = t2; m2.emissiveMap = t2;
    add(v, new RoundedBoxGeometry(1.28, 0.3, 0.05, 2, 0.02), metal, [0, 2.18, 0]);
    add(v, new THREE.PlaneGeometry(1.22, 0.26), m1, [0, 2.18, 0.031]);
    add(v, new RoundedBoxGeometry(1.28, 0.3, 0.05, 2, 0.02), metal, [0, 2.22, 0.05], [0, Math.PI / 2, 0]);
    const m3 = m1.clone(); m3.map = signTexture('LONE STAR LN', '#1f7a4c', '#ffffff', 512, 128); m3.emissiveMap = m3.map;
    add(v, new THREE.PlaneGeometry(1.22, 0.26), m3, [0.031, 2.22, 0.05], [0, Math.PI / 2, 0]);
    root.userData.formHeight = 2.4;
  } else if (subtype === 'billboard') {
    const metal = S('#454c58', { roughness: 0.45, metalness: 0.8 });
    for (const s of [-1, 1]) add(v, new THREE.CylinderGeometry(0.075, 0.1, 1.5, 10), metal, [s * 0.72, 0.75, -0.06]);
    add(v, new RoundedBoxGeometry(2.7, 1.55, 0.16, 3, 0.04), metal, [0, 1.95, 0]);
    const c = document.createElement('canvas'); c.width = 640; c.height = 360;
    const g = c.getContext('2d');
    const grd = g.createLinearGradient(0, 0, 640, 360); grd.addColorStop(0, '#ff7a3c'); grd.addColorStop(0.5, '#c81e45'); grd.addColorStop(1, '#3a1670');
    g.fillStyle = grd; g.fillRect(0, 0, 640, 360);
    g.fillStyle = 'rgba(255,230,160,0.92)'; g.beginPath(); g.arc(520, 82, 60, 0, TAU); g.fill();
    g.fillStyle = '#0c1020'; for (let i = 0; i < 9; i++) g.fillRect(10 + i * 30, 250 - (i * 37) % 160, 24, 300);
    g.fillStyle = '#fff5da'; g.font = '900 72px "Bebas Neue", Impact, sans-serif'; g.textAlign = 'left'; g.fillText('TWIN METRO', 36, 110);
    g.font = '800 38px Inter, Arial, sans-serif'; g.fillStyle = '#ffe08a'; g.fillText('HERO WANTED', 38, 162);
    g.font = '600 22px Inter, Arial, sans-serif'; g.fillStyle = '#ffffff'; g.fillText('Dallas × Tulsa  •  Unlimited Edition', 38, 200);
    g.fillStyle = pc || '#ffd15c'; g.fillRect(38, 224, 210, 10);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5, metalness: 0.1, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.45 });
    add(v, new THREE.PlaneGeometry(2.58, 1.45), mat, [0, 1.95, 0.086]);
    for (let i = 0; i < 4; i++) add(v, new RoundedBoxGeometry(0.14, 0.07, 0.16, 2, 0.025), emit('#fff0c0', 2.2), [-1.05 + i * 0.7, 2.78, 0.1], [0, 0, 0], [1, 1, 1], false);
    add(v, new RoundedBoxGeometry(2.8, 0.07, 0.25, 2, 0.02), metal, [0, 2.77, -0.02]);
    root.userData.formHeight = 2.85;
  } else {
    // ── misc household / furniture objects (for custom shift text) ──────────
    if (subtype === 'toaster') {
      add(v, new RoundedBoxGeometry(1.2, 0.78, 0.72, 5, 0.16), chrome, [0, 0.82, 0]);
      for (const s of [-1, 1]) add(v, new RoundedBoxGeometry(0.72, 0.05, 0.16, 2, 0.02), S('#111318', { roughness: 0.4 }), [0, 1.22, s * 0.17]);
      for (const s of [-1, 1]) add(v, new RoundedBoxGeometry(0.26, 0.09, 0.1, 2, 0.03), emit('#ffb347', 1.9), [s * 0.34, 0.82, 0.365], [0, 0, 0], [1, 1, 1], false);
      add(v, new RoundedBoxGeometry(0.09, 0.2, 0.12, 2, 0.03), S('#ff5a2a', { roughness: 0.35, metalness: 0.3 }), [0.64, 0.98, 0]);
      add(v, new RoundedBoxGeometry(0.08, 0.3, 0.08, 2, 0.02), darkMetal, [0.3, 0.44, 0.3]);
      add(v, new RoundedBoxGeometry(0.08, 0.3, 0.08, 2, 0.02), darkMetal, [-0.3, 0.44, 0.3]);
      root.userData.formHeight = 1.3;
    } else if (subtype === 'fridge') {
      const white = S('#e9edf2', { roughness: 0.25, metalness: 0.55 });
      add(v, new RoundedBoxGeometry(1.1, 2.05, 0.92, 4, 0.08), white, [0, 1.05, 0]);
      add(v, new RoundedBoxGeometry(0.98, 0.62, 0.035, 2, 0.03), S('#d7dde5', { roughness: 0.25, metalness: 0.6 }), [0, 1.66, 0.465]);
      add(v, new RoundedBoxGeometry(0.98, 0.98, 0.035, 2, 0.03), S('#dfe5ec', { roughness: 0.25, metalness: 0.6 }), [0, 0.7, 0.465]);
      add(v, new RoundedBoxGeometry(0.06, 0.52, 0.09, 2, 0.025), chrome, [0.38, 1.6, 0.5]);
      add(v, new RoundedBoxGeometry(0.06, 0.48, 0.09, 2, 0.025), chrome, [0.38, 0.84, 0.5]);
      for (let i = 0; i < 3; i++) add(v, new RoundedBoxGeometry(0.18, 0.2, 0.025, 1, 0.02), S(['#ff5a3c', '#40e0ff', '#ffd15c'][i], { roughness: 0.5 }), [-0.3 + i * 0.25, 1.78, 0.49]);
      root.userData.formHeight = 2.15;
    } else if (subtype === 'chair') {
      const wood = S('#8a5a34', { roughness: 0.65, metalness: 0.1 });
      add(v, new RoundedBoxGeometry(0.95, 0.12, 0.9, 3, 0.06), wood, [0, 0.9, 0]);
      add(v, new RoundedBoxGeometry(0.95, 1.05, 0.12, 3, 0.06), wood, [0, 1.45, -0.41], [-0.12, 0, 0]);
      add(v, new RoundedBoxGeometry(0.78, 0.65, 0.08, 3, 0.06), S(pc || '#b34b54', { roughness: 0.85 }), [0, 1.42, -0.32], [-0.12, 0, 0]);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(v, new RoundedBoxGeometry(0.1, 0.88, 0.1, 2, 0.025), S('#4d3222', { roughness: 0.7 }), [sx * 0.38, 0.44, sz * 0.34]);
      root.userData.formHeight = 2.05;
    } else if (subtype === 'table') {
      const wood = S('#7d5334', { roughness: 0.55, metalness: 0.1 });
      add(v, new RoundedBoxGeometry(1.8, 0.14, 1.3, 4, 0.06), wood, [0, 1.15, 0]);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(v, new RoundedBoxGeometry(0.13, 1.1, 0.13, 2, 0.03), S('#51331f', { roughness: 0.65 }), [sx * 0.76, 0.56, sz * 0.5]);
      add(v, RoundedBoxGeometry ? new RoundedBoxGeometry(0.7, 0.04, 0.45, 2, 0.02) : new THREE.BoxGeometry(0.7, 0.04, 0.45), S(pc || '#ffcf5a', { roughness: 0.7 }), [0.1, 1.235, 0], [0, 0.2, 0]);
      root.userData.formHeight = 1.35;
    } else if (subtype === 'computer') {
      add(v, new RoundedBoxGeometry(1.7, 1.0, 0.12, 3, 0.06), S('#1b1f2a', { roughness: 0.35, metalness: 0.6 }), [0, 1.45, 0]);
      const c = document.createElement('canvas'); c.width = 256; c.height = 144; const g = c.getContext('2d');
      const grd = g.createLinearGradient(0, 0, 256, 144); grd.addColorStop(0, '#0f2b4a'); grd.addColorStop(1, '#3a1670'); g.fillStyle = grd; g.fillRect(0, 0, 256, 144);
      g.fillStyle = '#40e0ff'; g.font = '700 22px Inter, Arial'; g.fillText('> TWIN METRO OS', 16, 36); g.fillStyle = '#ffd15c'; g.font = '600 17px Inter, Arial'; g.fillText('Hero.exe running...', 16, 68); g.fillText('Threats: 99+', 16, 96); g.fillStyle = '#8dff5a'; g.fillRect(16, 112, 120, 10);
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
      const scr = new THREE.MeshStandardMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 1.1, roughness: 0.25 });
      add(v, new THREE.PlaneGeometry(1.52, 0.84), scr, [0, 1.45, 0.065]);
      add(v, new THREE.CylinderGeometry(0.09, 0.13, 0.55, 12), darkMetal, [0, 0.6, 0]);
      add(v, new RoundedBoxGeometry(1.0, 0.08, 0.6, 2, 0.03), darkMetal, [0, 0.36, 0]);
      add(v, new RoundedBoxGeometry(1.5, 0.07, 0.5, 3, 0.03), S('#2b303a', { roughness: 0.45, metalness: 0.5 }), [0, 0.34, 0.05]);
      add(v, new RoundedBoxGeometry(1.1, 0.035, 0.34, 2, 0.02), emit(pc || '#40e0ff', 0.6), [0, 0.39, 0.06]);
      root.userData.formHeight = 2.1;
    } else if (subtype === 'couch') {
      const fab = S(pc || '#b34b70', { roughness: 0.88, metalness: 0.02 });
      add(v, new RoundedBoxGeometry(2.4, 0.55, 1.1, 5, 0.2), fab, [0, 0.62, 0]);
      add(v, new RoundedBoxGeometry(2.4, 0.9, 0.36, 5, 0.18), fab, [0, 1.15, -0.42], [-0.12, 0, 0]);
      for (const sx of [-1, 1]) add(v, new RoundedBoxGeometry(0.32, 0.85, 1.1, 4, 0.16), fab, [sx * 1.2, 0.94, 0]);
      for (const x of [-0.6, 0.6]) add(v, new RoundedBoxGeometry(1.08, 0.2, 0.82, 4, 0.09), S(pa && pa !== '#7c5cff' ? pa : '#e0a13a', { roughness: 0.9, metalness: 0.02 }), [x, 0.94, 0.08]);
      for (const sx of [-1, 1]) for (const sz of [-0.4, 0.4]) add(v, new THREE.CylinderGeometry(0.08, 0.06, 0.32, 8), S('#3a2a20'), [sx * 1.05, 0.18, sz]);
      root.userData.formHeight = 1.7;
    } else if (subtype === 'traffic_light') {
      const metal = S('#343b46', { roughness: 0.45, metalness: 0.75 });
      add(v, new THREE.CylinderGeometry(0.08, 0.12, 2.4, 12), metal, [0, 1.25, 0]);
      add(v, new RoundedBoxGeometry(0.5, 1.3, 0.42, 3, 0.07), S('#1d222b', { roughness: 0.5, metalness: 0.5 }), [0, 2.45, 0]);
      const cols = [['#ff3545', 0.2], ['#ffc53a', 0.2], ['#45ff8a', 1.8]];
      cols.forEach(([col, inten], i) => {
        add(v, new THREE.SphereGeometry(0.145, 14, 10), emit(col, inten), [0, 2.84 - i * 0.39, 0.2], [0, 0, 0], [1, 1, 0.45], false);
        add(v, new RoundedBoxGeometry(0.42, 0.06, 0.24, 2, 0.02), metal, [0, 2.99 - i * 0.39, 0.27], [0.25, 0, 0]);
      });
      root.userData.formHeight = 3.15;
    } else {
      add(v, new RoundedBoxGeometry(1.1, 1.3, 0.9, 4, 0.16), S(pa || '#7c5cff', { metalness: 0.5, roughness: 0.35 }), [0, 0.9, 0]);
      add(v, new RoundedBoxGeometry(0.78, 0.5, 0.05, 3, 0.1), glow(pc || '#ffd15c'), [0, 1.02, 0.46]);
      root.userData.formHeight = 1.6;
    }
  }

  upd = (dt, t, state = {}) => {
    const moving = (state.speed || 0) > 0.35;
    const ph = t * (moving ? 10 : 2.2);
    const amp = moving ? 0.14 : 0.015;
    v.position.y = Math.abs(Math.sin(ph)) * amp;
    v.rotation.z = Math.sin(ph) * amp * (moving ? 0.32 : 0.15);
    v.rotation.x = moving ? -Math.min(0.22, (state.speed || 1) * 0.016) : Math.sin(t * 1.3) * 0.01;
    if (state.mode === 'fly') { v.rotation.x = -0.25; v.rotation.z = Math.sin(t * 2.2) * 0.08; }
  };
  return { group: root, visual: v, update: upd, height: root.userData.formHeight, radius: 0.75, dispose: () => disposeTree(root) };
}
