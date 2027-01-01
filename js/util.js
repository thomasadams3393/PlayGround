// Shared math, canvas and geometry helpers. Everything is local and offline.
(function () {
  const U = {};
  U.TAU = Math.PI * 2;
  U.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  U.lerp = (a, b, t) => a + (b - a) * t;
  U.damp = (cur, target, lambda, dt) => target + (cur - target) * Math.exp(-lambda * dt);
  U.smooth = t => { t = U.clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  U.angleDelta = (from, to) => Math.atan2(Math.sin(to - from), Math.cos(to - from));
  U.dampAngle = (cur, target, lambda, dt) => cur + U.angleDelta(cur, target) * (1 - Math.exp(-lambda * dt));
  U.hash2 = (x, z) => { let h = Math.sin(x * 127.1 + z * 311.7) * 43758.5453123; return h - Math.floor(h); };
  U.hashStr = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  U.rng = seed => {
    let a = (seed >>> 0) || 1;
    return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  };
  U.hexToRgb = hex => { if (typeof hex === 'string') hex = parseInt(hex.replace('#', ''), 16); return [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255]; };
  U.mixHex = (a, b, t) => {
    const A = U.hexToRgb(a), B = U.hexToRgb(b); t = U.clamp(t, 0, 1);
    return ((Math.round(A[0] + (B[0] - A[0]) * t) << 16) | (Math.round(A[1] + (B[1] - A[1]) * t) << 8) | Math.round(A[2] + (B[2] - A[2]) * t));
  };
  U.timeString = mins => { const h = Math.floor(mins / 60) % 24, m = Math.floor(mins % 60); return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0'); };

  // Canvas texture helper. Drawing is always local; no external assets.
  U.canvasTexture = function (w, h, draw, opts) {
    opts = opts || {};
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const ctx = c.getContext('2d'); draw(ctx, w, h);
    const t = new THREE.CanvasTexture(c);
    if (opts.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = opts.aniso || 2;
    t.minFilter = opts.mip === false ? THREE.LinearFilter : THREE.LinearMipmapLinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.generateMipmaps = opts.mip !== false;
    t.needsUpdate = true;
    t.userData = t.userData || {}; t.userData.pixelArt = false;
    return t;
  };

  // Merge any number of geometries. Every output carries position, normal and color;
  // UVs are also produced when opts.uv is requested (all inputs need UVs or they get zero).
  U.merge = function (entries, opts) {
    opts = opts || {};
    const list = [];
    let total = 0;
    for (let e of entries) {
      if (!e) continue;
      if (e.isBufferGeometry) e = { g: e };
      let g = e.g; if (!g) continue;
      if (g.index) g = g.toNonIndexed();
      if (e.m) { g = g.clone(); g.applyMatrix4(e.m); }
      if (!g.getAttribute('normal')) g.computeVertexNormals();
      const pos = g.getAttribute('position'); if (!pos || !pos.count) continue;
      const col = e.c != null ? U.hexToRgb(e.c) : ((!opts.ignoreExistingColor && g.getAttribute('color')) ? null : [255, 255, 255]);
      const uv = g.getAttribute('uv');
      list.push({ g, n: pos.count, col, uv: opts.uv ? (uv || null) : null });
      total += pos.count;
    }
    const P = new Float32Array(total * 3), N = new Float32Array(total * 3), C = new Float32Array(total * 3), UV = opts.uv ? new Float32Array(total * 2) : null;
    let o = 0;
    for (const it of list) {
      const pos = it.g.getAttribute('position'), nor = it.g.getAttribute('normal'), c = it.g.getAttribute('color');
      P.set(pos.array.subarray(0, it.n * 3), o * 3);
      N.set(nor.array.subarray(0, it.n * 3), o * 3);
      if (it.col) { for (let i = 0; i < it.n; i++) { C[(o + i) * 3] = it.col[0] / 255; C[(o + i) * 3 + 1] = it.col[1] / 255; C[(o + i) * 3 + 2] = it.col[2] / 255; } }
      else { const ca = c ? c.array : null; for (let i = 0; i < it.n * 3; i++) C[o * 3 + i] = ca ? ca[i] : 1; }
      if (UV && it.uv) UV.set(it.uv.array.subarray(0, it.n * 2), o * 2);
      o += it.n;
    }
    const out = new THREE.BufferGeometry();
    out.setAttribute('position', new THREE.BufferAttribute(P, 3));
    out.setAttribute('normal', new THREE.BufferAttribute(N, 3));
    out.setAttribute('color', new THREE.BufferAttribute(C, 3));
    if (UV) out.setAttribute('uv', new THREE.BufferAttribute(UV, 2));
    out.computeBoundingSphere(); out.computeBoundingBox();
    return out;
  };

  U.mat4 = function (x, y, z, rx, ry, rz, sx, sy, sz) {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rx || 0, ry || 0, rz || 0));
    m.compose(new THREE.Vector3(x || 0, y || 0, z || 0), q, new THREE.Vector3(sx == null ? 1 : sx, sy == null ? (sx == null ? 1 : sx) : sy, sz == null ? (sx == null ? 1 : sx) : sz));
    return m;
  };
  U.box = function (w, h, d, x, y, z, c, rx, ry, rz) {
    return { g: new THREE.BoxGeometry(w, h, d), c, m: U.mat4(x, y, z, rx, ry, rz, 1, 1, 1) };
  };
  U.cyl = function (rt, rb, h, seg, x, y, z, c, rx, ry, rz) {
    return { g: new THREE.CylinderGeometry(rt, rb, h, seg || 8), c, m: U.mat4(x || 0, y || 0, z || 0, rx || 0, ry || 0, rz || 0, 1, 1, 1) };
  };
  U.sphere = function (r, x, y, z, c, sx, sy, sz, ws, hs) {
    return { g: new THREE.SphereGeometry(r, ws || 10, hs || 8), c, m: U.mat4(x || 0, y || 0, z || 0, 0, 0, 0, sx == null ? 1 : sx, sy == null ? 1 : sy, sz == null ? 1 : sz) };
  };
  U.colorGeo = function (geo, hex) {
    const c = U.hexToRgb(hex); const n = geo.getAttribute('position').count; const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { arr[i * 3] = c[0] / 255; arr[i * 3 + 1] = c[1] / 255; arr[i * 3 + 2] = c[2] / 255; }
    geo.setAttribute('color', new THREE.BufferAttribute(arr, 3)); return geo;
  };

  // Build a plane-strip ribbon from a polyline [{x,z,y}] with a per-vertex half-width and color.
  U.ribbon = function (pts, half, color, heightFn, lateral) {
    // returns flat arrays {pos,nor,col,uv?} appended by caller
    const P = [], N = [], C = [], UV = []; const c = U.hexToRgb(color);
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      let dx = b[0] - a[0], dz = b[1] - a[1]; const L = Math.hypot(dx, dz); if (L < 0.01) continue; dx /= L; dz /= L;
      const nx = -dz, nz = dx; const hw = typeof half === 'function' ? half(i) : half;
      const ya = heightFn ? heightFn(a, i - 1) : 0.02, yb = heightFn ? heightFn(b, i) : 0.02;
      const la = lateral || 0, lb = lateral || 0;
      const aL = [a[0] + nx * (la - hw), a[1] + nz * (la - hw)], aR = [a[0] + nx * (la + hw), a[1] + nz * (la + hw)];
      const bL = [b[0] + nx * (lb - hw), b[1] + nz * (lb - hw)], bR = [b[0] + nx * (lb + hw), b[1] + nz * (lb + hw)];
      // two triangles
      P.push(aL[0], ya, aL[1], aR[0], ya, aR[1], bR[0], yb, bR[1], aL[0], ya, aL[1], bR[0], yb, bR[1], bL[0], yb, bL[1]);
      for (let k = 0; k < 6; k++) { N.push(0, 1, 0); C.push(c[0] / 255, c[1] / 255, c[2] / 255); }
    }
    return { P, N, C, UV };
  };
  U.mergeRaw = function (parts) {
    // parts: array of {P,N,C,UV}
    let n = 0; for (const p of parts) n += p.P.length / 3;
    const geo = new THREE.BufferGeometry();
    const P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3);
    let o = 0; for (const p of parts) { P.set(p.P, o * 3); N.set(p.N, o * 3); C.set(p.C, o * 3); o += p.P.length / 3; }
    geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(N, 3)); geo.setAttribute('color', new THREE.BufferAttribute(C, 3));
    geo.computeBoundingSphere(); return geo;
  };

  // Simple binary min-heap for Dijkstra.
  U.MinHeap = class {
    constructor() { this.a = []; }
    push(k, v) { const a = this.a; a.push([k, v]); let i = a.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (a[p][0] <= a[i][0]) break; [a[p], a[i]] = [a[i], a[p]]; i = p; } }
    pop() { const a = this.a; if (!a.length) return null; const top = a[0], last = a.pop(); if (a.length) { a[0] = last; let i = 0; for (;;) { let l = i * 2 + 1, r = l + 1, m = i; if (l < a.length && a[l][0] < a[m][0]) m = l; if (r < a.length && a[r][0] < a[m][0]) m = r; if (m === i) break; [a[m], a[i]] = [a[i], a[m]]; i = m; } } return top; }
    get size() { return this.a.length; }
  };

  window.SBF = window.SBF || {};
  window.SBF.util = U;
})();
