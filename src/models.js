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
  // Blocky voxel-style primitives: everything is chunky cubes so survivors and zombies
  // read like Minecraft/Fortnite toys instead of rounded low-poly figures.
  G = {
    head: new THREE.BoxGeometry(0.42, 0.42, 0.4),
    eye: new THREE.BoxGeometry(0.062, 0.07, 0.035),
    torso: new THREE.BoxGeometry(0.5, 0.62, 0.32),
    arm: new THREE.BoxGeometry(0.2, 0.56, 0.2),
    leg: new THREE.BoxGeometry(0.24, 0.62, 0.24),
    capHair: new THREE.BoxGeometry(0.45, 0.15, 0.44).translate(0, 0.19, 0),
    hand: new THREE.BoxGeometry(0.21, 0.19, 0.21),
    bun: new THREE.BoxGeometry(0.2, 0.2, 0.2),
  };
  return G;
}

function buildHair(headGroup, style, color, rig) {
  const g = geo();
  const m = reg(rig, stdMat(color, { rough: 0.9, flat: true }));
  const add = (mesh, x = 0, y = 0, z = 0) => { mesh.position.set(x, y, z); headGroup.add(mesh); return mesh; };
  switch (style) {
    case 'short': { const h = add(new THREE.Mesh(g.capHair, m), 0, 0.03, -0.012); h.scale.set(1.02, 0.95, 1.03); h.rotation.x = -0.12; break; }
    case 'spiky': {
      const h = add(new THREE.Mesh(g.capHair, m), 0, 0.03, -0.012); h.scale.set(1.02, 0.95, 1.03);
      for (let i = 0; i < 4; i++) {
        const spike = add(new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.17, 0.12), m), -0.15 + i * 0.1, 0.31 + (i % 2) * 0.03, -0.08 + (i % 2) * 0.1);
        spike.rotation.x = -0.22;
      }
      break;
    }
    case 'long': {
      const h = add(new THREE.Mesh(g.capHair, m), 0, 0.03, -0.012); h.scale.set(1.03, 0.98, 1.04);
      add(new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.4, 0.14), m), 0, -0.16, -0.15);
      add(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.32, 0.1), m), -0.18, -0.1, 0.04);
      add(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.32, 0.1), m), 0.18, -0.1, 0.04);
      break;
    }
    case 'mohawk': {
      add(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.16, 0.42), m), 0, 0.26, -0.02);
      for (let i = 0; i < 3; i++) add(new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.3, 0.09), m), 0, 0.3, -0.15 + i * 0.13);
      break;
    }
    case 'bun': {
      const h = add(new THREE.Mesh(g.capHair, m), 0, 0.03, -0.012); h.scale.set(1.02, 0.95, 1.03);
      add(new THREE.Mesh(g.bun, m), 0, 0.25, -0.13);
      break;
    }
    case 'afro': {
      const h = add(new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.5, 0.56), m), 0, 0.13, -0.03);
      break;
    }
    case 'cap': {
      const c = add(new THREE.Mesh(new THREE.CylinderGeometry(0.215, 0.215, 0.11, 10), m), 0, 0.15, -0.01);
      const brim = add(new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.035, 0.22), m), 0, 0.115, 0.21);
      brim.rotation.x = 0.1;
      break;
    }
    case 'beanie': {
      add(new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.19, 0.455), m), 0, 0.16, 0);
      add(new THREE.Mesh(new THREE.BoxGeometry(0.47, 0.08, 0.465), m), 0, 0.085, 0);
      add(new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.13, 0.13), m), 0, 0.32, 0);
      break;
    }
    default: break; // bald
  }
}

function buildAccessory(rig, headGroup, bodyGroup, acc, accent, opts) {
  const add = (parent, mesh, x = 0, y = 0, z = 0) => { mesh.position.set(x, y, z); parent.add(mesh); return mesh; };
  const dark = reg(rig, stdMat(0x1c2026, { rough: 0.5, flat: false }));
  const accM = reg(rig, stdMat(accent, { rough: 0.7 }));
  switch (acc) {
    case 'glasses': {
      for (const sx of [-0.095, 0.095]) add(headGroup, new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.11, 0.025), dark), sx, 0.045, 0.208);
      add(headGroup, new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.025, 0.025), dark), 0, 0.05, 0.208);
      add(headGroup, new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.025, 0.2), dark), -0.18, 0.05, 0.11);
      add(headGroup, new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.025, 0.2), dark), 0.18, 0.05, 0.11);
      break;
    }
    case 'sunglasses': {
      add(headGroup, new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.1, 0.035), dark), 0, 0.05, 0.205);
      add(headGroup, new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.2), dark), -0.185, 0.055, 0.11);
      add(headGroup, new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.2), dark), 0.185, 0.055, 0.11);
      break;
    }
    case 'headband': {
      const band = add(headGroup, new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.06, 12, 1, true), accM), 0, 0.105, 0);
      band.scale.set(1.02, 1, 1.02);
      add(headGroup, new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.2), accM), 0.02, 0.09, -0.25).rotation.x = 0.3;
      break;
    }
    case 'scarf': {
      const s = add(headGroup, new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.055, 6, 12), accM), 0, -0.19, 0);
      s.rotation.x = Math.PI / 2;
      add(bodyGroup, new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.34, 0.05), accM), 0.12, 0.34, 0.2).rotation.x = 0.12;
      break;
    }
    case 'backpack': {
      const bm = reg(rig, stdMat(0x5a4a34, { rough: 0.9 }));
      add(bodyGroup, new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.46, 0.2), bm), 0, 0.32, -0.3);
      add(bodyGroup, new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 0.08), bm), 0, 0.42, -0.42);
      add(bodyGroup, new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.42, 0.04), accM), -0.15, 0.34, 0.19);
      add(bodyGroup, new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.42, 0.04), accM), 0.15, 0.34, 0.19);
      break;
    }
    case 'flower': {
      const fm = reg(rig, stdMat(0xffd34d, { rough: 0.6, emissive: 0x3a2a00, emissiveIntensity: 0.3 }));
      add(headGroup, new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 5), fm), 0.16, 0.19, 0.07);
      add(headGroup, new THREE.Mesh(new THREE.SphereGeometry(0.028, 5, 4), reg(rig, stdMat(0xff7a59))), 0.165, 0.195, 0.12);
      break;
    }
    case 'eye-patch': {
      add(headGroup, new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.08, 0.03), dark), -0.075, 0.032, 0.193);
      const strap = add(headGroup, new THREE.Mesh(new THREE.CylinderGeometry(0.208, 0.208, 0.022, 12, 1, true), dark), 0, 0.045, 0);
      strap.rotation.z = 0.28;
      break;
    }
    case 'bandana': {
      const b = add(headGroup, new THREE.Mesh(new THREE.CylinderGeometry(0.212, 0.212, 0.075, 12), accM), 0, 0.1, 0);
      add(headGroup, new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.2, 0.05), accM), 0.05, 0.0, -0.22).rotation.x = 0.2;
      break;
    }
    case 'cap': {
      const cm = reg(rig, stdMat(accent, { rough: 0.8 }));
      add(headGroup, new THREE.Mesh(new THREE.CylinderGeometry(0.218, 0.218, 0.11, 10), cm), 0, 0.16, -0.01);
      const brim = add(headGroup, new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.035, 0.22), cm), 0, 0.125, 0.21); brim.rotation.x = 0.1;
      break;
    }
    default: break;
  }
}

// Builds a humanoid rig. opts: {look, zombie, zombieType, isRobot, dog}
export function createHumanoid(opts = {}) {
  const g = geo();
  const rig = { mats: [], kind: 'human', zombie: !!opts.zombie, parts: {}, t: 0, look: opts.look || {} };
  const look = opts.look || {};
  const zombie = !!opts.zombie;
  const ztype = opts.zombieType || null;
  const robot = !!opts.isRobot;
  const skinMat = reg(rig, stdMat(look.skin || '#e0a77c', { rough: zombie ? 0.95 : 0.8, metal: robot ? 0.85 : 0.02, emissive: zombie ? (opts.skinEmissive ?? 0x141c10) : 0, emissiveIntensity: zombie ? 0.35 : 0 }));
  const shirtMat = reg(rig, stdMat(look.shirtColor || '#c0392b', { rough: 0.88 }));
  const pantsMat = reg(rig, stdMat(look.pantsColor || '#27364d', { rough: 0.9 }));
  const shoeMat = reg(rig, stdMat(zombie ? 0x2a2622 : 0x23262b, { rough: 0.85 }));
  const hairMat = reg(rig, stdMat(look.hairColor || '#3b2416', { rough: 0.92 }));
  rig.skinMat = skinMat; rig.shirtMat = shirtMat; rig.pantsMat = pantsMat;

  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body); // bob target
  rig.group = root; rig.body = body; rig.parts.body = body;

  // torso
  const torso = new THREE.Mesh(g.torso, shirtMat);
  torso.position.y = 1.16; torso.scale.set(1.12, 1, 0.82);
  body.add(torso); rig.parts.torso = torso;
  // hips
  const hips = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.2, 0.28), pantsMat);
  hips.position.y = 0.86; body.add(hips);
  // head group
  const head = new THREE.Group(); head.position.y = 1.66; body.add(head); rig.parts.head = head;
  const headMesh = new THREE.Mesh(g.head, skinMat); head.add(headMesh);
  // neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.1, 0.12, 7), skinMat); neck.position.y = 1.48; body.add(neck);

  if (zombie) {
    body.rotation.x = ztype === 'runner' ? 0.32 : 0.16;
    if (ztype === 'brute') { torso.scale.set(1.5, 1.05, 1.0); headMesh.scale.set(0.92, 0.92, 0.92); }
    // glowing eyes
    const eyeMat = reg(rig, stdMat(0x111111, { emissive: opts.eyeColor ?? 0xd8ff6a, emissiveIntensity: 2.2, rough: 0.4 }));
    for (const sx of [-0.095, 0.095]) { const e = new THREE.Mesh(g.eye, eyeMat); e.position.set(sx, 0.04, 0.196); head.add(e); }
    // gaping mouth
    const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06 + (ztype === 'runner' ? 0.05 : 0), 0.04), reg(rig, stdMat(0x1c1210, { rough: 0.9 })));
    mouth.position.set(0, -0.1, 0.198); head.add(mouth);
    // wounds / torn shirt patch
    const patch = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.04), reg(rig, stdMat(0x3d2f2a, { rough: 1 })));
    patch.position.set(ztype === 'brute' ? 0.16 : -0.1, 1.12, 0.165); patch.rotation.z = 0.4; body.add(patch);
    if (ztype === 'runner') { head.rotation.x = -0.15; }
    if (ztype === 'brute') { rig.parts.bulk = true; }
  } else if (robot) {
    // eyes
    const eyeMat = reg(rig, stdMat(0x111111, { emissive: 0x54e6ff, emissiveIntensity: 2.2, rough: 0.3 }));
    for (const sx of [-0.095, 0.095]) { const e = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.045, 0.03), eyeMat); e.position.set(sx, 0.04, 0.196); head.add(e); }
    const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.04, 0.03), reg(rig, stdMat(0x1c2026))); mouth.position.set(0, -0.085, 0.196); head.add(mouth);
    const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.24, 5), reg(rig, stdMat(0x8393a0, { metal: 0.8, rough: 0.4 }))); antenna.position.set(0.08, 0.3, 0); head.add(antenna);
    const tip = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.07), eyeMat); tip.position.set(0.08, 0.43, 0); head.add(tip);
    const chest = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.12, 0.03), eyeMat); chest.position.set(0, 1.24, 0.17); body.add(chest);
    // ear bolts
    for (const sx of [-0.2, 0.2]) { const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.05, 6), reg(rig, stdMat(0x6f7c88, { metal: 0.8, rough: 0.4 }))); bolt.rotation.z = Math.PI / 2; bolt.position.set(sx, 1.66, 0); root.add(bolt); }
  } else {
    // human face
    for (const sx of [-0.095, 0.095]) { const e = new THREE.Mesh(g.eye, reg(rig, stdMat(0x1a1714, { rough: 0.35 }))); e.position.set(sx, 0.045, 0.19); e.scale.set(1, 1.1, 0.8); head.add(e); }
    // nose
    const nose = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.07, 0.06), skinMat); nose.position.set(0, -0.03, 0.195); head.add(nose);
    const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.025, 0.02), reg(rig, stdMat(0x6e3a30, { rough: 0.8 }))); mouth.position.set(0, -0.105, 0.196); head.add(mouth);
    buildHair(head, look.hairStyle || 'short', look.hairColor || '#3b2416', rig);
  }
  if (!zombie) buildAccessory(rig, head, body, look.accessory || 'none', look.accent || '#e0b23a', opts);

  // arms
  const armL = new THREE.Group(); armL.position.set(-0.31, 1.4, 0); body.add(armL);
  const armR = new THREE.Group(); armR.position.set(0.31, 1.4, 0); body.add(armR);
  const sleeveL = new THREE.Mesh(g.arm, shirtMat); sleeveL.position.y = -0.27; sleeveL.scale.set(0.9, 0.6, 0.9); armL.add(sleeveL);
  const sleeveR = new THREE.Mesh(g.arm, shirtMat); sleeveR.position.y = -0.27; sleeveR.scale.set(0.9, 0.6, 0.9); armR.add(sleeveR);
  const foreL = new THREE.Mesh(g.arm, skinMat); foreL.position.y = -0.32; foreL.scale.set(1, 0.72, 1); armL.add(foreL);
  const foreR = new THREE.Mesh(g.arm, skinMat); foreR.position.y = -0.32; foreR.scale.set(1, 0.72, 1); armR.add(foreR);
  const handL = new THREE.Mesh(g.hand, skinMat); handL.position.y = -0.56; armL.add(handL);
  const handR = new THREE.Mesh(g.hand, skinMat); handR.position.y = -0.56; armR.add(handR);
  rig.parts.armL = armL; rig.parts.armR = armR;
  // weapon mount in right hand
  const mount = new THREE.Group(); mount.position.set(0, -0.58, 0.02); mount.rotation.x = Math.PI / 2; armR.add(mount);
  rig.parts.mount = mount;

  // legs
  const legL = new THREE.Group(); legL.position.set(-0.135, 0.86, 0); body.add(legL);
  const legR = new THREE.Group(); legR.position.set(0.135, 0.86, 0); body.add(legR);
  const thighL = new THREE.Mesh(g.leg, pantsMat); thighL.position.y = -0.36; legL.add(thighL);
  const thighR = new THREE.Mesh(g.leg, pantsMat); thighR.position.y = -0.36; legR.add(thighR);
  const shoeL = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.12, 0.3), shoeMat); shoeL.position.set(0, -0.76, 0.06); legL.add(shoeL);
  const shoeR = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.12, 0.3), shoeMat); shoeR.position.set(0, -0.76, 0.06); legR.add(shoeR);
  rig.parts.legL = legL; rig.parts.legR = legR;

  if (ztype === 'brute') { root.scale.set(1.42, 1.42, 1.42); }
  else if (ztype === 'runner') { root.scale.set(0.9, 0.96, 0.9); }
  else if (opts.scale) root.scale.setScalar(opts.scale);
  else if (!zombie && look.size) root.scale.setScalar(Math.max(0.85, Math.min(1.15, Number(look.size) || 1)));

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
  const sw = swing > 0 ? Math.sin(swing * Math.PI) : 0;
  const sh = shoot > 0 ? Math.sin(shoot * Math.PI) : 0;
  // legs
  p.legL.rotation.x = Math.sin(phase) * 0.72 * move;
  p.legR.rotation.x = -Math.sin(phase) * 0.72 * move;
  // body bob
  p.body.position.y = Math.abs(Math.sin(phase)) * 0.055 * move + (z ? Math.sin(t * 2 + rig.t * 3) * 0.012 : 0);
  p.body.rotation.z = Math.sin(phase) * 0.035 * move;
  p.torso.rotation.x = z ? (z ? 0.05 : 0) : 0.06 * move;
  // idle breathing / head
  p.head.rotation.y = Math.sin(t * 0.9 + (rig.t || 0)) * (move > 0.2 ? 0.08 : 0.24);
  p.head.rotation.x = z ? -0.05 + Math.sin(t * 3 + (rig.t || 0)) * 0.08 : Math.sin(t * 1.4 + (rig.t || 0)) * 0.03;
  if (z) p.head.rotation.z = Math.sin(t * 2.3 + (rig.t || 0)) * 0.16;
  // arms
  if (z) {
    p.armL.rotation.x = -1.35 + Math.sin(t * 2.6 + (rig.t || 0)) * 0.12;
    p.armR.rotation.x = -1.35 + Math.sin(t * 2.9 + (rig.t || 0) + 1) * 0.12;
    p.armL.rotation.z = -0.12; p.armR.rotation.z = 0.12;
    if (sw > 0) { p.armL.rotation.x = -1.35 - sw * 0.9; p.armR.rotation.x = -1.35 - sw * 0.9; p.body.rotation.x = -0.12 * sw; }
    else p.body.rotation.x = 0;
  } else {
    const carrying = !!opts.armed;
    p.armL.rotation.x = -Math.sin(phase) * 0.62 * move - (carrying ? 0.15 : 0);
    p.armR.rotation.x = Math.sin(phase) * 0.62 * move * (carrying ? 0.35 : 1) - (carrying ? 0.38 : 0);
    p.armL.rotation.z = -0.07; p.armR.rotation.z = 0.07;
    p.body.rotation.x = 0;
    if (sw > 0) {
      // overhead-ish swing across the body
      p.armR.rotation.x = -0.3 - sw * 2.15;
      p.armR.rotation.z = 0.1 + sw * 0.35;
      p.body.rotation.y = -sw * 0.55;
      p.armL.rotation.x = -0.2 - sw * 0.5;
    } else if (sh > 0) {
      p.armR.rotation.x = -1.45 - sh * 0.22;
      p.armL.rotation.x = -1.35 - sh * 0.15;
      p.armL.rotation.z = 0.32; p.body.rotation.x = -0.04 * sh;
    } else {
      p.body.rotation.y = 0;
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
