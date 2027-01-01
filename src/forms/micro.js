import * as THREE from 'three';
import { add, bone, V, TAU, std, glow, emit, cone, disposeTree } from './util.js';

function tube(points, radius, mat, segs = 28) {
  const curve = new THREE.CatmullRomCurve3(points);
  const geo = new THREE.TubeGeometry(curve, segs, radius, 6, false);
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true;
  return m;
}

export function buildMicrobe(subtype, palette = ['#6dff8a', '#1b7d52', '#e8ffb0']) {
  const root = new THREE.Group();
  const [pa, pb, pc] = palette;
  const membrane = new THREE.MeshStandardMaterial({ color: pa, roughness: 0.16, metalness: 0.06, transparent: true, opacity: 0.84, emissive: pb, emissiveIntensity: 0.32, depthWrite: true });
  const shell = new THREE.MeshStandardMaterial({ color: pc, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.28, emissive: pc, emissiveIntensity: 0.45, depthWrite: false, side: THREE.DoubleSide });
  const nucleusM = emit(pb, 2.2, { roughness: 0.15, metalness: 0.1 });
  const organelle = std(pc, { roughness: 0.25, metalness: 0.15, emissive: pc, emissiveIntensity: 0.45 });
  const spikeM = std(pc, { roughness: 0.35, metalness: 0.25, emissive: pa, emissiveIntensity: 0.4 });
  const body = new THREE.Group(); root.add(body);
  let upd = () => {};
  root.userData.formHeight = 1.45;

  if (subtype === 'germ') {
    add(body, new THREE.CapsuleGeometry(0.43, 0.6, 10, 22), membrane, [0, 0.78, 0], [0, 0, Math.PI / 2], [1, 1, 0.88]);
    add(body, new THREE.CapsuleGeometry(0.47, 0.6, 10, 22), shell, [0, 0.78, 0], [0, 0, Math.PI / 2], [1, 1, 0.88], false);
    add(body, new THREE.SphereGeometry(0.2, 16, 12), nucleusM, [-0.24, 0.8, 0.05]);
    add(body, new THREE.SphereGeometry(0.12, 14, 10), emit(pa, 1.2), [0.3, 0.72, 0.1]);
    const rnd = (() => { let s = 11; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
    for (let i = 0; i < 26; i++) {
      const a = rnd() * TAU, x = (rnd() - 0.5) * 1.15, yy = 0.78 + Math.sin(a) * 0.38, zz = Math.cos(a) * 0.34;
      const len = 0.13 + rnd() * 0.16;
      const dir = V(rnd() - 0.5, Math.sin(a), Math.cos(a)).normalize();
      body.add(bone(body, V(x, yy, zz), V(x, yy, zz).addScaledVector(dir, len), 0.02, spikeM, 6));
      add(body, new THREE.SphereGeometry(0.036, 8, 6), organelle, [x + dir.x * len, yy + dir.y * len, zz + dir.z * len]);
    }
    const tails = new THREE.Group(); tails.position.set(-0.92, 0.78, 0); body.add(tails);
    for (let i = 0; i < 5; i++) {
      const a = i / 5 * TAU;
      const pts = [V(0, 0, 0), V(-0.35, Math.sin(a) * 0.14, Math.cos(a) * 0.14), V(-0.8, Math.sin(a + 0.6) * 0.32, Math.cos(a + 0.6) * 0.32), V(-1.25, Math.sin(a + 1.1) * 0.36, Math.cos(a + 1.1) * 0.36)];
      const t = tube(pts, 0.026, organelle, 24); tails.add(t);
    }
    for (let i = 0; i < 9; i++) {
      const x = -0.6 + i * 0.14;
      add(body, new THREE.TorusGeometry(0.445, 0.018, 6, 22), organelle, [x, 0.78, 0], [0, Math.PI / 2, 0], [1, 1, 0.88]);
    }
    upd = (dt, t, st = {}) => {
      body.position.y = Math.sin(t * 2.1) * 0.05;
      body.rotation.z = Math.sin(t * 1.4) * 0.05;
      tails.rotation.y = Math.sin(t * 4.2) * 0.34; tails.rotation.z = Math.cos(t * 3.4) * 0.18;
    };
  } else if (subtype === 'bacterium') {
    add(body, new THREE.CapsuleGeometry(0.36, 0.95, 10, 22), membrane, [0, 0.8, 0], [0.1, 0, Math.PI / 2 + 0.18], [1, 1, 0.9]);
    add(body, new THREE.CapsuleGeometry(0.4, 0.95, 10, 22), shell, [0, 0.8, 0], [0.1, 0, Math.PI / 2 + 0.18], [1, 1, 0.9], false);
    add(body, new THREE.SphereGeometry(0.18, 14, 10), nucleusM, [-0.1, 0.83, 0.08]);
    add(body, new THREE.SphereGeometry(0.11, 12, 8), emit(pa, 1.2), [0.33, 0.78, 0.05]);
    for (let i = 0; i < 22; i++) {
      const a = i / 22 * TAU;
      add(body, new THREE.CylinderGeometry(0.022, 0.03, 0.12, 5), spikeM, [-0.55 + (i % 7) * 0.18, 0.8 + Math.sin(a) * 0.34, Math.cos(a) * 0.3], [a, 0, 0]);
    }
    const flagella = new THREE.Group(); flagella.position.set(-0.92, 0.73, 0); body.add(flagella);
    for (let i = 0; i < 4; i++) {
      const a = i / 4 * TAU + 0.3;
      const pts = [V(0, 0, 0), V(-0.32, Math.sin(a) * 0.12, Math.cos(a) * 0.12), V(-0.74, Math.sin(a + 0.5) * 0.24, Math.cos(a + 0.5) * 0.24), V(-1.2, Math.sin(a + 0.2) * 0.38, Math.cos(a + 0.2) * 0.38), V(-1.6, Math.sin(a + 0.9) * 0.3, Math.cos(a + 0.9) * 0.3)];
      flagella.add(tube(pts, 0.03, organelle, 30));
    }
    upd = (dt, t) => {
      body.position.y = Math.sin(t * 2.4) * 0.05;
      body.rotation.x = Math.sin(t * 1.7) * 0.12;
      flagella.rotation.y = Math.sin(t * 5.2) * 0.32; flagella.rotation.z = Math.sin(t * 4.1) * 0.14;
    };
  } else if (subtype === 'virus') {
    add(body, new THREE.IcosahedronGeometry(0.46, 1), membrane, [0, 0.82, 0]);
    add(body, new THREE.IcosahedronGeometry(0.52, 1), shell, [0, 0.82, 0], [0, 0, 0], [1, 1, 1], false);
    const knobs = [];
    const N = 30;
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2, rr = Math.sqrt(1 - y * y), a = i * 2.399963;
      const dir = V(Math.cos(a) * rr, y, Math.sin(a) * rr);
      const p0 = dir.clone().multiplyScalar(0.48).add(V(0, 0.82, 0));
      const p1 = dir.clone().multiplyScalar(0.85).add(V(0, 0.82, 0));
      body.add(bone(body, p0, p1, 0.028, spikeM, 6));
      const knob = add(body, new THREE.SphereGeometry(0.085, 10, 8), i % 3 === 0 ? nucleusM : organelle, [p1.x, p1.y, p1.z]);
      knobs.push(knob);
    }
    add(body, new THREE.SphereGeometry(0.2, 14, 10), nucleusM, [0, 0.82, 0]);
    upd = (dt, t) => {
      body.position.y = Math.sin(t * 1.9) * 0.06; body.rotation.y = t * 0.5; body.rotation.z = Math.sin(t * 1.2) * 0.08;
      for (let i = 0; i < knobs.length; i++) { const s = 1 + Math.sin(t * 4 + i * 0.7) * 0.16; knobs[i].scale.setScalar(s); }
    };
  } else if (subtype === 'amoeba') {
    const blobs = [];
    const specs = [[0, 0.78, 0, 0.58, 0.5, 0.52], [0.48, 0.9, 0.1, 0.4, 0.33, 0.36], [-0.46, 0.68, -0.05, 0.42, 0.3, 0.36], [0.12, 0.52, 0.36, 0.35, 0.28, 0.3], [-0.18, 1.06, -0.12, 0.32, 0.28, 0.3], [0.25, 1.08, -0.2, 0.26, 0.22, 0.25], [-0.35, 0.98, 0.3, 0.25, 0.2, 0.24]];
    for (const [x, y, z, sx, sy, sz] of specs) {
      const m = add(body, new THREE.SphereGeometry(1, 20, 14), membrane, [x, y, z], [0, 0, 0], [sx, sy, sz]);
      blobs.push({ m, x, y, z, sx, sy, sz, ph: Math.random() * TAU });
    }
    add(body, new THREE.SphereGeometry(1, 22, 16), shell, [0, 0.8, 0], [0, 0, 0], [0.74, 0.62, 0.65], false);
    for (let i = 0; i < 5; i++) add(body, new THREE.SphereGeometry(0.1, 12, 8), i < 2 ? nucleusM : organelle, [Math.cos(i * 1.7) * 0.3, 0.78 + Math.sin(i * 2.1) * 0.22, Math.sin(i * 1.7) * 0.26 + 0.16]);
    add(body, new THREE.SphereGeometry(0.17, 14, 10), nucleusM, [0.08, 0.84, 0.1]);
    upd = (dt, t) => {
      body.position.y = Math.sin(t * 1.6) * 0.05;
      for (const b of blobs) { const s = 1 + Math.sin(t * 2.3 + b.ph) * 0.11; b.m.scale.set(b.sx * s, b.sy * (2 - s), b.sz * s); b.m.position.x = b.x + Math.sin(t * 1.7 + b.ph) * 0.06; }
    };
  } else {
    // tardigrade — the immortal water bear
    const cuticle = new THREE.MeshStandardMaterial({ color: pa, roughness: 0.48, metalness: 0.06, transparent: true, opacity: 0.94, emissive: pb, emissiveIntensity: 0.14 });
    const segs = [[-0.52, 0.8, 0.34], [-0.2, 0.82, 0.42], [0.14, 0.84, 0.45], [0.46, 0.86, 0.4]];
    for (const [x, y, r] of segs) add(body, new THREE.SphereGeometry(r, 18, 14), cuticle, [x, y, 0], [0, 0, 0], [1.05, 0.94, 0.95]);
    add(body, new THREE.SphereGeometry(0.34, 18, 14), cuticle, [0.78, 0.86, 0.02]);
    add(body, new THREE.CylinderGeometry(0.13, 0.15, 0.08, 16), std(pb, { roughness: 0.3, metalness: 0.2 }), [1.06, 0.83, 0.02], [0, 0, Math.PI / 2]);
    add(body, new THREE.CylinderGeometry(0.075, 0.075, 0.09, 12), emit(pb, 1.0), [1.1, 0.83, 0.02], [0, 0, Math.PI / 2], [1, 1, 0.6], false);
    for (const s of [-1, 1]) add(body, new THREE.SphereGeometry(0.045, 10, 8), emit(pc, 1.8), [0.95, 0.98, 0.02 + s * 0.2]);
    const legs = [];
    for (let i = 0; i < 4; i++) {
      for (const s of [-1, 1]) {
        const x = -0.52 + i * 0.36, g = new THREE.Group(); g.position.set(x, 0.58, s * 0.3); body.add(g);
        add(g, new THREE.CapsuleGeometry(0.105, 0.22, 5, 10), cuticle, [0, 0.05, s * 0.12], [s * 0.8, 0, 0]);
        for (let c = -1; c <= 1; c++) add(g, new THREE.ConeGeometry(0.032, 0.13, 5), organelle, [c * 0.07, -0.15, s * 0.3], [s * 2.4, 0, 0]);
        legs.push({ g, s, ph: i * 0.9 + s });
      }
    }
    for (let i = 0; i < 5; i++) add(body, new THREE.SphereGeometry(0.07, 8, 6), organelle, [-0.45 + i * 0.24, 1.12, Math.sin(i * 2) * 0.12]);
    upd = (dt, t) => {
      body.position.y = Math.sin(t * 2.2) * 0.05; body.rotation.z = Math.sin(t * 1.3) * 0.04;
      for (const l of legs) l.g.rotation.x = Math.sin(t * 4.2 + l.ph) * 0.34 * l.s;
    };
  }
  return { group: root, update: upd, height: root.userData.formHeight, radius: 0.8, dispose: () => disposeTree(root) };
}

export function buildSwarm(subtype, palette = ['#ffc21f', '#231a08', '#fff0a8']) {
  const root = new THREE.Group();
  const [pa, pb, pc] = palette;
  const isNanite = subtype === 'nanite';
  const isAnt = subtype === 'ant';
  const isLocust = subtype === 'locust';
  const count = isAnt ? 104 : isLocust ? 96 : isNanite ? 90 : 84;
  const bodyGeo = isNanite ? new THREE.OctahedronGeometry(0.085, 0) : new THREE.SphereGeometry(1, 7, 5);
  const bodyMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.38, metalness: isNanite ? 0.85 : 0.25, emissive: pa, emissiveIntensity: isNanite ? 0.55 : 0.12 });
  const bodies = new THREE.InstancedMesh(bodyGeo, bodyMat, count);
  bodies.frustumCulled = false; bodies.castShadow = false;
  root.add(bodies);
  const wingGeo = new THREE.PlaneGeometry(1, 1);
  const wingMat = new THREE.MeshBasicMaterial({ color: pc, transparent: true, opacity: isNanite ? 0.38 : 0.6, side: THREE.DoubleSide, depthWrite: false, blending: isNanite ? THREE.AdditiveBlending : THREE.NormalBlending });
  const wingCount = isAnt ? 0 : count * 2;
  const wings = wingCount ? new THREE.InstancedMesh(wingGeo, wingMat, wingCount) : null;
  if (wings) { wings.frustumCulled = false; root.add(wings); }
  const colA = new THREE.Color(pa), colB = new THREE.Color(pb), tmpC = new THREE.Color();
  const seeds = [];
  let s = 17;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < count; i++) {
    const lobe = i % 4;
    seeds.push({
      a: rnd() * TAU, r: 0.35 + rnd() * 0.72, orbit: (0.5 + rnd() * 0.9) * (i % 2 ? 1 : -1), ph: rnd() * TAU, sp: 0.7 + rnd() * 0.8,
      lx: [-0.45, 0.45, 0.05, 0.0][lobe] + (rnd() - 0.5) * 0.4, ly: [0.1, -0.05, 0.42, 0.0][lobe] + (rnd() - 0.5) * 0.35, lz: [0.1, 0.15, -0.2, -0.35][lobe] + (rnd() - 0.5) * 0.4,
      bodyScale: (isNanite ? 0.85 : 1) * (0.72 + rnd() * 0.5), cMix: rnd(),
    });
    tmpC.copy(colA).lerp(colB, seeds[i].cMix * 0.78);
    bodies.setColorAt(i, tmpC);
  }
  bodies.instanceColor.needsUpdate = true;
  const dummy = new THREE.Object3D();
  const YC = 1.15, R = 1.55;
  const update = (dt, t, st = {}) => {
    const speedBias = 1 + Math.min(1.5, (st.speed || 0) * 0.06);
    for (let i = 0; i < count; i++) {
      const q = seeds[i];
      const a = q.a + t * q.orbit * speedBias;
      const rr = (q.r + Math.sin(t * 1.7 + q.ph) * 0.14) * R;
      const x = q.lx * 0.8 + Math.cos(a) * rr;
      const z = q.lz * 0.8 + Math.sin(a) * rr * 0.82;
      const y = YC + q.ly + Math.sin(t * 2.6 * q.sp + q.ph) * 0.28 + Math.sin(a * 3 + q.ph) * 0.12;
      const heading = -a - (q.orbit > 0 ? 0 : 0); // tangent facing
      dummy.position.set(x, y, z);
      dummy.rotation.set(Math.sin(t * 3 + q.ph) * 0.25, -a + (q.orbit > 0 ? 0 : Math.PI), Math.sin(t * 2 + q.ph) * 0.2);
      if (isNanite) dummy.scale.set(1.15, 1.15, 2.4).multiplyScalar(q.bodyScale);
      else dummy.scale.set(0.075, 0.06, isAnt ? 0.17 : 0.14).multiplyScalar(q.bodyScale * 1.3);
      dummy.updateMatrix();
      bodies.setMatrixAt(i, dummy.matrix);
      if (wings) {
        const flap = Math.sin(t * (isLocust ? 34 : 46) + q.ph * 3) * 0.9;
        for (let k = 0; k < 2; k++) {
          const side = k ? 1 : -1;
          const wx = x + Math.cos(a) * side * 0.1;
          const wz = z + Math.sin(a) * side * 0.1;
          dummy.position.set(wx, y + 0.05, wz);
          dummy.rotation.set(-Math.PI / 2 + side * flap * 0.55, -a + side * 0.35, side * 0.2);
          dummy.scale.set(isNanite ? 0.28 : 0.3, isNanite ? 0.1 : 0.14, 1);
          if (isLocust) dummy.scale.set(0.36, 0.17, 1);
          dummy.updateMatrix();
          wings.setMatrixAt(i * 2 + k, dummy.matrix);
        }
      }
    }
    bodies.instanceMatrix.needsUpdate = true;
    if (wings) wings.instanceMatrix.needsUpdate = true;
  };
  update(0, 0, {});
  root.userData.formHeight = 1.75;
  return { group: root, update, height: 1.75, radius: 1.05, dispose: () => { bodies.dispose(); if (wings) wings.dispose(); bodyGeo.dispose(); wingGeo.dispose(); bodyMat.dispose(); wingMat.dispose(); } };
}
