// World geometry for the real-layout Tulsa map. Heavy geometry is batched into
// 900 m chunks (one vertex-colored mesh each); houses, trees, signs and traffic
// are instanced. Only chunks near the camera are made visible.
(function () {
  const U = SBF.util, G = SBF.geo;
  const W = {};
  const CH = 900;
  const _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _m = new THREE.Matrix4();
  const Y_AXIS = new THREE.Vector3(0, 1, 0);
  const COL = { asphalt: 0x3d4249, asphaltB: 0x444952, sidewalk: 0xb9b5aa, curb: 0x64676a, yellow: 0xf4c63c, white: 0xf0ecdf,
    barrier: 0xd2d2ca, barrierDark: 0xa7a8a2, amber: 0xffb52e, concrete: 0xb8b4a8, rail: 0x635d55, ground: 0x8da56d };

  function ckey(x, z) { return Math.floor(x / CH) + ',' + Math.floor(z / CH); }
  function getChunk(x, z) {
    const k = ckey(x, z); let c = W.chunks.get(k);
    if (!c) { const ix = Math.floor(x / CH), iz = Math.floor(z / CH); c = { key: k, ix, iz, cx: (ix + 0.5) * CH, cz: (iz + 0.5) * CH, b: new G.Builder(), houses: new Map(), trees: null, objects: [], built: false }; W.chunks.set(k, c); }
    return c;
  }
  // Local axes for a house yaw a: U=(cos a,-sin a) along its frontage, V=(sin a,cos a) facing the street.
  function addBox(b, cx, y0, cz, sx, sy, sz, yaw, color, opt) {
    opt = opt || {};
    const c = Math.cos(yaw), s = Math.sin(yaw);
    const T = (lx, y, lz) => [cx + lx * c + lz * s, y, cz - lx * s + lz * c];
    const x0 = -sx / 2, x1 = sx / 2, z0 = -sz / 2, z1 = sz / 2, y1 = y0 + sy;
    const top = opt.topColor != null ? opt.topColor : color;
    if (!opt.noTop) b.quad(T(x0, y1, z0), T(x0, y1, z1), T(x1, y1, z1), T(x1, y1, z0), top, [0, 1, 0]);
    if (!opt.noFront) b.quad(T(x0, y0, z1), T(x1, y0, z1), T(x1, y1, z1), T(x0, y1, z1), opt.frontColor != null ? opt.frontColor : color, [s, 0, c]);
    if (!opt.noBack) b.quad(T(x1, y0, z0), T(x0, y0, z0), T(x0, y1, z0), T(x1, y1, z0), color, [-s, 0, -c]);
    if (!opt.noRight) b.quad(T(x1, y0, z1), T(x1, y0, z0), T(x1, y1, z0), T(x1, y1, z1), color, [c, 0, -s]);
    if (!opt.noLeft) b.quad(T(x0, y0, z0), T(x0, y0, z1), T(x0, y1, z1), T(x0, y1, z0), color, [-c, 0, s]);
  }
  // A flat local panel on a building/house face. face: 0 front(+V), 1 back(-V), 2 right(+U), 3 left(-U)
  function addPanel(b, cx, cz, yaw, face, u, y, w, h, off, color) {
    const T = trFn(cx, cz, yaw);
    if (face === 0 || face === 1) {
      const v = face === 0 ? off : -off, hint = face === 0 ? [Math.sin(yaw), 0, Math.cos(yaw)] : [-Math.sin(yaw), 0, -Math.cos(yaw)];
      b.quad(T(u - w / 2, y, v), T(u + w / 2, y, v), T(u + w / 2, y + h, v), T(u - w / 2, y + h, v), color, hint);
    } else {
      const uu = face === 2 ? off : -off, hint = face === 2 ? [Math.cos(yaw), 0, -Math.sin(yaw)] : [-Math.cos(yaw), 0, Math.sin(yaw)];
      b.quad(T(uu, y, u - w / 2), T(uu, y, u + w / 2), T(uu, y + h, u + w / 2), T(uu, y + h, u - w / 2), color, hint);
    }
  }
  function trFn(cx, cz, yaw) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    return (lx, y, lz) => [cx + lx * c + lz * s, y, cz - lx * s + lz * c];
  }
  function fillPoly(b, pts, y, color, hint) {
    if (!pts || pts.length < 3) return;
    let cx = 0, cz = 0; for (const p of pts) { cx += p[0]; cz += p[1]; } cx /= pts.length; cz /= pts.length;
    for (let i = 0; i < pts.length; i++) { const a = pts[i], q = pts[(i + 1) % pts.length]; b.tri([cx, y, cz], [a[0], y, a[1]], [q[0], y, q[1]], color, hint || [0, 1, 0]); }
  }
  function ptsOf(r) {
    const out = [], n = r.p.length / 2;
    for (let i = 0; i < n; i++) out.push({ x: r.p[i * 2], z: r.p[i * 2 + 1], y: r.e[i] || 0 });
    return out;
  }

  // ---------------- Roads, markings, barriers and ramps --------------------------
  function buildOneRoad(r) {
    const n = r.p.length / 2; if (n < 2) return;
    const pts = ptsOf(r);
    const mid = pts[Math.floor(n / 2)];
    const ck = getChunk(mid.x, mid.z), b = ck.b;
    const hw = r.w / 2, hgt = /^(motorway|trunk)$/.test(r.h), link = /_link$/.test(r.h);
    let maxE = 0; for (let i = 0; i < n; i++) if (r.e[i] > maxE) maxE = r.e[i];
    const elevated = (r.x === 1) || r.isH === 1 || (link && maxE > 0.25);
    const isMajor = r.h === 'primary' || r.h === 'secondary' || r.h === 'tertiary';
    const twoWay = r.ow === 0;

    if (elevated) {
      // deck asphalt
      G.ribbonTo(b, pts, hw, COL.asphalt, 0, 0.18);
      // deck underside (visible from surface streets below)
      for (let i = 1; i < n; i++) {
        const a = pts[i - 1], p = pts[i]; const dx = p.x - a.x, dz = p.z - a.z, L = Math.hypot(dx, dz) || 1; const rx = -dz / L, rz = dx / L;
        const al = [a.x + rx * hw, a.y - 0.5, a.z + rz * hw], ar = [a.x - rx * hw, a.y - 0.5, a.z - rz * hw];
        const pl = [p.x + rx * hw, p.y - 0.5, p.z + rz * hw], pr = [p.x - rx * hw, p.y - 0.5, p.z - rz * hw];
        b.quad(al, pl, pr, ar, 0x8f908b, [0, -1, 0]);
      }
      // low concrete edge walls (guard rails)
      G.sideWall(b, pts, -(hw + 0.55), -0.55, 0.85, 0xb7b8b1, 0.55);
      G.sideWall(b, pts, (hw + 0.55), -0.55, 0.85, 0xb7b8b1, 0.55);
      // continuous shared Jersey barrier on the median side of motorways
      if (hgt && r.side) {
        const lat = r.side * (hw + 0.95);
        G.sideWall(b, pts, lat, -0.45, 1.28, COL.barrier, 0.82);
        // amber reflectors along the barrier crown
        let acc = 0, next = 9;
        for (let i = 1; i < n; i++) {
          const a = pts[i - 1], p = pts[i], dx = p.x - a.x, dz = p.z - a.z, L = Math.hypot(dx, dz); if (L < 0.1) continue;
          while (next <= acc + L) {
            const t = (next - acc) / L, x = a.x + dx * t, z = a.z + dz * t, y = a.y + (p.y - a.y) * t + 1.29;
            addBox(b, x, y, z, 0.42, 0.16, 0.42, 0, COL.amber, { noFront: true, noBack: true, noLeft: true, noRight: true });
            next += 17;
          }
          acc += L;
        }
      }
      // support columns for elevated decks
      let acc = 0, nextCol = 18;
      for (let i = 1; i < n; i++) {
        const a = pts[i - 1], p = pts[i], dx = p.x - a.x, dz = p.z - a.z, L = Math.hypot(dx, dz); if (L < 0.1) continue;
        while (nextCol <= acc + L) {
          const t = (nextCol - acc) / L, x = a.x + dx * t, z = a.z + dz * t, y = a.y + (p.y - a.y) * t;
          if (y > 2.2) { const h = y - 0.55; addBox(b, x, 0, z, 2.3, h, 2.3, Math.atan2(-dz, dx), 0x9b9c96, { noTop: true }); }
          nextCol += 46;
        }
        acc += L;
      }
      // lane paint on elevated decks
      if (hgt || (link && (r.w >= 11))) {
        markLanes(b, pts, r, true);
      } else if (link) {
        G.dashes(b, pts, 0, 0.18, COL.white, 4, 6, 0.25);
      }
      return;
    }

    // ---- surface street: sidewalk apron, curb, asphalt ----
    G.ribbonTo(b, pts, hw + 2.15, COL.sidewalk, 0, 0.10);
    G.ribbonTo(b, pts, hw + 0.16, COL.curb, 0, 0.14);
    G.ribbonTo(b, pts, hw, COL.asphalt, 0, 0.19);
    markLanes(b, pts, r, false);
  }

  function markLanes(b, pts, r, elevated) {
    const hw = r.w / 2, hgt = /^(motorway|trunk)$/.test(r.h), link = /_link$/.test(r.h), kind = r.h;
    const yMark = 0.26;
    if (hgt) {
      // dashed white lane separators -> four lanes per carriageway (3 separators)
      for (const off of [-hw * 0.5, 0, hw * 0.5]) G.dashes(b, pts, off, 0.18, COL.white, 5, 7, yMark);
      // yellow line(s) on the median/barrier side
      const side = r.side || 1;
      G.ribbonTo(b, pts, 0.12, COL.yellow, side * (hw - 0.62), yMark + 0.005);
      if (!r.side) G.ribbonTo(b, pts, 0.12, COL.yellow, -(hw - 0.62), yMark + 0.005);
      return;
    }
    if (link) {
      G.ribbonTo(b, pts, 0.13, COL.white, -hw + 0.75, yMark);
      G.ribbonTo(b, pts, 0.13, COL.white, hw - 0.75, yMark);
      if (r.ow === 0) G.dashes(b, pts, 0, 0.16, COL.yellow, 5, 5, yMark);
      return;
    }
    // Surface roads
    if (r.ow !== 0) {
      // one-way street: white lane dividers (2 lanes each side on the wider grid streets)
      if (r.w >= 17) { for (const off of [-hw * 0.33, hw * 0.33]) G.dashes(b, pts, off, 0.17, COL.white, 5, 7, yMark); }
      else if (r.w >= 13.5) G.dashes(b, pts, 0, 0.16, COL.white, 5, 7, yMark);
      else G.dashes(b, pts, 0, 0.15, COL.white, 4, 8, yMark);
      return;
    }
    // two-way arterials / collectors
    if (kind === 'primary' || kind === 'secondary') {
      G.ribbonTo(b, pts, 0.11, COL.yellow, -0.22, yMark);
      G.ribbonTo(b, pts, 0.11, COL.yellow, 0.22, yMark);
      for (const off of [-hw * 0.5, hw * 0.5]) G.dashes(b, pts, off, 0.17, COL.white, 5, 7, yMark);
    } else if (kind === 'tertiary') {
      G.dashes(b, pts, 0, 0.16, COL.yellow, 5, 5, yMark);
      if (r.w >= 16.5) { for (const off of [-hw * 0.5, hw * 0.5]) G.dashes(b, pts, off, 0.16, COL.white, 4, 8, yMark); }
    } else if (kind === 'unclassified' || kind === 'living_street') {
      G.dashes(b, pts, 0, 0.14, COL.yellow, 4, 7, yMark - 0.01);
    }
    // residential streets stay unmarked (parking on both sides), as specified.
  }

  function buildGreens(map) {
    for (const g of map.greens) {
      const flat = g.p; if (!flat || flat.length < 4) continue;
      let cx = 0, cz = 0; const n = flat.length / 2;
      for (let i = 0; i < n; i++) { cx += flat[i * 2]; cz += flat[i * 2 + 1]; } cx /= n; cz /= n;
      const ck = getChunk(cx, cz), b = ck.b;
      if (g.t === 'rail') {
        const pts = []; for (let i = 0; i < n; i++) pts.push({ x: flat[i * 2], z: flat[i * 2 + 1], y: 0.02 });
        if (pts.length > 1) { G.ribbonTo(b, pts, 0.8, COL.rail, 0, 0.10); G.dashes(b, pts, 0, 0.16, 0x9a9388, 1.3, 1.3, 0.14); }
        continue;
      }
      const pts = []; for (let i = 0; i < n; i++) pts.push([flat[i * 2], flat[i * 2 + 1]]);
      const col = g.t === 'water' ? 0x2c84b8 : g.t === 'cemetery' ? 0x4c7a55 : g.t === 'forest' ? 0x3c7044 : g.t === 'grass' ? 0x7fae62 : 0x6ea85c;
      fillPoly(b, pts, g.t === 'water' ? 0.08 : 0.045, col);
    }
  }

  // ---------------- Build all chunks into meshes ---------------------------------
  function finalizeChunks(scene) {
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
    for (const ck of W.chunks.values()) {
      if (ck.b && !ck.b.empty) {
        const geo = ck.b.build();
        ck.b.P = null; ck.b.N = null; ck.b.C = null;
        const mesh = new THREE.Mesh(geo, mat); mesh.matrixAutoUpdate = false;
        mesh.frustumCulled = false; // visibility is distance-managed per chunk
        scene.add(mesh); ck.objects.push(mesh);
      }
      ck.built = true;
    }
  }

  W.chunks = new Map();
  W._ = { getChunk, addBox, addPanel, trFn, fillPoly, ptsOf, CH, COL, mat4: _m, quat: _q, vec: _v, scale: _s, Y_AXIS };
  W.finalizeChunks = finalizeChunks;
  // Chunks are 900 m squares. Only draw chunks whose footprint is within radius
  // of the camera; each chunk keeps its own scene objects in ck.objects.
  W.updateVisibility = function (x, z, radius) {
    const r = radius || 1500, r2 = r * r;
    for (const ck of W.chunks.values()) {
      const dx = Math.max(Math.abs(x - ck.cx) - CH / 2, 0);
      const dz = Math.max(Math.abs(z - ck.cz) - CH / 2, 0);
      const vis = dx * dx + dz * dz <= r2;
      if (ck.visible === vis) continue;
      ck.visible = vis;
      for (const o of ck.objects) o.visible = vis;
    }
  };
  W.buildBase = function (scene, map) {
    W.scene = scene; W.map = map; W.chunks.clear();
    // ground slab
    const groundTex = G.makeGroundTexture(); groundTex.wrapS = groundTex.wrapT = THREE.RepeatWrapping; groundTex.repeat.set(80, 52);
    const gm = new THREE.MeshLambertMaterial({ map: groundTex, color: 0x91ab73 });
    const gmesh = new THREE.Mesh(new THREE.PlaneGeometry(map.meta.width + 900, map.meta.height + 900), gm);
    gmesh.rotation.x = -Math.PI / 2; gmesh.position.set(0, -0.18, 0); gmesh.matrixAutoUpdate = false; gmesh.updateMatrix(); scene.add(gmesh);
    W.ground = gmesh;
    // roads
    for (const r of map.roads) buildOneRoad(r);
    buildGreens(map);
  };

  SBF.world = W;
})();
