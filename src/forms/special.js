import * as THREE from 'three';
import { add, bone, V, TAU, std, glow, emit, cone, disposeTree, RoundedBoxGeometry, makeOrbiters, updateOrbiters } from './util.js';
import { featheredWing, membraneWing } from './creatures.js';

// ─────────────────────────────────────────────────────────────────────────────
//  ELEMENTALS — humanoid silhouettes made of raw elements
// ─────────────────────────────────────────────────────────────────────────────
export function buildElemental(subtype, palette = ['#ff7a1c', '#7a1c06', '#ffe38a']) {
  const root = new THREE.Group();
  const [pa, pb, pc] = palette;
  const body = new THREE.Group(); root.add(body);
  const parts = { arms: [], legs: [], spikes: [], orbs: [], flames: [] };
  let upd = () => {};
  let H = 1.95;
  root.userData.formHeight = H;

  const limb = (parent, pos, mat, r, len, side = 1) => {
    const g = new THREE.Group(); g.position.set(...pos); parent.add(g);
    add(g, new THREE.CapsuleGeometry(r, len, 6, 12), mat, [0, -len * 0.5 - r * 0.4, 0]);
    add(g, new THREE.SphereGeometry(r * 1.15, 12, 9), mat, [0, 0, 0]);
    return g;
  };

  if (subtype === 'fire') {
    const flameA = new THREE.MeshStandardMaterial({ color: pa, emissive: pa, emissiveIntensity: 2.2, roughness: 0.35, metalness: 0.1, transparent: true, opacity: 0.94 });
    const flameB = new THREE.MeshStandardMaterial({ color: pc, emissive: pc, emissiveIntensity: 2.8, roughness: 0.3, transparent: true, opacity: 0.86 });
    const charM = std('#2a120a', { roughness: 0.85, metalness: 0.05, emissive: pb, emissiveIntensity: 0.35 });
    // torso
    add(body, new THREE.CapsuleGeometry(0.36, 0.5, 8, 16), flameA, [0, 1.2, 0], [0, 0, 0], [1.1, 1, 0.8]);
    add(body, new THREE.CapsuleGeometry(0.3, 0.26, 8, 14), charM, [0, 0.86, 0], [0, 0, 0], [1.05, 1, 0.82]);
    add(body, new THREE.SphereGeometry(0.19, 14, 10), flameB, [0, 1.26, 0.2], [0, 0, 0], [1, 1.25, 0.6]);
    // head
    const head = new THREE.Group(); head.position.set(0, 1.8, 0.02); body.add(head);
    add(head, new THREE.SphereGeometry(0.25, 16, 12), flameA, [0, 0, 0], [0, 0, 0], [0.92, 1.08, 0.95]);
    add(head, new THREE.ConeGeometry(0.24, 0.62, 10, 3, true), flameB, [0, 0.36, -0.02], [0.1, 0, 0], [1, 1, 0.8]);
    add(head, new THREE.ConeGeometry(0.12, 0.4, 8), flameB, [0.14, 0.28, 0.04], [0, 0, -0.4]);
    add(head, new THREE.ConeGeometry(0.12, 0.4, 8), flameB, [-0.14, 0.28, 0.04], [0, 0, 0.4]);
    for (const s of [-1, 1]) {
      add(head, new THREE.SphereGeometry(0.055, 10, 8), emit('#fff6c8', 3.2), [s * 0.095, 0.02, 0.2], [0, 0, 0], [1.1, 0.6, 0.6], false);
      parts.arms.push(limb(body, [s * 0.47, 1.5, 0], flameA, 0.135, 0.44, s));
      parts.arms.at(-1).rotation.z = s * 0.32;
      parts.legs.push(limb(body, [s * 0.19, 0.8, 0], flameA, 0.16, 0.42, s));
      // shoulder flame plumes
      add(body, new THREE.ConeGeometry(0.2, 0.62, 9, 2, true), flameB, [s * 0.48, 1.82, -0.04], [0, 0, s * -0.35], [1, 1, 0.8]);
      add(body, new THREE.ConeGeometry(0.13, 0.46, 8, 2, true), flameA, [s * 0.3, 2.02, -0.1], [-0.25, 0, s * -0.1]);
    }
    // lower body flame skirt
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * TAU;
      add(body, new THREE.ConeGeometry(0.15, 0.7 + (i % 3) * 0.16, 7, 2, true), i % 2 ? flameB : flameA, [Math.cos(a) * 0.3, 0.55, Math.sin(a) * 0.24], [Math.PI + Math.sin(a) * 0.24, 0, Math.cos(a) * 0.24]);
    }
    const embers = makeOrbiters(70, pc, 0.16, s => 0.5 + s.r * 0.7, { mode: 'rise', yRange: 3.4, y0: 0.1, opacity: 0.95 });
    root.add(embers.pts); parts.orbs.push(embers);
    const embers2 = makeOrbiters(40, pa, 0.2, s => 0.3 + s.r * 0.5, { mode: 'rise', yRange: 3.0, y0: 0.2, opacity: 0.8 });
    root.add(embers2.pts); parts.orbs.push(embers2);
    const light = new THREE.PointLight(pa, 14, 12, 2); light.position.set(0, 1.3, 0.2); root.add(light); parts.light = light;
    upd = (dt, t, st = {}) => {
      const moving = (st.speed || 0) > 0.4;
      body.position.y = Math.sin(t * 2.4) * 0.06;
      head.rotation.y = Math.sin(t * 0.9) * 0.16;
      const f = 1 + Math.sin(t * 13) * 0.06;
      body.scale.set(1 + Math.sin(t * 9) * 0.025, f, 1 + Math.cos(t * 11) * 0.025);
      for (const a of parts.arms) a.rotation.x = (moving ? Math.sin(t * 8 + (a.position.x > 0 ? 0 : Math.PI)) * 0.5 : Math.sin(t * 1.8 + a.position.x) * 0.08) - (st.casting ? 1.2 : 0);
      for (const l of parts.legs) l.rotation.x = moving ? Math.sin(t * 8 + (l.position.x > 0 ? Math.PI : 0)) * 0.45 : 0;
      for (const o of parts.orbs) updateOrbiters(o, t, dt);
      if (parts.light) parts.light.intensity = 12 + Math.sin(t * 14) * 4 + (st.casting ? 10 : 0);
    };
  } else if (subtype === 'water') {
    const waterM = new THREE.MeshStandardMaterial({ color: pa, emissive: pb, emissiveIntensity: 0.5, roughness: 0.08, metalness: 0.25, transparent: true, opacity: 0.86 });
    const foamM = new THREE.MeshStandardMaterial({ color: pc, emissive: pc, emissiveIntensity: 0.9, roughness: 0.1, transparent: true, opacity: 0.8, depthWrite: false });
    const coreM = emit('#d8fbff', 1.3, { transparent: true, opacity: 0.55, roughness: 0.05 });
    add(body, new THREE.CapsuleGeometry(0.34, 0.52, 10, 18), waterM, [0, 1.22, 0], [0, 0, 0], [1.12, 1, 0.86]);
    add(body, new THREE.SphereGeometry(0.24, 16, 12), coreM, [0, 1.24, 0.02], [0, 0, 0], [0.7, 1.4, 0.6], false);
    add(body, new THREE.ConeGeometry(0.42, 0.7, 12), waterM, [0, 0.62, 0], [Math.PI, 0, 0], [1, 1, 0.8]);
    const head = new THREE.Group(); head.position.set(0, 1.84, 0.02); body.add(head);
    add(head, new THREE.SphereGeometry(0.24, 18, 14), waterM, [0, 0, 0], [0, 0, 0], [0.94, 1.05, 0.95]);
    add(head, new THREE.ConeGeometry(0.2, 0.48, 10), foamM, [0, 0.32, -0.06], [-0.4, 0, 0], [1, 1, 0.7], false);
    add(head, new THREE.ConeGeometry(0.13, 0.3, 8), foamM, [0.18, 0.2, 0.06], [-0.2, 0, -0.7], [1, 1, 0.6], false);
    add(head, new THREE.ConeGeometry(0.13, 0.3, 8), foamM, [-0.18, 0.2, 0.06], [-0.2, 0, 0.7], [1, 1, 0.6], false);
    for (const s of [-1, 1]) {
      add(head, new THREE.SphereGeometry(0.052, 10, 8), emit('#ffffff', 2.6), [s * 0.09, 0.02, 0.195], [0, 0, 0], [1.1, 0.7, 0.5], false);
      parts.arms.push(limb(body, [s * 0.46, 1.5, 0], waterM, 0.14, 0.46, s));
      parts.arms.at(-1).rotation.z = s * 0.28;
      add(parts.arms.at(-1), new THREE.SphereGeometry(0.17, 12, 9), foamM, [0, -1.02, 0], [0, 0, 0], [1, 1, 1], false);
      parts.legs.push(limb(body, [s * 0.19, 0.82, 0], waterM, 0.165, 0.44, s));
    }
    // swirling ribbons
    const ribbons = [];
    for (let i = 0; i < 3; i++) {
      const curve = new THREE.CatmullRomCurve3(Array.from({ length: 12 }, (_, k) => { const a = k * 0.6 + i * 2.1, r = 0.5 + k * 0.045; return V(Math.cos(a) * r, 0.3 + k * 0.18, Math.sin(a) * r * 0.8); }));
      const rib = new THREE.Mesh(new THREE.TubeGeometry(curve, 40, 0.055, 6, false), foamM);
      root.add(rib); ribbons.push({ rib, ph: i * 2.1 });
    }
    const orbs = makeOrbiters(60, pc, 0.13, s => 0.55 + s.r * 0.65, { mode: 'rise', yRange: 3.0, y0: 0.2, opacity: 0.85 });
    root.add(orbs.pts); parts.orbs.push(orbs);
    upd = (dt, t, st = {}) => {
      const moving = (st.speed || 0) > 0.4;
      body.position.y = Math.sin(t * 1.9) * 0.055;
      head.rotation.y = Math.sin(t * 0.8) * 0.15;
      body.rotation.z = moving ? Math.sin(t * 7) * 0.045 : Math.sin(t * 1.1) * 0.025;
      for (const a of parts.arms) a.rotation.x = (moving ? Math.sin(t * 7 + (a.position.x > 0 ? 0 : Math.PI)) * 0.5 : Math.sin(t * 1.5 + a.position.x) * 0.1) - (st.casting ? 1.25 : 0);
      for (const l of parts.legs) l.rotation.x = moving ? Math.sin(t * 7 + (l.position.x > 0 ? Math.PI : 0)) * 0.42 : 0;
      for (const rb of ribbons) { rb.rib.rotation.y = t * 1.6 + rb.ph; rb.rib.position.y = Math.sin(t * 2 + rb.ph) * 0.08; }
      for (const o of parts.orbs) updateOrbiters(o, t, dt);
    };
  } else if (subtype === 'ice' || subtype === 'crystal') {
    const isIce = subtype === 'ice';
    const crystalM = new THREE.MeshStandardMaterial({ color: pa, emissive: pb, emissiveIntensity: isIce ? 0.45 : 0.8, roughness: isIce ? 0.12 : 0.16, metalness: isIce ? 0.25 : 0.45, transparent: true, opacity: isIce ? 0.88 : 0.92, flatShading: true });
    const edgeM = emit(pc, isIce ? 1.6 : 2.2, { transparent: true, opacity: 0.85, flatShading: true });
    const coreM = emit(pc, 2.4, { transparent: true, opacity: 0.7 });
    const octa = (p, pos, s, rot = [0, 0, 0], mat = crystalM) => add(p, new THREE.OctahedronGeometry(1, 0), mat, pos, rot, s);
    // torso cluster
    octa(body, [0, 1.3, 0], [0.42, 0.6, 0.34]);
    octa(body, [0, 0.86, 0], [0.3, 0.34, 0.26]);
    add(body, new THREE.SphereGeometry(0.13, 10, 8), coreM, [0, 1.32, 0.22], [0, 0, 0], [1, 1.6, 0.6], false);
    const head = new THREE.Group(); head.position.set(0, 1.86, 0.02); body.add(head);
    octa(head, [0, 0, 0], [0.24, 0.3, 0.25]);
    octa(head, [0, 0.3, -0.06], [0.16, 0.3, 0.16], [0.2, 0.4, 0]);
    octa(head, [0.16, 0.2, -0.04], [0.09, 0.22, 0.09], [0, 0, Math.PI / 4]);
    octa(head, [-0.16, 0.2, -0.04], [0.09, 0.22, 0.09], [0, 0, -Math.PI / 4]);
    for (const s of [-1, 1]) {
      add(head, new THREE.BoxGeometry(0.075, 0.03, 0.03), emit(isIce ? '#ffffff' : '#9ff7ff', 3), [s * 0.09, 0.03, 0.225], [0, 0, s * 0.25], [1, 1, 1], false);
      // shoulder shards
      for (let i = 0; i < 3; i++) octa(body, [s * (0.5 + i * 0.06), 1.66 + i * 0.08, -0.04 - i * 0.05], [0.09, 0.24 - i * 0.04, 0.09], [0.2, 0, s * -(0.5 + i * 0.25)], edgeM);
      parts.arms.push(limb(body, [s * 0.48, 1.5, 0], crystalM, 0.125, 0.42, s));
      parts.arms.at(-1).rotation.z = s * 0.3;
      for (let i = 0; i < 2; i++) octa(parts.arms.at(-1), [s * 0.06, -0.42 - i * 0.16, i ? -0.08 : 0.04], [0.1, 0.2, 0.1], [0, 0.5, s * -0.6], edgeM);
      parts.legs.push(limb(body, [s * 0.2, 0.8, 0], crystalM, 0.15, 0.42, s));
      octa(body, [s * 0.24, 0.16, 0.04], [0.16, 0.16, 0.24], [0, 0, 0], crystalM);
    }
    // back crystal spines
    for (let i = 0; i < 6; i++) {
      const a = (i - 2.5) * 0.28;
      octa(body, [Math.sin(a) * 0.4, 1.5 - Math.abs(a) * 0.25 + (i % 2) * 0.16, -0.24 - Math.abs(a) * 0.1], [0.1, 0.34 + (i % 3) * 0.1, 0.1], [-0.45, 0, a * 0.9], i % 2 ? edgeM : crystalM);
    }
    const motes = makeOrbiters(isIce ? 55 : 45, pc, 0.11, s => 0.6 + s.r * 0.6, { mode: 'orbit', opacity: 0.9 });
    root.add(motes.pts); parts.orbs.push(motes);
    const light = new THREE.PointLight(pc, isIce ? 6 : 9, 9, 2); light.position.set(0, 1.3, 0.3); root.add(light);
    upd = (dt, t, st = {}) => {
      const moving = (st.speed || 0) > 0.4;
      body.position.y = Math.sin(t * 2.0) * 0.05;
      head.rotation.y = Math.sin(t * 0.7) * 0.14;
      for (const a of parts.arms) a.rotation.x = (moving ? Math.sin(t * 6.4 + (a.position.x > 0 ? 0 : Math.PI)) * 0.46 : Math.sin(t * 1.4 + a.position.x) * 0.06) - (st.casting ? 1.3 : 0);
      for (const l of parts.legs) l.rotation.x = moving ? Math.sin(t * 6.4 + (l.position.x > 0 ? Math.PI : 0)) * 0.4 : 0;
      for (const o of parts.orbs) updateOrbiters(o, t, dt);
      crystalM.emissiveIntensity = (isIce ? 0.45 : 0.8) + Math.sin(t * 3) * 0.12 + (st.casting ? 0.5 : 0);
    };
  } else if (subtype === 'cosmic') {
    const nebulaM = new THREE.MeshStandardMaterial({ color: pb, emissive: pa, emissiveIntensity: 1.15, roughness: 0.25, metalness: 0.6, transparent: true, opacity: 0.96 });
    const starM = new THREE.MeshBasicMaterial({ color: pc }); // starfield swatch
    const edgeM = emit(pc, 2.6, { transparent: true, opacity: 0.9 });
    const galM = new THREE.MeshBasicMaterial({ color: pa, transparent: true, opacity: 0.32, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    add(body, new THREE.CapsuleGeometry(0.34, 0.52, 10, 18), nebulaM, [0, 1.22, 0], [0, 0, 0], [1.12, 1, 0.84]);
    add(body, new THREE.CapsuleGeometry(0.28, 0.24, 8, 14), nebulaM, [0, 0.86, 0], [0, 0, 0], [1.05, 1, 0.82]);
    add(body, new THREE.SphereGeometry(0.19, 16, 12), edgeM, [0, 1.3, 0.02], [0, 0, 0], [1.1, 1.5, 0.6], false);
    // galaxy disc across torso
    add(body, new THREE.TorusGeometry(0.56, 0.11, 8, 40), galM, [0, 1.26, 0], [Math.PI / 2 - 0.35, 0, 0.2], [1, 1, 0.32], false);
    add(body, new THREE.TorusGeometry(0.74, 0.05, 6, 44), galM, [0, 1.22, 0], [Math.PI / 2 + 0.25, 0, -0.3], [1, 1, 0.28], false);
    const head = new THREE.Group(); head.position.set(0, 1.86, 0.02); body.add(head);
    add(head, new THREE.SphereGeometry(0.25, 20, 14), nebulaM, [0, 0, 0], [0, 0, 0], [0.94, 1.05, 0.95]);
    add(head, new THREE.TorusGeometry(0.34, 0.035, 8, 32), edgeM, [0, 0.1, 0], [1.25, 0, 0.1], [1, 1, 1], false);
    for (const s of [-1, 1]) {
      add(head, new THREE.SphereGeometry(0.055, 10, 8), emit('#ffffff', 3.5), [s * 0.095, 0.02, 0.2], [0, 0, 0], [1.2, 0.65, 0.6], false);
      parts.arms.push(limb(body, [s * 0.47, 1.5, 0], nebulaM, 0.13, 0.46, s));
      parts.arms.at(-1).rotation.z = s * 0.3;
      parts.legs.push(limb(body, [s * 0.19, 0.8, 0], nebulaM, 0.155, 0.42, s));
      add(body, new THREE.TorusGeometry(0.2, 0.045, 6, 22), edgeM, [s * 0.47, 1.5, 0], [0.4, 0, s * 0.6], [1, 1, 1], false);
    }
    // orbiting stars + planets
    const stars = makeOrbiters(110, '#ffffff', 0.13, s => 0.75 + s.r * 0.85, { mode: 'orbit', opacity: 0.95 });
    root.add(stars.pts); parts.orbs.push(stars);
    const stars2 = makeOrbiters(60, pc, 0.17, s => 0.5 + s.r * 0.6, { mode: 'orbit', y0: 0.15, opacity: 0.9 });
    stars2.seeds.forEach(s => { s.y = 0.1 + Math.random() * 3.0; });
    root.add(stars2.pts); parts.orbs.push(stars2);
    const planets = [];
    for (let i = 0; i < 3; i++) {
      const p = new THREE.Group(); root.add(p);
      add(p, new THREE.SphereGeometry(0.11 - i * 0.02, 14, 10), i === 0 ? emit(pa, 1.6) : std(pc, { emissive: pc, emissiveIntensity: 0.8 }), [0, 0, 0], [0, 0, 0], [1, 1, 1], false);
      add(p, new THREE.TorusGeometry(0.17 - i * 0.025, 0.018, 6, 24), edgeM, [0, 0, 0], [1.2 + i * 0.3, 0.2, 0], [1, 1, 1], false);
      planets.push({ p, r: 0.95 + i * 0.22, y: 1.1 + i * 0.45, sp: 0.9 - i * 0.22, ph: i * 2.1 });
    }
    upd = (dt, t, st = {}) => {
      const moving = (st.speed || 0) > 0.4;
      body.position.y = Math.sin(t * 1.5) * 0.08;
      head.rotation.y = Math.sin(t * 0.7) * 0.14;
      for (const a of parts.arms) a.rotation.x = (moving ? Math.sin(t * 6 + (a.position.x > 0 ? 0 : Math.PI)) * 0.44 : Math.sin(t * 1.3 + a.position.x) * 0.07) - (st.casting ? 1.3 : 0);
      for (const l of parts.legs) l.rotation.x = moving ? Math.sin(t * 6 + (l.position.x > 0 ? Math.PI : 0)) * 0.4 : 0;
      for (const o of parts.orbs) updateOrbiters(o, t, dt);
      for (const pl of planets) { const a = t * pl.sp + pl.ph; pl.p.position.set(Math.cos(a) * pl.r, pl.y + Math.sin(t * 1.6 + pl.ph) * 0.18, Math.sin(a) * pl.r * 0.8); pl.p.rotation.y = t * 2; }
      nebulaM.emissiveIntensity = 1.15 + Math.sin(t * 2.4) * 0.25;
    };
  } else {
    // pure light
    const lightA = new THREE.MeshBasicMaterial({ color: pa, transparent: true, opacity: 0.92 });
    const lightB = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.95 });
    const haloM = new THREE.MeshBasicMaterial({ color: pa, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    add(body, new THREE.CapsuleGeometry(0.32, 0.56, 10, 18), lightA, [0, 1.22, 0], [0, 0, 0], [1.1, 1, 0.8], false);
    add(body, new THREE.CapsuleGeometry(0.2, 0.42, 8, 14), lightB, [0, 1.24, 0.02], [0, 0, 0], [0.9, 1, 0.5], false);
    add(body, new THREE.ConeGeometry(0.34, 0.66, 10), lightA, [0, 0.6, 0], [Math.PI, 0, 0], [1, 1, 0.8], false);
    const head = new THREE.Group(); head.position.set(0, 1.86, 0.02); body.add(head);
    add(head, new THREE.SphereGeometry(0.25, 18, 14), lightB, [0, 0, 0], [0, 0, 0], [0.92, 1.05, 0.94], false);
    add(head, new THREE.TorusGeometry(0.4, 0.028, 8, 40), haloM, [0, 0.3, -0.02], [1.3, 0, 0], [1.05, 1, 1], false);
    add(head, new THREE.TorusGeometry(0.5, 0.02, 8, 44), haloM, [0, 0.3, -0.02], [1.15, 0, 0.3], [1.05, 1, 1], false);
    for (const s of [-1, 1]) {
      add(head, new THREE.BoxGeometry(0.08, 0.028, 0.02), emit('#ffb43a', 3), [s * 0.09, 0.02, 0.23], [0, 0, s * 0.28], [1, 1, 1], false);
      parts.arms.push(limb(body, [s * 0.47, 1.5, 0], lightA, 0.12, 0.46, s));
      parts.arms.at(-1).rotation.z = s * 0.32;
      add(parts.arms.at(-1), new THREE.TorusGeometry(0.16, 0.022, 6, 24), haloM, [0, -0.5, 0], [0.3, 0, s * 0.5], [1, 1, 1], false);
      parts.legs.push(limb(body, [s * 0.19, 0.8, 0], lightA, 0.145, 0.42, s));
    }
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * TAU;
      add(body, new THREE.ConeGeometry(0.06, 0.56 + (i % 2) * 0.3, 5), haloM, [Math.cos(a) * 0.42, 1.3 + Math.sin(i * 1.7) * 0.6, Math.sin(a) * 0.36], [Math.sin(a) * 1.3, 0, -Math.cos(a) * 1.3], [1, 1, 1], false);
    }
    const sparks = makeOrbiters(80, pa, 0.16, s => 0.55 + s.r * 0.7, { mode: 'orbit', opacity: 0.95 });
    sparks.seeds.forEach(s => { s.y = 0.15 + Math.random() * 3.0; });
    root.add(sparks.pts); parts.orbs.push(sparks);
    const light = new THREE.PointLight(pa, 14, 14, 2); light.position.set(0, 1.5, 0.3); root.add(light);
    upd = (dt, t, st = {}) => {
      const moving = (st.speed || 0) > 0.4;
      body.position.y = 0.05 + Math.sin(t * 2.2) * 0.09;
      head.rotation.y = Math.sin(t * 0.9) * 0.14;
      body.rotation.y = Math.sin(t * 0.6) * 0.08;
      for (const a of parts.arms) a.rotation.x = (moving ? Math.sin(t * 7 + (a.position.x > 0 ? 0 : Math.PI)) * 0.42 : Math.sin(t * 1.5 + a.position.x) * 0.07) - (st.casting ? 1.3 : 0);
      for (const l of parts.legs) l.rotation.x = moving ? Math.sin(t * 7 + (l.position.x > 0 ? Math.PI : 0)) * 0.4 : 0;
      for (const o of parts.orbs) updateOrbiters(o, t, dt);
      if (parts.light) parts.light.intensity = 13 + Math.sin(t * 5) * 3;
      haloM.opacity = 0.24 + Math.sin(t * 3.2) * 0.08;
    };
  }
  return { group: root, update: upd, height: H, radius: 0.85, dispose: () => disposeTree(root) };
}

// ─────────────────────────────────────────────────────────────────────────────
//  LIVING STORM — a thunderhead with a bad attitude
// ─────────────────────────────────────────────────────────────────────────────
export function buildCloud(palette = ['#56627e', '#1b2238', '#7de8ff']) {
  const root = new THREE.Group(); root.userData.formHeight = 2.4;
  const [pa, pb, pc] = palette;
  const cloudM = new THREE.MeshStandardMaterial({ color: pa, roughness: 0.95, metalness: 0.02, emissive: pb, emissiveIntensity: 0.25, transparent: true, opacity: 0.96 });
  const darkM = new THREE.MeshStandardMaterial({ color: pb, roughness: 0.92, metalness: 0.05, emissive: pb, emissiveIntensity: 0.3 });
  const boltM = emit(pc, 3.2);
  const eyeM = emit('#ffffff', 3.4);
  const body = new THREE.Group(); root.add(body);
  const puffs = [];
  const specs = [[0, 1.3, 0, 1.1, 0.8, 0.9], [-0.85, 1.2, 0.1, 0.75, 0.6, 0.7], [0.85, 1.22, -0.05, 0.8, 0.62, 0.72], [-0.4, 1.72, 0.12, 0.7, 0.55, 0.65], [0.42, 1.76, -0.12, 0.72, 0.58, 0.66], [-1.32, 1.28, -0.1, 0.5, 0.42, 0.5], [1.34, 1.3, 0.08, 0.52, 0.44, 0.52], [0.1, 1.05, -0.55, 0.85, 0.6, 0.6], [-0.55, 1.02, 0.5, 0.6, 0.44, 0.5], [0.62, 1.0, 0.48, 0.58, 0.42, 0.5]];
  for (const [x, y, z, sx, sy, sz] of specs) {
    const m = add(body, new THREE.SphereGeometry(1, 18, 13), y > 1.1 ? cloudM : darkM, [x, y, z], [0, 0, 0], [sx, sy, sz]);
    puffs.push({ m, x, y, z, sx, sy, sz, ph: Math.random() * TAU });
  }
  // face
  const face = new THREE.Group(); face.position.set(0, 1.18, 0.78); body.add(face);
  for (const s of [-1, 1]) {
    add(face, new THREE.SphereGeometry(0.13, 12, 9), eyeM, [s * 0.3, 0.05, 0.05], [0, 0, s * -0.28], [1.25, 0.5, 0.4], false);
    add(face, new THREE.ConeGeometry(0.16, 0.42, 6), darkM, [s * 0.34, 0.28, -0.02], [0.2, 0, s * -0.9]);
    add(face, new THREE.ConeGeometry(0.2, 0.36, 7), cloudM, [s * 0.42, 0.2, 0.02], [0, 0, s * 1.1]);
  }
  // jagged mouth of light
  for (let i = 0; i < 5; i++) add(face, new THREE.ConeGeometry(0.06, 0.2, 4), eyeM, [-0.2 + i * 0.1, -0.2, 0.08], [Math.PI, 0, 0], [1, 1, 0.5], false);
  // lightning bolts under the storm
  const bolts = [];
  for (let i = 0; i < 6; i++) {
    const g = new THREE.Group(); body.add(g);
    const x = -1.1 + (i % 3) * 1.1 + (i > 2 ? 0.4 : 0), z = -0.4 + (i > 2 ? 0.7 : 0);
    g.position.set(x, 0.75, z);
    let px = 0, py = 0;
    for (let k = 0; k < 4; k++) {
      const nx = px + (k % 2 ? -0.16 : 0.16), ny = py - 0.28;
      g.add(bone(g, V(px, py, 0), V(nx, ny, 0), 0.035, boltM, 4));
      px = nx; py = ny;
    }
    bolts.push({ g, ph: i * 1.3 });
  }
  // rain / static particles
  const rain = makeOrbiters(130, pc, 0.09, s => 0.5 + s.r * 1.1, { mode: 'rain', opacity: 0.75 });
  root.add(rain.pts);
  const light = new THREE.PointLight(pc, 10, 16, 2); light.position.set(0, 1.3, 0.8); root.add(light);
  let flash = 0, nextFlash = 1.5;
  const update = (dt, t, st = {}) => {
    body.position.y = Math.sin(t * 1.3) * 0.08;
    body.rotation.z = Math.sin(t * 0.9) * 0.05;
    for (const p of puffs) { const s = 1 + Math.sin(t * 1.7 + p.ph) * 0.05; p.m.scale.set(p.sx * s, p.sy * (2 - s), p.sz * s); }
    for (const b of bolts) { b.g.visible = Math.sin(t * 13 + b.ph) * Math.sin(t * 5.3 + b.ph * 2) > 0.35; b.g.scale.y = 0.8 + Math.sin(t * 21 + b.ph) * 0.25; }
    updateOrbiters(rain, t, dt);
    nextFlash -= dt; if (nextFlash <= 0) { flash = 1; nextFlash = 1.2 + Math.random() * 2.2; }
    flash = Math.max(0, flash - dt * 5.5);
    const burst = flash ** 2 * (0.6 + 0.4 * Math.sin(t * 70));
    light.intensity = 7 + burst * 40 + (st.casting ? 14 : 0);
    eyeM.emissiveIntensity = 3 + burst * 4;
    cloudM.emissiveIntensity = 0.25 + burst * 1.6;
    body.position.y += burst * 0.04;
  };
  return { group: root, update, height: 2.4, radius: 1.2, dispose: () => disposeTree(root) };
}

// ─────────────────────────────────────────────────────────────────────────────
//  SLIME KING
// ─────────────────────────────────────────────────────────────────────────────
export function buildSlime(palette = ['#6dff5a', '#177a3c', '#e4ffb0']) {
  const root = new THREE.Group(); root.userData.formHeight = 2.05;
  const [pa, pb, pc] = palette;
  const gelM = new THREE.MeshStandardMaterial({ color: pa, roughness: 0.08, metalness: 0.05, transparent: true, opacity: 0.82, emissive: pb, emissiveIntensity: 0.55, depthWrite: true });
  const shellM = new THREE.MeshStandardMaterial({ color: pc, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.3, emissive: pc, emissiveIntensity: 0.5, depthWrite: false, side: THREE.DoubleSide });
  const coreM = emit(pb, 2.0, { transparent: true, opacity: 0.85 });
  const goldM = std('#ffd24a', { roughness: 0.22, metalness: 0.9, emissive: '#a06b00', emissiveIntensity: 0.35 });
  const gemM = emit('#ff4f7a', 2.0, { roughness: 0.1, metalness: 0.3 });
  const body = new THREE.Group(); root.add(body);
  add(body, new THREE.SphereGeometry(1, 30, 22), gelM, [0, 1.05, 0], [0, 0, 0], [1.05, 0.95, 0.95]);
  add(body, new THREE.SphereGeometry(1, 24, 18), shellM, [0, 1.08, 0], [0, 0, 0], [1.1, 1.0, 1.0], false);
  // melting skirt
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * TAU;
    add(body, new THREE.SphereGeometry(1, 14, 10), gelM, [Math.cos(a) * 0.82, 0.3 + (i % 2) * 0.07, Math.sin(a) * 0.78], [0, 0, 0], [0.36, 0.26 + (i % 3) * 0.07, 0.36]);
  }
  // crown
  const crown = new THREE.Group(); crown.position.set(0, 2.02, 0.02); crown.rotation.x = -0.08; body.add(crown);
  add(crown, new THREE.CylinderGeometry(0.4, 0.44, 0.2, 18, 1, true), goldM, [0, 0.08, 0]);
  add(crown, new THREE.TorusGeometry(0.42, 0.05, 8, 26), goldM, [0, -0.02, 0], [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * TAU;
    add(crown, new THREE.ConeGeometry(0.08, 0.28, 5), goldM, [Math.cos(a) * 0.41, 0.28, Math.sin(a) * 0.41]);
    add(crown, new THREE.SphereGeometry(0.045, 8, 6), i % 2 ? gemM : emit(pc, 2), [Math.cos(a) * 0.41, 0.44, Math.sin(a) * 0.41], [0, 0, 0], [1, 1, 1], false);
  }
  add(crown, new THREE.OctahedronGeometry(0.1, 0), gemM, [0, 0.12, 0.43], [0, 0, 0], [1, 1.2, 0.6], false);
  // face
  const face = new THREE.Group(); face.position.set(0, 1.3, 0.74); body.add(face);
  for (const s of [-1, 1]) {
    add(face, new THREE.SphereGeometry(0.15, 14, 10), new THREE.MeshBasicMaterial({ color: '#0c1a0c' }), [s * 0.3, 0.06, 0.06], [0, 0, 0], [0.86, 1.1, 0.5]);
    add(face, new THREE.SphereGeometry(0.055, 10, 8), emit('#ffffff', 3), [s * 0.28 + 0.02, 0.12, 0.16], [0, 0, 0], [1, 1, 0.5], false);
    add(face, new THREE.SphereGeometry(0.1, 10, 8), gelM, [s * 0.5, -0.06, 0.02], [0, 0, 0], [1, 0.7, 0.5], false);
  }
  add(face, new THREE.TorusGeometry(0.2, 0.035, 6, 18, Math.PI), new THREE.MeshBasicMaterial({ color: '#0c1a0c' }), [0, -0.13, 0.13], [0, 0, Math.PI], [1.3, 1, 0.6], false);
  // trapped bubbles / snacks inside
  const blob = [];
  for (let i = 0; i < 9; i++) {
    const a = i * 2.3, rr = 0.35 + (i % 3) * 0.14;
    const b = add(body, new THREE.SphereGeometry(0.09 + (i % 3) * 0.03, 10, 8), i % 2 ? shellM : coreM, [Math.cos(a) * rr, 0.95 + (i % 4) * 0.17, Math.sin(a) * rr * 0.7], [0, 0, 0], [1, 1, 1], false);
    blob.push({ b, ph: i * 1.1, y: b.position.y });
  }
  // little arms
  const arms = [];
  for (const s of [-1, 1]) {
    const g = new THREE.Group(); g.position.set(s * 0.98, 1.15, 0.1); body.add(g);
    add(g, new THREE.SphereGeometry(1, 16, 12), gelM, [s * 0.14, -0.1, 0.1], [0, 0, 0], [0.36, 0.46, 0.34]);
    add(g, new THREE.SphereGeometry(1, 14, 10), gelM, [s * 0.3, -0.42, 0.3], [0, 0, 0], [0.28, 0.3, 0.28]);
    arms.push({ g, s });
  }
  const bubbles = makeOrbiters(34, pc, 0.12, s => 0.75 + s.r * 0.55, { mode: 'rise', yRange: 2.4, y0: 0.05, opacity: 0.7 });
  root.add(bubbles.pts);
  const update = (dt, t, st = {}) => {
    const moving = (st.speed || 0) > 0.4;
    const squash = 1 + Math.sin(t * 4.2) * 0.045 + (moving ? Math.sin(t * 11) * 0.06 : 0);
    body.scale.set(1 / Math.sqrt(squash), squash, 1 / Math.sqrt(squash));
    body.position.y = Math.abs(Math.sin(t * (moving ? 5.5 : 2.1))) * (moving ? 0.12 : 0.04);
    face.rotation.y = Math.sin(t * 0.9) * 0.12;
    for (const a of arms) a.g.rotation.z = a.s * (0.3 + Math.sin(t * 3 + a.s) * 0.25 + (st.casting ? -1.5 * a.s : 0));
    for (const b of blob) { b.b.position.y = b.y + Math.sin(t * 1.8 + b.ph) * 0.14; b.b.position.x += Math.sin(t * 1.2 + b.ph) * 0.0015; }
    updateOrbiters(bubbles, t, dt);
    gelM.emissiveIntensity = 0.55 + Math.sin(t * 2.7) * 0.14 + (st.casting ? 0.4 : 0);
  };
  return { group: root, update, height: 2.05, radius: 1.15, dispose: () => disposeTree(root) };
}

// ─────────────────────────────────────────────────────────────────────────────
//  UMBRAL WISP
// ─────────────────────────────────────────────────────────────────────────────
export function buildWisp(palette = ['#7b2dff', '#140725', '#ff5ad9']) {
  const root = new THREE.Group(); root.userData.formHeight = 1.95;
  const [pa, pb, pc] = palette;
  const cloakM = new THREE.MeshStandardMaterial({ color: pb, roughness: 0.85, metalness: 0.1, emissive: pa, emissiveIntensity: 0.35, transparent: true, opacity: 0.94, side: THREE.DoubleSide });
  const trimM = new THREE.MeshStandardMaterial({ color: pa, roughness: 0.5, emissive: pa, emissiveIntensity: 1.3, side: THREE.DoubleSide });
  const eyeM = emit(pc, 4, { roughness: 0.2 });
  const hazeM = new THREE.MeshBasicMaterial({ color: pa, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const body = new THREE.Group(); root.add(body);
  // hood + robe
  const hood = add(body, new THREE.ConeGeometry(0.44, 0.95, 14, 3, true), cloakM, [0, 1.72, 0], [0, 0, 0]);
  hood.geometry.translate(0, 0.02, 0);
  add(body, new THREE.SphereGeometry(0.34, 16, 12), cloakM, [0, 1.64, 0], [0, 0, 0], [1.05, 0.9, 1.05]);
  add(body, new THREE.TorusGeometry(0.33, 0.03, 6, 26), trimM, [0, 1.48, 0], [Math.PI / 2, 0, 0], [1.05, 1.05, 1], false);
  // face void
  add(body, new THREE.SphereGeometry(0.25, 14, 10), new THREE.MeshBasicMaterial({ color: '#05020c' }), [0, 1.62, 0.18], [0, 0, 0], [1, 1.05, 0.55], false);
  const eyes = [];
  for (const s of [-1, 1]) {
    const e = add(body, new THREE.SphereGeometry(0.07, 12, 8), eyeM, [s * 0.12, 1.64, 0.35], [0, 0, s * -0.3], [1.2, 0.55, 0.4], false);
    eyes.push(e);
    add(body, new THREE.ConeGeometry(0.07, 0.26, 5), trimM, [s * 0.12, 1.76, 0.32], [0.2, 0, s * 2.2], [1, 1, 0.5], false);
  }
  // shoulders + cape strips
  for (const s of [-1, 1]) add(body, new THREE.SphereGeometry(0.24, 14, 10), cloakM, [s * 0.44, 1.42, 0], [0, 0, 0], [1.25, 0.9, 1]);
  add(body, new THREE.ConeGeometry(0.6, 1.7, 16, 4, true), cloakM, [0, 0.72, 0], [0, 0, 0], [1, 1, 0.72]);
  const strips = [];
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU, g = new THREE.Group(); body.add(g);
    g.position.set(Math.cos(a) * 0.42, 1.34, Math.sin(a) * 0.33);
    const len = 0.9 + (i % 3) * 0.35;
    add(g, new THREE.ConeGeometry(0.13, len, 4, 1, true), i % 3 === 0 ? trimM : cloakM, [0, -len * 0.5, 0], [Math.PI, 0, 0], [1, 1, 0.45], false);
    strips.push({ g, ph: i * 0.8, len });
  }
  // spectral hands
  const hands = [];
  for (const s of [-1, 1]) {
    const g = new THREE.Group(); g.position.set(s * 0.6, 1.15, 0.16); body.add(g);
    add(g, new THREE.SphereGeometry(0.12, 12, 9), trimM, [0, 0, 0], [0, 0, 0], [1, 1.2, 1], false);
    for (let f = 0; f < 3; f++) add(g, new THREE.ConeGeometry(0.04, 0.34, 5), trimM, [(f - 1) * 0.08, -0.22, 0.04], [Math.PI + (f - 1) * 0.2, 0, (f - 1) * 0.22], [1, 1, 1], true);
    hands.push({ g, s });
  }
  const wisps = makeOrbiters(80, pc, 0.15, s => 0.6 + s.r * 0.6, { mode: 'orbit', opacity: 0.8 });
  wisps.seeds.forEach(s => { s.y = 0.2 + Math.random() * 2.4; });
  root.add(wisps.pts);
  const haze = makeOrbiters(26, pa, 0.5, s => 0.3 + s.r * 0.5, { mode: 'rise', yRange: 2.6, y0: 0.0, opacity: 0.25 });
  root.add(haze.pts);
  const update = (dt, t, st = {}) => {
    const moving = (st.speed || 0) > 0.4;
    body.position.y = 0.12 + Math.sin(t * 2.2) * 0.1;
    body.rotation.z = Math.sin(t * 1.1) * 0.06;
    body.rotation.y = Math.sin(t * 0.7) * 0.12;
    for (const e of eyes) e.scale.set(1.2, 0.55 + Math.sin(t * 5 + e.position.x * 30) * 0.12, 0.4);
    for (const s of strips) { s.g.rotation.x = Math.sin(t * 2.2 + s.ph) * 0.16 - 0.1; s.g.rotation.z = Math.cos(t * 1.8 + s.ph) * 0.14; s.g.scale.y = 0.9 + Math.sin(t * 2.6 + s.ph) * 0.14; }
    for (const h of hands) { h.g.position.y = 1.15 + Math.sin(t * 2.4 + h.s) * 0.08; h.g.rotation.z = h.s * (0.25 + Math.sin(t * 1.7 + h.s) * 0.12); h.g.rotation.x = st.casting ? -1.2 : 0; }
    updateOrbiters(wisps, t, dt); updateOrbiters(haze, t, dt);
    eyeM.emissiveIntensity = 3.4 + Math.sin(t * 6) * 0.8 + (st.casting ? 2 : 0);
    cloakM.emissiveIntensity = 0.35 + Math.sin(t * 2.1) * 0.1;
  };
  return { group: root, update, height: 1.95, radius: 0.85, dispose: () => disposeTree(root) };
}

// ─────────────────────────────────────────────────────────────────────────────
//  STORM GRIFFIN
// ─────────────────────────────────────────────────────────────────────────────
export function buildGriffin(palette = ['#d6a542', '#5d3c12', '#fff0c0']) {
  const root = new THREE.Group(); root.userData.formHeight = 2.35;
  const [pa, pb, pc] = palette;
  const gold = std(pa, { roughness: 0.52, metalness: 0.35, emissive: pb, emissiveIntensity: 0.1 });
  const brown = std(pb, { roughness: 0.6, metalness: 0.2 });
  const cream = std(pc, { roughness: 0.55, metalness: 0.15 });
  const beakM = std('#f2b632', { roughness: 0.3, metalness: 0.45 });
  const clawM = std('#221a12', { roughness: 0.35, metalness: 0.5 });
  const eyeM = emit('#7de8ff', 2.8);
  const body = new THREE.Group(); root.add(body);
  const H = 1.45;
  add(body, new THREE.CapsuleGeometry(0.44, 0.86, 10, 18), gold, [0, H, -0.05], [Math.PI / 2, 0, 0]);
  add(body, new THREE.SphereGeometry(1, 16, 12), gold, [0, H + 0.02, 0.42], [0, 0, 0], [0.5, 0.54, 0.5]);
  add(body, new THREE.SphereGeometry(1, 16, 12), gold, [0, H + 0.04, -0.52], [0, 0, 0], [0.48, 0.5, 0.48]);
  add(body, new THREE.SphereGeometry(1, 14, 10), cream, [0, H - 0.22, 0.3], [0, 0, 0], [0.36, 0.4, 0.48]);
  // tail feathers
  const tailG = new THREE.Group(); tailG.position.set(0, H + 0.12, -0.92); body.add(tailG);
  for (let i = 0; i < 7; i++) { const a = (i - 3) * 0.24; add(tailG, new THREE.SphereGeometry(1, 10, 7), i % 2 ? brown : cream, [Math.sin(a) * 0.22, 0.2 + Math.cos(a) * 0.05, -0.42 - Math.cos(a) * 0.18], [-0.75, 0, a * 0.8], [0.09, 0.05, 0.5]); }
  // neck + eagle head
  const neck = new THREE.Group(); neck.position.set(0, H + 0.26, 0.62); neck.rotation.x = -0.35; body.add(neck);
  for (let i = 0; i < 4; i++) add(neck, new THREE.SphereGeometry(1, 14, 10), i % 2 ? cream : gold, [0, 0.06 * i, 0.08 + i * 0.05], [0, 0, 0], [0.3 - i * 0.025, 0.28 - i * 0.02, 0.32]);
  const head = new THREE.Group(); head.position.set(0, 0.16, 0.44); head.rotation.x = 0.25; neck.add(head);
  add(head, new THREE.SphereGeometry(1, 16, 12), cream, [0, 0, 0], [0, 0, 0], [0.27, 0.27, 0.3]);
  add(head, new THREE.SphereGeometry(1, 12, 10), gold, [0, 0.08, -0.08], [0, 0, 0], [0.29, 0.22, 0.28]);
  add(head, new THREE.ConeGeometry(0.12, 0.42, 8), beakM, [0, -0.03, 0.38], [Math.PI / 2 + 0.28, 0, 0], [1, 1, 0.8]);
  add(head, new THREE.ConeGeometry(0.075, 0.24, 8), beakM, [0, -0.13, 0.33], [Math.PI / 2 + 0.75, 0, 0], [1, 1, 0.8]);
  for (const s of [-1, 1]) {
    add(head, new THREE.SphereGeometry(0.055, 10, 8), eyeM, [s * 0.19, 0.07, 0.14], [0, 0, 0], [0.8, 0.8, 0.8], false);
    add(head, new THREE.SphereGeometry(0.028, 8, 6), clawM, [s * 0.215, 0.07, 0.16]);
    add(head, new THREE.ConeGeometry(0.06, 0.3, 6), brown, [s * 0.2, 0.16, -0.16], [-0.9, 0, s * -0.6]);
    add(head, new THREE.ConeGeometry(0.045, 0.22, 6), gold, [s * 0.1, 0.26, -0.2], [-1.1, 0, s * -0.25]);
  }
  // lion forelegs
  const fore = [];
  for (const s of [-1, 1]) {
    const g = new THREE.Group(); g.position.set(s * 0.32, H - 0.04, 0.42); body.add(g);
    add(g, new THREE.CapsuleGeometry(0.15, 0.34, 6, 10), gold, [0, -0.22, 0.04], [0.1, 0, 0]);
    const k = new THREE.Group(); k.position.set(0, -0.48, 0.08); g.add(k);
    add(k, new THREE.CapsuleGeometry(0.11, 0.3, 6, 10), gold, [0, -0.18, 0.02]);
    add(k, new THREE.SphereGeometry(0.16, 12, 9), cream, [0, -0.42, 0.1], [0, 0, 0], [1.1, 0.7, 1.35]);
    for (let c = -1; c <= 1; c++) add(k, new THREE.ConeGeometry(0.045, 0.24, 6), clawM, [c * 0.09, -0.46, 0.32], [1.35, 0, 0]);
    fore.push({ g, k, s });
  }
  // hind lion legs
  const hind = [];
  for (const s of [-1, 1]) {
    const g = new THREE.Group(); g.position.set(s * 0.34, H - 0.06, -0.48); body.add(g);
    add(g, new THREE.SphereGeometry(0.24, 14, 10), gold, [0, 0, 0], [0, 0, 0], [0.9, 1.1, 1.2]);
    add(g, new THREE.CapsuleGeometry(0.16, 0.28, 6, 10), gold, [0, -0.24, 0.04], [0.25, 0, 0]);
    const k = new THREE.Group(); k.position.set(0, -0.46, 0.12); g.add(k);
    add(k, new THREE.CapsuleGeometry(0.105, 0.28, 6, 10), gold, [0, -0.18, -0.02], [-0.2, 0, 0]);
    add(k, new THREE.SphereGeometry(0.16, 12, 9), cream, [0, -0.38, 0.1], [0, 0, 0], [1.1, 0.7, 1.35]);
    for (let c = -1; c <= 1; c++) add(k, new THREE.ConeGeometry(0.045, 0.22, 6), clawM, [c * 0.09, -0.42, 0.32], [1.35, 0, 0]);
    hind.push({ g, k, s });
  }
  // feathered wings
  const wings = [];
  const fCol = std(pa, { roughness: 0.6, metalness: 0.2, emissive: pb, emissiveIntensity: 0.14 });
  const fAcc = std(pc, { roughness: 0.55, metalness: 0.15 });
  for (const s of [-1, 1]) {
    const wg = new THREE.Group(); wg.position.set(s * 0.34, H + 0.3, 0.12); body.add(wg);
    const inner = featheredWing(2.25, fCol, fAcc, brown); inner.scale.x = s; wg.add(inner);
    wg.rotation.y = s * 0.22; wg.rotation.z = s * 0.18;
    wings.push({ wg, s });
  }
  const sparks = makeOrbiters(28, '#7de8ff', 0.14, s => 0.7 + s.r * 0.9, { mode: 'orbit', opacity: 0.8 });
  sparks.seeds.forEach(s => { s.y = 0.4 + Math.random() * 2.2; });
  root.add(sparks.pts);
  const update = (dt, t, st = {}) => {
    const speed = st.speed || 0, moving = speed > 0.4, fly = st.mode === 'fly' || (st.mode === 'run' && !st.grounded && false);
    const ph = t * (5.4 + speed * 0.5);
    body.position.y = Math.sin(ph * 2) * (moving ? 0.04 : 0.015) + (fly ? 0.1 + Math.sin(t * 2.2) * 0.08 : 0);
    body.rotation.x = fly ? 0.1 : Math.sin(ph) * 0.02;
    for (const l of fore) { const sw = moving || fly ? Math.sin(ph + (l.s > 0 ? Math.PI : 0)) * 0.6 : 0; l.g.rotation.x = sw + (fly ? 0.7 : 0); l.k.rotation.x = (moving ? Math.max(0, Math.cos(ph + (l.s > 0 ? Math.PI : 0))) * 0.7 : 0.05) + (fly ? 0.9 : 0.1); }
    for (const l of hind) { const sw = moving || fly ? Math.sin(ph + (l.s > 0 ? 0 : Math.PI)) * 0.55 : 0; l.g.rotation.x = sw + (fly ? 0.5 : 0); l.k.rotation.x = (moving ? Math.max(0, Math.cos(ph + (l.s > 0 ? 0 : Math.PI))) * 0.7 : 0.05) + (fly ? 0.7 : 0.12); }
    neck.rotation.x = -0.35 + Math.sin(t * 1.3) * 0.05 - (fly ? 0.12 : 0);
    head.rotation.y = Math.sin(t * 0.8) * 0.16; head.rotation.x = 0.25 + Math.sin(t * 1.7) * 0.04;
    tailG.rotation.x = Math.sin(t * 2.2) * 0.12; tailG.rotation.y = Math.sin(t * 1.8) * 0.2;
    for (const w of wings) { const flap = fly ? Math.sin(t * 4.8) * 0.62 + 0.12 : Math.sin(t * 1.6) * 0.08 + 0.05; w.wg.rotation.z = w.s * (0.18 + flap); w.wg.rotation.y = w.s * (0.22 + Math.sin(t * 1.1) * 0.05); }
    updateOrbiters(sparks, t, dt);
  };
  return { group: root, update, height: 2.35, radius: 1.1, dispose: () => disposeTree(root) };
}

// ─────────────────────────────────────────────────────────────────────────────
//  VOID KRAKEN
// ─────────────────────────────────────────────────────────────────────────────
export function buildKraken(palette = ['#5a35c9', '#1d0d4a', '#ff5ad9']) {
  const root = new THREE.Group(); root.userData.formHeight = 2.5;
  const [pa, pb, pc] = palette;
  const skinM = new THREE.MeshStandardMaterial({ color: pa, roughness: 0.42, metalness: 0.25, emissive: pb, emissiveIntensity: 0.4 });
  const darkM = new THREE.MeshStandardMaterial({ color: pb, roughness: 0.5, metalness: 0.3, emissive: pb, emissiveIntensity: 0.35 });
  const glowM = emit(pc, 2.8);
  const suckerM = std('#ffb8f2', { roughness: 0.3, metalness: 0.15, emissive: pc, emissiveIntensity: 0.6 });
  const body = new THREE.Group(); root.add(body);
  // mantle
  add(body, new THREE.SphereGeometry(1, 24, 18), skinM, [0, 1.75, 0], [0, 0, 0], [0.72, 0.86, 0.68]);
  add(body, new THREE.SphereGeometry(1, 20, 14), darkM, [0, 1.52, 0], [0, 0, 0], [0.86, 0.48, 0.8]);
  add(body, new THREE.SphereGeometry(1, 16, 12), darkM, [0, 2.34, -0.1], [0, 0, 0], [0.44, 0.5, 0.5]);
  // glowing markings
  for (let i = 0; i < 7; i++) { const a = (i - 3) * 0.42; add(body, new THREE.SphereGeometry(1, 10, 8), glowM, [Math.sin(a) * 0.62, 1.76 + Math.cos(a) * 0.2, 0.4 - Math.abs(a) * 0.1], [0, 0, 0], [0.07, 0.1, 0.04], false); }
  // eyes
  const eyes = [];
  for (const s of [-1, 1]) {
    const e = add(body, new THREE.SphereGeometry(0.17, 14, 10), glowM, [s * 0.28, 1.5, 0.56], [0, 0, 0], [0.9, 1.15, 0.55], false);
    add(body, new THREE.SphereGeometry(0.08, 10, 8), new THREE.MeshBasicMaterial({ color: '#14061f' }), [s * 0.27, 1.5, 0.68], [0, 0, 0], [0.35, 1.1, 0.4], false);
    add(body, new THREE.TorusGeometry(0.2, 0.05, 6, 18), darkM, [s * 0.28, 1.5, 0.55], [0, 0, 0], [0.95, 1.15, 0.4]);
    eyes.push(e);
  }
  // beak
  for (let i = 0; i < 2; i++) add(body, new THREE.ConeGeometry(0.12, 0.34, 6), darkM, [i ? 0.1 : -0.1, 1.3, 0.6], [0.6, 0, i ? -0.5 : 0.5]);
  // 8 tentacles
  const tents = [];
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * TAU + 0.2, segs = [];
    let parent = new THREE.Group(); parent.position.set(Math.cos(a) * 0.52, 1.35, Math.sin(a) * 0.5); parent.rotation.y = -a + Math.PI / 2; body.add(parent);
    let cur = parent;
    const N = 6;
    for (let k = 0; k < N; k++) {
      const g = k === 0 ? cur : new THREE.Group();
      if (k > 0) { g.position.x = 0.36; cur.add(g); }
      const r0 = 0.17 - k * 0.021, r1 = 0.17 - (k + 1) * 0.021;
      add(g, new THREE.CylinderGeometry(r1, r0, 0.38, 9), k > 3 ? skinM : darkM, [0.18, 0, 0], [0, 0, -Math.PI / 2], [1, 1, 0.9]);
      add(g, new THREE.SphereGeometry(r0, 9, 7), k > 3 ? skinM : darkM, [0, 0, 0]);
      if (k > 0 && k < 5) for (let s = 1; s <= 2; s++) add(g, new THREE.SphereGeometry(r0 * 0.35, 7, 5), suckerM, [0.18, -r0 * 0.82, 0, ], [0, 0, 0], [1.4, 0.5, 1], false);
      segs.push({ g, k, baseY: -0.2 - k * 0.1 });
      cur = g;
    }
    add(cur, new THREE.SphereGeometry(0.06, 8, 6), glowM, [0.4, 0, 0], [0, 0, 0], [1.2, 1.2, 1.2], false);
    tents.push({ parent, segs, ph: i * 1.1, a });
  }
  const ink = makeOrbiters(60, pc, 0.16, s => 0.7 + s.r * 0.8, { mode: 'orbit', opacity: 0.75 });
  ink.seeds.forEach(s => { s.y = 0.2 + Math.random() * 2.6; });
  root.add(ink.pts);
  const update = (dt, t, st = {}) => {
    const moving = (st.speed || 0) > 0.4;
    body.position.y = Math.sin(t * 1.7) * 0.08 + (moving ? Math.sin(t * 6) * 0.04 : 0);
    body.rotation.x = Math.sin(t * 1.1) * 0.04;
    for (const tt of tents) {
      tt.parent.rotation.z = Math.sin(t * 1.5 + tt.ph) * 0.14 + 0.12;
      let wave = 0;
      for (const s of tt.segs) {
        wave += 0.14;
        const sw = Math.sin(t * (moving ? 5.5 : 2.4) - s.k * 0.75 + tt.ph + wave);
        s.g.rotation.y = sw * (0.3 + s.k * 0.08);
        s.g.rotation.z = Math.sin(t * (moving ? 4.5 : 2.0) - s.k * 0.6 + tt.ph) * 0.16 - (s.k === 0 ? 0.25 : 0.06);
      }
    }
    for (const e of eyes) e.scale.set(0.9, 1.15 + Math.sin(t * 3.2) * 0.12, 0.55);
    updateOrbiters(ink, t, dt);
    glowM.emissiveIntensity = 2.6 + Math.sin(t * 4) * 0.6 + (st.casting ? 1.5 : 0);
    skinM.emissiveIntensity = 0.4 + Math.sin(t * 2.3) * 0.14;
  };
  return { group: root, update, height: 2.5, radius: 1.25, dispose: () => disposeTree(root) };
}
