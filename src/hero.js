import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { DEFAULT_HERO } from './data/index.js';
import { makePatternTexture, makeEmblemTexture, softCircleTexture } from './hero/textures.js';

const TAU = Math.PI * 2;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

function hexToRgb(hex) {
  const h = (hex || '#ffffff').replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
export function shade(hex, amt) {
  const [r, g, b] = hexToRgb(hex);
  const f = (v) => Math.max(0, Math.min(255, Math.round(amt >= 0 ? v + (255 - v) * amt : v * (1 + amt))));
  return `#${[f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join('')}`;
}
export function mixHex(a, b, t) {
  const A = hexToRgb(a), B = hexToRgb(b);
  return `#${[0, 1, 2].map(i => Math.round(A[i] + (B[i] - A[i]) * t).toString(16).padStart(2, '0')).join('')}`;
}

function add(parent, geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(pos[0], pos[1], pos[2]);
  m.rotation.set(rot[0], rot[1], rot[2]);
  m.scale.set(scale[0], scale[1], scale[2]);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function boneBetween(a, b, radius, mat) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(radius, radius * 0.78, len, 7);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(V(0, 1, 0), dir.normalize());
  mesh.castShadow = true;
  return mesh;
}
function V(x, y, z) { return new THREE.Vector3(x, y, z); }

export class HeroRig {
  constructor(config) {
    this.group = new THREE.Group();
    this.group.name = 'heroRig';
    this._time = 0;
    this._cast = 0;
    this._walkPhase = 0;
    this._lookYaw = 0;
    this.halo = null;
    this.flameHair = [];
    this.capes = [];
    this.tailSegs = [];
    this.wings = null;
    this.mutantParts = [];
    this.aura = null;
    this.setConfig(config);
  }

  setConfig(config) {
    const first = !this.cfg;
    this.cfg = { ...DEFAULT_HERO, ...(config || {}) };
    if (this.model) {
      this.group.remove(this.model);
      this._dispose(this.model);
    }
    this._build();
  }

  _dispose(obj) {
    obj.traverse(o => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) {
          if (m.map) m.map.dispose();
          m.dispose();
        }
      }
    });
  }

  _build() {
    const c = this.cfg;
    const scale = c.height / 1.86;
    this._scale = scale;
    const model = new THREE.Group();
    model.name = 'heroModel';
    model.scale.setScalar(scale);
    this.model = model;
    this.group.add(model);
    const tilt = new THREE.Group(); tilt.position.y = 0.98; model.add(tilt); this.tilt = tilt;
    const content = new THREE.Group(); content.position.y = -0.98; tilt.add(content); this.content = content;

    // ── proportions ───────────────────────────────────────────────────────
    const chestW = 0.285 + 0.085 * c.chest + 0.04 * c.build;
    const chestD = 0.155 + 0.05 * c.chest + 0.02 * c.muscle + 0.02 * c.build;
    const waistW = 0.17 + 0.06 * c.waist + 0.035 * c.build;
    const armR = 0.066 + 0.034 * c.arms + 0.024 * c.muscle + 0.013 * c.build;
    const legR = 0.092 + 0.042 * c.legs + 0.024 * c.muscle + 0.015 * c.build;
    const armX = chestW + armR * 0.62 + 0.012;
    const hipX = waistW * 0.62 + 0.008;
    this.dims = { chestW, chestD, waistW, armR, legR, armX, hipX };
    this._materials();

    // ── torso & pelvis ────────────────────────────────────────────────────
    const sphere = new THREE.SphereGeometry(1, 22, 16);
    this._sphere = sphere;
    const mSuit = this.mats.suit, mAlt = this.mats.suitAlt, mTrim = this.mats.trim, mAcc = this.mats.accent, mAbs = this.mats.absMat;
    add(content, sphere, mSuit, [0, 0.975, 0], [0, 0, 0], [waistW * 1.1, 0.155, chestD * 0.86]); // pelvis
    // hip side guards
    for (const s of [-1, 1]) add(content, sphere, mAlt, [s * (waistW * 1.02 + 0.015), 0.955, 0.0], [0, 0, s * 0.15], [0.065, 0.12, chestD * 0.62]);
    // belt
    if (c.belt) {
      const beltR = waistW * 1.12 + 0.015, beltZ = (chestD * 0.88) / (waistW * 1.12);
      add(content, new THREE.CylinderGeometry(beltR, beltR * 0.98, 0.075, 26, 1, true), mTrim, [0, 1.05, 0], [0, 0, 0], [1, 1, beltZ]);
      add(content, new THREE.CylinderGeometry(beltR * 1.015, beltR * 1.015, 0.022, 26, 1, true), mAlt, [0, 1.085, 0], [0, 0, 0], [1, 1, beltZ]);
      for (const s of [-1, 1]) {
        add(content, new RoundedBoxGeometry(0.085, 0.105, 0.055, 2, 0.018), mAlt, [s * (waistW * 0.95), 1.015, 0.025], [0, s * 0.55, 0]);
        add(content, new RoundedBoxGeometry(0.075, 0.035, 0.06, 2, 0.01), mTrim, [s * (waistW * 0.95), 1.06, 0.028], [0, s * 0.55, 0]);
      }
    }
    // abdomen
    add(content, sphere, mSuit, [0, 1.18, 0], [0, 0, 0], [waistW * 0.98, 0.225, chestD * 0.86]);
    // abs definition
    const def = c.muscleDef;
    if (def > 0.12) {
      const rows = [1.105, 1.178, 1.25];
      for (let r = 0; r < rows.length; r++) {
        for (const s of [-1, 1]) {
          const y = rows[r], x = s * waistW * 0.31;
          const nx = x / (waistW * 0.98), ny = (y - 1.18) / 0.225;
          const z = chestD * 0.86 * Math.sqrt(Math.max(0.05, 1 - nx * nx - ny * ny));
          add(content, sphere, mAbs, [x, y, z - 0.012], [0, 0, 0], [waistW * (0.24 + 0.08 * def), 0.034 + 0.012 * def, 0.026 + 0.018 * def]);
        }
      }
    }
    // chest
    add(content, sphere, mSuit, [0, 1.365, 0], [0, 0, 0], [chestW, 0.25, chestD]);
    // lats
    for (const s of [-1, 1]) add(content, sphere, mSuit, [s * chestW * 0.82, 1.285, -0.012], [0, s * 0.25, s * -0.12], [0.095 + 0.035 * c.muscle, 0.2, chestD * 0.62]);
    // trapezius / upper chest
    add(content, sphere, mSuit, [0, 1.512, -0.02], [0, 0, 0], [chestW * 0.62, 0.105, chestD * 0.78]);
    // pectorals (+ armored plates)
    const pecMat = c.chestArmor ? mAlt : mAbs;
    const pecZ = chestD * 0.72, pecRZ = chestD * 0.46 * (c.chestArmor ? 1.09 : 1);
    for (const s of [-1, 1]) {
      add(content, sphere, pecMat, [s * chestW * 0.42, 1.385, pecZ], [0, -s * 0.12, 0], [chestW * 0.5, 0.175 + 0.02 * c.muscle, pecRZ]);
      if (c.chestArmor) {
        add(content, sphere, mAcc, [s * chestW * 0.42, 1.47, pecZ + pecRZ * 0.58], [0, -s * 0.12, s * 0.1], [chestW * 0.36, 0.022, 0.03]);
        add(content, new THREE.CylinderGeometry(0.016, 0.02, 0.03, 8), mTrim, [s * chestW * 0.83, 1.39, pecZ + pecRZ * 0.35], [Math.PI / 2, 0, 0]);
      }
    }
    // collar / gorget
    if (c.collar) {
      add(content, new THREE.TorusGeometry(0.155, 0.034, 10, 28), mAlt, [0, 1.545, -0.015], [Math.PI / 2, 0, 0], [1.2, 1, 0.95]);
      for (const s of [-1, 1]) add(content, new RoundedBoxGeometry(0.13, 0.075, 0.045, 2, 0.018), mAlt, [s * 0.13, 1.55, chestD * 0.48], [0.35, s * 0.35, s * -0.2]);
    }
    // emblem
    this.emblemTex = makeEmblemTexture(c.emblem, c.emblemColor, (c.name || 'A').trim().charAt(0).toUpperCase());
    if (this.emblemTex) {
      const emMat = new THREE.MeshStandardMaterial({ map: this.emblemTex, transparent: true, alphaTest: 0.08, roughness: 0.28, metalness: 0.45, emissive: new THREE.Color(c.emblemColor), emissiveMap: this.emblemTex, emissiveIntensity: 0.35 + 0.65 * c.emblemGlow });
      const size = 0.255 + (c.chestArmor ? 0.035 : 0);
      const zF = pecZ + pecRZ + 0.022;
      add(content, new THREE.PlaneGeometry(size, size), emMat, [0, 1.385, zF], [0.03, 0, 0]);
      if (c.belt) {
        const beltR = waistW * 1.12 + 0.015, beltZ = (chestD * 0.88) / (waistW * 1.12);
        add(content, new THREE.PlaneGeometry(0.1, 0.1), emMat, [0, 1.048, beltR * beltZ + 0.012], [0.06, 0, 0]);
      }
    } else if (c.belt) {
      const beltR = waistW * 1.12 + 0.015, beltZ = (chestD * 0.88) / (waistW * 1.12);
      add(content, new THREE.CylinderGeometry(0.05, 0.05, 0.02, 12), mAcc, [0, 1.048, beltR * beltZ + 0.005], [Math.PI / 2, 0, 0]);
    }

    // ── arms ──────────────────────────────────────────────────────────────
    this.armL = this._buildArm(content, -1, armX, 1.45, 0, 1, false);
    this.armR = this._buildArm(content, 1, armX, 1.45, 0, 1, false);
    this.extraArms = [];
    if (c.extraArms >= 2) {
      this.extraArms.push(this._buildArm(content, -1, chestW * 0.82, 1.35, -chestD * 0.52, 0.86, true, 0));
      this.extraArms.push(this._buildArm(content, 1, chestW * 0.82, 1.35, -chestD * 0.52, 0.86, true, 0));
    }
    if (c.extraArms >= 4) {
      this.extraArms.push(this._buildArm(content, -1, chestW * 0.66, 1.19, -chestD * 0.66, 0.82, true, 1));
      this.extraArms.push(this._buildArm(content, 1, chestW * 0.66, 1.19, -chestD * 0.66, 0.82, true, 1));
    }

    // ── legs ──────────────────────────────────────────────────────────────
    this.legL = this._buildLeg(content, -1, hipX);
    this.legR = this._buildLeg(content, 1, hipX);

    // ── accessories ───────────────────────────────────────────────────────
    this._buildWings(content, chestD);
    this._buildCape(content, chestW, chestD);
    this._buildTail(content, chestD);
    this._buildMutationBits(content, chestW, chestD, waistW);
    this._buildHead(content, chestW, chestD);
    this._buildAura(content);
    this._applyLookTargets(content);
  }

  _materials() {
    const c = this.cfg;
    const finish = { matte: { r: 0.74, m: 0.06 }, gloss: { r: 0.24, m: 0.2 }, metallic: { r: 0.3, m: 0.82 }, carbon: { r: 0.42, m: 0.55 } }[c.finish] || { r: 0.5, m: 0.3 };
    let skin = c.skinTone, primary = c.primary, secondary = c.secondary;
    const skinProps = { roughness: 0.52, metalness: 0.04 };
    let suitR = finish.r, suitM = finish.m;
    if (c.mutation === 'crystal') { skin = mixHex(c.skinTone, c.accent, 0.45); Object.assign(skinProps, { roughness: 0.16, metalness: 0.78, emissive: c.accent, emissiveIntensity: 0.22 }); suitR = 0.22; suitM = 0.78; }
    else if (c.mutation === 'stone') { skin = mixHex(c.skinTone, '#6f6b66', 0.72); Object.assign(skinProps, { roughness: 0.98, metalness: 0.02, flatShading: true }); suitR = 0.92; suitM = 0.06; }
    else if (c.mutation === 'cosmic') { skin = mixHex(c.skinTone, '#2a165a', 0.55); Object.assign(skinProps, { roughness: 0.28, metalness: 0.65, emissive: c.accent, emissiveIntensity: 0.16 }); suitR = 0.26; suitM = 0.88; }
    else if (c.mutation === 'plant') { skin = mixHex(c.skinTone, '#5a9a52', 0.5); Object.assign(skinProps, { roughness: 0.72, metalness: 0.02, emissive: '#1e5b2c', emissiveIntensity: 0.12 }); suitR = 0.78; suitM = 0.1; }
    else if (c.mutation === 'slime') { skin = mixHex(c.skinTone, c.accent, 0.35); Object.assign(skinProps, { roughness: 0.13, metalness: 0.1, transparent: true, opacity: 0.84, emissive: c.accent, emissiveIntensity: 0.24 }); suitR = 0.16; suitM = 0.2; }
    else if (c.mutation === 'robotic') { skin = '#76828f'; Object.assign(skinProps, { roughness: 0.3, metalness: 0.92, color: skin }); suitR = 0.3; suitM = 0.9; }

    const patternMap = makePatternTexture(c.suitPattern, primary);
    const suit = new THREE.MeshStandardMaterial({ color: patternMap ? '#ffffff' : primary, map: patternMap, roughness: suitR, metalness: suitM, envMapIntensity: 1.1 });
    if (c.mutation === 'slime') { suit.transparent = true; suit.opacity = 0.9; }
    const suitAlt = new THREE.MeshStandardMaterial({ color: secondary, roughness: Math.min(0.6, finish.r + 0.06), metalness: Math.min(0.9, finish.m + 0.08), envMapIntensity: 1.2 });
    const absMat = new THREE.MeshStandardMaterial({ color: patternMap ? shade(primary, 0.16) : shade(primary, 0.12), roughness: Math.min(0.85, suitR + 0.08), metalness: Math.max(0.04, suitM - 0.08) });
    const trim = new THREE.MeshStandardMaterial({ color: c.trim, roughness: 0.5, metalness: 0.35, envMapIntensity: 0.8 });
    const accent = new THREE.MeshStandardMaterial({ color: c.accent, roughness: 0.28, metalness: 0.5, emissive: c.accent, emissiveIntensity: 0.55, envMapIntensity: 1.3 });
    const glow = new THREE.MeshBasicMaterial({ color: c.accent });
    const gold = new THREE.MeshStandardMaterial({ color: c.capeTrim, roughness: 0.28, metalness: 0.88, emissive: c.capeTrim, emissiveIntensity: 0.12, envMapIntensity: 1.4 });
    const skinMat = new THREE.MeshStandardMaterial({ color: skin, ...skinProps });
    skinMat.color.set(skin);
    const hairEmissive = c.hair === 'flame' ? 1.5 : 0;
    const hair = new THREE.MeshStandardMaterial({ color: c.hairColor, roughness: 0.52, metalness: 0.12, emissive: c.hair === 'flame' ? c.hairColor : '#000000', emissiveIntensity: hairEmissive });
    const cape = new THREE.MeshStandardMaterial({ color: c.capeColor, roughness: 0.82, metalness: 0.02, side: THREE.DoubleSide });
    const eye = new THREE.MeshStandardMaterial({ color: c.eyeColor, emissive: c.eyeColor, emissiveIntensity: 1.5 + c.eyeGlow * 3.2, roughness: 0.18, metalness: 0.1 });
    const white = new THREE.MeshStandardMaterial({ color: '#f4f1e8', roughness: 0.35, metalness: 0.05 });
    const dark = new THREE.MeshStandardMaterial({ color: '#0a0c14', roughness: 0.4, metalness: 0.4 });
    const lip = new THREE.MeshStandardMaterial({ color: shade(skin, -0.32), roughness: 0.6, metalness: 0.02 });
    const mask = new THREE.MeshStandardMaterial({ color: c.maskColor, roughness: 0.42, metalness: 0.35, envMapIntensity: 1.0 });
    const maskMetal = new THREE.MeshStandardMaterial({ color: c.maskColor, roughness: 0.26, metalness: 0.82, envMapIntensity: 1.3 });
    const bone = new THREE.MeshStandardMaterial({ color: '#d9d2bd', roughness: 0.6, metalness: 0.1 });
    const leaf = new THREE.MeshStandardMaterial({ color: '#3d9a46', roughness: 0.65, metalness: 0.05, side: THREE.DoubleSide });
    const crystal = new THREE.MeshStandardMaterial({ color: mixHex(c.accent, '#ffffff', 0.2), roughness: 0.12, metalness: 0.35, transparent: true, opacity: 0.78, emissive: c.accent, emissiveIntensity: 0.65, envMapIntensity: 1.6 });
    const wingFeather = new THREE.MeshStandardMaterial({ color: c.wings === 'feathered' ? shade(c.secondary, 0.22) : c.accent, roughness: 0.62, metalness: 0.25, side: THREE.DoubleSide, emissive: c.accent, emissiveIntensity: c.wings === 'energy' ? 0.9 : 0.06 });
    const wingMembrane = new THREE.MeshStandardMaterial({ color: c.cape !== 'none' ? shade(c.capeColor, -0.25) : '#2a1838', roughness: 0.62, metalness: 0.1, side: THREE.DoubleSide, transparent: true, opacity: 0.94 });
    const wingGlow = new THREE.MeshBasicMaterial({ color: c.auraColor || c.accent, transparent: true, opacity: 0.5 + 0.3 * c.auraIntensity, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false });
    const wingGlass = new THREE.MeshStandardMaterial({ color: mixHex(c.accent, c.secondary, 0.35), roughness: 0.08, metalness: 0.3, transparent: true, opacity: 0.38, side: THREE.DoubleSide, depthWrite: false, emissive: c.accent, emissiveIntensity: 0.35 });
    this.mats = { suit, suitAlt, absMat, trim, accent, glow, gold, skinMat, hair, cape, eye, white, dark, lip, mask, maskMetal, bone, leaf, crystal, wingFeather, wingMembrane, wingGlow, wingGlass };
  }

  _buildArm(parent, side, x, y, z, scl, extra, idx = 0) {
    const c = this.cfg, { armR } = this.dims, M = this.mats;
    const pivot = new THREE.Group();
    pivot.position.set(side * x, y, z);
    pivot.scale.setScalar(scl);
    if (!extra) pivot.rotation.z = side * 0.14;
    parent.add(pivot);
    const sphere = this._sphere;
    // shoulder ball
    add(pivot, sphere, M.suit, [0, 0, 0], [0, 0, 0], [armR * 1.32, armR * 1.22, armR * 1.32]);
    if (!extra) {
      add(pivot, new THREE.CapsuleGeometry(armR * 0.93, 0.19, 6, 12), M.suit, [0, -0.185, 0]);
      add(pivot, sphere, M.absMat, [0, -0.16, 0.018], [0, 0, 0], [armR * 1.02, 0.12, armR * 1.02]);
    } else {
      add(pivot, new THREE.CapsuleGeometry(armR * 0.86, 0.19, 6, 12), M.suit, [0, -0.18, 0]);
    }
    if (c.pauldrons && !extra) {
      const pg = new THREE.Group();
      pg.position.set(side * armR * 0.42, armR * 0.5, 0);
      pg.rotation.z = -side * 0.5;
      const capR = armR * 1.95;
      add(pg, new THREE.SphereGeometry(capR, 16, 9, 0, TAU, 0, Math.PI * 0.55), M.suitAlt, [0, 0, 0], [0, 0, 0], [1, 0.82, 1.02]);
      const edgeR = capR * Math.sin(Math.PI * 0.55), edgeY = capR * 0.82 * Math.cos(Math.PI * 0.55);
      add(pg, new THREE.TorusGeometry(edgeR * 0.98, 0.021, 8, 26), M.accent, [0, edgeY, 0], [Math.PI / 2, 0, 0]);
      add(pg, new RoundedBoxGeometry(armR * 0.9, 0.035, armR * 1.05, 2, 0.012), M.trim, [0, capR * 0.64, 0.02], [0, 0, 0]);
      pivot.add(pg);
    }
    const elbow = new THREE.Group();
    elbow.position.set(0, -0.37, 0);
    elbow.rotation.x = extra ? -0.9 : -0.22;
    pivot.add(elbow);
    add(elbow, sphere, M.suit, [0, 0, 0], [0, 0, 0], [armR * 0.94, armR * 0.92, armR * 0.96]);
    add(elbow, new THREE.CapsuleGeometry(armR * 0.8, 0.2, 6, 12), M.suit, [0, -0.16, 0]);
    // forearm muscle
    add(elbow, sphere, M.absMat, [0, -0.1, 0.012], [0, 0, 0], [armR * 0.86, 0.1, armR * 0.86]);
    if (c.gauntlets) {
      add(elbow, new THREE.CylinderGeometry(armR * 0.96, armR * 1.06, 0.165, 16), M.suitAlt, [0, -0.225, 0]);
      add(elbow, new THREE.CylinderGeometry(armR * 0.99, armR * 0.99, 0.03, 16), M.accent, [0, -0.155, 0]);
      add(elbow, new RoundedBoxGeometry(armR * 0.62, 0.14, 0.035, 2, 0.012), M.trim, [0, -0.23, armR * 0.96]);
    } else {
      add(elbow, new THREE.CylinderGeometry(armR * 0.88, armR * 0.9, 0.045, 16), M.trim, [0, -0.275, 0]);
    }
    const wrist = new THREE.Group();
    wrist.position.y = -0.335;
    elbow.add(wrist);
    const pr = armR * 1.12;
    add(wrist, new RoundedBoxGeometry(pr * 1.7, pr * 1.45, pr * 1.25, 3, pr * 0.34), M.suitAlt, [0, -0.03, 0]);
    const fGeo = new THREE.CapsuleGeometry(armR * 0.2, armR * 0.52, 4, 7);
    for (let i = 0; i < 4; i++) {
      const fx = (i - 1.5) * armR * 0.4;
      add(wrist, fGeo, M.suitAlt, [fx, -0.095 - armR * 0.64, armR * 0.12], [-0.32, 0, 0]);
      add(wrist, sphere, M.accent, [fx, -0.095 - armR * 0.88, armR * 0.25], [0, 0, 0], [armR * 0.2, armR * 0.2, armR * 0.2]);
    }
    add(wrist, new THREE.CapsuleGeometry(armR * 0.23, armR * 0.36, 4, 7), M.suitAlt, [-side * armR * 0.72, -0.03, armR * 0.42], [0.35, 0, side * 0.85]);
    return { pivot, elbow, wrist, side, extra, idx };
  }

  _buildLeg(parent, side, hipX) {
    const c = this.cfg, { legR } = this.dims, M = this.mats, sphere = this._sphere;
    const pivot = new THREE.Group(); pivot.position.set(side * hipX, 0.98, 0); parent.add(pivot);
    add(pivot, new THREE.CapsuleGeometry(legR * 0.95, 0.25, 6, 14), M.suit, [0, -0.225, 0]);
    add(pivot, sphere, M.absMat, [0, -0.2, 0.032], [0, 0, 0], [legR * 0.95, 0.17, legR * 1.02]);
    const knee = new THREE.Group(); knee.position.y = -0.46; pivot.add(knee);
    add(knee, sphere, M.suit, [0, 0, 0], [0, 0, 0], [legR * 0.86, legR * 0.84, legR * 0.88]);
    add(knee, new THREE.CapsuleGeometry(legR * 0.77, 0.21, 6, 14), M.suit, [0, -0.18, 0]);
    add(knee, sphere, M.absMat, [0, -0.14, 0.03], [0, 0, 0], [legR * 0.76, 0.13, legR * 0.78]);
    if (c.kneePads) {
      add(knee, sphere, M.suitAlt, [0, 0.005, legR * 0.55], [0.15, 0, 0], [legR * 0.72, legR * 0.72, legR * 0.42]);
      add(knee, new RoundedBoxGeometry(legR * 0.7, 0.03, 0.05, 2, 0.012), M.accent, [0, 0.02, legR * 0.9]);
    }
    // boot
    add(knee, new THREE.CylinderGeometry(legR * 0.87, legR * 1.01, 0.255, 18), M.suitAlt, [0, -0.3, 0.0]);
    add(knee, new THREE.CylinderGeometry(legR * 0.95, legR * 0.9, 0.05, 18), M.accent, [0, -0.18, 0.0]);
    add(knee, new RoundedBoxGeometry(legR * 0.3, 0.15, 0.045, 2, 0.014), M.trim, [0, -0.31, legR * 0.9]);
    add(knee, new RoundedBoxGeometry(legR * 1.72, 0.13, 0.33, 3, 0.055), M.suitAlt, [0, -0.455, 0.075]);
    add(knee, new RoundedBoxGeometry(legR * 1.58, 0.105, 0.13, 2, 0.04), M.trim, [0, -0.462, 0.205]);
    add(knee, new RoundedBoxGeometry(legR * 1.86, 0.038, 0.36, 2, 0.016), M.trim, [0, -0.515, 0.075]);
    add(knee, new RoundedBoxGeometry(legR * 1.2, 0.028, 0.05, 2, 0.01), M.accent, [0, -0.4, 0.13]);
    return { pivot, knee, side };
  }

  _buildCape(parent, chestW, chestD) {
    this.capes = [];
    const c = this.cfg, type = c.cape;
    if (!type || type === 'none') return;
    const specs = {
      short: { len: 0.62, w: 1.95, jag: false, split: false },
      long: { len: 1.26, w: 2.08, jag: false, split: false },
      tattered: { len: 1.3, w: 2.18, jag: true, split: false },
      split: { len: 1.24, w: 2.25, jag: true, split: true },
      mantle: { len: 0.42, w: 2.65, jag: false, split: false },
    }[type] || { len: 1.2, w: 2.0, jag: false, split: false };
    const len = specs.len;
    const totalW = chestW * specs.w + 0.12;
    const root = new THREE.Group();
    root.position.set(0, 1.5, -chestD * 0.8);
    parent.add(root);
    let seed = 1337;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const makePlane = (offX, w, phase) => {
      const segX = 10, segY = 16;
      const geo = new THREE.PlaneGeometry(w, len, segX, segY);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i) + offX;
        let y = pos.getY(i) - len / 2; // 0..-len
        const t = -y / len;
        const nx = Math.abs(x - offX) / (w / 2);
        if (specs.jag && t > 0.93) y += (rnd() - 0.35) * 0.14;
        const z = -0.03 - 0.22 * Math.pow(t, 1.25) - 0.17 * Math.pow(nx, 1.7) * (0.32 + 0.68 * t);
        pos.setXYZ(i, x, y, z);
      }
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, this.mats.cape);
      mesh.castShadow = true;
      root.add(mesh);
      this.capes.push({ mesh, base: geo.attributes.position.array.slice(), len, phase, offX, w });
    };
    if (specs.split) {
      const w = totalW * 0.47;
      makePlane(-totalW * 0.25, w, 0.3);
      makePlane(totalW * 0.25, w, 1.4);
    } else {
      makePlane(0, totalW, 0.7);
    }
    // gold cape clasps + trim chain across shoulders
    const claspGeo = new THREE.SphereGeometry(0.055, 12, 10);
    for (const s of [-1, 1]) {
      add(parent, claspGeo, this.mats.gold, [s * chestW * 0.72, 1.535, chestD * 0.36 + 0.03], [0, 0, 0], [1.15, 1.15, 0.7]);
      add(parent, claspGeo, this.mats.accent, [s * chestW * 0.72, 1.535, chestD * 0.36 + 0.06], [0, 0, 0], [0.5, 0.5, 0.5]);
    }
    if (type === 'mantle') {
      add(parent, new THREE.TorusGeometry(chestW * 0.96, 0.075, 8, 24, Math.PI), this.mats.cape, [0, 1.5, -0.02], [Math.PI / 2, 0, 0], [1, 1.25, 1]);
    }
  }

  _buildWings(parent, chestD) {
    this.wings = null;
    const c = this.cfg, type = c.wings, M = this.mats;
    if (!type || type === 'none') return;
    const root = new THREE.Group();
    root.position.set(0, 1.44, -chestD * 0.86);
    parent.add(root);
    const parts = [];
    if (type === 'feathered') {
      for (const side of [-1, 1]) {
        const g = new THREE.Group();
        g.rotation.y = side * 0.42; g.rotation.z = side * 0.12;
        root.add(g);
        const sign = side;
        const bone = (x1, y1, x2, y2, r) => g.add(boneBetween(V(sign * x1, y1, 0), V(sign * x2, y2, 0), r, M.suitAlt));
        bone(0, 0, 0.38, 0.36, 0.045); bone(0.38, 0.36, 0.95, 0.62, 0.035); bone(0.38, 0.36, 1.12, 0.2, 0.03);
        const feathers = [];
        for (let i = 0; i < 9; i++) {
          const t = i / 8;
          const ang = -0.05 + t * 1.52; // from upper-out to down-in
          const bx = 0.42 + t * 0.55, by = 0.38 + t * 0.2;
          const len = 0.86 - t * 0.16;
          const m = add(g, new THREE.SphereGeometry(1, 10, 7), i % 3 === 0 ? M.accent : M.wingFeather, [sign * (bx + Math.cos(ang) * len * 0.48), by - Math.sin(ang) * len * 0.48, 0.0], [0, 0, sign * (ang - Math.PI * 0.5 + 0.12)], [len * 0.52, 0.088, 0.028]);
          feathers.push(m);
        }
        for (let i = 0; i < 5; i++) {
          const t = i / 4, ang = 0.25 + t * 0.85;
          add(g, new THREE.SphereGeometry(1, 8, 6), M.suitAlt, [sign * (0.26 + Math.cos(ang) * 0.26), 0.34 - Math.sin(ang) * 0.25, 0.05], [0, 0, sign * (ang - Math.PI * 0.5 + 0.08)], [0.34, 0.07, 0.03]);
        }
        parts.push({ g, baseZ: g.rotation.z, baseY: g.rotation.y, side });
      }
    } else if (type === 'bat') {
      for (const side of [-1, 1]) {
        const g = new THREE.Group();
        g.rotation.y = side * 0.38; g.rotation.z = side * 0.1;
        root.add(g);
        const inner = new THREE.Group(); inner.scale.x = side; g.add(inner);
        const pts = [[0, 0], [0.22, 0.46], [0.72, 0.78], [1.25, 0.72], [1.05, 0.42], [1.42, 0.24], [1.05, 0.12], [1.28, -0.12], [0.82, -0.08], [0.9, -0.34], [0.5, -0.2], [0.48, -0.42], [0.16, -0.16]];
        const shape = new THREE.Shape();
        pts.forEach(([x, y], i) => i ? shape.lineTo(x, y) : shape.moveTo(x, y));
        shape.closePath();
        const mem = new THREE.Mesh(new THREE.ShapeGeometry(shape), M.wingMembrane);
        mem.castShadow = true; inner.add(mem);
        const fingers = [[0.22, 0.46], [0.72, 0.78], [1.25, 0.72], [1.05, 0.42], [1.42, 0.24], [1.05, 0.12], [1.28, -0.12], [0.82, -0.08], [0.9, -0.34], [0.48, -0.42]];
        for (const [x, y] of fingers) inner.add(boneBetween(V(0, 0, 0.005), V(x, y, 0.005), 0.02, M.trim));
        const edge = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.02, 6, 12, Math.PI * 0.8), M.accent);
        edge.position.set(0.2, 0.24, 0.01); edge.rotation.z = 0.5; inner.add(edge);
        parts.push({ g, baseZ: g.rotation.z, baseY: g.rotation.y, side });
      }
    } else if (type === 'energy') {
      for (const side of [-1, 1]) {
        const g = new THREE.Group(); g.rotation.y = side * 0.35; g.rotation.z = side * 0.12; root.add(g);
        for (let i = 0; i < 4; i++) {
          const ang = 0.08 + i * 0.36;
          const len = 1.25 - i * 0.18;
          const geo = new THREE.ConeGeometry(0.085, len, 4, 1, false);
          geo.translate(0, len / 2, 0);
          const m = add(g, geo, M.wingGlow, [side * 0.12, 0.06, 0], [0, 0, -side * (Math.PI * 0.5 - ang)], [1, 1, 0.24]);
          m.renderOrder = 3;
        }
        const arc = add(g, new THREE.TorusGeometry(0.38, 0.015, 6, 22, Math.PI * 0.82), M.wingGlow, [side * 0.2, 0.08, 0], [0, 0, side * 0.2]);
        arc.renderOrder = 3;
        parts.push({ g, baseZ: g.rotation.z, baseY: g.rotation.y, side });
      }
    } else if (type === 'insect') {
      for (const side of [-1, 1]) {
        for (let i = 0; i < 2; i++) {
          const g = new THREE.Group();
          g.position.set(side * (0.08 + i * 0.12), 0.06 - i * 0.08, -0.02 - i * 0.04);
          g.rotation.y = side * (0.38 + i * 0.12);
          g.rotation.z = side * (0.38 + i * 0.24);
          root.add(g);
          add(g, new THREE.SphereGeometry(1, 12, 8), M.wingGlass, [side * 0.62, 0.1, 0], [0, 0, 0], [0.62, 0.26 - i * 0.04, 0.012]);
          add(g, new THREE.CapsuleGeometry(0.013, 1.18, 4, 6), M.accent, [side * 0.62, 0.1, 0.002], [0, 0, Math.PI / 2 - side * 0.15], [1, 1, 1]);
          add(g, new THREE.CapsuleGeometry(0.009, 0.5, 4, 6), M.accent, [side * 0.72, 0.17, 0.002], [0, 0, side * 0.7]);
          parts.push({ g, baseZ: g.rotation.z, baseY: g.rotation.y, side, insect: true });
        }
      }
    }
    this.wings = { root, type, parts };
  }

  _buildTail(parent, chestD) {
    this.tailSegs = [];
    this.tailType = this.cfg.tail;
    const type = this.cfg.tail;
    if (!type || type === 'none') return;
    const M = this.mats;
    const isScorp = type === 'scorpion';
    const n = isScorp ? 8 : 6;
    const parentRoot = new THREE.Group();
    parentRoot.position.set(0, 0.98, -chestD * 0.72);
    parent.add(parentRoot);
    let cur = parentRoot;
    const segLen = type === 'demon' ? 0.16 : 0.145;
    for (let i = 0; i < n; i++) {
      const g = new THREE.Group();
      const t = i / (n - 1);
      if (i === 0) g.rotation.x = isScorp ? -0.5 : -0.62;
      else g.position.z = -segLen + 0.01;
      if (i > 0) g.rotation.x = isScorp ? 0.24 : (type === 'reptilian' ? 0.05 : -0.02);
      const r = (type === 'reptilian' ? 0.1 : 0.065) * (1 - t * 0.62) + 0.02;
      const mat = type === 'reptilian' ? M.suitAlt : (type === 'demon' ? new THREE.MeshStandardMaterial({ color: '#8b1626', roughness: 0.5, metalness: 0.3, emissive: '#ff2a2a', emissiveIntensity: 0.15 }) : M.suitAlt);
      add(g, new THREE.SphereGeometry(1, 12, 9), mat, [0, 0, -segLen * 0.5], [0, 0, 0], [r, r * 0.95, segLen * 0.68]);
      if (type === 'reptilian' && i > 0) {
        const spike = new THREE.ConeGeometry(r * 0.36, r * 2.0, 5);
        add(g, spike, M.accent, [0, r * 1.0, -segLen * 0.5], [-0.15, 0, 0]);
      }
      if (isScorp && i > 1) add(g, new THREE.SphereGeometry(r * 0.55, 8, 6), M.trim, [0, r * 0.95, -segLen * 0.5]);
      cur.add(g);
      cur = g;
      this.tailSegs.push({ g, baseX: g.rotation.x, baseY: 0, i });
    }
    // tip
    const tip = new THREE.Group(); tip.position.z = -segLen; cur.add(tip);
    if (isScorp) {
      add(tip, new THREE.ConeGeometry(0.06, 0.3, 8), M.trim, [0, 0, -0.13], [-Math.PI / 2, 0, 0]);
      add(tip, new THREE.SphereGeometry(0.07, 10, 8), M.accent, [0, 0, 0]);
    } else if (type === 'demon') {
      const sp = add(tip, new THREE.ConeGeometry(0.12, 0.26, 4), M.suitAlt, [0, 0.02, -0.15], [-Math.PI / 2, 0, Math.PI / 4], [1, 1, 0.35]);
      sp.material = new THREE.MeshStandardMaterial({ color: '#a01628', roughness: 0.4, metalness: 0.5, emissive: '#ff2a2a', emissiveIntensity: 0.3 });
    } else {
      add(tip, new THREE.ConeGeometry(0.055, 0.3, 7), M.suitAlt, [0, 0, -0.14], [-Math.PI / 2, 0, 0]);
    }
  }

  _buildMutationBits(parent, chestW, chestD, waistW) {
    const c = this.cfg, M = this.mats, sphere = this._sphere;
    this.mutantParts = [];
    if (c.mutation === 'crystal') {
      const shard = new THREE.ConeGeometry(0.07, 0.34, 5);
      const posList = [
        [-chestW * 1.05, 1.56, -0.02, 0.35, 0, 0.45], [chestW * 1.05, 1.56, -0.02, 0.35, 0, -0.45],
        [0, 1.57, -chestD * 0.8, -0.5, 0, 0], [-0.2, 1.24, -chestD * 0.86, -0.6, 0, 0.25], [0.2, 1.2, -chestD * 0.86, -0.6, 0, -0.25],
      ];
      for (const [x, y, z, rx, ry, rz] of posList) add(parent, shard, M.crystal, [x, y, z], [rx, ry, rz], [1, 1, 1]);
    } else if (c.mutation === 'plant') {
      for (const s of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
          const leaf = add(parent, new THREE.SphereGeometry(1, 8, 6), M.leaf, [s * (chestW * 0.82 + i * 0.05), 1.52 + i * 0.035, -0.06 - i * 0.02], [0.4 + i * 0.2, s * 0.5, s * (0.6 + i * 0.25)], [0.14, 0.055, 0.26]);
          leaf.scale.z = 0.08; leaf.scale.x = 0.22;
        }
      }
      add(parent, new THREE.TorusGeometry(waistW * 1.12, 0.022, 6, 24), M.leaf, [0, 1.25, 0], [Math.PI / 2 - 0.25, 0.3, 0.2]);
      for (let i = 0; i < 3; i++) add(parent, new THREE.SphereGeometry(1, 8, 6), M.leaf, [0.13 * Math.cos(i * 2.1), 1.3 + i * 0.07, chestD * 0.9], [0.4, 0, 0.5 - i * 0.4], [0.06, 0.09, 0.03]);
    } else if (c.mutation === 'cosmic') {
      const N = 46, pos = new Float32Array(N * 3), colors = new Float32Array(N * 3);
      const col = new THREE.Color(c.accent), hot = new THREE.Color('#ffffff');
      for (let i = 0; i < N; i++) {
        colors[i * 3] = col.r + (hot.r - col.r) * Math.random(); colors[i * 3 + 1] = col.g + (hot.g - col.g) * Math.random(); colors[i * 3 + 2] = col.b + (hot.b - col.b) * Math.random();
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      const mat = new THREE.PointsMaterial({ size: 0.065, map: softCircleTexture(), vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending });
      const pts = new THREE.Points(g, mat); pts.frustumCulled = false; parent.add(pts);
      this.mutantParts.push({ type: 'stars', pts, N, seeds: Array.from({ length: N }, () => ({ r: 0.22 + Math.random() * 0.35, a: Math.random() * TAU, y: 0.25 + Math.random() * 1.65, s: 0.25 + Math.random() * 0.7 })) });
    } else if (c.mutation === 'robotic') {
      for (const s of [-1, 1]) {
        add(parent, new RoundedBoxGeometry(0.04, 0.25, 0.05, 2, 0.012), M.accent, [s * chestW * 0.9, 1.26, chestD * 0.36], [0, s * 0.6, 0]);
        add(parent, new RoundedBoxGeometry(0.035, 0.14, 0.035, 2, 0.01), M.trim, [s * 0.085, 1.52, chestD * 0.44], [0, 0, s * 0.2]);
      }
      for (const s of [-1, 1]) add(parent, new THREE.CylinderGeometry(0.035, 0.045, 0.05, 10), M.glow, [s * chestW * 0.78, 1.34, chestD * 0.84], [Math.PI / 2, 0, 0]);
    } else if (c.mutation === 'slime') {
      for (let i = 0; i < 7; i++) {
        const a = i * 1.7, r = 0.04 + (i % 3) * 0.025;
        add(parent, sphere, M.crystal, [Math.cos(a) * (chestW + 0.12), 0.5 + (i * 0.37) % 1.2, -0.1 + Math.sin(a) * 0.2], [0, 0, 0], [r, r, r]);
      }
    }
  }

  _buildHead(parent, chestW, chestD) {
    const c = this.cfg, M = this.mats, S = this._sphere;
    const head = new THREE.Group();
    head.position.set(0, 1.70, 0);
    parent.add(head);
    this.head = head;
    const hg = new THREE.Group();
    hg.scale.setScalar(c.headScale || 1);
    head.add(hg);
    this.headInner = hg;

    // neck
    add(parent, new THREE.CylinderGeometry(0.075, 0.092, 0.16, 16), M.skinMat, [0, 1.585, -0.008]);
    const mask = c.mask;
    const alien = mask === 'alien';
    const faceMat = mask === 'skull'
      ? new THREE.MeshStandardMaterial({ color: '#e9e3d6', roughness: 0.55, metalness: 0.05 })
      : M.skinMat;
    const sx = alien ? 1.14 : 1;
    const sy = alien ? 1.12 : 1;
    add(hg, S, faceMat, [0, 0.045, 0.004], [0, 0, 0], [0.148 * sx, 0.172 * sy, alien ? 0.15 : 0.158]);
    add(hg, new RoundedBoxGeometry(0.19 * sx, 0.12, 0.16, 3, 0.05), faceMat, [0, -0.05, 0.028], [0.06, 0, 0], [1, 0.62 + 0.4 * c.jaw, 1]);
    // ears
    if (mask !== 'helmet') for (const s of [-1, 1]) add(hg, S, faceMat, [s * 0.148 * sx, 0.015, -0.006], [0, s * 0.2, 0], [0.028, 0.05, 0.036]);

    if (mask !== 'helmet' && mask !== 'skull' && !(c.mutation === 'robotic' && mask === 'none')) {
      // nose
      add(hg, new RoundedBoxGeometry(alien ? 0.022 : 0.036, alien ? 0.04 : 0.068, alien ? 0.03 : 0.048, 2, 0.014), faceMat, [0, -0.014, alien ? 0.152 : 0.16], [0.16, 0, 0]);
      if (!alien) for (const s of [-1, 1]) add(hg, S, M.dark, [s * 0.012, -0.043, 0.176], [0, 0, 0], [0.007, 0.004, 0.005]);
    }
    if (mask !== 'skull') add(hg, new RoundedBoxGeometry(alien ? 0.045 : 0.066, 0.012, 0.014, 2, 0.005), M.lip, [0, -0.083, alien ? 0.148 : 0.156], [0.1, 0, 0]);

    const lens = (y = 0.064, z = 0.16, w = 0.04, h = 0.02) => {
      for (const s of [-1, 1]) add(hg, S, M.eye, [s * 0.062, y, z], [0, 0, s * -0.14], [w, h, 0.012]);
    };

    if (mask === 'none' || mask === 'crown') {
      if (c.mutation === 'robotic') {
        add(hg, new RoundedBoxGeometry(0.25, 0.05, 0.04, 3, 0.02), M.trim, [0, 0.055, 0.135]);
        add(hg, new RoundedBoxGeometry(0.17, 0.016, 0.016, 2, 0.006), M.eye, [0, 0.058, 0.162]);
      } else {
        for (const s of [-1, 1]) {
          add(hg, S, M.white, [s * 0.06, 0.062, 0.134], [0, s * 0.2, 0], [0.039, 0.024, 0.021]);
          add(hg, S, M.eye, [s * 0.061, 0.062, 0.15], [0, s * 0.1, 0], [0.017, 0.018, 0.013]);
          add(hg, S, M.dark, [s * 0.061, 0.062, 0.160], [0, 0, 0], [0.008, 0.011, 0.006]);
          add(hg, new RoundedBoxGeometry(0.08, 0.019, 0.022, 2, 0.008), c.hair === 'bald' ? M.trim : M.hair, [s * 0.062, 0.104 - 0.01 * c.brow, 0.146], [0.1, 0, s * -0.14]);
        }
      }
    } else if (mask === 'domino') {
      for (const s of [-1, 1]) {
        add(hg, new RoundedBoxGeometry(0.112, 0.078, 0.04, 3, 0.03), M.mask, [s * 0.064, 0.056, 0.141], [0, s * 0.24, s * 0.09]);
        add(hg, new THREE.ConeGeometry(0.026, 0.14, 4), M.mask, [s * 0.085, 0.06, -0.158], [-0.45, 0, s * 0.5], [1, 0.35, 1]);
      }
      add(hg, new RoundedBoxGeometry(0.046, 0.034, 0.035, 2, 0.014), M.mask, [0, 0.052, 0.155]);
      lens(0.06, 0.164, 0.033, 0.019);
    } else if (mask === 'cowl') {
      add(hg, new THREE.SphereGeometry(0.171, 24, 14, 0, TAU, 0, Math.PI * 0.58), M.mask, [0, 0.05, 0.0], [-0.12, 0, 0], [0.97, 1.06, 1.02]);
      for (const s of [-1, 1]) {
        add(hg, new RoundedBoxGeometry(0.042, 0.125, 0.1, 2, 0.024), M.mask, [s * 0.142, -0.025, 0.035], [0, 0, s * 0.12]);
        add(hg, new RoundedBoxGeometry(0.09, 0.02, 0.03, 2, 0.008), M.accent, [s * 0.068, 0.108, 0.147], [0.28, s * 0.25, s * -0.16]);
      }
      add(hg, new RoundedBoxGeometry(0.05, 0.032, 0.03, 2, 0.012), M.mask, [0, 0.105, 0.163], [0.3, 0, 0]);
      lens(0.06, 0.162, 0.035, 0.019);
    } else if (mask === 'helmet') {
      add(hg, S, M.maskMetal, [0, 0.05, 0], [0, 0, 0], [0.178, 0.188, 0.18]);
      add(hg, new RoundedBoxGeometry(0.24, 0.078, 0.065, 3, 0.03), M.trim, [0, 0.056, 0.148]);
      add(hg, new RoundedBoxGeometry(0.09, 0.022, 0.018, 2, 0.008), M.eye, [-0.058, 0.058, 0.185], [0, 0, 0.1]);
      add(hg, new RoundedBoxGeometry(0.09, 0.022, 0.018, 2, 0.008), M.eye, [0.058, 0.058, 0.185], [0, 0, -0.1]);
      add(hg, new RoundedBoxGeometry(0.204, 0.1, 0.11, 3, 0.04), M.maskMetal, [0, -0.065, 0.105], [0.08, 0, 0]);
      for (const s of [-1, 1]) {
        add(hg, new RoundedBoxGeometry(0.055, 0.018, 0.024, 2, 0.007), M.dark, [s * 0.06, -0.06, 0.166]);
        add(hg, new THREE.CylinderGeometry(0.055, 0.055, 0.035, 16), M.suitAlt, [s * 0.175, 0.048, 0], [0, 0, Math.PI / 2]);
        add(hg, new THREE.CylinderGeometry(0.033, 0.033, 0.04, 14), M.accent, [s * 0.182, 0.048, 0], [0, 0, Math.PI / 2]);
      }
      add(hg, new RoundedBoxGeometry(0.06, 0.05, 0.25, 3, 0.022), M.suitAlt, [0, 0.225, -0.015], [0.06, 0, 0]);
      add(hg, new RoundedBoxGeometry(0.034, 0.06, 0.07, 2, 0.014), M.accent, [0, 0.245, 0.07], [0.25, 0, 0]);
    } else if (mask === 'skull') {
      for (const s of [-1, 1]) {
        add(hg, S, M.dark, [s * 0.062, 0.06, 0.141], [0, s * 0.18, s * -0.12], [0.043, 0.033, 0.022]);
        add(hg, S, M.eye, [s * 0.06, 0.06, 0.159], [0, 0, 0], [0.012, 0.012, 0.008]);
      }
      add(hg, new THREE.OctahedronGeometry(0.03, 0), M.dark, [0, -0.02, 0.157], [0, 0, 0], [0.7, 1.0, 0.45]);
      for (const x of [-0.034, -0.011, 0.012, 0.035]) add(hg, new RoundedBoxGeometry(0.012, 0.04, 0.012, 1, 0.003), M.dark, [x, -0.081, 0.163], [0.1, 0, 0]);
      add(hg, new RoundedBoxGeometry(0.11, 0.012, 0.014, 1, 0.004), M.dark, [0, -0.059, 0.163]);
    } else if (mask === 'alien') {
      for (const s of [-1, 1]) {
        add(hg, S, M.dark, [s * 0.077, 0.06, 0.128], [0, s * 0.28, s * -0.38], [0.062, 0.038, 0.02]);
        add(hg, S, M.eye, [s * 0.089, 0.052, 0.146], [0, 0, 0], [0.014, 0.014, 0.01]);
        add(hg, new RoundedBoxGeometry(0.09, 0.014, 0.02, 2, 0.005), M.mask, [s * 0.078, 0.107, 0.14], [0.12, s * 0.2, s * -0.3]);
      }
    }

    // circlet mask
    if (mask === 'crown') {
      add(hg, new THREE.TorusGeometry(0.148, 0.014, 8, 30), M.gold, [0, 0.112, 0.002], [Math.PI / 2 - 0.12, 0, 0], [1, 1, 1.0]);
      for (let i = -2; i <= 2; i++) {
        const a = i * 0.48;
        const px = Math.sin(a) * 0.153, pz = Math.cos(a) * 0.153 + 0.003;
        add(hg, new THREE.ConeGeometry(0.024, 0.07 + (2 - Math.abs(i)) * 0.018, 5), M.gold, [px, 0.157 + (2 - Math.abs(i)) * 0.012, pz], [0.16, 0, -a * 0.6]);
      }
      add(hg, new THREE.OctahedronGeometry(0.032, 0), M.eye, [0, 0.116, 0.163], [0, 0, 0], [0.8, 1.1, 0.5]);
    }

    this._buildHairAndHorns(hg, mask, faceMat);
  }

  _buildHairAndHorns(hg, mask, faceMat) {
    const c = this.cfg, M = this.mats, S = this._sphere;
    const style = c.hair;
    this.flameHair = [];
    const hiddenByMask = mask === 'cowl' || mask === 'helmet' || mask === 'skull';
    if (!hiddenByMask && style && style !== 'bald') {
      const capGeo = new THREE.SphereGeometry(0.172, 22, 12, 0, TAU, 0, Math.PI * 0.5);
      const cap = add(hg, capGeo, M.hair, [0, 0.058, -0.012], [-0.2, 0, 0], [0.955, 1.02, 1.0]);
      if (style === 'buzz') { cap.scale.set(0.94, 0.99, 0.97); add(hg, new RoundedBoxGeometry(0.035, 0.085, 0.07, 2, 0.014), M.hair, [0.128, 0.03, 0.03], [0, 0, -0.12]); add(hg, new RoundedBoxGeometry(0.035, 0.085, 0.07, 2, 0.014), M.hair, [-0.128, 0.03, 0.03], [0, 0, 0.12]); }
      else if (style === 'short') {
        add(hg, S, M.hair, [0.02, 0.165, 0.07], [0.35, 0, -0.2], [0.115, 0.052, 0.085]);
        for (const s of [-1, 1]) add(hg, new RoundedBoxGeometry(0.034, 0.085, 0.07, 2, 0.014), M.hair, [s * 0.133, 0.03, 0.028], [0, 0, s * 0.1]);
      } else if (style === 'swept') {
        add(hg, S, M.hair, [0.012, 0.178, 0.058], [0.35, 0, -0.3], [0.125, 0.062, 0.105]);
        add(hg, S, M.hair, [0.06, 0.158, 0.092], [0.45, 0, -0.55], [0.085, 0.05, 0.07]);
        add(hg, S, M.hair, [-0.055, 0.158, 0.06], [0.25, 0, 0.35], [0.1, 0.05, 0.09]);
        for (const s of [-1, 1]) add(hg, new RoundedBoxGeometry(0.034, 0.09, 0.07, 2, 0.014), M.hair, [s * 0.133, 0.028, 0.025], [0, 0, s * 0.1]);
      } else if (style === 'spiky') {
        const spikes = [[0, 0.19, 0.02, -0.1, 0, 0, 0.15], [0.07, 0.17, 0.01, -0.15, 0, -0.45, 0.13], [-0.07, 0.17, 0.01, -0.15, 0, 0.45, 0.13], [0.045, 0.17, 0.09, 0.55, 0, -0.25, 0.11], [-0.045, 0.17, 0.09, 0.55, 0, 0.25, 0.11], [0.11, 0.11, -0.08, -0.65, 0, -0.6, 0.1], [-0.11, 0.11, -0.08, -0.65, 0, 0.6, 0.1], [0, 0.12, -0.14, -0.85, 0, 0, 0.11]];
        for (const [x, y, z, rx, ry, rz, h] of spikes) add(hg, new THREE.ConeGeometry(0.048, h, 6), M.hair, [x, y, z], [rx, ry, rz]);
      } else if (style === 'long') {
        add(hg, new THREE.CapsuleGeometry(0.11, 0.34, 6, 12), M.hair, [0, -0.09, -0.1], [0.08, 0, 0], [1.15, 1, 0.55]);
        for (const s of [-1, 1]) add(hg, new THREE.CapsuleGeometry(0.037, 0.24, 5, 8), M.hair, [s * 0.132, -0.045, 0.028], [0.05, 0, s * 0.06]);
        add(hg, S, M.hair, [0, 0.14, 0.075], [-0.1, 0, 0], [0.13, 0.07, 0.07]);
      } else if (style === 'mohawk') {
        for (let i = 0; i < 7; i++) {
          const t = i / 6;
          const z = 0.13 - t * 0.28, y = 0.185 + Math.sin(t * Math.PI) * 0.05;
          add(hg, new THREE.ConeGeometry(0.042 - t * 0.012, 0.13 + Math.sin(t * Math.PI) * 0.08, 5), M.hair, [0, y, z], [-0.25 - t * 0.55, 0, 0], [0.55, 1, 1]);
        }
      } else if (style === 'topknot') {
        add(hg, S, M.hair, [0, 0.205, -0.035], [0, 0, 0], [0.075, 0.07, 0.075]);
        add(hg, new THREE.CylinderGeometry(0.048, 0.052, 0.032, 14), M.accent, [0, 0.168, -0.032], [0.2, 0, 0]);
      } else if (style === 'afro') {
        add(hg, S, M.hair, [0, 0.115, -0.022], [0, 0, 0], [0.225, 0.205, 0.215]);
        for (const s of [-1, 1]) add(hg, S, M.hair, [s * 0.155, 0.02, -0.02], [0, 0, 0], [0.06, 0.095, 0.085]);
      } else if (style === 'ponytail') {
        add(hg, S, M.hair, [0, 0.12, -0.175], [0, 0, 0], [0.07, 0.07, 0.07]);
        add(hg, new THREE.CapsuleGeometry(0.068, 0.3, 6, 10), M.hair, [0, -0.055, -0.23], [0.42, 0, 0], [1, 1, 0.9]);
        add(hg, S, M.hair, [0, -0.215, -0.29], [0, 0, 0], [0.055, 0.085, 0.055]);
        add(hg, new THREE.CylinderGeometry(0.056, 0.06, 0.032, 14), M.accent, [0, 0.112, -0.186], [0.7, 0, 0]);
      } else if (style === 'flame') {
        const flames = [[0, 0.235, 0.0, 0.16, 0.7], [0.06, 0.205, 0.04, 0.12, 0.25], [-0.06, 0.205, 0.04, 0.12, 0.25], [0.105, 0.17, -0.02, 0.1, 0.0], [-0.105, 0.17, -0.02, 0.1, 0.0], [0, 0.19, -0.09, 0.13, -0.5]];
        for (const [x, y, z, h, tilt] of flames) {
          const m = add(hg, new THREE.ConeGeometry(0.055, h * 1.6, 7), M.hair, [x, y, z], [tilt, 0, x * -3.2]);
          this.flameHair.push(m);
        }
        add(hg, S, M.hair, [0, 0.18, 0.06], [0.3, 0, 0], [0.12, 0.055, 0.08]);
      }
    }

    // facial hair
    const fh = c.facialHair;
    if (!hiddenByMask && fh && fh !== 'none') {
      if (fh === 'beard') {
        add(hg, new RoundedBoxGeometry(0.205, 0.12, 0.17, 3, 0.055), M.hair, [0, -0.105, 0.04], [0.12, 0, 0]);
        for (const s of [-1, 1]) add(hg, new RoundedBoxGeometry(0.035, 0.12, 0.075, 2, 0.014), M.hair, [s * 0.135, -0.025, 0.03], [0, 0, s * 0.08]);
      } else if (fh === 'goatee') {
        add(hg, new RoundedBoxGeometry(0.075, 0.075, 0.05, 2, 0.024), M.hair, [0, -0.128, 0.132], [0.22, 0, 0]);
        add(hg, new RoundedBoxGeometry(0.1, 0.022, 0.03, 2, 0.01), M.hair, [0, -0.058, 0.16], [0.1, 0, 0]);
      } else if (fh === 'mustache') {
        for (const s of [-1, 1]) add(hg, new RoundedBoxGeometry(0.056, 0.024, 0.028, 2, 0.011), M.hair, [s * 0.031, -0.057, 0.162], [0.1, 0, s * 0.16]);
      } else if (fh === 'stubble') {
        const stub = new THREE.MeshStandardMaterial({ color: c.hairColor, roughness: 0.7, metalness: 0.05, transparent: true, opacity: 0.38, depthWrite: false });
        add(hg, S, stub, [0, -0.05, 0.022], [0, 0, 0], [0.148 * (alien ? 1.15 : 1), 0.13, 0.152]);
      }
    }

    // horns
    const horn = c.horns;
    if (horn === 'demon') {
      for (const s of [-1, 1]) {
        add(hg, new THREE.ConeGeometry(0.047, 0.19, 8), M.trim, [s * 0.095, 0.225, 0.005], [-0.22, 0, -s * 0.6]);
        add(hg, new THREE.ConeGeometry(0.03, 0.16, 8), M.trim, [s * 0.17, 0.32, -0.035], [-0.4, 0, -s * 0.12]);
      }
    } else if (horn === 'antlers') {
      for (const s of [-1, 1]) {
        hg.add(boneBetween(V(s * 0.075, 0.155, 0.0), V(s * 0.135, 0.3, -0.02), 0.02, M.bone));
        hg.add(boneBetween(V(s * 0.135, 0.3, -0.02), V(s * 0.125, 0.42, 0.01), 0.014, M.bone));
        hg.add(boneBetween(V(s * 0.115, 0.255, -0.015), V(s * 0.23, 0.355, 0.025), 0.014, M.bone));
        hg.add(boneBetween(V(s * 0.13, 0.335, -0.01), V(s * 0.07, 0.45, 0.06), 0.012, M.bone));
      }
    } else if (horn === 'crown') {
      add(hg, new THREE.TorusGeometry(0.152, 0.018, 8, 28), M.gold, [0, 0.155, -0.005], [Math.PI / 2 - 0.08, 0, 0]);
      for (let i = 0; i < 6; i++) {
        const a = i / 6 * TAU;
        if (Math.sin(a) < -0.35) continue;
        add(hg, new THREE.ConeGeometry(0.028, 0.11, 5), M.gold, [Math.sin(a) * 0.152, 0.215, Math.cos(a) * 0.152 - 0.005], [Math.cos(a) * 0.12, 0, -Math.sin(a) * 0.12]);
      }
    } else if (horn === 'unicorn') {
      add(hg, new THREE.ConeGeometry(0.042, 0.3, 9), M.crystal, [0, 0.24, 0.095], [-0.52, 0, 0]);
      add(hg, new THREE.TorusGeometry(0.048, 0.012, 6, 14), M.gold, [0, 0.185, 0.07], [1.05, 0, 0]);
    }
    // antenna
    if (c.antenna) {
      for (const s of [-1, 1]) {
        hg.add(boneBetween(V(s * 0.075, 0.18, -0.015), V(s * 0.135, 0.36, -0.03), 0.011, M.trim));
        add(hg, S, M.eye, [s * 0.135, 0.365, -0.03], [0, 0, 0], [0.025, 0.025, 0.025]);
      }
    }
    // halo
    if (c.halo) {
      const halo = add(hg, new THREE.TorusGeometry(0.185, 0.017, 8, 36), M.gold, [0, 0.47, -0.01], [Math.PI / 2, 0, 0]);
      halo.material = new THREE.MeshStandardMaterial({ color: c.auraColor || c.accent, emissive: c.auraColor || c.accent, emissiveIntensity: 1.6, roughness: 0.25, metalness: 0.6 });
      this.halo = halo;
    }
  }

  _buildAura(content) {
    this.aura = null;
    this.auraSprite = null;
    const c = this.cfg;
    if (!c.aura || c.aura === 'none' || c.auraIntensity <= 0.01) return;
    const N = 96;
    const pos = new Float32Array(N * 3), colors = new Float32Array(N * 3);
    const seeds = [];
    for (let i = 0; i < N; i++) {
      const a = Math.random() * TAU;
      seeds.push({ a, r: 0.3 + Math.random() * 0.33, y: 0.12 + Math.random() * 1.95, vy: 0.28 + Math.random() * 0.6, s: 0.35 + Math.random() * 1.1, phase: Math.random() * TAU, tw: 0.5 + Math.random() * 1.8 });
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.115, map: softCircleTexture(), vertexColors: true, transparent: true,
      opacity: Math.min(1, 0.62 + 0.3 * c.auraIntensity), depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
    });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    content.add(pts);
    this.aura = { pts, geo, mat, seeds, N, type: c.aura };
    // soft body halo
    const sm = new THREE.SpriteMaterial({ map: softCircleTexture(), color: new THREE.Color(c.auraColor), transparent: true, opacity: 0.14 + 0.14 * Math.min(1.2, c.auraIntensity), depthWrite: false, blending: THREE.AdditiveBlending });
    const sp = new THREE.Sprite(sm);
    sp.position.set(0, 1.05, -0.18);
    sp.scale.set(2.1, 2.5, 1);
    content.add(sp);
    this.auraSprite = sp;
  }

  _applyLookTargets() { /* reserved for future pose targets */ }

  triggerCast() { this._cast = 1; }

  update(dt, time, state = {}) {
    const t = time ?? this._time;
    this._time = t;
    if (!this.model) return;
    const mode = state.mode || 'idle';
    const speed = state.speed || 0;
    const c = this.cfg;
    this._cast = Math.max(0, this._cast - dt * 2.9);
    const cast = Math.min(1, this._cast * 2.4);
    this._lookYaw += ((state.lookYaw || 0) - this._lookYaw) * Math.min(1, dt * 6);

    const A = this.armL, B = this.armR, LL = this.legL, LR = this.legR;
    // base pose resets
    A.pivot.rotation.set(0, 0, -0.14); B.pivot.rotation.set(0, 0, 0.14);
    A.elbow.rotation.set(-0.22, 0, 0); B.elbow.rotation.set(-0.22, 0, 0);
    A.wrist.rotation.set(0, 0, 0); B.wrist.rotation.set(0, 0, 0);
    LL.pivot.rotation.set(0, 0, 0); LR.pivot.rotation.set(0, 0, 0);
    LL.knee.rotation.set(0.06, 0, 0); LR.knee.rotation.set(0.06, 0, 0);
    this.tilt.rotation.set(0, 0, 0);
    this.content.position.y = -0.98;
    this.content.rotation.y = 0;
    this.head.rotation.set(0, 0, 0);

    const breath = Math.sin(t * 1.7);
    if (mode === 'fly') {
      const moving = speed > 2.2;
      this.tilt.rotation.x = moving ? 0.52 : 0.18 + Math.sin(t * 1.4) * 0.03;
      this.tilt.rotation.z = Math.sin(t * 1.1) * 0.03;
      A.pivot.rotation.set(0.5, 0, -0.36); B.pivot.rotation.set(0.5, 0, 0.36);
      A.elbow.rotation.x = -0.3; B.elbow.rotation.x = -0.3;
      LL.pivot.rotation.x = 0.12; LR.pivot.rotation.x = -0.12;
      LL.knee.rotation.x = 0.36; LR.knee.rotation.x = 0.2;
      LL.pivot.rotation.z = -0.05; LR.pivot.rotation.z = 0.05;
      this.content.position.y = -0.98 + Math.sin(t * 2.4) * 0.035;
      this.head.rotation.x = -0.28;
    } else if (mode === 'run') {
      const sp = Math.min(1.45, speed / 7.2);
      this._walkPhase += dt * (5.5 + speed * 0.95);
      const ph = this._walkPhase, amp = 0.68 * sp;
      LL.pivot.rotation.x = -Math.sin(ph) * amp;
      LR.pivot.rotation.x = Math.sin(ph) * amp;
      LL.knee.rotation.x = 0.08 + Math.max(0, Math.sin(ph - 0.75)) * 1.0 * sp;
      LR.knee.rotation.x = 0.08 + Math.max(0, -Math.sin(ph - 0.75)) * 1.0 * sp;
      A.pivot.rotation.x = Math.sin(ph) * amp * 0.82; B.pivot.rotation.x = -Math.sin(ph) * amp * 0.82;
      A.pivot.rotation.z = -0.17; B.pivot.rotation.z = 0.17;
      A.elbow.rotation.x = -0.7 - 0.4 * sp; B.elbow.rotation.x = -0.7 - 0.4 * sp;
      this.tilt.rotation.x = 0.13 * sp;
      this.tilt.rotation.z = Math.sin(ph) * 0.02 * sp;
      this.content.position.y = -0.98 + Math.abs(Math.sin(ph)) * 0.045 * sp;
      this.head.rotation.x = -0.06 * sp;
      this.head.rotation.y = Math.sin(ph) * 0.03;
    } else if (mode === 'swim') {
      const ph = t * 5.2;
      this.tilt.rotation.x = 0.7;
      A.pivot.rotation.x = Math.sin(ph) * 0.9 - 0.3; B.pivot.rotation.x = -Math.sin(ph) * 0.9 - 0.3;
      A.pivot.rotation.z = -0.3; B.pivot.rotation.z = 0.3;
      A.elbow.rotation.x = -0.5 + Math.sin(ph + 0.6) * 0.3; B.elbow.rotation.x = -0.5 - Math.sin(ph + 0.6) * 0.3;
      LL.pivot.rotation.x = Math.sin(ph * 1.3) * 0.38; LR.pivot.rotation.x = -Math.sin(ph * 1.3) * 0.38;
      LL.knee.rotation.x = 0.25; LR.knee.rotation.x = 0.25;
      this.head.rotation.x = -0.42;
    } else if (mode === 'title') {
      // power stance on the rooftop
      const sway = Math.sin(t * 0.9);
      LL.pivot.rotation.z = -0.075; LR.pivot.rotation.z = 0.075;
      LL.pivot.rotation.x = -0.05; LR.pivot.rotation.x = 0.05;
      A.pivot.rotation.x = -0.06 + breath * 0.02; B.pivot.rotation.x = -0.06 + breath * 0.02;
      A.pivot.rotation.z = -0.27 - sway * 0.015; B.pivot.rotation.z = 0.27 + sway * 0.015;
      A.elbow.rotation.x = -0.38; B.elbow.rotation.x = -0.38;
      A.wrist.rotation.x = -0.15; B.wrist.rotation.x = -0.15;
      this.tilt.rotation.x = -0.035;
      this.content.position.y = -0.98 + breath * 0.008;
      this.head.rotation.y = Math.sin(t * 0.35) * 0.12 - 0.08;
      this.head.rotation.x = -0.025;
    } else {
      // idle
      LL.pivot.rotation.z = -0.045; LR.pivot.rotation.z = 0.045;
      A.pivot.rotation.z = -0.15 - breath * 0.012; B.pivot.rotation.z = 0.15 + breath * 0.012;
      A.pivot.rotation.x = -0.03 + breath * 0.02; B.pivot.rotation.x = -0.03 + breath * 0.02;
      A.elbow.rotation.x = -0.24 - breath * 0.025; B.elbow.rotation.x = -0.24 - breath * 0.025;
      this.content.position.y = -0.98 + breath * 0.007;
      this.head.rotation.y = Math.sin(t * 0.5) * 0.06 + this._lookYaw * 0.5;
      this.head.rotation.x = Math.sin(t * 0.42) * 0.018;
    }

    // casting arm overrides the right arm
    if (cast > 0.01) {
      const cv = cast * cast * (3 - 2 * cast);
      B.pivot.rotation.x = THREE.MathUtils.lerp(B.pivot.rotation.x, -1.38, cv);
      B.pivot.rotation.z = THREE.MathUtils.lerp(B.pivot.rotation.z, 0.1, cv);
      B.elbow.rotation.x = THREE.MathUtils.lerp(B.elbow.rotation.x, -0.08, cv);
      B.wrist.rotation.x = THREE.MathUtils.lerp(B.wrist.rotation.x, 0.25, cv);
      this.head.rotation.x -= 0.06 * cv;
    }

    // extra arms idle motion
    for (const ea of this.extraArms) {
      const k = ea.idx === 0 ? 0 : 1;
      ea.pivot.rotation.x = (k ? 0.36 : 0.22) + Math.sin(t * 1.4 + ea.side * 0.8 + k) * 0.08;
      ea.pivot.rotation.z = ea.side * ((k ? 0.82 : 0.56) + Math.sin(t * 1.2 + k) * 0.05);
      ea.elbow.rotation.x = -0.95 + Math.sin(t * 1.7 + ea.side + k * 2) * 0.16;
    }

    // cape cloth simulation
    const flyAmt = mode === 'fly' ? 1 : mode === 'title' ? 0.32 + Math.sin(t * 0.7) * 0.06 : mode === 'run' ? 0.25 + Math.min(0.5, speed * 0.05) : mode === 'swim' ? 0.5 : 0.1 + breath * 0.03;
    for (const cp of this.capes) {
      const pos = cp.mesh.geometry.attributes.position;
      const arr = pos.array, base = cp.base, w2 = cp.w / 2;
      for (let i = 0; i < pos.count; i++) {
        const k = i * 3, x = base[k], y = base[k + 1], z = base[k + 2];
        const tt = -y / cp.len, nx = x / w2;
        const ph = t * 2.7 + tt * 4.6 + nx * 2.4 + cp.phase;
        const wave = Math.sin(ph) * (0.02 + 0.085 * tt) * (1 + flyAmt * 0.75) + Math.sin(ph * 2.3 + 1.1) * 0.018 * tt;
        arr[k] = x + Math.sin(t * 1.9 + tt * 2.8 + cp.phase) * 0.032 * tt * (1 + flyAmt) + nx * flyAmt * 0.04 * tt;
        arr[k + 1] = y + flyAmt * 0.62 * tt * tt + Math.abs(Math.sin(ph * 0.55)) * 0.035 * tt * flyAmt;
        arr[k + 2] = z - wave - flyAmt * (0.16 + 0.38) * tt * tt;
      }
      pos.needsUpdate = true;
      cp.mesh.geometry.computeVertexNormals();
    }

    // wings
    if (this.wings) {
      for (const p of this.wings.parts) {
        if (p.insect) {
          const f = Math.sin(t * 34 + p.side * 1.3) * 0.55;
          p.g.rotation.z = p.baseZ + p.side * f;
          p.g.rotation.x = Math.sin(t * 17 + p.side) * 0.12;
        } else {
          const flap = Math.sin(t * 1.9 + p.side * 0.5) * 0.085 + (mode === 'fly' ? 0.16 + Math.sin(t * 2.6) * 0.07 : 0);
          p.g.rotation.z = p.baseZ + p.side * flap;
          p.g.rotation.y = p.baseY + Math.sin(t * 0.8 + p.side) * 0.04;
        }
      }
    }

    // tail
    for (const seg of this.tailSegs) {
      const k = seg.i;
      seg.g.rotation.y = Math.sin(t * 2.2 - k * 0.5) * (0.055 + k * 0.022) + Math.sin(t * 0.8 + k * 0.2) * 0.025;
      seg.g.rotation.x = seg.baseX + Math.sin(t * 1.6 - k * 0.45) * 0.028;
    }

    // halo, flame hair, cosmic stars, aura
    if (this.halo) { this.halo.position.y = 0.47 + Math.sin(t * 1.8) * 0.028; this.halo.rotation.z = t * 0.5; }
    for (let i = 0; i < this.flameHair.length; i++) {
      const m = this.flameHair[i];
      m.scale.y = 0.82 + Math.sin(t * 11 + i * 1.9) * 0.2 + Math.sin(t * 5.3 + i) * 0.08;
      m.scale.x = 1 + Math.sin(t * 8.7 + i * 2.1) * 0.12;
    }
    for (const mp of this.mutantParts) {
      if (mp.type === 'stars') {
        const arr = mp.pts.geometry.attributes.position.array;
        for (let i = 0; i < mp.N; i++) {
          const s = mp.seeds[i], a = s.a + t * s.s;
          const rr = s.r + Math.sin(t * 1.3 + s.phase) * 0.04;
          arr[i * 3] = Math.cos(a) * rr; arr[i * 3 + 1] = s.y + Math.sin(t * s.s + s.phase) * 0.08; arr[i * 3 + 2] = Math.sin(a) * rr * 0.8;
        }
        mp.pts.geometry.attributes.position.needsUpdate = true;
      }
    }
    if (this.aura) this._updateAura(t, dt);
    if (this.auraSprite) this.auraSprite.material.opacity = (0.12 + 0.12 * Math.min(1.2, c.auraIntensity)) * (0.86 + 0.14 * Math.sin(t * 2.2));
  }

  _updateAura(t, dt) {
    const au = this.aura, N = au.N, arr = au.geo.attributes.position.array, col = au.geo.attributes.color.array;
    const main = new THREE.Color(this.cfg.auraColor);
    const hot = main.clone().lerp(new THREE.Color('#ffffff'), 0.62);
    const inten = Math.min(1.35, 0.55 + 0.45 * this.cfg.auraIntensity);
    for (let i = 0; i < N; i++) {
      const s = au.seeds[i];
      let x, y, z, f = 1;
      if (au.type === 'fire' || au.type === 'holy' || au.type === 'toxic' || au.type === 'shadow') {
        const yy = ((s.y + t * s.vy * 0.55) % 2.05) + 0.06;
        const a = s.a + t * (au.type === 'shadow' ? 1.0 : 0.5) * s.s;
        const rr = s.r * (0.82 + 0.28 * Math.sin(t * 2.2 + s.phase)) * (1 - yy * 0.12);
        x = Math.cos(a) * rr; z = Math.sin(a) * rr * 0.72; y = yy;
        f = 0.55 + 0.45 * Math.sin(t * s.tw * 4 + s.phase) * 0.5 + 0.25;
      } else if (au.type === 'electric') {
        const a = s.a + Math.sin(t * 1.7 + s.phase) * 0.3;
        const rr = s.r * (0.95 + 0.35 * Math.sin(t * 11 + s.phase * 3));
        x = Math.cos(a) * rr + Math.sin(t * 23 + s.phase * 5) * 0.06;
        z = Math.sin(a) * rr * 0.7 + Math.cos(t * 19 + s.phase * 4) * 0.06;
        y = s.y + Math.sin(t * 1.1 + s.phase) * 0.1;
        f = 0.45 + 0.55 * Math.abs(Math.sin(t * 9 * s.s + s.phase));
      } else if (au.type === 'wind') {
        const a = s.a + t * s.s * 2.2;
        const rr = 0.42 + s.r * 0.55 + Math.sin(t * 2 + s.phase) * 0.06;
        x = Math.cos(a) * rr; z = Math.sin(a) * rr * 0.8; y = s.y + Math.sin(t * 2 + s.phase) * 0.1;
        f = 0.7;
      } else {
        // cosmic / ice / rainbow / default orbit
        const a = s.a + t * s.s * (au.type === 'ice' ? 0.3 : 0.8);
        const rr = s.r * (au.type === 'ice' ? 1.02 : 0.84 + 0.2 * Math.sin(t * 1.3 + s.phase));
        x = Math.cos(a) * rr; z = Math.sin(a) * rr * 0.8;
        y = s.y + Math.sin(t * 0.9 * s.s + s.phase) * (au.type === 'ice' ? 0.07 : 0.16);
        f = 0.5 + 0.5 * Math.abs(Math.sin(t * s.tw * 1.5 + s.phase));
      }
      arr[i * 3] = x; arr[i * 3 + 1] = y; arr[i * 3 + 2] = z;
      if (au.type === 'rainbow') {
        const hue = (t * 0.11 + i / N * 2.3) % 1;
        const cc = new THREE.Color().setHSL(hue, 0.95, 0.62);
        col[i * 3] = cc.r * inten; col[i * 3 + 1] = cc.g * inten; col[i * 3 + 2] = cc.b * inten;
      } else {
        col[i * 3] = (main.r + (hot.r - main.r) * f) * inten * (0.55 + 0.45 * f);
        col[i * 3 + 1] = (main.g + (hot.g - main.g) * f) * inten * (0.55 + 0.45 * f);
        col[i * 3 + 2] = (main.b + (hot.b - main.b) * f) * inten * (0.55 + 0.45 * f);
      }
    }
    au.geo.attributes.position.needsUpdate = true;
    au.geo.attributes.color.needsUpdate = true;
  }
}
