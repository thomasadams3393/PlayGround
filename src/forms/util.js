import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export { RoundedBoxGeometry };
export const TAU = Math.PI * 2;
export const V = (x, y, z) => new THREE.Vector3(x, y, z);

export function add(parent, geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1], shadow = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(pos[0], pos[1], pos[2]);
  m.rotation.set(rot[0], rot[1], rot[2]);
  m.scale.set(scale[0], scale[1], scale[2]);
  m.castShadow = shadow;
  m.receiveShadow = shadow;
  parent.add(m);
  return m;
}

export function bone(parent, a, b, radius, mat, seg = 7) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(radius, radius * 0.8, len, seg);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(V(0, 1, 0), dir.normalize());
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}

export function std(color, o = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.15, ...o });
}
export function glow(color, opacity = 1, additive = false) {
  return new THREE.MeshBasicMaterial({ color, transparent: opacity < 1 || additive, opacity, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, depthWrite: !additive });
}
export function emit(color, intensity = 1.2, o = {}) {
  return new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: intensity, roughness: 0.3, metalness: 0.2, ...o });
}

export function cone(parent, mat, pos, rot, r, h, seg = 7, scale = [1, 1, 1]) {
  return add(parent, new THREE.ConeGeometry(r, h, seg), mat, pos, rot, scale);
}

export function disposeTree(obj) {
  obj.traverse(o => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) {
      const ms = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of ms) {
        if (m.map && m.userData && !m.userData.shared) m.map.dispose();
        m.dispose();
      }
    }
  });
}

// helper to build an unlit/emissive particle cloud around a form
export function makeOrbiters(count, color, size, radiusFn, opts = {}) {
  const pos = new Float32Array(count * 3);
  const cols = new Float32Array(count * 3);
  const c = new THREE.Color(color);
  for (let i = 0; i < count; i++) { cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b; }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  const mat = new THREE.PointsMaterial({ size, map: opts.map || null, vertexColors: true, transparent: true, opacity: opts.opacity ?? 0.9, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  const seeds = Array.from({ length: count }, () => ({ a: Math.random() * TAU, r: 0.6 + Math.random() * 0.5, y: opts.y0 !== undefined ? opts.y0 : 0.2 + Math.random() * 1.8, s: 0.5 + Math.random() * 1.2, ph: Math.random() * TAU }));
  return { pts, geo, mat, seeds, count, radiusFn, opts };
}
export function updateOrbiters(o, t, dt = 0) {
  const arr = o.geo.attributes.position.array;
  for (let i = 0; i < o.count; i++) {
    const s = o.seeds[i];
    if (o.opts.mode === 'rise') {
      const y = ((s.y + t * 0.6 * s.s) % (o.opts.yRange || 2.4)) + (o.opts.y1 || 0.05);
      const r = o.radiusFn(s) * (1 - 0.15 * (y / (o.opts.yRange || 2.4)));
      arr[i * 3] = Math.cos(s.a + t * 0.5 * s.s) * r;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(s.a + t * 0.5 * s.s) * r * 0.8;
    } else if (o.opts.mode === 'rain') {
      const y = ((s.y + t * 3.2 * s.s) % 3.2);
      arr[i * 3] = Math.cos(s.a + t * 0.3) * o.radiusFn(s);
      arr[i * 3 + 1] = 2.6 - y;
      arr[i * 3 + 2] = Math.sin(s.a + t * 0.3) * o.radiusFn(s);
    } else {
      const a = s.a + t * 0.7 * s.s;
      const r = o.radiusFn(s, t);
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = s.y + Math.sin(t * 1.2 * s.s + s.ph) * 0.18;
      arr[i * 3 + 2] = Math.sin(a) * r * 0.85;
    }
  }
  o.geo.attributes.position.needsUpdate = true;
}
