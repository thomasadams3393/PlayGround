import * as THREE from 'three';
import { add, bone, V, TAU, std, glow, emit, cone, disposeTree, RoundedBoxGeometry } from './util.js';

export function membraneWing(span, memMat, boneMat, accentMat, feather = false) {
  const g = new THREE.Group();
  const pts = [[0, 0], [0.2 * span, 0.42 * span], [0.62 * span, 0.72 * span], [1.0 * span, 0.64 * span], [0.84 * span, 0.4 * span], [1.16 * span, 0.22 * span], [0.84 * span, 0.1 * span], [1.02 * span, -0.14 * span], [0.64 * span, -0.06 * span], [0.7 * span, -0.32 * span], [0.38 * span, -0.16 * span], [0.36 * span, -0.4 * span], [0.1 * span, -0.12 * span]];
  const shape = new THREE.Shape();
  pts.forEach(([x, y], i) => i ? shape.lineTo(x, y) : shape.moveTo(x, y));
  shape.closePath();
  const mem = new THREE.Mesh(new THREE.ShapeGeometry(shape), memMat); mem.castShadow = true; g.add(mem);
  const fingers = [[0.2, 0.42], [0.62, 0.72], [1.0, 0.64], [0.84, 0.4], [1.16, 0.22], [0.84, 0.1], [1.02, -0.14], [0.64, -0.06], [0.7, -0.32], [0.36, -0.4]];
  for (const [x, y] of fingers) g.add(bone(g, V(0, 0, 0.01), V(x * span, y * span, 0.01), 0.024 * span * 0.45, boneMat));
  add(g, new THREE.SphereGeometry(0.07, 10, 8), accentMat, [0, 0, 0.02]);
  add(g, new THREE.ConeGeometry(0.075, 0.26, 6), accentMat, [0.04, 0.16, 0.02], [0, 0, -0.3]);
  return g;
}

export function featheredWing(span, colMat, accentMat, boneMat) {
  const g = new THREE.Group();
  g.add(bone(g, V(0, 0, 0), V(span * 0.35, span * 0.3, 0), 0.05 * span, boneMat));
  g.add(bone(g, V(span * 0.35, span * 0.3, 0), V(span * 0.86, span * 0.52, 0), 0.04 * span, boneMat));
  for (let i = 0; i < 9; i++) {
    const t = i / 8, ang = -0.08 + t * 1.48, len = (0.86 - t * 0.15) * span;
    const bx = 0.36 * span + t * 0.46 * span, by = 0.3 * span + t * 0.18 * span;
    add(g, new THREE.SphereGeometry(1, 10, 7), i % 3 === 0 ? accentMat : colMat, [bx + Math.cos(ang) * len * 0.48, by - Math.sin(ang) * len * 0.48, 0], [0, 0, ang - Math.PI * 0.5 + 0.12], [len * 0.52, 0.13 * span, 0.035]);
  }
  for (let i = 0; i < 5; i++) {
    const t = i / 4, ang = 0.22 + t * 0.8;
    add(g, new THREE.SphereGeometry(1, 8, 6), accentMat, [(0.2 + Math.cos(ang) * 0.28) * span, (0.26 - Math.sin(ang) * 0.25) * span, 0.04], [0, 0, ang - Math.PI * 0.5 + 0.08], [0.3 * span, 0.08 * span, 0.035]);
  }
  return g;
}

function legChain(parent, pos, opts) {
  const { r = 0.17, colMat, clawMat, footMat, footLen = 0.46, thighLen = 0.28, shinLen = 0.24, claws = 3, footH = 0.14, rotZ = 0 } = opts;
  const hip = new THREE.Group(); hip.position.set(pos[0], pos[1], pos[2]); hip.rotation.z = rotZ; parent.add(hip);
  add(hip, new THREE.CapsuleGeometry(r, thighLen, 6, 12), colMat, [0, -(thighLen * 0.5 + r * 0.6), 0]);
  add(hip, new THREE.SphereGeometry(r * 1.08, 12, 9), colMat, [0, -0.04, 0]);
  const knee = new THREE.Group(); knee.position.set(0, -(thighLen + r * 0.9), 0); hip.add(knee);
  add(knee, new THREE.CapsuleGeometry(r * 0.72, shinLen, 6, 10), colMat, [0, -(shinLen * 0.5 + r * 0.3), 0.02], [0.18, 0, 0]);
  add(knee, new THREE.SphereGeometry(r * 0.78, 10, 8), colMat, [0, 0, 0.02]);
  const foot = new THREE.Group(); foot.position.set(0, -(shinLen + r * 0.85), 0.02); knee.add(foot);
  add(foot, new RoundedBoxGeometry(footLen * 0.74, footH, footLen, 3, footH * 0.38), footMat || colMat, [0, 0, footLen * 0.25]);
  for (let c = 0; c < claws; c++) {
    const fx = (c - (claws - 1) / 2) * footLen * 0.25;
    add(foot, new THREE.ConeGeometry(footH * 0.22, footLen * 0.34, 6), clawMat, [fx, -footH * 0.15, footLen * 0.78], [1.35, 0, 0]);
  }
  return { hip, knee, foot, baseKneeX: 0 };
}

export function buildDragon(palette = ['#c21f2c', '#3b0b10', '#ffb52e']) {
  const root = new THREE.Group(); root.userData.formHeight = 2.25;
  const [pa, pb, pc] = palette;
  const scaleM = std(pa, { roughness: 0.42, metalness: 0.38, emissive: pb, emissiveIntensity: 0.16 });
  const darkM = std(pb, { roughness: 0.55, metalness: 0.25 });
  const bellyM = std('#e6b45b', { roughness: 0.5, metalness: 0.25 });
  const hornM = std('#2a1c1b', { roughness: 0.35, metalness: 0.45 });
  const glowM = emit(pc, 2.4);
  const memMat = new THREE.MeshStandardMaterial({ color: shadeLocal(pa, -0.3), roughness: 0.6, metalness: 0.15, side: THREE.DoubleSide, transparent: true, opacity: 0.95, emissive: pb, emissiveIntensity: 0.18 });
  const memBone = std('#261416', { roughness: 0.45, metalness: 0.45 });
  const body = new THREE.Group(); root.add(body);
  add(body, new THREE.CapsuleGeometry(0.46, 0.92, 10, 18), scaleM, [0, 1.12, -0.05], [Math.PI / 2, 0, 0]);
  add(body, new THREE.SphereGeometry(1, 18, 14), scaleM, [0, 1.2, 0.35], [0, 0, 0], [0.55, 0.56, 0.6]);
  add(body, new THREE.SphereGeometry(1, 16, 12), scaleM, [0, 1.12, -0.55], [0, 0, 0], [0.5, 0.52, 0.52]);
  for (let i = 0; i < 6; i++) add(body, new THREE.SphereGeometry(1, 12, 8), bellyM, [0, 0.72 + Math.cos(i * 0.45) * 0.08, 0.42 - i * 0.23], [0, 0, 0], [0.3, 0.12, 0.17]);
  // dorsal spikes
  for (let i = 0; i < 8; i++) { const z = 0.45 - i * 0.2; const h = 0.28 - i * 0.02; add(body, new THREE.ConeGeometry(0.085, h, 5), glowM, [0, 1.62 - Math.abs(z) * 0.16, z], [-0.25, 0, 0]); }

  // legs
  const legs = [
    legChain(body, [-0.4, 0.96, 0.3], { r: 0.17, colMat: scaleM, clawMat: hornM, footLen: 0.48, thighLen: 0.22, shinLen: 0.22, rotZ: -0.1 }),
    legChain(body, [0.4, 0.96, 0.3], { r: 0.17, colMat: scaleM, clawMat: hornM, footLen: 0.48, thighLen: 0.22, shinLen: 0.22, rotZ: 0.1 }),
    legChain(body, [-0.44, 0.98, -0.44], { r: 0.21, colMat: scaleM, clawMat: hornM, footLen: 0.52, thighLen: 0.26, shinLen: 0.24, rotZ: -0.12 }),
    legChain(body, [0.44, 0.98, -0.44], { r: 0.21, colMat: scaleM, clawMat: hornM, footLen: 0.52, thighLen: 0.26, shinLen: 0.24, rotZ: 0.12 }),
  ];

  // neck + head
  const neck1 = new THREE.Group(); neck1.position.set(0, 1.38, 0.58); neck1.rotation.x = -0.62; body.add(neck1);
  add(neck1, new THREE.SphereGeometry(1, 14, 10), scaleM, [0, 0, 0.12], [0, 0, 0], [0.3, 0.32, 0.4]);
  const neck2 = new THREE.Group(); neck2.position.set(0, 0, 0.36); neck2.rotation.x = -0.2; neck1.add(neck2);
  add(neck2, new THREE.SphereGeometry(1, 14, 10), scaleM, [0, 0, 0.12], [0, 0, 0], [0.25, 0.27, 0.36]);
  add(neck2, new THREE.SphereGeometry(1, 12, 8), bellyM, [0, -0.13, 0.12], [0, 0, 0], [0.2, 0.13, 0.3]);
  for (let i = 0; i < 3; i++) add(neck2, new THREE.ConeGeometry(0.07, 0.22, 5), glowM, [0, 0.27, 0.02 + i * 0.16], [-0.45, 0, 0]);
  const head = new THREE.Group(); head.position.set(0, 0.03, 0.4); head.rotation.x = 0.68; neck2.add(head);
  add(head, new RoundedBoxGeometry(0.46, 0.36, 0.56, 4, 0.14), scaleM, [0, 0.04, 0.1]);
  add(head, new RoundedBoxGeometry(0.34, 0.23, 0.46, 3, 0.1), scaleM, [0, -0.02, 0.5], [0.04, 0, 0]);
  add(head, new RoundedBoxGeometry(0.3, 0.13, 0.44, 3, 0.06), bellyM, [0, -0.17, 0.4], [0.1, 0, 0]);
  for (const s of [-1, 1]) {
    add(head, new THREE.SphereGeometry(0.07, 10, 8), glowM, [s * 0.19, 0.11, 0.2], [0, 0, 0], [1, 0.8, 1], false);
    add(head, new THREE.SphereGeometry(0.036, 8, 6), darkM, [s * 0.215, 0.11, 0.235], [0, 0, 0], [0.5, 1.2, 0.8]);
    add(head, new THREE.ConeGeometry(0.075, 0.42, 7), hornM, [s * 0.16, 0.22, -0.04], [-1.05, 0, s * -0.32]);
    add(head, new THREE.ConeGeometry(0.045, 0.24, 6), hornM, [s * 0.17, 0.2, 0.1], [-1.25, 0, s * -0.5]);
    for (let i = 0; i < 4; i++) add(head, new THREE.ConeGeometry(0.03, 0.11, 5), std('#f6f0dd', { roughness: 0.3 }), [s * 0.135, -0.11, 0.36 + i * 0.075], [Math.PI, 0, 0]);
    add(head, new THREE.SphereGeometry(0.026, 8, 6), darkM, [s * 0.075, 0.05, 0.725]);
    for (let i = 0; i < 3; i++) add(head, new THREE.ConeGeometry(0.04, 0.18, 5), hornM, [s * 0.22, -0.02, -0.04 - i * 0.08], [-0.9, 0, s * -0.9]);
  }
  add(head, new THREE.ConeGeometry(0.055, 0.24, 6), hornM, [0, 0.25, 0.12], [-0.8, 0, 0]);
  // fire glow in mouth
  const mouthGlow = add(head, new THREE.SphereGeometry(0.1, 12, 8), new THREE.MeshBasicMaterial({ color: pc, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending, depthWrite: false }), [0, -0.1, 0.58], [0, 0, 0], [1, 0.5, 1.2], false);

  // tail
  const tail = []; let cur = new THREE.Group(); cur.position.set(0, 1.08, -0.82); cur.rotation.x = -0.2; body.add(cur);
  for (let i = 0; i < 7; i++) {
    const r = 0.3 * (1 - i / 7) + 0.055, L = 0.34;
    const g = i === 0 ? cur : new THREE.Group();
    if (i > 0) { g.position.z = -0.32; g.rotation.x = [-0.05, 0.02, 0.08, 0.14, 0.18, 0.2][i - 1] || 0.1; cur.add(g); }
    add(g, new THREE.SphereGeometry(1, 12, 9), scaleM, [0, 0, -L * 0.5], [0, 0, 0], [r, r * 0.9, L * 0.66]);
    if (i > 1) add(g, new THREE.ConeGeometry(r * 0.34, 0.22, 5), glowM, [0, r * 0.9, -L * 0.5], [-0.3, 0, 0]);
    tail.push({ g, baseX: g.rotation.x, i });
    cur = g;
  }
  add(cur, new THREE.ConeGeometry(0.12, 0.32, 6), glowM, [0, 0, -0.46], [-Math.PI / 2 + 0.25, 0, 0]);

  // wings
  const wings = [];
  add(body, new THREE.SphereGeometry(0.2, 10, 8), scaleM, [0, 1.42, 0.18], [0, 0, 0], [1.2, 0.9, 0.9]);
  for (const s of [-1, 1]) {
    const wg = new THREE.Group(); wg.position.set(s * 0.2, 1.44, 0.12); body.add(wg);
    const inner = membraneWing(2.0, memMat, memBone, glowM); inner.scale.x = s; wg.add(inner);
    wg.rotation.y = s * 0.28; wg.rotation.z = s * 0.1;
    wings.push({ g: wg, side: s, baseZ: s * 0.1, baseY: s * 0.28 });
  }

  const update = (dt, t, state = {}) => {
    const speed = state.speed || 0, moving = speed > 0.4, fly = state.mode === 'fly';
    const ph = t * (5.2 + speed * 0.55);
    body.position.y = Math.sin(ph * 2) * 0.035 * (moving ? 1.4 : 0.5) + (fly ? Math.sin(t * 2.2) * 0.06 : 0);
    body.rotation.x = fly ? 0.1 : Math.sin(ph) * 0.018 * (moving ? 1 : 0.3);
    const a = moving && !fly ? Math.sin(ph) * 0.5 : 0;
    legs[0].hip.rotation.x = a; legs[1].hip.rotation.x = -a + (fly ? 0.55 : 0); legs[2].hip.rotation.x = -a; legs[3].hip.rotation.x = a + (fly ? 0.5 : 0);
    legs[0].knee.rotation.x = Math.max(0, Math.cos(ph)) * 0.55 + (fly ? 0.7 : 0.05); legs[2].knee.rotation.x = Math.max(0, Math.cos(ph)) * 0.55 + (fly ? 0.7 : 0.05);
    legs[1].knee.rotation.x = Math.max(0, -Math.cos(ph)) * 0.55 + (fly ? 0.7 : 0.05); legs[3].knee.rotation.x = Math.max(0, -Math.cos(ph)) * 0.55 + (fly ? 0.7 : 0.05);
    neck1.rotation.x = -0.62 + Math.sin(t * 1.3) * 0.05 - (fly ? 0.1 : 0); neck2.rotation.x = -0.2 + Math.sin(t * 1.1 + 1) * 0.05;
    head.rotation.y = Math.sin(t * 0.8) * 0.14; head.rotation.x = 0.68 + Math.sin(t * 1.5) * 0.04;
    for (const s of tail) { s.g.rotation.y = Math.sin(t * 2.4 - s.i * 0.55) * (0.05 + s.i * 0.028); s.g.rotation.x = s.baseX + Math.sin(t * 1.5 - s.i * 0.4) * 0.03; }
    for (const w of wings) {
      const flap = Math.sin(t * (fly ? 4.6 : 1.7) + 0.4) * (fly ? 0.55 : 0.1) + (fly ? 0.18 : 0.02);
      w.g.rotation.z = w.baseZ + w.side * flap;
      w.g.rotation.y = w.baseY + Math.sin(t * 1.1) * 0.04;
    }
    mouthGlow.material.opacity = 0.45 + 0.25 * Math.sin(t * 7.5);
  };
  return { group: root, update, height: 2.25, radius: 1.05, dispose: () => disposeTree(root) };
}

function shadeLocal(hex, amt) {
  const h = hex.replace('#', ''); const n = parseInt(h, 16);
  const f = v => Math.max(0, Math.min(255, Math.round(amt >= 0 ? v + (255 - v) * amt : v * (1 + amt))));
  return `#${[f((n >> 16) & 255), f((n >> 8) & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join('')}`;
}

export function buildTheropod(kind = 'rex', palette = ['#4c7c4a', '#243a24', '#f2dfa0']) {
  const raptor = kind === 'raptor';
  const root = new THREE.Group(); root.userData.formHeight = raptor ? 1.7 : 2.25;
  const [pa, pb, pc] = palette;
  const b = raptor ? 0.66 : 1.0;
  const mainM = std(pa, { roughness: 0.58, metalness: 0.12, emissive: pb, emissiveIntensity: 0.08 });
  const darkM = std(pb, { roughness: 0.65, metalness: 0.1 });
  const bellyM = std(pc, { roughness: 0.62, metalness: 0.08 });
  const stripeM = std(shadeLocal(pb, 0.08), { roughness: 0.6, metalness: 0.1 });
  const clawM = std('#2a2420', { roughness: 0.35, metalness: 0.4 });
  const toothM = std('#f4edd8', { roughness: 0.3 });
  const eyeM = emit(raptor ? '#ffe36a' : '#ffb43a', 2.6);
  const featherM = raptor ? std(palette[0], { roughness: 0.6, metalness: 0.1, emissive: palette[2], emissiveIntensity: 0.18 }) : mainM;
  const H = raptor ? 1.24 : 1.46;
  const body = new THREE.Group(); root.add(body);
  add(body, new THREE.CapsuleGeometry(0.58 * b, 0.92 * b, 10, 18), mainM, [0, H, -0.05], [Math.PI / 2, 0, 0]);
  add(body, new THREE.SphereGeometry(1, 18, 14), mainM, [0, H + 0.02, -0.45 * b], [0, 0, 0], [0.6 * b, 0.63 * b, 0.64 * b]);
  add(body, new THREE.SphereGeometry(1, 18, 14), mainM, [0, H + 0.06, 0.44 * b], [0, 0, 0], [0.54 * b, 0.62 * b, 0.56 * b]);
  for (let i = 0; i < 6; i++) add(body, new THREE.SphereGeometry(1, 12, 8), bellyM, [0, H - 0.43 * b + Math.sin(i * 0.5) * 0.04, 0.38 - i * 0.22 * b], [0, 0, 0], [0.31 * b, 0.12 * b, 0.19 * b]);
  // back stripes / ridge
  for (let i = 0; i < 7; i++) {
    const z = 0.55 - i * 0.27 * b;
    add(body, new RoundedBoxGeometry(0.1 * b, 0.07 * b, 0.2 * b, 2, 0.03), stripeM, [0.3 * b, H + 0.28 * b - Math.abs(z) * 0.1, z], [0, 0, 0.7]);
    add(body, new RoundedBoxGeometry(0.1 * b, 0.07 * b, 0.2 * b, 2, 0.03), stripeM, [-0.3 * b, H + 0.28 * b - Math.abs(z) * 0.1, z], [0, 0, -0.7]);
    add(body, new RoundedBoxGeometry(0.07 * b, 0.1 * b, 0.2 * b, 2, 0.025), darkM, [0.45 * b, H + 0.02, z], [0, 0, 0.28]);
    add(body, new RoundedBoxGeometry(0.07 * b, 0.1 * b, 0.2 * b, 2, 0.025), darkM, [-0.45 * b, H + 0.02, z], [0, 0, -0.28]);
  }
  // neck + head
  const neck = new THREE.Group(); neck.position.set(0, H + 0.25 * b, 0.62 * b); neck.rotation.x = -0.58; body.add(neck);
  add(neck, new THREE.SphereGeometry(1, 14, 10), mainM, [0, 0, 0.16 * b], [0, 0, 0], [0.3 * b, 0.34 * b, 0.48 * b]);
  add(neck, new THREE.CapsuleGeometry(0.25 * b, 0.2, 6, 12), mainM, [0, 0.03, 0.12 * b]);
  const head = new THREE.Group(); head.position.set(0, 0.05, 0.4 * b); head.rotation.x = 0.9; neck.add(head);
  add(head, new RoundedBoxGeometry(0.56 * b, 0.5 * b, 0.78 * b, 4, 0.16 * b), mainM, [0, 0.06, 0.16]);
  add(head, new RoundedBoxGeometry(0.46 * b, 0.34 * b, 0.66 * b, 3, 0.12 * b), mainM, [0, 0.02, 0.62 * b ?? 0.62], [0.02, 0, 0]);
  const jaw = new THREE.Group(); jaw.position.set(0, -0.18 * b, 0.12); head.add(jaw);
  add(jaw, new RoundedBoxGeometry(0.42 * b, 0.16 * b, 0.9 * b, 3, 0.07 * b), bellyM, [0, -0.02, 0.42]);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      add(head, new THREE.ConeGeometry(0.038 * b, 0.15 * b, 5), toothM, [s * 0.19 * b, -0.2 * b, 0.34 + i * 0.13], [Math.PI, 0, 0]);
      add(jaw, new THREE.ConeGeometry(0.034 * b, 0.12 * b, 5), toothM, [s * 0.16 * b, 0.07 * b, 0.28 + i * 0.13]);
    }
    add(head, new THREE.SphereGeometry(0.07 * b, 10, 8), eyeM, [s * 0.27 * b, 0.15 * b, 0.34], [0, 0, 0], [0.8, 0.9, 1], false);
    add(head, new THREE.SphereGeometry(0.036 * b, 8, 6), clawM, [s * 0.31 * b, 0.15 * b, 0.36], [0, 0, 0], [0.4, 1.2, 0.8]);
    add(head, new RoundedBoxGeometry(0.2 * b, 0.11 * b, 0.26 * b, 2, 0.05 * b), stripeM, [s * 0.2 * b, 0.29 * b, 0.22 * b], [0, s * 0.2, s * -0.18]);
    add(head, new RoundedBoxGeometry(0.19 * b, 0.1 * b, 0.24 * b, 2, 0.045 * b), stripeM, [s * 0.22 * b, 0.23 * b, 0.56 * b], [0.15, s * 0.2, s * -0.2]);
    add(head, new THREE.SphereGeometry(0.032 * b, 8, 6), clawM, [s * 0.11 * b, 0.12 * b, 0.96 * b]);
  }
  // tiny arms
  const arms = [];
  for (const s of [-1, 1]) {
    const ag = new THREE.Group(); ag.position.set(s * 0.44 * b, H - 0.12 * b, 0.62 * b); body.add(ag);
    add(ag, new THREE.CapsuleGeometry(0.1 * b, 0.22 * b, 5, 8), mainM, [s * 0.05, -0.15 * b, 0.04], [0.7, 0, s * -0.2]);
    const fg = new THREE.Group(); fg.position.set(s * 0.08, -0.3 * b, 0.14 * b); fg.rotation.x = -1.1; ag.add(fg);
    add(fg, new THREE.CapsuleGeometry(0.07 * b, 0.16 * b, 5, 8), mainM, [0, -0.08 * b, 0]);
    for (let c = -1; c <= 1; c++) add(fg, new THREE.ConeGeometry(0.028 * b, 0.13 * b, 5), clawM, [c * 0.045 * b, -0.2 * b, 0.02], [Math.PI + 0.4, 0, 0]);
    arms.push({ ag, fg, side: s });
  }
  // legs
  const lr = 0.25 * b + 0.03;
  const legs = [
    legChain(body, [-0.42 * b, 1.3 * b * (raptor ? 1.04 : 1), -0.3 * b], { r: lr, colMat: mainM, clawMat: clawM, footMat: mainM, footLen: 0.7 * b, thighLen: 0.34 * b, shinLen: 0.34 * b, claws: 3, footH: 0.17 * b, rotZ: -0.07 }),
    legChain(body, [0.42 * b, 1.3 * b * (raptor ? 1.04 : 1), -0.3 * b], { r: lr, colMat: mainM, clawMat: clawM, footMat: mainM, footLen: 0.7 * b, thighLen: 0.34 * b, shinLen: 0.34 * b, claws: 3, footH: 0.17 * b, rotZ: 0.07 }),
  ];
  // sickle claw
  add(legs[0].foot, new THREE.ConeGeometry(0.05 * b, 0.22 * b, 6), clawM, [0.18 * b, 0.02, 0.1], [1.1, 0, 0]);
  add(legs[1].foot, new THREE.ConeGeometry(0.05 * b, 0.22 * b, 6), clawM, [-0.18 * b, 0.02, 0.1], [1.1, 0, 0]);
  // tail
  const tail = []; let cur = new THREE.Group(); cur.position.set(0, H + 0.05, -0.86 * b); cur.rotation.x = -0.12; body.add(cur);
  const nTail = raptor ? 8 : 8;
  for (let i = 0; i < nTail; i++) {
    const r = (0.33 * b) * (1 - i / (nTail + 0.8)) + 0.045, L = (raptor ? 0.3 : 0.36) * (raptor ? 0.9 : 1);
    const g = i === 0 ? cur : new THREE.Group();
    if (i > 0) { g.position.z = -L * 0.86; g.rotation.x = i === 1 ? -0.06 : 0.035; cur.add(g); }
    add(g, new THREE.SphereGeometry(1, 12, 9), mainM, [0, 0, -L * 0.5], [0, 0, 0], [r, r * 0.92, L * 0.68]);
    if (i > 1) add(g, new RoundedBoxGeometry(r * 0.5, r * 0.3, L * 0.55, 1, 0.03), stripeM, [0, r * 0.9, -L * 0.5]);
    if (raptor && i > 1) {
      for (const s of [-1, 1]) add(g, new THREE.ConeGeometry(0.035, 0.26, 5), featherM, [s * r * 0.7, r * 0.5, -L * 0.5], [-0.8, 0, s * -0.7]);
    }
    tail.push({ g, baseX: g.rotation.x, i });
    cur = g;
  }
  add(cur, new THREE.ConeGeometry(raptor ? 0.1 : 0.15, 0.42, 7), mainM, [0, 0.02, -0.26], [-Math.PI / 2, 0, 0]);
  if (raptor) {
    for (const a of arms) for (let i = 0; i < 4; i++) add(a.ag, new THREE.ConeGeometry(0.034, 0.24, 5), featherM, [a.side * 0.12, -0.08 - i * 0.045, 0.02 - i * 0.04], [-0.7 - i * 0.15, 0, a.side * -0.65]);
    for (let i = 0; i < 4; i++) add(head, new THREE.ConeGeometry(0.035, 0.22, 5), featherM, [0, 0.3 - i * 0.03, 0.05 - i * 0.1], [-0.8 - i * 0.2, 0, 0]);
  }

  const update = (dt, t, state = {}) => {
    const speed = state.speed || 0, moving = speed > 0.4;
    const ph = t * (4.6 + speed * 0.62);
    body.position.y = Math.sin(ph * 2) * (moving ? 0.045 : 0.015) * (raptor ? 1.2 : 1);
    body.rotation.x = Math.sin(ph) * 0.022 * (moving ? 1 : 0.3) - (moving ? 0.04 : 0);
    const a = moving ? Math.sin(ph) * 0.62 : 0;
    legs[0].hip.rotation.x = a; legs[1].hip.rotation.x = -a;
    legs[0].knee.rotation.x = Math.max(0, Math.cos(ph)) * 0.85 + 0.12 + (Math.sin(ph) > 0 ? 0.15 : 0);
    legs[1].knee.rotation.x = Math.max(0, -Math.cos(ph)) * 0.85 + 0.12 + (Math.sin(ph) < 0 ? 0.15 : 0);
    legs[0].foot.rotation.x = -a * 0.35; legs[1].foot.rotation.x = a * 0.35;
    neck.rotation.x = -0.58 + Math.sin(t * 1.4) * 0.045 + (moving ? 0.06 : 0) + Math.sin(ph * 2) * 0.03 * (moving ? 1 : 0);
    head.rotation.y = Math.sin(t * 0.75) * 0.12; head.rotation.x = 0.9 + Math.sin(t * 1.2 + 0.6) * 0.035;
    for (const s of tail) { s.g.rotation.y = Math.sin(t * (raptor ? 3.1 : 2.1) - s.i * 0.5) * (0.045 + s.i * 0.026); s.g.rotation.x = s.baseX + Math.sin(t * 1.4 - s.i * 0.35) * 0.022; }
    for (const arm of arms) { arm.ag.rotation.x = Math.sin(t * 2.2 + arm.side) * 0.12; arm.fg.rotation.x = -1.1 + Math.sin(t * 3 + arm.side) * 0.15; }
  };
  return { group: root, update, height: raptor ? 1.7 : 2.25, radius: raptor ? 0.8 : 1.15, dispose: () => disposeTree(root) };
}

export function buildWolf(palette = ['#6b7280', '#232731', '#d7dbe3']) {
  const root = new THREE.Group(); root.userData.formHeight = 1.55;
  const [pa, pb, pc] = palette;
  const fur = std(pa, { roughness: 0.82, metalness: 0.04 });
  const dark = std(pb, { roughness: 0.85, metalness: 0.04 });
  const light = std(pc, { roughness: 0.8, metalness: 0.04 });
  const clawM = std('#1a1a1e', { roughness: 0.35, metalness: 0.4 });
  const eyeM = emit('#7df4ff', 2.6);
  const body = new THREE.Group(); root.add(body);
  const H = 1.02;
  add(body, new THREE.CapsuleGeometry(0.36, 0.78, 9, 16), fur, [0, H, -0.05], [Math.PI / 2, 0, 0]);
  add(body, new THREE.SphereGeometry(1, 16, 12), fur, [0, H + 0.04, 0.48], [0, 0, 0], [0.42, 0.46, 0.46]);
  add(body, new THREE.SphereGeometry(1, 16, 12), fur, [0, H - 0.06, 0.25], [0, 0, 0], [0.34, 0.33, 0.55]);
  add(body, new THREE.SphereGeometry(1, 14, 10), light, [0, H - 0.12, 0.28], [0, 0, 0], [0.27, 0.2, 0.46]);
  add(body, new THREE.SphereGeometry(1, 14, 10), fur, [0, H, -0.5], [0, 0, 0], [0.37, 0.37, 0.38]);
  // mane
  for (let i = 0; i < 7; i++) { const a = (i - 3) * 0.35; add(body, new THREE.ConeGeometry(0.13, 0.34, 5), dark, [Math.sin(a) * 0.36, H + 0.28 - Math.abs(a) * 0.12, 0.5 - Math.abs(a) * 0.15], [-0.9, 0, a * 0.9]); }
  // saddle marking
  add(body, new THREE.SphereGeometry(1, 14, 10), dark, [0, H + 0.22, -0.18], [0, 0, 0], [0.24, 0.13, 0.55]);
  // neck / head
  const neck = new THREE.Group(); neck.position.set(0, H + 0.12, 0.62); neck.rotation.x = -0.5; body.add(neck);
  add(neck, new THREE.CapsuleGeometry(0.25, 0.22, 6, 12), fur, [0, 0, 0.12]);
  add(neck, new THREE.SphereGeometry(1, 12, 9), light, [0, -0.08, 0.24], [0, 0, 0], [0.19, 0.2, 0.28]);
  const head = new THREE.Group(); head.position.set(0, 0.04, 0.34); head.rotation.x = 0.62; neck.add(head);
  add(head, new THREE.SphereGeometry(1, 16, 12), fur, [0, 0.04, 0.08], [0, 0, 0], [0.3, 0.28, 0.34]);
  add(head, new RoundedBoxGeometry(0.3, 0.24, 0.42, 3, 0.1), light, [0, -0.02, 0.38]);
  add(head, new RoundedBoxGeometry(0.2, 0.1, 0.32, 2, 0.05), fur, [0, 0.1, 0.28], [0.12, 0, 0]);
  add(head, new THREE.SphereGeometry(0.07, 10, 8), clawM, [0, 0.015, 0.6], [0, 0, 0], [1.1, 0.8, 0.8]);
  const jaw = new THREE.Group(); jaw.position.set(0, -0.12, 0.24); head.add(jaw);
  add(jaw, new RoundedBoxGeometry(0.22, 0.08, 0.36, 2, 0.04), light, [0, -0.02, 0.1]);
  for (const s of [-1, 1]) {
    add(head, new THREE.ConeGeometry(0.12, 0.3, 5), dark, [s * 0.19, 0.3, -0.02], [-0.12, 0, s * -0.28]);
    add(head, new THREE.ConeGeometry(0.065, 0.18, 5), light, [s * 0.19, 0.28, 0.02], [-0.1, 0, s * -0.28]);
    add(head, new THREE.SphereGeometry(0.058, 10, 8), eyeM, [s * 0.19, 0.135, 0.23], [0, 0, 0], [0.9, 0.62, 0.7], false);
    add(head, new THREE.SphereGeometry(0.03, 8, 6), clawM, [s * 0.214, 0.135, 0.25], [0, 0, 0], [0.35, 1, 0.7]);
    add(head, new THREE.ConeGeometry(0.03, 0.1, 5), std('#f7f1e0'), [s * 0.085, -0.14, 0.54], [Math.PI, 0, 0]);
    add(head, new THREE.ConeGeometry(0.12, 0.25, 5), dark, [s * 0.24, 0.06, 0.03], [0, 0, s * -1.3]);
  }
  // legs
  const legs = [];
  for (const [sx, sz, front] of [[-1, 1, true], [1, 1, true], [-1, -1, false], [1, -1, false]]) {
    const hip = new THREE.Group(); hip.position.set(sx * 0.25, H - 0.04, front ? 0.42 : -0.46); body.add(hip);
    add(hip, new THREE.CapsuleGeometry(0.135, 0.24, 6, 10), fur, [0, -0.16, 0], [front ? -0.05 : 0.12, 0, 0]);
    if (!front) add(hip, new THREE.SphereGeometry(0.18, 12, 9), fur, [0, -0.02, -0.02], [0, 0, 0], [0.9, 1.1, 1.2]);
    const knee = new THREE.Group(); knee.position.set(0, -0.34, 0); hip.add(knee);
    add(knee, new THREE.CapsuleGeometry(0.09, 0.22, 5, 9), fur, [0, -0.14, 0.03], [front ? 0.04 : -0.2, 0, 0]);
    add(knee, new THREE.SphereGeometry(0.1, 10, 8), light, [0, -0.32, 0.07], [0, 0, 0], [1.05, 0.72, 1.5]);
    for (let c = -1; c <= 1; c++) add(knee, new THREE.ConeGeometry(0.03, 0.1, 5), clawM, [c * 0.06, -0.35, 0.22], [1.4, 0, 0]);
    legs.push({ hip, knee, front, sx });
  }
  // tail
  const tail1 = new THREE.Group(); tail1.position.set(0, H + 0.05, -0.74); tail1.rotation.x = -0.55; body.add(tail1);
  add(tail1, new THREE.CapsuleGeometry(0.15, 0.42, 6, 10), fur, [0, 0, -0.22], [Math.PI / 2, 0, 0]);
  const tail2 = new THREE.Group(); tail2.position.set(0, 0, -0.48); tail2.rotation.x = -0.35; tail1.add(tail2);
  add(tail2, new THREE.CapsuleGeometry(0.14, 0.42, 6, 10), dark, [0, 0, -0.24], [Math.PI / 2, 0, 0]);
  add(tail2, new THREE.SphereGeometry(0.14, 10, 8), light, [0, 0, -0.5], [0, 0, 0], [0.9, 0.9, 1.3]);

  const update = (dt, t, state = {}) => {
    const speed = state.speed || 0, moving = speed > 0.4;
    const ph = t * (5 + speed * 0.75);
    body.position.y = Math.sin(ph * 2) * (moving ? 0.04 : 0.012);
    body.rotation.x = moving ? 0.03 + Math.sin(ph * 2) * 0.02 : Math.sin(t * 1.2) * 0.008;
    for (const l of legs) {
      const off = (l.front ? 1 : -1) * (l.sx > 0 ? 1 : -1) * (l.front ? 1 : -1);
      const phase = ph + (l.front ? (l.sx > 0 ? 0 : Math.PI) : (l.sx > 0 ? Math.PI : 0));
      const sw = moving ? Math.sin(phase) * 0.68 : 0;
      l.hip.rotation.x = sw + (l.front ? 0 : 0.12);
      l.knee.rotation.x = (moving ? Math.max(0, Math.cos(phase)) * 0.75 : 0.06) + (l.front ? 0.04 : 0.18);
    }
    neck.rotation.x = -0.5 + Math.sin(t * 1.3) * 0.055 + (moving ? 0.08 : 0); head.rotation.x = 0.62 + Math.sin(t * 1.7) * 0.035; head.rotation.y = Math.sin(t * 0.7) * 0.12;
    jaw.rotation.x = 0.04 + Math.max(0, Math.sin(t * 1.8)) * 0.12; tail1.rotation.y = Math.sin(t * 3.1) * 0.3; tail1.rotation.x = -0.55 + Math.sin(t * 1.5) * 0.06; tail2.rotation.y = Math.sin(t * 3.1 - 0.8) * 0.3;
  };
  return { group: root, update, height: 1.55, radius: 0.7, dispose: () => disposeTree(root) };
}

export function buildGorilla(palette = ['#3a3f4a', '#15181e', '#c9ced8']) {
  const root = new THREE.Group(); root.userData.formHeight = 2.35;
  const [pa, pb, pc] = palette;
  const fur = std(pa, { roughness: 0.9, metalness: 0.02 });
  const dark = std(pb, { roughness: 0.9, metalness: 0.02 });
  const silver = std(pc, { roughness: 0.8, metalness: 0.06 });
  const skin = std('#2a2422', { roughness: 0.6, metalness: 0.08 });
  const eyeM = emit('#ffb43a', 2.5);
  const body = new THREE.Group(); root.add(body);
  add(body, new THREE.SphereGeometry(1, 20, 16), fur, [0, 1.27, 0], [0.08, 0, 0], [0.58, 0.66, 0.46]);
  add(body, new THREE.SphereGeometry(1, 18, 14), dark, [0, 1.38, 0.18], [0, 0, 0], [0.52, 0.5, 0.38]);
  add(body, new THREE.SphereGeometry(1, 18, 14), silver, [0, 1.45, -0.26], [0, 0, 0], [0.48, 0.48, 0.3]);
  add(body, new THREE.SphereGeometry(1, 16, 12), std(shadeLocal(pa, -0.25), { roughness: 0.9 }), [0, 1.0, 0.2], [0, 0, 0], [0.42, 0.38, 0.32]);
  // shoulder fur tufts
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) add(body, new THREE.ConeGeometry(0.14, 0.34, 5), s > 0 ? silver : dark, [s * (0.58 + i * 0.035), 1.72 - i * 0.06, -0.08 + (i - 1.5) * 0.12], [0.2, 0, s * (0.9 + i * 0.06)]);
  // head
  const head = new THREE.Group(); head.position.set(0, 1.92, 0.18); body.add(head);
  add(head, new THREE.SphereGeometry(1, 16, 12), dark, [0, 0.04, 0], [0, 0, 0], [0.3, 0.31, 0.3]);
  add(head, new THREE.SphereGeometry(1, 14, 10), silver, [0, 0.22, -0.04], [0, 0, 0], [0.25, 0.15, 0.26]);
  add(head, new THREE.ConeGeometry(0.11, 0.24, 6), silver, [0, 0.36, -0.02], [-0.3, 0, 0]);
  add(head, new THREE.SphereGeometry(1, 14, 10), std('#6b5b52', { roughness: 0.6 }), [0, -0.03, 0.17], [0, 0, 0], [0.22, 0.24, 0.17]);
  add(head, new RoundedBoxGeometry(0.38, 0.11, 0.18, 3, 0.055), dark, [0, 0.11, 0.17], [0.15, 0, 0]);
  add(head, new RoundedBoxGeometry(0.3, 0.18, 0.22, 3, 0.08), std('#574840', { roughness: 0.6 }), [0, -0.11, 0.25]);
  add(head, new RoundedBoxGeometry(0.22, 0.05, 0.08, 2, 0.02), skin, [0, -0.08, 0.37]);
  for (const s of [-1, 1]) {
    add(head, new THREE.SphereGeometry(0.045, 10, 8), eyeM, [s * 0.11, 0.075, 0.29], [0, 0, 0], [1, 0.8, 0.6], false);
    add(head, new THREE.SphereGeometry(0.022, 8, 6), dark, [s * 0.113, 0.075, 0.31], [0, 0, 0], [0.5, 1, 0.5]);
    add(head, new THREE.SphereGeometry(0.07, 10, 8), skin, [s * 0.3, 0.03, 0], [0, 0, 0], [0.45, 1, 0.8]);
    add(head, new THREE.SphereGeometry(0.026, 8, 6), dark, [s * 0.085, -0.06, 0.36]);
  }
  // arms
  const arms = [];
  for (const s of [-1, 1]) {
    const piv = new THREE.Group(); piv.position.set(s * 0.64, 1.6, 0); body.add(piv);
    add(piv, new THREE.SphereGeometry(0.31, 16, 12), fur, [s * 0.03, 0.02, 0]);
    add(piv, new THREE.CapsuleGeometry(0.24, 0.44, 8, 14), fur, [s * 0.06, -0.36, 0.02], [0.05, 0, s * -0.12]);
    add(piv, new THREE.SphereGeometry(1, 14, 10), dark, [s * 0.06, -0.3, 0.09], [0, 0, 0], [0.21, 0.28, 0.22]);
    const elb = new THREE.Group(); elb.position.set(s * 0.1, -0.68, 0.04); elb.rotation.x = -0.12; piv.add(elb);
    add(elb, new THREE.SphereGeometry(0.24, 14, 10), fur, [0, 0, 0]);
    add(elb, new THREE.CapsuleGeometry(0.25, 0.4, 8, 14), dark, [0, -0.32, 0.03], [0.08, 0, 0]);
    add(elb, new THREE.SphereGeometry(0.265, 16, 12), skin, [0, -0.66, 0.06], [0, 0, 0], [1, 0.8, 1.08]);
    for (let f = 0; f < 4; f++) add(elb, new THREE.CapsuleGeometry(0.055, 0.14, 4, 7), dark, [(f - 1.5) * 0.11, -0.74, 0.2], [0.6, 0, 0]);
    arms.push({ piv, elb, side: s });
  }
  // legs
  const legs = [];
  for (const s of [-1, 1]) {
    const hip = new THREE.Group(); hip.position.set(s * 0.32, 0.86, -0.04); body.add(hip);
    add(hip, new THREE.CapsuleGeometry(0.26, 0.22, 6, 12), fur, [0, -0.2, 0.02], [0.15, 0, 0]);
    const knee = new THREE.Group(); knee.position.set(0, -0.42, 0.06); hip.add(knee);
    add(knee, new THREE.CapsuleGeometry(0.19, 0.16, 6, 10), dark, [0, -0.14, 0]);
    add(knee, new RoundedBoxGeometry(0.36, 0.16, 0.5, 3, 0.07), skin, [0, -0.34, 0.1]);
    for (let f = 0; f < 3; f++) add(knee, new THREE.CapsuleGeometry(0.06, 0.1, 4, 6), dark, [(f - 1) * 0.11, -0.38, 0.36], [0.7, 0, 0]);
    legs.push({ hip, knee, side: s });
  }
  const update = (dt, t, state = {}) => {
    const speed = state.speed || 0, moving = speed > 0.4;
    const ph = t * (4.4 + speed * 0.6);
    const beatCycle = moving ? 10 : (t % 6.5);
    const beating = !moving && beatCycle < 1.25;
    body.position.y = Math.sin(ph * 2) * (moving ? 0.05 : 0.018) + (beating ? Math.abs(Math.sin(beatCycle * 16)) * 0.03 : 0);
    body.rotation.z = moving ? Math.sin(ph) * 0.055 : Math.sin(t * 0.8) * 0.02;
    body.rotation.x = moving ? 0.1 : 0.04;
    for (const a of arms) {
      if (beating) {
        const w = Math.sin(beatCycle * 16 + (a.side > 0 ? Math.PI : 0));
        a.piv.rotation.x = -1.0 + w * 0.3; a.piv.rotation.z = a.side * (0.34 + Math.max(0, w) * 0.3); a.elb.rotation.x = -1.45;
      } else {
        a.piv.rotation.x = moving ? Math.sin(ph + (a.side > 0 ? Math.PI : 0)) * 0.42 : Math.sin(t * 1.1 + a.side) * 0.03;
        a.piv.rotation.z = a.side * 0.2; a.elb.rotation.x = -0.12 - (moving ? 0.22 : 0) - Math.sin(t * 1.1 + a.side) * 0.03;
      }
    }
    for (const l of legs) {
      l.hip.rotation.x = moving ? Math.sin(ph + (l.side > 0 ? Math.PI : 0)) * 0.44 : 0.08;
      l.knee.rotation.x = moving ? Math.max(0, Math.cos(ph + (l.side > 0 ? Math.PI : 0))) * 0.5 : 0.18;
    }
    head.rotation.y = Math.sin(t * 0.6) * 0.16; head.rotation.x = Math.sin(t * 1.3) * 0.03 - (beating ? 0.1 : 0);
  };
  return { group: root, update, height: 2.35, radius: 0.95, dispose: () => disposeTree(root) };
}
