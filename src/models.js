// Procedural low-poly models: survivors, zombies, dogs, weapons, cars.
import * as THREE from 'three';
import { glowTexture } from './textures.js';

const col = (c) => new THREE.Color(c);

function stdMat(color, opts = {}) {
  const m = new THREE.MeshStandardMaterial({
    color: col(color), roughness: opts.rough ?? 0.82, metalness: opts.metal ?? 0.03,
    flatShading: opts.flat ?? true, emissive: col(opts.emissive ?? 0x000000), emissiveIntensity: opts.emissiveIntensity ?? 0,
  });
  if (opts.transparent) { m.transparent = true; m.opacity = opts.opacity ?? 0.8; }
  return m;
}
function reg(rig, ...mats) { for (const m of mats) { if (!m) continue; m.userData.be = m.emissive.clone(); m.userData.bi = m.emissiveIntensity; rig.mats.push(m); } return mats[0]; }

// Shared geometries
let G = null;
function geo() {
  if (G) return G;
  // Smooth, anatomical low-poly primitives shared across every character.
  // The torso is a lathe profile (waist -> ribs -> chest -> shoulders -> neck)
  // flattened front-to-back so the silhouette reads as a human body, not a box.
  const torsoProfile = [
    [0.130, 0.000], [0.135, 0.040], [0.132, 0.120], [0.143, 0.210],
    [0.164, 0.300], [0.181, 0.380], [0.176, 0.440], [0.146, 0.485], [0.092, 0.510],
  ];
  const torso = new THREE.LatheGeometry(torsoProfile.map(([r, y]) => new THREE.Vector2(r, y)), 16);
  torso.computeVertexNormals();
  const shoe = new THREE.CapsuleGeometry(0.056, 0.15, 4, 9);
  shoe.rotateX(Math.PI / 2);
  const sole = new THREE.CapsuleGeometry(0.057, 0.145, 3, 8);
  sole.rotateX(Math.PI / 2);
  const brow = new THREE.CapsuleGeometry(0.0075, 0.034, 3, 6);
  brow.rotateZ(Math.PI / 2);
  const hairCap = new THREE.SphereGeometry(0.134, 14, 7, 0, Math.PI * 2, 0, Math.PI * 0.42);
  const hairBack = new THREE.SphereGeometry(0.132, 12, 9, Math.PI, Math.PI);
  const capCrown = new THREE.SphereGeometry(0.137, 14, 7, 0, Math.PI * 2, 0, Math.PI * 0.55);
  const beanieDome = new THREE.SphereGeometry(0.14, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.58);
  const capBrim = new THREE.CylinderGeometry(0.118, 0.118, 0.015, 14, 1, false, -Math.PI / 2, Math.PI);
  G = {
    unitSphere: new THREE.SphereGeometry(1, 12, 9),
    unitSphereLow: new THREE.SphereGeometry(1, 9, 7),
    box: new THREE.BoxGeometry(1, 1, 1),
    torso,
    pelvis: new THREE.SphereGeometry(1, 14, 9),
    belt: new THREE.CylinderGeometry(0.14, 0.142, 0.05, 18, 1, true),
    collar: new THREE.TorusGeometry(0.072, 0.022, 6, 14),
    neck: new THREE.CylinderGeometry(0.05, 0.06, 0.15, 10),
    skull: new THREE.SphereGeometry(0.125, 14, 11),
    jaw: new THREE.SphereGeometry(0.09, 12, 8),
    ear: new THREE.SphereGeometry(0.03, 8, 6),
    nose: new THREE.SphereGeometry(0.026, 8, 6),
    mouth: new THREE.SphereGeometry(0.03, 9, 6),
    eyeWhite: new THREE.SphereGeometry(0.027, 9, 7),
    pupil: new THREE.SphereGeometry(0.013, 8, 6),
    brow,
    shoulder: new THREE.SphereGeometry(0.069, 11, 8),
    sleeve: new THREE.CylinderGeometry(0.063, 0.057, 0.145, 10),
    upperArm: new THREE.CapsuleGeometry(0.049, 0.19, 4, 8),
    forearm: new THREE.CapsuleGeometry(0.041, 0.165, 4, 8),
    hand: new THREE.SphereGeometry(0.052, 9, 7),
    thumb: new THREE.CapsuleGeometry(0.017, 0.035, 3, 6),
    elbowJoint: new THREE.SphereGeometry(0.044, 9, 6),
    thigh: new THREE.CapsuleGeometry(0.076, 0.255, 4, 9),
    calf: new THREE.CapsuleGeometry(0.056, 0.245, 4, 8),
    kneeJoint: new THREE.SphereGeometry(0.071, 10, 7),
    shoe, sole,
    hairCap, hairBack,
    spike: new THREE.ConeGeometry(0.034, 0.105, 6),
    mohawk: new THREE.ConeGeometry(0.034, 0.12, 6),
    bun: new THREE.SphereGeometry(0.056, 10, 7),
    afroPuff: new THREE.SphereGeometry(0.072, 9, 7),
    hairLong: new THREE.CapsuleGeometry(0.082, 0.15, 4, 9),
    hairLock: new THREE.CapsuleGeometry(0.032, 0.15, 3, 7),
    capCrown, capBrim, beanieDome,
    capBand: new THREE.CylinderGeometry(0.116, 0.116, 0.05, 14, 1, true),
    beanieBand: new THREE.CylinderGeometry(0.118, 0.12, 0.072, 16, 1, true),
    band: new THREE.CylinderGeometry(0.107, 0.107, 0.038, 16, 1, true),
    lens: new THREE.TorusGeometry(0.033, 0.006, 5, 14),
    shadeLens: new THREE.SphereGeometry(0.037, 10, 7),
    scarf: new THREE.TorusGeometry(0.084, 0.033, 7, 14),
    strap: new THREE.TorusGeometry(0.108, 0.006, 4, 18),
  };
  return G;
}

function buildCap(headGroup, g, m) {
  const add = (mesh, x, y, z) => { mesh.position.set(x, y, z); headGroup.add(mesh); return mesh; };
  const crown = add(new THREE.Mesh(g.capCrown, m), 0, 0.052, -0.006); crown.scale.set(0.86, 0.92, 0.98); crown.rotation.x = -0.06;
  const band = add(new THREE.Mesh(g.capBand, m), 0, 0.035, -0.004); band.scale.set(1.02, 1.05, 1.04);
  const brim = add(new THREE.Mesh(g.capBrim, m), 0, 0.036, 0.005); brim.scale.set(0.96, 1, 1.02); brim.rotation.x = 0.06;
  add(new THREE.Mesh(g.unitSphereLow, m), 0, 0.183, -0.006).scale.setScalar(0.016);
}

function buildHair(headGroup, style, color, rig, simple = false) {
  const g = geo();
  const m = reg(rig, stdMat(color, { rough: 0.92, flat: false }));
  const add = (mesh, x = 0, y = 0, z = 0) => { mesh.position.set(x, y, z); headGroup.add(mesh); return mesh; };
  const cap = () => {
    const h = add(new THREE.Mesh(g.hairCap, m), 0, 0.018, -0.004);
    h.scale.set(0.87, 1.0, 0.97); h.rotation.x = -0.12; return h;
  };
  const back = (sy = 0.94) => {
    const b = add(new THREE.Mesh(g.hairBack, m), 0, -0.006, -0.016);
    b.scale.set(0.89, sy, 0.86); return b;
  };
  if (simple) {
    // Low-detail silhouette for distant title horde members.
    if (style === 'bald') return;
    if (style === 'spiky') { cap(); for (let i = 0; i < 3; i++) add(new THREE.Mesh(g.spike, m), -0.055 + i * 0.055, 0.13, 0.04 - (i % 2) * 0.07).rotation.x = -0.25; return; }
    if (style === 'long') { cap(); back(1.28); return; }
    if (style === 'mohawk') { for (let i = 0; i < 3; i++) add(new THREE.Mesh(g.mohawk, m), 0, 0.14, 0.05 - i * 0.055).rotation.x = 0.25 - i * 0.25; return; }
    if (style === 'bun') { cap(); add(new THREE.Mesh(g.bun, m), 0, 0.118, -0.112); return; }
    if (style === 'afro') { add(new THREE.Mesh(g.unitSphere, m), 0, 0.062, -0.024).scale.set(0.155, 0.14, 0.145); return; }
    if (style === 'cap') { buildCap(headGroup, g, m); return; }
    if (style === 'beanie') { add(new THREE.Mesh(g.beanieDome, m), 0, 0.02, -0.003).scale.set(0.87, 0.98, 0.99); return; }
    cap(); return;
  }
  switch (style) {
    case 'short': cap(); back(0.94); break;
    case 'spiky': {
      cap(); back(0.92);
      const spots = [
        [-0.062, 0.122, 0.05], [0, 0.128, 0.062], [0.062, 0.122, 0.05],
        [-0.045, 0.14, -0.035], [0.02, 0.148, -0.025], [0.06, 0.136, -0.045],
        [-0.005, 0.145, 0.005],
      ];
      for (let i = 0; i < spots.length; i++) {
        const [sx, sy, sz] = spots[i];
        const sp = add(new THREE.Mesh(g.spike, m), sx, sy - 0.01, sz);
        sp.rotation.x = sz > 0.02 ? -0.30 : 0.20;
        sp.rotation.z = -sx * 3.1;
        sp.scale.set(0.95, 0.85 + (i % 2) * 0.22, 0.95);
      }
      break;
    }
    case 'long': {
      cap(); back(1.28);
      const longBack = add(new THREE.Mesh(g.hairLong, m), 0, -0.12, -0.068);
      longBack.scale.set(1.02, 1.0, 0.62);
      for (const sx of [-0.096, 0.096]) {
        const lock = add(new THREE.Mesh(g.hairLock, m), sx, -0.095, 0.012);
        lock.scale.set(0.62, 1.0, 0.88);
        lock.rotation.z = sx > 0 ? 0.06 : -0.06;
      }
      break;
    }
    case 'mohawk': {
      const ridge = add(new THREE.Mesh(g.hairCap, m), 0, 0.018, -0.004);
      ridge.scale.set(0.24, 1.0, 0.97); ridge.rotation.x = -0.12;
      const backStrip = add(new THREE.Mesh(g.hairBack, m), 0, -0.006, -0.016);
      backStrip.scale.set(0.26, 0.92, 0.86);
      for (let i = 0; i < 6; i++) {
        const t = i / 5;
        const sp = add(new THREE.Mesh(g.mohawk, m), 0, 0.142 - Math.abs(t - 0.45) * 0.03, 0.078 - i * 0.032);
        sp.rotation.x = 0.38 - i * 0.16;
        sp.scale.set(0.72, 0.95 + Math.sin(t * Math.PI) * 0.50, 0.95);
      }
      break;
    }
    case 'bun': {
      cap(); back(0.92);
      const bun = add(new THREE.Mesh(g.bun, m), 0, 0.118, -0.112);
      bun.scale.set(1, 0.95, 0.95);
      break;
    }
    case 'afro': {
      const main = add(new THREE.Mesh(g.unitSphere, m), 0, 0.062, -0.024);
      main.scale.set(0.155, 0.14, 0.145);
      const puffs = [
        [0.095, 0.118, -0.03, 1.0], [-0.095, 0.118, -0.03, 1.0], [0, 0.148, -0.07, 0.95],
        [0, 0.02, -0.122, 0.95], [0.106, 0.036, -0.052, 0.95], [-0.106, 0.036, -0.052, 0.95],
        [0.072, 0.10, 0.072, 0.88], [-0.072, 0.10, 0.072, 0.88],
      ];
      for (const [px, py, pz, ps] of puffs) add(new THREE.Mesh(g.afroPuff, m), px, py, pz).scale.setScalar(ps);
      break;
    }
    case 'cap': buildCap(headGroup, g, m); break;
    case 'beanie': {
      const dome = add(new THREE.Mesh(g.beanieDome, m), 0, 0.02, -0.003);
      dome.scale.set(0.87, 0.98, 0.99);
      const cuff = add(new THREE.Mesh(g.beanieBand, m), 0, 0.012, -0.002);
      cuff.scale.set(1, 1, 1.02);
      add(new THREE.Mesh(g.unitSphereLow, m), 0, 0.158, -0.005).scale.setScalar(0.034);
      break;
    }
    default: break; // bald
  }
}

function buildAccessory(rig, headGroup, bodyGroup, acc, accent, opts) {
  const g = geo();
  const add = (parent, mesh, x = 0, y = 0, z = 0) => { mesh.position.set(x, y, z); parent.add(mesh); return mesh; };
  const dark = reg(rig, stdMat(0x1c2026, { rough: 0.5, flat: false }));
  const accM = reg(rig, stdMat(accent, { rough: 0.78, flat: false }));
  switch (acc) {
    case 'glasses': {
      for (const sx of [-0.045, 0.045]) {
        const lens = add(headGroup, new THREE.Mesh(g.lens, dark), sx, 0.022, 0.114);
        lens.scale.set(1.15, 0.9, 1);
      }
      add(headGroup, new THREE.Mesh(g.box, dark), 0, 0.03, 0.116).scale.set(0.028, 0.008, 0.008);
      for (const sx of [-0.098, 0.098]) add(headGroup, new THREE.Mesh(g.box, dark), sx, 0.026, 0.035).scale.set(0.008, 0.008, 0.155);
      break;
    }
    case 'sunglasses': {
      for (const sx of [-0.047, 0.047]) {
        const lens = add(headGroup, new THREE.Mesh(g.shadeLens, dark), sx, 0.024, 0.106);
        lens.scale.set(1.05, 0.68, 0.32);
      }
      add(headGroup, new THREE.Mesh(g.box, dark), 0, 0.03, 0.117).scale.set(0.028, 0.01, 0.01);
      for (const sx of [-0.098, 0.098]) add(headGroup, new THREE.Mesh(g.box, dark), sx, 0.028, 0.035).scale.set(0.008, 0.008, 0.155);
      break;
    }
    case 'headband': {
      const band = add(headGroup, new THREE.Mesh(g.band, accM), 0, 0.072, 0);
      band.scale.set(1.0, 1.05, 0.95); band.rotation.x = -0.1;
      add(headGroup, new THREE.Mesh(g.box, accM), 0.022, 0.032, -0.116).scale.set(0.045, 0.11, 0.02);
      break;
    }
    case 'scarf': {
      const s = add(headGroup, new THREE.Mesh(g.scarf, accM), 0, -0.172, 0.004);
      s.rotation.x = Math.PI / 2; s.scale.set(1.0, 1.0, 0.92);
      const tail = add(bodyGroup, new THREE.Mesh(g.box, accM), 0.065, 1.33, 0.125);
      tail.scale.set(0.085, 0.30, 0.035); tail.rotation.x = 0.1; tail.rotation.z = -0.06;
      break;
    }
    case 'backpack': {
      const bm = reg(rig, stdMat(0x5a4a34, { rough: 0.92, flat: false }));
      const pack = add(bodyGroup, new THREE.Mesh(g.unitSphere, bm), 0, 1.30, -0.195); pack.scale.set(0.155, 0.21, 0.105);
      const pocket = add(bodyGroup, new THREE.Mesh(g.unitSphere, bm), 0, 1.24, -0.275); pocket.scale.set(0.115, 0.10, 0.045);
      add(bodyGroup, new THREE.Mesh(g.box, bm), 0, 1.40, -0.232).scale.set(0.26, 0.05, 0.10);
      for (const sx of [-0.095, 0.095]) {
        const strap = add(bodyGroup, new THREE.Mesh(g.box, accM), sx, 1.33, 0.108);
        strap.scale.set(0.035, 0.34, 0.02); strap.rotation.x = -0.08;
      }
      break;
    }
    case 'flower': {
      const fm = reg(rig, stdMat(0xffd34d, { rough: 0.65, flat: false, emissive: 0x3a2a00, emissiveIntensity: 0.25 }));
      const fl = add(headGroup, new THREE.Mesh(g.unitSphereLow, fm), 0.092, 0.105, 0.028); fl.scale.setScalar(0.048);
      for (let i = 0; i < 5; i++) {
        const p = add(headGroup, new THREE.Mesh(g.unitSphereLow, fm), 0.092 + Math.cos(i * 1.257) * 0.042, 0.105 + Math.sin(i * 1.257) * 0.042, 0.032);
        p.scale.setScalar(0.03);
      }
      add(headGroup, new THREE.Mesh(g.unitSphereLow, reg(rig, stdMat(0xff7a59, { rough: 0.6, flat: false }))), 0.092, 0.105, 0.058).scale.setScalar(0.026);
      break;
    }
    case 'eye-patch': {
      const patch = add(headGroup, new THREE.Mesh(g.shadeLens, dark), -0.045, 0.024, 0.104);
      patch.scale.set(0.92, 0.85, 0.22);
      const strapG = new THREE.Group(); strapG.position.y = 0.036; strapG.rotation.z = 0.28; headGroup.add(strapG);
      const strap = new THREE.Mesh(g.strap, dark); strap.rotation.x = Math.PI / 2; strap.scale.set(1.0, 0.98, 1.0); strapG.add(strap);
      break;
    }
    case 'bandana': {
      const b = add(headGroup, new THREE.Mesh(g.band, accM), 0, 0.074, 0);
      b.scale.set(1.02, 1.25, 0.96); b.rotation.x = -0.08;
      add(headGroup, new THREE.Mesh(g.box, accM), 0.05, 0.02, -0.118).scale.set(0.11, 0.16, 0.025);
      break;
    }
    case 'cap': buildCap(headGroup, g, accM); break;
    default: break;
  }
}

// Builds a humanoid rig. opts: {look, zombie, zombieType, isRobot, shadows}
export function createHumanoid(opts = {}) {
  const g = geo();
  const rig = { mats: [], kind: 'human', zombie: !!opts.zombie, ztype: opts.zombieType || null, parts: {}, t: 0, look: opts.look || {} };
  const look = opts.look || {};
  const zombie = !!opts.zombie;
  const ztype = opts.zombieType || null;
  const robot = !!opts.isRobot;
  const simple = !!opts.simple;
  const skinMat = reg(rig, stdMat(look.skin || '#e0a77c', {
    rough: zombie ? 0.95 : 0.68, metal: robot ? 0.85 : 0.02, flat: false,
    emissive: zombie ? (opts.skinEmissive ?? 0x141c10) : 0, emissiveIntensity: zombie ? 0.35 : 0,
  }));
  const shirtMat = reg(rig, stdMat(look.shirtColor || '#c0392b', { rough: 0.88, flat: false }));
  const pantsMat = reg(rig, stdMat(look.pantsColor || '#27364d', { rough: 0.9, flat: false }));
  const shoeMat = reg(rig, stdMat(zombie ? 0x2a2622 : 0x23262b, { rough: 0.8, flat: false }));
  const soleMat = reg(rig, stdMat(zombie ? 0x3a352d : 0xcfc8bb, { rough: 0.88, flat: false }));
  const beltMat = reg(rig, stdMat(0x2a211a, { rough: 0.75, flat: false }));
  const browColor = robot ? 0x3a444c : (look.hairStyle === 'bald' ? '#3a2a20' : (look.hairColor || '#3b2416'));
  const browMat = reg(rig, stdMat(browColor, { rough: 0.9, flat: false }));
  rig.skinMat = skinMat; rig.shirtMat = shirtMat; rig.pantsMat = pantsMat;

  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body); // bob target
  rig.group = root; rig.body = body; rig.parts.body = body;

  // ---- torso & pelvis (smooth tailored silhouette: narrow waist, broader chest)
  const torso = new THREE.Mesh(g.torso, shirtMat);
  torso.position.y = 1.0; torso.scale.set(1.16, 1, 0.72);
  body.add(torso); rig.parts.torso = torso;

  const pelvis = new THREE.Mesh(g.pelvis, pantsMat);
  pelvis.position.y = 0.965; pelvis.scale.set(0.156, 0.115, 0.108); body.add(pelvis);
  if (!simple) {
    const belt = new THREE.Mesh(g.belt, beltMat);
    belt.position.y = 1.04; belt.scale.set(1.15, 1, 0.72); body.add(belt);
    const buckle = new THREE.Mesh(g.box, reg(rig, stdMat(0xb9a06a, { rough: 0.4, metal: 0.7, flat: false })));
    buckle.position.set(0, 1.04, 0.104); buckle.scale.set(0.045, 0.032, 0.012); body.add(buckle);
  }

  // ---- neck & collar
  const neck = new THREE.Mesh(g.neck, skinMat); neck.position.y = 1.53; body.add(neck);
  if (!simple) {
    const collar = new THREE.Mesh(g.collar, shirtMat); collar.position.set(0, 1.505, 0.004); collar.rotation.x = Math.PI / 2; collar.scale.set(1, 1, 0.86); body.add(collar);
  }

  // ---- head (rounded skull, tapered jaw, ears, facial features)
  const head = new THREE.Group(); head.position.y = 1.69; body.add(head); rig.parts.head = head;
  const skull = new THREE.Mesh(g.skull, skinMat); skull.scale.set(0.82, simple ? 1.07 : 1.05, simple ? 0.94 : 0.92); head.add(skull);
  if (!simple) {
    const jaw = new THREE.Mesh(g.jaw, skinMat); jaw.position.set(0, -0.05, 0.02); jaw.scale.set(0.86, 0.72, 0.95); head.add(jaw);
    if (!robot) for (const sx of [-0.099, 0.099]) {
      const ear = new THREE.Mesh(g.ear, skinMat); ear.position.set(sx, -0.004, -0.004); ear.scale.set(0.5, 0.95, 0.6); head.add(ear);
    }
  }

  if (zombie) {
    const eyeMat = reg(rig, stdMat(0x111111, { flat: false, emissive: opts.eyeColor ?? 0xd8ff6a, emissiveIntensity: 2.2, rough: 0.4 }));
    const darkMouth = reg(rig, stdMat(0x1c1210, { rough: 0.95, flat: false }));
    const teethMat = reg(rig, stdMat(0xd8d2b8, { rough: 0.6, flat: false }));
    for (const sx of [-0.045, 0.045]) {
      const e = new THREE.Mesh(g.unitSphereLow, eyeMat); e.position.set(sx, 0.02, 0.102); e.scale.set(0.025, 0.019, 0.016); head.add(e);
      if (!simple) {
        const brow = new THREE.Mesh(g.brow, browMat); brow.position.set(sx, 0.056, 0.105);
        brow.rotation.y = sx > 0 ? 0.3 : -0.3; brow.rotation.z = sx > 0 ? 0.22 : -0.22; head.add(brow);
      }
    }
    const mouth = new THREE.Mesh(g.mouth, darkMouth); mouth.position.set(0, -0.062, 0.096);
    mouth.scale.set(1.15, 0.62 + (ztype === 'runner' ? 0.16 : 0), 0.55); head.add(mouth);
    if (!simple) {
      for (const sx of [-0.015, 0.015]) {
        const tooth = new THREE.Mesh(g.box, teethMat); tooth.position.set(sx, -0.046, 0.112); tooth.scale.set(0.014, 0.02, 0.01); head.add(tooth);
      }
      // torn shirt wound
      const patch = new THREE.Mesh(g.unitSphereLow, reg(rig, stdMat(0x3d2f2a, { rough: 1, flat: false })));
      patch.position.set(ztype === 'brute' ? 0.095 : -0.075, ztype === 'brute' ? 1.27 : 1.25, ztype === 'brute' ? 0.152 : 0.12);
      patch.scale.set(0.06, 0.085, 0.022); patch.rotation.z = 0.4; body.add(patch);
    }
    if (ztype === 'brute') rig.parts.bulk = true;
  } else if (robot) {
    const eyeMat = reg(rig, stdMat(0x111111, { flat: false, emissive: 0x54e6ff, emissiveIntensity: 2.2, rough: 0.3 }));
    const metalMat = reg(rig, stdMat(0x8393a0, { metal: 0.8, rough: 0.4, flat: false }));
    for (const sx of [-0.045, 0.045]) {
      const e = new THREE.Mesh(g.unitSphereLow, eyeMat); e.position.set(sx, 0.02, 0.102); e.scale.set(0.026, 0.015, 0.014); head.add(e);
    }
    const mouth = new THREE.Mesh(g.box, reg(rig, stdMat(0x1c2026, { flat: false }))); mouth.position.set(0, -0.068, 0.103); mouth.scale.set(0.075, 0.012, 0.012); head.add(mouth);
    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.011, 0.16, 6), metalMat); antenna.position.set(0.065, 0.20, -0.01); head.add(antenna);
    const tip = new THREE.Mesh(g.unitSphereLow, eyeMat); tip.position.set(0.065, 0.29, -0.01); tip.scale.setScalar(0.024); head.add(tip);
    for (const sx of [-0.102, 0.102]) {
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.03, 8), metalMat);
      bolt.rotation.z = Math.PI / 2; bolt.position.set(sx, -0.004, -0.002); head.add(bolt);
    }
    const core = new THREE.Mesh(g.unitSphereLow, eyeMat); core.position.set(0, 1.33, 0.118); core.scale.set(0.045, 0.045, 0.022); body.add(core);
  } else {
    const eyeWhiteMat = reg(rig, stdMat(0xf2eee4, { rough: 0.45, flat: false }));
    const pupilMat = reg(rig, stdMat(0x2a1c12, { rough: 0.3, flat: false }));
    const lipMat = reg(rig, stdMat(0x7a4038, { rough: 0.72, flat: false }));
    for (const sx of [-0.044, 0.044]) {
      const eye = new THREE.Mesh(g.eyeWhite, eyeWhiteMat); eye.position.set(sx, 0.022, 0.102); eye.scale.set(0.9, 0.74, 0.48); head.add(eye);
      const pupil = new THREE.Mesh(g.pupil, pupilMat); pupil.position.set(sx, 0.021, 0.1088); pupil.scale.set(1.06, 1, 0.5); head.add(pupil);
      const brow = new THREE.Mesh(g.brow, browMat); brow.position.set(sx, 0.058, 0.106);
      brow.rotation.y = sx > 0 ? 0.3 : -0.3; brow.rotation.z = sx > 0 ? 0.08 : -0.08; head.add(brow);
    }
    const nose = new THREE.Mesh(g.nose, skinMat); nose.position.set(0, -0.012, 0.109); nose.scale.set(0.82, 1.18, 0.95); head.add(nose);
    const mouth = new THREE.Mesh(g.mouth, lipMat); mouth.position.set(0, -0.071, 0.0955); mouth.scale.set(1.05, 0.26, 0.46); head.add(mouth);
    buildHair(head, look.hairStyle || 'short', look.hairColor || '#3b2416', rig, simple);
  }
  if (!zombie && !simple) buildAccessory(rig, head, body, look.accessory || 'none', look.accent || '#e0b23a', opts);

  // ---- arms: shoulder -> upper arm -> elbow -> forearm -> hand
  const mkArm = (side) => {
    const arm = new THREE.Group(); arm.position.set(side * 0.232, 1.435, 0); body.add(arm);
    if (!simple) {
      const delt = new THREE.Mesh(g.shoulder, shirtMat); delt.position.set(side * 0.006, -0.008, 0); delt.scale.set(1, 0.98, 0.92); arm.add(delt);
    }
    const sleeve = new THREE.Mesh(g.sleeve, shirtMat); sleeve.position.y = -0.088; arm.add(sleeve);
    const upper = new THREE.Mesh(g.upperArm, skinMat); upper.position.y = -0.145; arm.add(upper);
    const elbow = new THREE.Group(); elbow.position.y = -0.295; arm.add(elbow);
    if (!simple) elbow.add(new THREE.Mesh(g.elbowJoint, skinMat));
    const fore = new THREE.Mesh(g.forearm, skinMat); fore.position.y = -0.125; elbow.add(fore);
    const hand = new THREE.Mesh(g.hand, skinMat); hand.position.y = -0.275; hand.scale.set(0.78, 1.05, 0.68); elbow.add(hand);
    if (!simple) {
      const thumb = new THREE.Mesh(g.thumb, skinMat); thumb.position.set(side * -0.034, -0.255, 0.016); thumb.rotation.z = side * 0.55; elbow.add(thumb);
    }
    return { arm, elbow };
  };
  const aL = mkArm(-1), aR = mkArm(1);
  rig.parts.armL = aL.arm; rig.parts.armR = aR.arm;
  rig.parts.elbowL = aL.elbow; rig.parts.elbowR = aR.elbow;
  // weapon mount in right hand
  const mount = new THREE.Group(); mount.position.set(0, -0.275, 0.03); mount.rotation.x = Math.PI / 2; aR.elbow.add(mount);
  rig.parts.mount = mount;

  // ---- legs: hip -> thigh -> knee -> calf -> shoe
  const mkLeg = (side) => {
    const leg = new THREE.Group(); leg.position.set(side * 0.094, 0.94, 0); body.add(leg);
    const thigh = new THREE.Mesh(g.thigh, pantsMat); thigh.position.y = -0.215; leg.add(thigh);
    const knee = new THREE.Group(); knee.position.y = -0.44; leg.add(knee);
    if (!simple) { const kj = new THREE.Mesh(g.kneeJoint, pantsMat); kj.scale.set(1, 0.95, 0.98); knee.add(kj); }
    const calf = new THREE.Mesh(g.calf, pantsMat); calf.position.y = -0.185; knee.add(calf);
    const shoe = new THREE.Mesh(g.shoe, shoeMat); shoe.position.set(0, -0.435, 0.055); shoe.scale.set(1.08, 1.0, 1.0); knee.add(shoe);
    if (!simple) { const soleM = new THREE.Mesh(g.sole, soleMat); soleM.position.set(0, -0.475, 0.055); soleM.scale.set(1.14, 0.42, 1.03); knee.add(soleM); }
    return { leg, knee, thigh };
  };
  const lL = mkLeg(-1), lR = mkLeg(1);
  rig.parts.legL = lL.leg; rig.parts.legR = lR.leg;
  rig.parts.kneeL = lL.knee; rig.parts.kneeR = lR.knee;

  if (ztype === 'brute') {
    torso.scale.set(1.5, 1.06, 0.95);
    head.scale.setScalar(0.9);
    aL.arm.position.x = -0.315; aR.arm.position.x = 0.315;
    lL.leg.position.x = -0.122; lR.leg.position.x = 0.122;
    lL.thigh.scale.set(1.16, 1, 1.1); lR.thigh.scale.set(1.16, 1, 1.1);
  }

  if (ztype === 'brute') { root.scale.set(1.42, 1.42, 1.42); }
  else if (ztype === 'runner') { root.scale.set(0.9, 0.96, 0.9); }
  else if (opts.scale) root.scale.setScalar(opts.scale);
  else if (!zombie && look.size) root.scale.setScalar(Math.max(0.85, Math.min(1.15, Number(look.size) || 1)));

  if (opts.shadows !== false) {
    root.traverse(o => {
      if (!o.isMesh) return;
      o.receiveShadow = true;
      const bs = o.geometry.boundingSphere || (o.geometry.computeBoundingSphere(), o.geometry.boundingSphere);
      const s = Math.max(Math.abs(o.scale.x), Math.abs(o.scale.y), Math.abs(o.scale.z));
      o.castShadow = bs.radius * s > 0.058;
    });
  }
  root.userData.rig = rig;
  return rig;
}

export function createDogRig(opts = {}) {
  const look = opts.look || {};
  const rig = { mats: [], kind: 'dog', zombie: !!opts.zombie, parts: {}, look };
  const fur = reg(rig, stdMat(look.skin || '#b5793f', { rough: 0.95 }));
  const furDark = reg(rig, stdMat(look.hairColor || '#7a4a1f', { rough: 0.95 }));
  const root = new THREE.Group(); const body = new THREE.Group(); root.add(body); rig.group = root; rig.body = body; rig.parts.body = body;
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.46, 4, 8), fur);
  torso.rotation.x = Math.PI / 2; torso.position.y = 0.52; body.add(torso); rig.parts.torso = torso;
  const head = new THREE.Group(); head.position.set(0, 0.68, 0.42); body.add(head); rig.parts.head = head;
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 7), fur); head.add(skull);
  const snout = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.11, 0.18), furDark); snout.position.set(0, -0.03, 0.2); head.add(snout);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 5), reg(rig, stdMat(0x161210))); nose.position.set(0, -0.01, 0.3); head.add(nose);
  for (const sx of [-0.075, 0.075]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.15, 4), furDark); ear.position.set(sx, 0.17, -0.02); ear.rotation.x = 0.15; head.add(ear);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.025, 5, 4), reg(rig, stdMat(0x111111, { emissive: opts.zombie ? 0xff5a3a : 0x000000, emissiveIntensity: opts.zombie ? 2 : 0 })));
    eye.position.set(sx * 0.85, 0.035, 0.145); head.add(eye);
  }
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.035, 5, 10), reg(rig, stdMat(look.shirtColor || '#c0392b'))); collar.position.set(0, 0.0, -0.12); collar.rotation.x = 0.3; head.add(collar);
  const legs = [];
  for (const [sx, sz] of [[-0.13, 0.3], [0.13, 0.3], [-0.13, -0.3], [0.13, -0.3]]) {
    const pivot = new THREE.Group(); pivot.position.set(sx, 0.42, sz); body.add(pivot);
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.28, 3, 6), fur); leg.position.y = -0.2; pivot.add(leg);
    const paw = new THREE.Mesh(new THREE.SphereGeometry(0.075, 6, 5), furDark); paw.position.set(0, -0.4, 0.03); paw.scale.set(1, 0.6, 1.3); pivot.add(paw);
    legs.push(pivot);
  }
  rig.parts.legs = legs;
  const tail = new THREE.Group(); tail.position.set(0, 0.62, -0.4); body.add(tail);
  const tailMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.26, 3, 6), furDark); tailMesh.position.y = 0.14; tailMesh.rotation.x = -0.5; tail.add(tailMesh);
  rig.parts.tail = tail;
  root.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  root.userData.rig = rig;
  return rig;
}

// Animate a rig procedurally. opts: {move (0..1), swing (0..1 attack progress or 0), shoot (0..1 progress), zombie, deadT}
export function animateRig(rig, t, move = 0, opts = {}) {
  const p = rig.parts; const swing = opts.swing || 0; const shoot = opts.shoot || 0;
  if (rig.kind === 'dog') {
    for (let i = 0; i < p.legs.length; i++) p.legs[i].rotation.x = Math.sin(t * 11 + i * Math.PI * 0.5) * 0.75 * move;
    p.body.position.y = Math.abs(Math.sin(t * 11)) * 0.05 * move;
    p.tail.rotation.y = Math.sin(t * (opts.timid ? 16 : 9)) * 0.6;
    p.head.position.y = 0.68 + Math.sin(t * 2.2) * 0.015 + (opts.zombie ? -0.04 : 0);
    p.head.rotation.x = opts.zombie ? 0.25 : Math.sin(t * 1.7) * 0.06;
    if (swing > 0) p.head.rotation.x = -0.5 - Math.sin(swing * Math.PI) * 0.5;
    return;
  }
  const phase = opts.phase ?? (t * 9.5);
  const z = rig.zombie;
  const ztype = rig.ztype;
  const sw = swing > 0 ? Math.sin(swing * Math.PI) : 0;
  const sh = shoot > 0 ? Math.sin(shoot * Math.PI) : 0;
  const seed = rig.t || 0;
  const walk = Math.min(1, move);

  // Legs: hip swing with natural knee flexion on the forward swing.
  const swingL = Math.sin(phase), swingR = -swingL;
  p.legL.rotation.x = swingL * 0.68 * walk;
  p.legR.rotation.x = swingR * 0.68 * walk;
  if (p.kneeL) p.kneeL.rotation.x = Math.max(0, -swingL) * 0.9 * walk + 0.045 + (z ? 0.06 : 0);
  if (p.kneeR) p.kneeR.rotation.x = Math.max(0, -swingR) * 0.9 * walk + 0.045 + (z ? 0.06 : 0);

  // Body bob, sway and forward lean.
  const hunch = z ? (ztype === 'runner' ? 0.30 : ztype === 'brute' ? 0.12 : 0.20) : 0;
  p.body.position.y = Math.abs(Math.sin(phase)) * 0.045 * walk + (z ? Math.sin(t * 2 + seed * 3) * 0.012 : 0);
  p.body.rotation.z = Math.sin(phase) * 0.025 * walk + (z ? Math.sin(t * 1.7 + seed * 3) * 0.045 : 0);
  p.body.rotation.x = hunch + (z ? 0 : 0.05 * walk);
  p.body.rotation.y = 0;
  if (p.torso) p.torso.rotation.x = z ? 0 : 0.035 * walk + Math.sin(t * 1.8 + seed) * 0.01;

  // Head: gentle idle look-around (frenetic for zombies).
  p.head.rotation.y = Math.sin(t * 0.9 + seed) * (walk > 0.2 ? 0.07 : 0.22) + (z ? Math.sin(t * 1.3 + seed) * 0.2 : 0);
  p.head.rotation.x = z
    ? (ztype === 'runner' ? -0.18 : -0.08) + Math.sin(t * 3 + seed) * 0.08
    : Math.sin(t * 1.4 + seed) * 0.025 - 0.03 * walk;
  p.head.rotation.z = z ? Math.sin(t * 2.3 + seed) * 0.16 : 0;

  if (z) {
    p.armL.rotation.x = -1.35 + Math.sin(t * 2.6 + seed) * 0.13;
    p.armR.rotation.x = -1.35 + Math.sin(t * 2.9 + seed + 1) * 0.13;
    p.armL.rotation.z = -0.14; p.armR.rotation.z = 0.14;
    if (p.elbowL) {
      p.elbowL.rotation.x = -0.22 + Math.sin(t * 2.2 + seed) * 0.10;
      p.elbowR.rotation.x = -0.22 + Math.sin(t * 2.4 + seed + 1) * 0.10;
    }
    if (sw > 0) {
      p.armL.rotation.x = -1.35 - sw * 0.85; p.armR.rotation.x = -1.35 - sw * 0.85;
      p.body.rotation.x = hunch + 0.12 * sw;
      if (p.elbowL) { p.elbowL.rotation.x = -0.25 - sw * 0.35; p.elbowR.rotation.x = -0.25 - sw * 0.45; }
    }
  } else {
    const carrying = !!opts.armed;
    p.armL.rotation.x = -swingL * 0.58 * walk * (carrying ? 0.35 : 1) - (carrying ? 0.02 : 0);
    p.armR.rotation.x = -swingR * 0.58 * walk * (carrying ? 0.35 : 1) - (carrying ? 0.30 : 0);
    p.armL.rotation.z = -0.06; p.armR.rotation.z = 0.06;
    if (p.elbowL) {
      p.elbowL.rotation.x = -0.20 - 0.20 * walk - (carrying ? 0.08 : 0) - Math.max(0, swingL) * 0.22 * walk;
      p.elbowR.rotation.x = -0.20 - 0.20 * walk - (carrying ? 0.28 : 0) - Math.max(0, swingR) * 0.22 * walk;
    }
    if (sw > 0) {
      // overhead-ish swing across the body
      p.armR.rotation.x = -0.3 - sw * 2.15;
      p.armR.rotation.z = 0.1 + sw * 0.35;
      p.body.rotation.y = -sw * 0.55;
      p.armL.rotation.x = -0.2 - sw * 0.5;
      if (p.elbowR) { p.elbowR.rotation.x = -0.30 - sw * 0.55; p.elbowL.rotation.x = -0.35 - sw * 0.30; }
    } else if (sh > 0) {
      p.armR.rotation.x = -1.45 - sh * 0.22;
      p.armL.rotation.x = -1.35 - sh * 0.15;
      p.armL.rotation.z = 0.32; p.body.rotation.x = -0.03 * sh;
      if (p.elbowR) { p.elbowR.rotation.x = -0.10 - sh * 0.08; p.elbowL.rotation.x = -0.55; }
    }
  }
}


export function setRigWeapon(rig, weaponId) {
  const mount = rig.parts.mount; if (!mount) return;
  if (mount.userData.current === weaponId) return;
  while (mount.children.length) mount.remove(mount.children[0]);
  mount.userData.current = weaponId;
  if (!weaponId || weaponId === 'fists') return;
  const w = createWeaponMesh(weaponId);
  if (w) mount.add(w);
}

export function flashRig(rig, color = 0xff5544, amount = 1) {
  if (!rig || !rig.mats) return;
  const c = new THREE.Color(color);
  for (const m of rig.mats) {
    m.emissive.copy(m.userData.be || new THREE.Color(0));
    if (m.userData.bi) m.emissiveIntensity = m.userData.bi;
    if (amount > 0) {
      m.emissive.lerp(c, amount);
      m.emissiveIntensity = Math.max(m.emissiveIntensity, amount * 1.2);
    }
  }
}

// --------------------------------------------------------- WEAPON MESHES ----
const weaponTemplates = new Map();
export function createWeaponMesh(id) {
  if (weaponTemplates.has(id)) return weaponTemplates.get(id).clone(true);
  const group = new THREE.Group();
  const dark = new THREE.MeshStandardMaterial({ color: 0x30343a, roughness: 0.45, metalness: 0.65, flatShading: true });
  const steel = new THREE.MeshStandardMaterial({ color: 0xb9c2c9, roughness: 0.28, metalness: 0.85, flatShading: true });
  const wood = new THREE.MeshStandardMaterial({ color: 0xb07a3e, roughness: 0.8, flatShading: true });
  const woodDark = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.85, flatShading: true });
  const red = new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.6, flatShading: true });
  const orange = new THREE.MeshStandardMaterial({ color: 0xe07a2b, roughness: 0.6, flatShading: true });
  const add = (geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); group.add(m); return m; };
  const rod = (len, r, mat, z = 0, y = 0) => add(new THREE.CylinderGeometry(r, r, len, 7), mat, 0, y, z + len / 2, Math.PI / 2, 0, 0);
  switch (id) {
    case 'bat': rod(0.82, 0.032, wood, 0.02); add(new THREE.CylinderGeometry(0.05, 0.032, 0.3, 7), wood, 0, 0, 0.68, Math.PI / 2, 0, 0); add(new THREE.CylinderGeometry(0.045, 0.045, 0.05, 7), woodDark, 0, 0, -0.02, Math.PI / 2, 0, 0); break;
    case 'pan': rod(0.36, 0.026, dark); add(new THREE.CylinderGeometry(0.19, 0.17, 0.045, 12), dark, 0, 0.02, 0.52, 0.09, 0, 0); break;
    case 'wrench': rod(0.5, 0.03, steel); add(new THREE.BoxGeometry(0.16, 0.045, 0.1), steel, 0, 0, 0.52); add(new THREE.BoxGeometry(0.07, 0.05, 0.09), steel, 0, 0.05, 0.58); break;
    case 'crowbar': rod(0.72, 0.026, red); add(new THREE.BoxGeometry(0.05, 0.04, 0.16), red, 0, 0.03, 0.76, -0.5, 0, 0); break;
    case 'board': add(new THREE.BoxGeometry(0.045, 0.085, 0.95), wood, 0, 0, 0.44); break;
    case 'hockey': add(new THREE.CylinderGeometry(0.022, 0.028, 1.0, 7), woodDark, 0, 0, 0.48, Math.PI / 2, 0, 0); add(new THREE.BoxGeometry(0.05, 0.22, 0.04), woodDark, 0, -0.1, 0.98); break;
    case 'shovel': rod(0.85, 0.028, wood); add(new THREE.BoxGeometry(0.2, 0.03, 0.28), steel, 0, 0, 0.98); add(new THREE.BoxGeometry(0.1, 0.035, 0.1), steel, 0, 0, 0.88); break;
    case 'tireiron': rod(0.62, 0.028, dark); add(new THREE.BoxGeometry(0.14, 0.06, 0.08), dark, 0, 0, 0.65); break;
    case 'sledge': rod(0.86, 0.036, woodDark); add(new THREE.BoxGeometry(0.16, 0.17, 0.34), steel, 0, 0, 0.86, 0, Math.PI / 2, 0); break;
    case 'knife': add(new THREE.BoxGeometry(0.035, 0.045, 0.14), woodDark, 0, 0, 0.05); add(new THREE.BoxGeometry(0.02, 0.07, 0.28), steel, 0, 0, 0.26); break;
    case 'machete': add(new THREE.BoxGeometry(0.035, 0.05, 0.16), woodDark, 0, 0, 0.06); add(new THREE.BoxGeometry(0.025, 0.09, 0.56), steel, 0, 0.03, 0.42); break;
    case 'fireaxe': rod(0.86, 0.034, woodDark); add(new THREE.BoxGeometry(0.05, 0.3, 0.2), red, 0, 0.1, 0.82); add(new THREE.BoxGeometry(0.26, 0.2, 0.05), steel, 0, 0.06, 0.9, 0, Math.PI / 2, 0); break;
    case 'katana': add(new THREE.BoxGeometry(0.04, 0.06, 0.26), dark, 0, 0, 0.1); add(new THREE.BoxGeometry(0.1, 0.1, 0.03), red, 0, 0, 0.24); add(new THREE.BoxGeometry(0.022, 0.07, 0.88), steel, 0.02, 0.02, 0.68); break;
    case 'chainsaw': add(new THREE.BoxGeometry(0.18, 0.22, 0.34), orange, 0, 0, 0.1); add(new THREE.BoxGeometry(0.06, 0.12, 0.7), steel, 0, -0.02, 0.6); add(new THREE.BoxGeometry(0.12, 0.06, 0.36), dark, 0, -0.14, 0.08); break;
    // guns (barrel along +Z)
    case 'pistol': add(new THREE.BoxGeometry(0.07, 0.14, 0.3), dark, 0, 0.02, 0.14); add(new THREE.BoxGeometry(0.065, 0.18, 0.09), dark, 0, -0.12, 0.02, -0.25, 0, 0); add(new THREE.CylinderGeometry(0.022, 0.022, 0.1, 6), steel, 0, 0.05, 0.32, Math.PI / 2, 0, 0); break;
    case 'snub': add(new THREE.BoxGeometry(0.07, 0.14, 0.3), dark, 0, 0.02, 0.14); add(new THREE.CylinderGeometry(0.06, 0.06, 0.16, 8), steel, 0, 0.05, 0.28, Math.PI / 2, 0, 0); add(new THREE.BoxGeometry(0.065, 0.19, 0.1), woodDark, 0, -0.13, 0.0, -0.3, 0, 0); break;
    case 'silenced': add(new THREE.BoxGeometry(0.07, 0.14, 0.32), dark, 0, 0.02, 0.14); add(new THREE.BoxGeometry(0.065, 0.18, 0.09), dark, 0, -0.12, 0.02, -0.25, 0, 0); add(new THREE.CylinderGeometry(0.045, 0.045, 0.3, 8), dark, 0, 0.05, 0.45, Math.PI / 2, 0, 0); break;
    case 'uzi': add(new THREE.BoxGeometry(0.09, 0.16, 0.42), dark, 0, 0.02, 0.16); add(new THREE.BoxGeometry(0.07, 0.26, 0.09), dark, 0, -0.17, 0.18); add(new THREE.CylinderGeometry(0.025, 0.025, 0.16, 6), steel, 0, 0.05, 0.46, Math.PI / 2, 0, 0); break;
    case 'hunting': add(new THREE.BoxGeometry(0.08, 0.15, 1.0), woodDark, 0, 0.0, 0.34); add(new THREE.CylinderGeometry(0.028, 0.028, 0.7, 7), steel, 0, 0.07, 0.72, Math.PI / 2, 0, 0); add(new THREE.BoxGeometry(0.07, 0.12, 0.3), dark, 0, 0.04, 0.42); add(new THREE.CylinderGeometry(0.055, 0.055, 0.07, 8), dark, 0, 0.2, 0.5, Math.PI / 2, 0, 0); break;
    case 'ak47': add(new THREE.BoxGeometry(0.075, 0.15, 0.94), woodDark, 0, 0, 0.32); add(new THREE.CylinderGeometry(0.026, 0.026, 0.6, 7), steel, 0, 0.065, 0.72, Math.PI / 2, 0, 0); add(new THREE.BoxGeometry(0.07, 0.2, 0.12), dark, 0, -0.14, 0.3, -0.35, 0, 0); add(new THREE.BoxGeometry(0.06, 0.1, 0.24), wood, 0, -0.01, 0.86); break;
    case 'battlerifle': add(new THREE.BoxGeometry(0.08, 0.16, 1.0), dark, 0, 0, 0.34); add(new THREE.CylinderGeometry(0.03, 0.03, 0.66, 7), steel, 0, 0.06, 0.76, Math.PI / 2, 0, 0); add(new THREE.BoxGeometry(0.07, 0.22, 0.12), dark, 0, -0.16, 0.32, -0.3, 0, 0); add(new THREE.BoxGeometry(0.09, 0.12, 0.3), dark, 0, 0.02, 0.44); break;
    case 'shotgun': add(new THREE.BoxGeometry(0.09, 0.15, 0.95), woodDark, 0, 0, 0.34); add(new THREE.CylinderGeometry(0.038, 0.038, 0.74, 8), steel, 0, 0.065, 0.72, Math.PI / 2, 0, 0); add(new THREE.CylinderGeometry(0.03, 0.03, 0.56, 7), steel, 0, 0.005, 0.66, Math.PI / 2, 0, 0); add(new THREE.BoxGeometry(0.08, 0.08, 0.3), woodDark, 0, -0.08, 0.58); break;
    case 'autoshotgun': add(new THREE.BoxGeometry(0.1, 0.18, 0.86), dark, 0, 0, 0.34); add(new THREE.CylinderGeometry(0.045, 0.045, 0.6, 8), steel, 0, 0.08, 0.7, Math.PI / 2, 0, 0); add(new THREE.BoxGeometry(0.08, 0.24, 0.12), dark, 0, -0.17, 0.28, -0.3, 0, 0); add(new THREE.BoxGeometry(0.1, 0.08, 0.22), orange, 0, -0.1, 0.56); break;
    case 'bigdawg': add(new THREE.BoxGeometry(0.13, 0.2, 0.95), dark, 0, 0, 0.36); add(new THREE.CylinderGeometry(0.068, 0.068, 0.66, 9), steel, 0, 0.1, 0.76, Math.PI / 2, 0, 0); add(new THREE.CylinderGeometry(0.05, 0.05, 0.56, 8), steel, 0, 0.0, 0.68, Math.PI / 2, 0, 0); add(new THREE.BoxGeometry(0.1, 0.26, 0.14), dark, 0, -0.2, 0.3, -0.3, 0, 0); add(new THREE.BoxGeometry(0.15, 0.1, 0.26), red, 0, -0.1, 0.6); break;
    case 'minigun': for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; add(new THREE.CylinderGeometry(0.028, 0.028, 0.8, 6), steel, Math.cos(a) * 0.075, 0.07 + Math.sin(a) * 0.075, 0.72, Math.PI / 2, 0, 0); } add(new THREE.BoxGeometry(0.24, 0.24, 0.42), dark, 0, 0, 0.16); add(new THREE.CylinderGeometry(0.13, 0.13, 0.1, 8), steel, 0, 0.07, 0.38, Math.PI / 2, 0, 0); add(new THREE.BoxGeometry(0.09, 0.2, 0.12), dark, 0, -0.18, 0.06, -0.3, 0, 0); break;
    default: add(new THREE.BoxGeometry(0.08, 0.08, 0.5), dark, 0, 0, 0.25); break;
  }
  weaponTemplates.set(id, group);
  return group.clone(true);
}

// ------------------------------------------------------------------ CARS ----
const carGeoCache = new Map();
const cbox = (w, h, d) => { const k = `b${w},${h},${d}`; if (!carGeoCache.has(k)) carGeoCache.set(k, new THREE.BoxGeometry(w, h, d)); return carGeoCache.get(k); };

export function createCar(typeId, colorHex, opts = {}) {
  const group = new THREE.Group();
  const mats = [];
  const paintColor = colorHex ?? ({ sedan: 0x4f7fa8, pickup: 0xa8503a, sports: 0xc9302c, rv: 0xd9c9a3, police: 0x2c3e50, hatch: 0x6f9b6a, wagon: 0x8a6b4a }[typeId] ?? 0x4f7fa8);
  const paint = stdMat(paintColor, { rough: opts.rough ?? 0.34, metal: 0.55, flat: true });
  const trim = stdMat(0x1f2328, { rough: 0.6, metal: 0.3 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x16222e, roughness: 0.12, metalness: 0.85, flatShading: true });
  const tire = stdMat(0x15171a, { rough: 0.95 });
  const hub = stdMat(0xb9c0c6, { rough: 0.35, metal: 0.8 });
  const headMat = stdMat(0xfff3c4, { emissive: 0xffe9a8, emissiveIntensity: 2.4, rough: 0.3 });
  const tailMat = stdMat(0xff2a1a, { emissive: 0xff2010, emissiveIntensity: 0.7, rough: 0.4 });
  const chrome = stdMat(0xcfd6db, { rough: 0.2, metal: 0.9 });
  mats.push(paint, trim, glass, tire, hub, headMat, tailMat, chrome);
  const add = (parent, w, h, d, mat, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = new THREE.Mesh(cbox(w, h, d), mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); parent.add(m); return m; };

  const isRV = typeId === 'rv', isPickup = typeId === 'pickup', isSports = typeId === 'sports', isWagon = typeId === 'wagon' || typeId === 'hatch', isPolice = typeId === 'police';
  const len = isRV ? 5.6 : isPickup ? 4.9 : isSports ? 4.4 : isWagon ? 4.3 : 4.4;
  const width = isRV ? 2.25 : 1.92;
  const halfL = len / 2;

  // wheels
  const wheels = [];
  const wr = isRV ? 0.44 : isSports ? 0.35 : 0.38, ww = 0.3;
  const wx = width / 2 - 0.08, wzF = isRV ? -1.85 : -1.38, wzR = isRV ? 1.72 : 1.38;
  for (const [sx, sz, front] of [[-wx, wzF, true], [wx, wzF, true], [-wx, wzR, false], [wx, wzR, false]]) {
    const pivot = new THREE.Group(); pivot.position.set(sx, wr, sz); group.add(pivot);
    const t = new THREE.Mesh(new THREE.CylinderGeometry(wr, wr, ww, 14), tire); t.rotation.z = Math.PI / 2; pivot.add(t);
    const h = new THREE.Mesh(new THREE.CylinderGeometry(wr * 0.56, wr * 0.56, ww + 0.03, 8), hub); h.rotation.z = Math.PI / 2; pivot.add(h);
    // arch
    add(group, 0.34, wr * 1.2, wr * 2.3, trim, sx * 1.02, wr * 1.15, sz);
    wheels.push({ pivot, mesh: t, front });
  }

  let headPositions = [];
  if (isRV) {
    add(group, width, 2.15, len - 1.3, paint, 0, 1.62, 0.55);                 // coach
    add(group, width - 0.06, 0.12, len - 1.2, trim, 0, 2.72, 0.55);           // roof
    add(group, width - 0.1, 0.3, len - 1.2, stdMat(0xb8652c, { rough: 0.6 }), 0, 1.42, 0.55); // stripe
    add(group, width - 0.09, 0.16, len - 1.2, stdMat(0x6a4a2c, { rough: 0.6 }), 0, 1.2, 0.55);
    add(group, width - 0.15, 1.42, 1.55, paint, 0, 1.16, -2.08);              // cab
    add(group, width - 0.24, 0.66, 0.08, glass, 0, 1.5, -2.9, -0.22, 0, 0);  // windshield
    add(group, 0.06, 0.52, 0.9, glass, -(width / 2 - 0.1), 1.55, -2.2);
    add(group, 0.06, 0.52, 0.9, glass, (width / 2 - 0.1), 1.55, -2.2);
    // coach windows
    for (let i = 0; i < 3; i++) {
      add(group, 0.06, 0.62, 0.95, glass, -(width / 2 + 0.005), 1.95, -0.1 + i * 1.2);
      add(group, 0.06, 0.62, 0.95, glass, (width / 2 + 0.005), 1.95, -0.1 + i * 1.2);
    }
    add(group, 0.9, 0.2, 0.9, stdMat(0xd8dde0, { rough: 0.5 }), 0, 2.88, 0.2); // AC unit
    add(group, width + 0.02, 0.22, 0.1, trim, 0, 0.62, -halfL + 0.1); add(group, width + 0.02, 0.22, 0.1, trim, 0, 0.62, halfL - 0.1);
    headPositions = [[-0.74, 0.96, -halfL + 0.42], [0.74, 0.96, -halfL + 0.42]];
    add(group, 1.2, 0.24, 0.06, trim, 0, 1.0, -halfL + 0.42);
  } else if (isPickup) {
    add(group, width, 0.56, len, paint, 0, 0.7, 0);
    add(group, width - 0.06, 0.2, 1.5, paint, 0, 1.02, -1.55);                // hood
    add(group, width - 0.12, 0.68, 1.7, paint, 0, 1.32, -0.45);               // cabin
    add(group, 1.55, 0.5, 0.06, glass, 0, 1.36, -1.28, -0.3, 0, 0);
    add(group, 1.55, 0.46, 0.06, glass, 0, 1.36, 0.4, 0.25, 0, 0);
    add(group, 0.05, 0.4, 1.3, glass, -(width / 2 - 0.12), 1.38, -0.45);
    add(group, 0.05, 0.4, 1.3, glass, (width / 2 - 0.12), 1.38, -0.45);
    add(group, width - 0.16, 0.06, 1.55, paint, 0, 1.66, -0.45);
    // bed
    add(group, 0.1, 0.42, 2.0, paint, -(width / 2 - 0.06), 1.12, 1.38); add(group, 0.1, 0.42, 2.0, paint, (width / 2 - 0.06), 1.12, 1.38);
    add(group, width - 0.12, 0.42, 0.1, paint, 0, 1.12, 2.38);
    add(group, width - 0.2, 0.06, 1.9, trim, 0, 0.99, 1.38);
    add(group, 0.7, 0.3, 0.5, stdMat(0x8a6b3e, { rough: 0.9 }), -0.35, 1.18, 0.9); // crate in bed
    add(group, 0.5, 0.26, 0.5, stdMat(0x6d7a55, { rough: 0.9 }), 0.35, 1.16, 1.6);
    add(group, width + 0.04, 0.2, 0.12, chrome, 0, 0.58, -halfL + 0.05); add(group, width + 0.04, 0.2, 0.12, trim, 0, 0.58, halfL - 0.05);
    headPositions = [[-0.66, 0.86, -halfL], [0.66, 0.86, -halfL]];
  } else {
    // sedan / sports / hatch / wagon / police
    const bodyH = isSports ? 0.42 : 0.52, bodyY = isSports ? 0.58 : 0.68;
    add(group, width, bodyH, len, paint, 0, bodyY, 0);
    add(group, width - 0.06, 0.16, isSports ? 1.5 : 1.3, paint, 0, bodyY + bodyH / 2 + 0.04, -halfL + 0.78);
    add(group, width - 0.06, 0.14, 1.05, paint, 0, bodyY + bodyH / 2 + 0.03, halfL - 0.62);
    const cabH = isSports ? 0.46 : 0.6, cabL = isSports ? 1.5 : isWagon ? 2.25 : 2.0, cabZ = isSports ? 0.35 : isWagon ? 0.55 : 0.2;
    const cabY = bodyY + bodyH / 2 + cabH / 2;
    add(group, width - 0.22, cabH, cabL, paint, 0, cabY, cabZ);
    // glass
    add(group, width - 0.34, cabH - 0.08, 0.06, glass, 0, cabY + 0.02, cabZ - cabL / 2 - 0.02, -isSports ? 0 : 0, 0, 0).rotation.x = isSports ? -0.3 : -0.42;
    const rearZ = cabZ + cabL / 2 + 0.02;
    add(group, width - 0.36, cabH - 0.1, 0.06, glass, 0, cabY + 0.02, rearZ, 0, 0, 0).rotation.x = isWagon ? 0.15 : 0.48;
    for (const sx of [-1, 1]) {
      add(group, 0.04, cabH - 0.18, cabL - 0.3, glass, sx * (width / 2 - 0.11), cabY + 0.02, cabZ);
      // B pillar
      add(group, 0.05, cabH - 0.12, 0.09, paint, sx * (width / 2 - 0.105), cabY, cabZ + 0.05);
    }
    add(group, width - 0.24, 0.07, cabL - 0.16, paint, 0, cabY + cabH / 2 + 0.01, cabZ);
    // bumpers
    add(group, width + 0.03, 0.17, 0.16, isSports ? trim : chrome, 0, 0.52, -halfL + 0.02);
    add(group, width + 0.03, 0.17, 0.16, isSports ? trim : chrome, 0, 0.52, halfL - 0.02);
    if (isSports) {
      add(group, 0.16, 0.05, 0.34, paint, -0.62, 1.06, halfL - 0.18); add(group, 0.16, 0.05, 0.34, paint, 0.62, 1.06, halfL - 0.18);
      add(group, width - 0.12, 0.05, 0.3, trim, 0, 1.1, halfL - 0.14);
      add(group, 0.24, 0.03, len - 1.4, stdMat(0xf1efe6, { rough: 0.5 }), 0, bodyY + bodyH / 2 + 0.11, 0);
    }
    if (isPolice) {
      add(group, 1.05, 0.07, 0.26, trim, 0, cabY + cabH / 2 + 0.05, cabZ - 0.2);
      add(group, 0.45, 0.12, 0.24, stdMat(0x2255ff, { emissive: 0x2255ff, emissiveIntensity: 2.2 }), -0.28, cabY + cabH / 2 + 0.14, cabZ - 0.2);
      add(group, 0.45, 0.12, 0.24, stdMat(0xff2222, { emissive: 0xff2222, emissiveIntensity: 2.2 }), 0.28, cabY + cabH / 2 + 0.14, cabZ - 0.2);
    }
    headPositions = [[-0.64, 0.76, -halfL + 0.02], [0.64, 0.76, -halfL + 0.02]];
  }

  // lights
  const headSprites = [];
  for (const [hx, hy, hz] of headPositions) {
    add(group, 0.34, 0.15, 0.07, headMat, hx, hy, hz);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture('#ffe9b0'), color: 0xffe2a0, transparent: true, opacity: opts.lights === false ? 0.25 : 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
    sp.scale.setScalar(opts.lights === false ? 0.8 : 1.7); sp.position.set(hx, hy, hz - 0.08); group.add(sp); headSprites.push(sp);
  }
  const tailSprites = [];
  for (const sx of [-0.64, 0.64]) {
    add(group, 0.32, 0.13, 0.06, tailMat, sx * (isRV ? 1.15 : 1.0), isRV ? 1.05 : 0.8, halfL - 0.01);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture('#ff5040'), color: 0xff3a2a, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
    sp.scale.setScalar(0.9); sp.position.set(sx, 0.8, halfL + 0.06); group.add(sp); tailSprites.push(sp);
  }

  group.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  group.userData.car = { wheels, headSprites, tailSprites, mats, headMat, tailMat, length: len, width, halfL, type: typeId };
  return group;
}

export function setCarLights(carGroup, on = true) {
  const d = carGroup.userData.car; if (!d) return;
  d.headMat.emissiveIntensity = on ? 2.4 : 0.15;
  for (const s of d.headSprites) s.material.opacity = on ? 0.85 : 0.08;
  d.tailMat.emissiveIntensity = on ? 0.7 : 0.2;
}

export { stdMat };
