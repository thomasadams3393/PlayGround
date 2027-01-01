// Houses, downtown buildings, arena, landmark anchors and colliders.
(function () {
  const U = SBF.util, G = SBF.geo, W = SBF.world, H = W._;
  const { getChunk, addBox, addPanel, trFn, fillPoly, Y_AXIS } = H;
  const WALLS = [0xf1d4a8, 0xe7c59a, 0xd6e2e8, 0xece2d1, 0xd8b596, 0xe4d6bf, 0xcbd8c6, 0xe8c6b6, 0xf2dfba, 0xcdd3dc];
  const ROOFS = [0x98503b, 0x7b4b3b, 0x8a5d49, 0x5e5650, 0x704237, 0x8e6b50, 0x6d4c41];
  const DOORS = [0x35627e, 0x913a32, 0x2f6b50, 0x5d4536, 0xc1923a, 0x3a5e7a, 0x7a3d51];
  const TRIM = 0xece6d8, GLASS = 0x345b74, TREE_GREENS = [0x3f8a48, 0x4e9d4f, 0x5aa858, 0x357c45, 0x67a94e, 0x438f52];
  const _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _m = new THREE.Matrix4(), _c = new THREE.Color();
  let colliders = [], cgrid = new Map(), stamp = null, qid = 0, cCell = 32;

  // -------------------------- instanced house models ---------------------------
  const variants = {};
  function buildVariant(style, floors) {
    const key = style + '-' + floors;
    if (variants[key]) return variants[key];
    const wb = new G.Builder(), db = new G.Builder();
    const BW = 12, BD = 9.5, y0 = 0.25, bh = floors === 2 ? 5.75 : 3.15, top = y0 + bh;
    const roof = ROOFS[style % ROOFS.length], door = DOORS[style % DOORS.length];
    // wall shell (white, tinted per instance)
    addBox(wb, 0, y0, 0, BW, bh, BD, 0, 0xffffff, { noTop: true });
    const rise = floors === 2 ? 1.55 : 1.95, eave = top + 0.08, ridge = eave + rise;
    wb.tri([-BW / 2, top, BD / 2], [-BW / 2, top, -BD / 2], [-BW / 2, ridge, 0], 0xffffff, [-1, 0, 0]);
    wb.tri([BW / 2, top, -BD / 2], [BW / 2, top, BD / 2], [BW / 2, ridge, 0], 0xffffff, [1, 0, 0]);
    // gable roof with overhang
    const ox = BW / 2 + 0.58, oz = BD / 2 + 0.58;
    db.quad([-ox, eave, oz], [ox, eave, oz], [ox, ridge, 0], [-ox, ridge, 0], roof, [0, 1, 0]);
    db.quad([ox, eave, -oz], [-ox, eave, -oz], [-ox, ridge, 0], [ox, ridge, 0], roof, [0, 1, 0]);
    const front = BD / 2 + 0.05;
    const win = (u, y, w, h, face, off) => {
      addPanel(db, 0, 0, 0, face || 0, u, y - 0.06, w + 0.22, h + 0.22, (off || front) + 0.004, TRIM);
      addPanel(db, 0, 0, 0, face || 0, u, y, w, h, (off || front) + 0.022, GLASS);
    };
    // lower front: picture window, entry door, garage door
    win(-3.65, y0 + 0.95, 1.5, 1.25);
    addPanel(db, 0, 0, 0, 0, -0.7, y0 + 0.02, 1.26, 2.2, front + 0.004, TRIM);
    addPanel(db, 0, 0, 0, 0, -0.7, y0 + 0.04, 1.02, 2.06, front + 0.024, door);
    addPanel(db, 0, 0, 0, 0, 3.35, y0 + 0.02, 3.16, 2.36, front + 0.004, TRIM);
    addPanel(db, 0, 0, 0, 0, 3.35, y0 + 0.04, 2.9, 2.12, front + 0.024, 0xd3cec0);
    for (let k = 1; k <= 3; k++) addPanel(db, 0, 0, 0, 0, 3.35, y0 + 0.04 + k * 0.5, 2.9, 0.06, front + 0.035, 0xa8a396);
    if (floors === 2) {
      for (const u of [-3.75, 0, 3.75]) win(u, 4.25, 1.45, 1.2);
    }
    // side windows (both sides, every floor)
    for (const face of [2, 3]) {
      const off = BW / 2 + 0.05;
      for (let f = 0; f < floors; f++) {
        const yy = (f === 0 ? y0 + 0.95 : 4.25);
        for (const z of [-2.25, 2.25]) win(z, yy, 1.25, 1.15, face, off);
      }
    }
    // front porch: slab, posts, roof, step
    addBox(db, -0.7, 0.16, BD / 2 + 1.0, 3.5, 0.18, 2.0, 0, 0xbdb8aa);
    for (const sx of [-1.5, 1.5]) addBox(db, -0.7 + sx, 0.34, BD / 2 + 1.85, 0.2, 2.66, 0.2, 0, 0xece6d8);
    addBox(db, -0.7, 2.99, BD / 2 + 1.02, 3.9, 0.2, 2.3, 0, roof, { topColor: 0x6e5140 });
    addBox(db, -0.7, 0.04, BD / 2 + 2.18, 2.2, 0.14, 0.5, 0, 0xa9a69c);
    // chimney on most models
    addBox(db, -3.3, top - 0.6, -1.5, 0.8, ridge + 0.55 - (top - 0.6), 0.8, 0, 0xa8604c);
    // eave shadow line
    addBox(db, 0, top - 0.04, BD / 2 + 0.02, BW + 0.1, 0.12, 0.16, 0, 0xd2cbbb, { noTop: true });
    const v = { wall: wb.build(), detail: db.build(), wallMat: new THREE.MeshLambertMaterial({ color: 0xffffff }), detailMat: new THREE.MeshLambertMaterial({ vertexColors: true }) };
    variants[key] = v; return v;
  }

  function bucketHouse(x, z, a, wd, dp, fl, style, seed, gs) {
    const ck = getChunk(x, z);
    const key = (style % 7) + '-' + (fl >= 2 ? 2 : 1);
    let bk = ck.houses.get(key); if (!bk) ck.houses.set(key, bk = { mats: [], cols: [] });
    _q.setFromAxisAngle(Y_AXIS, a);
    _p.set(x, 0, z); _s.set((gs < 0 ? -1 : 1) * (wd / 12), 0.96 + ((seed >> 3) % 5) * 0.025, dp / 9.5);
    _m.compose(_p, _q, _s);
    bk.mats.push(_m.clone()); bk.cols.push(WALLS[(seed + style * 3) % WALLS.length]);
  }
  function addTree(cx, cz, u, v, a, seed, k) {
    const ck = getChunk(cx, cz);
    if (!ck.trees) ck.trees = { mats: [], cols: [] };
    const dx = u * Math.cos(a) + v * Math.sin(a), dz = -u * Math.sin(a) + v * Math.cos(a);
    const x = cx + dx, z = cz + dz;
    const sc = 0.78 + ((seed + k * 17) % 9) * 0.045;
    _q.setFromAxisAngle(Y_AXIS, (seed * 0.37 + k) % 6.28);
    _p.set(x, 0, z); _s.set(sc, sc * (0.9 + ((seed + k) % 5) * 0.05), sc);
    _m.compose(_p, _q, _s);
    ck.trees.mats.push(_m.clone()); ck.trees.cols.push(TREE_GREENS[(seed + k * 5) % TREE_GREENS.length]);
    return [x, z];
  }
  function addCollider(c) { colliders.push(c); return c; }
  function addBoxCollider(x, z, yaw, hx, hz, h) {
    return addCollider({ x, z, c: Math.cos(yaw), s: Math.sin(yaw), hx, hz, h, circle: false });
  }
  function addPolyCollider(pts, h) {
    let cx = 0, cz = 0; for (const p of pts) { cx += p[0]; cz += p[1]; } cx /= pts.length; cz /= pts.length;
    let li = 0, ld = 0;
    for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; const d = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2; if (d > ld) { ld = d; li = i; } }
    const a = pts[li], b = pts[(li + 1) % pts.length], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1;
    const yaw = Math.atan2(-dz / L, dx / L), c = Math.cos(yaw), s = Math.sin(yaw);
    let minU = 1e9, maxU = -1e9, minV = 1e9, maxV = -1e9;
    for (const p of pts) { const px = p[0] - cx, pz = p[1] - cz; const u = px * c - pz * s, v = px * s + pz * c; if (u < minU) minU = u; if (u > maxU) maxU = u; if (v < minV) minV = v; if (v > maxV) maxV = v; }
    const mu = (minU + maxU) / 2, mv = (minV + maxV) / 2;
    const ox = cx + mu * c + mv * s, oz = cz - mu * s + mv * c;
    return addCollider({ x: ox, z: oz, c, s, hx: (maxU - minU) / 2 + 0.45, hz: (maxV - minV) / 2 + 0.45, h, circle: false });
  }

  // --------------------------- special arena / statue ---------------------------
  function buildArena(bld, ck, scene) {
    const b = ck.b, pts = bld.p, c = G.centroid(pts);
    let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9;
    for (const p of pts) { minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]); minZ = Math.min(minZ, p[1]); maxZ = Math.max(maxZ, p[1]); }
    const rx = (maxX - minX) / 2 * 1.06, rz = (maxZ - minZ) / 2 * 1.06, cx = c[0], cz = c[1];
    W.arena = { x: cx, z: cz, rx, rz };
    const seg = 32, bot = 0, topY = 27, wallCol = 0xd8d4c8, glassCol = 0x2f637d;
    const ring = (rad, y, k) => { const out = []; for (let i = 0; i < seg; i++) { const ang = i / seg * Math.PI * 2; out.push([cx + Math.cos(ang) * rx * rad, y, cz + Math.sin(ang) * rz * rad]); } return out; };
    const r0 = ring(1, bot, 0), r1 = ring(1, topY, 0), r2 = ring(0.97, topY + 0.6, 0);
    for (let i = 0; i < seg; i++) {
      const j = (i + 1) % seg, ang = (i + 0.5) / seg * Math.PI * 2;
      const hint = [Math.cos(ang), 0, Math.sin(ang) * rx / rz];
      b.quad(r0[i], r0[j], r1[j], r1[i], wallCol, hint);
      // lower glass band and upper window ribbon
      const g0 = ring(1.008, 0.8, 0), g1 = ring(1.008, 8.2, 0);
      b.quad(g0[i], g0[j], g1[j], g1[i], glassCol, hint);
      const u0 = ring(1.008, 18.5, 0), u1 = ring(1.008, 21.2, 0);
      b.quad(u0[i], u0[j], u1[j], u1[i], glassCol, hint);
      // roof cap
      b.tri([cx, topY + 0.5, cz], r1[i], r1[j], 0x99a5a8, [0, 1, 0]);
      // buttress ribs
      if (i % 2 === 0) addBox(b, r1[i][0] * 1.005, 0, r1[i][2] * 1.005, 1.2, topY + 0.3, 1.8, -((i + 0.5) / seg * Math.PI * 2), 0xe6e1d5, { topColor: 0xc5c0b4 });
    }
    // raised crown roof
    const d0 = ring(0.64, topY + 0.4, 0), d1 = ring(0.56, 34, 0), d2 = ring(0.25, 36.5, 0);
    for (let i = 0; i < seg; i++) {
      const j = (i + 1) % seg, ang = (i + 0.5) / seg * Math.PI * 2, hint = [Math.cos(ang), 0, Math.sin(ang)];
      b.quad(d0[i], d0[j], d1[j], d1[i], 0xb8c0c0, hint);
      b.quad(d1[i], d1[j], d2[j], d2[i], 0x8f9da1, hint);
    }
    for (let i = 0; i < seg; i++) { const j = (i + 1) % seg; b.tri([cx, 36.8, cz], d2[i], d2[j], 0x758589, [0, 1, 0]); }
    // entry pylons and canopy on north side (toward downtown)
    addBox(b, cx, 0, cz - rz - 5, 26, 7.5, 8, 0, 0xcbc6b9);
    addBox(b, cx, 7.5, cz - rz - 5.5, 30, 0.7, 12, 0, 0xb2473c);
    addBox(b, cx - 11, 0, cz - rz - 8.5, 1.1, 9.5, 1.1, 0, 0xe7e2d6);
    addBox(b, cx + 11, 0, cz - rz - 8.5, 1.1, 9.5, 1.1, 0, 0xe7e2d6);
    addCollider({ x: cx, z: cz, circle: true, r: Math.max(rx, rz) * 0.93, h: 37 });
    // arena lettering (textured planes on both main faces)
    const tex = G.makeTextTexture('BOK CENTER', { w: 1024, h: 192, bg: '#18384b', border: '#f4ecd9', size: 106 });
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide });
    for (const sgn of [-1, 1]) {
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(28, 5.4), mat);
      mesh.position.set(cx, 14.2, cz + sgn * (rz * 1.012)); mesh.rotation.y = sgn > 0 ? 0 : Math.PI;
      scene.add(mesh); ck.objects.push(mesh);
    }
  }
  function buildDriller(scene) {
    const lm = (W.map.landmarks || []).find(l => /golden driller/i.test(l.n)); if (!lm) return;
    const b = getChunk(lm.x, lm.z).b, gold = 0xd9a93d, dark = 0x9a7122;
    addBox(b, lm.x, 0, lm.z, 7, 1.2, 7, 0, 0x85827b);
    for (const sx of [-1.4, 1.4]) addBox(b, lm.x + sx, 1.2, lm.z, 2.0, 9.5, 2.2, 0, gold);
    addBox(b, lm.x, 10.4, lm.z, 5.6, 7.2, 3.0, 0, gold);
    addBox(b, lm.x - 4.2, 10.6, lm.z, 1.8, 8.6, 1.9, 0, gold, { topColor: dark });
    addBox(b, lm.x + 4.2, 10.4, lm.z, 1.8, 6.8, 1.9, 0.25, gold, { topColor: dark });
    addBox(b, lm.x, 17.6, lm.z, 2.7, 2.7, 2.6, 0, gold);
    addBox(b, lm.x, 20.2, lm.z, 3.7, 0.8, 3.4, 0, 0x9b7224);
    addBox(b, lm.x, 20.9, lm.z, 2.2, 1.7, 2.1, 0, 0x9b7224);
    addCollider({ x: lm.x, z: lm.z, circle: true, r: 4.8, h: 23 });
  }

  // ------------------------------ city buildings --------------------------------
  const PAL = {
    office: [0x8fa7ba, 0x7e97ac, 0xa9bac8, 0x738ca1, 0x9eb0bf, 0xbbc6cf],
    commercial: [0xc9b8a3, 0xb7a793, 0xd6c5ae, 0xa99988, 0xbfae9c, 0xd1bfa9],
    retail: [0xd7c3a8, 0xc8b08d, 0xe0cdb0, 0xb99e7e],
    apartments: [0xc9aa8e, 0xb89a82, 0xd8bca1, 0xa88d7b],
    hotel: [0xbaa48e, 0xa8927f, 0xcab49e],
    church: [0xe3d9c7, 0xd7cdbb, 0xcfc4b2],
    school: [0xd9b58a, 0xc6a077, 0xe0c49d],
    hospital: [0xd6dad8, 0xc4cac9, 0xe3e5e1],
    industrial: [0xa6a39a, 0x96948d, 0xb5b1a6],
    stadium: [0xd5d0c4], parking: [0x8e9398, 0x9ca0a3], civic: [0xc8c1b4, 0xbab3a6, 0xd9d2c5]
  };
  function scaledPts(pts, cx, cz, k) { return pts.map(p => [cx + (p[0] - cx) * k, cz + (p[1] - cz) * k]); }
  function edgeRibbon(b, pts, cx, cz, k, y, h, color, inset, bay) {
    const sp = scaledPts(pts, cx, cz, k), n = sp.length;
    for (let i = 0; i < n; i++) {
      const a = sp[i], q = sp[(i + 1) % n], dx = q[0] - a[0], dz = q[1] - a[1], L = Math.hypot(dx, dz); if (L < 1.2) continue;
      const ux = dx / L, uz = dz / L; let nx = -uz, nz = ux;
      if ((a[0] - cx) * nx + (a[1] - cz) * nz < 0) { nx = -nx; nz = -nz; }
      const off = 0.07, ox = nx * off, oz = nz * off;
      const count = bay ? Math.max(1, Math.round(L / bay)) : 1;
      for (let k2 = 0; k2 < count; k2++) {
        const t0 = k2 / count, t1 = (k2 + 1) / count;
        const g = bay ? (1.0 / L) * 0.7 : 0;
        if (t1 - t0 <= g * 2 + 0.02) continue;
        const s0 = t0 + g, s1 = t1 - g;
        const p0 = [a[0] + dx * s0 + ox, y, a[1] + dz * s0 + oz], p1 = [a[0] + dx * s1 + ox, y, a[1] + dz * s1 + oz];
        b.quad(p0, p1, [p1[0], y + h, p1[2]], [p0[0], y + h, p0[2]], color, [nx, 0, nz]);
      }
    }
  }
  function buildOneBuilding(bld, ck, scene) {
    const pts = bld.p, h = bld.h;
    if (bld.n === 'BOK Center') { buildArena(bld, ck, scene); return; }
    const c = G.centroid(pts), b = ck.b;
    const pal = PAL[bld.c] || PAL.commercial, col = pal[bld.seed % pal.length];
    const high = h >= 45, glass = bld.c === 'office' || bld.c === 'hotel' ? 0x2f536b : 0x3c627a;
    const roofCol = 0x666a6d;
    if (high) {
      const podH = Math.min(17, h * 0.3), pc = scaledPts(pts, c[0], c[1], 1.12), pcol = U.mixHex(col, 0xe8e2d6, 0.25);
      for (let i = 0; i < pc.length; i++) {
        const a = pc[i], q = pc[(i + 1) % pc.length], dx = q[0] - a[0], dz = q[1] - a[1], L = Math.hypot(dx, dz) || 1;
        let nx = -dz / L, nz = dx / L; if ((a[0] - c[0]) * nx + (a[1] - c[1]) * nz < 0) { nx = -nx; nz = -nz; }
        b.quad([a[0], 0, a[1]], [q[0], 0, q[1]], [q[0], podH, q[1]], [a[0], podH, a[1]], pcol, [nx, 0, nz]);
      }
      fillPoly(b, pc, podH, U.mixHex(pcol, 0x555a5e, 0.3));
      edgeRibbon(b, pts, c[0], c[1], 1.12, 0.7, 3.4, GLASS, 0, 6);
      edgeRibbon(b, pc, c[0], c[1], 1.002, 5.0, 1.8, U.mixHex(glass, pcol, 0.2), 0, 7);
      // upper shaft walls
      const yBase = podH;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], q = pts[(i + 1) % pts.length], dx = q[0] - a[0], dz = q[1] - a[1], L = Math.hypot(dx, dz) || 1;
        let nx = -dz / L, nz = dx / L; if ((a[0] - c[0]) * nx + (a[1] - c[1]) * nz < 0) { nx = -nx; nz = -nz; }
        b.quad([a[0], yBase, a[1]], [q[0], yBase, q[1]], [q[0], h, q[1]], [a[0], h, a[1]], col, [nx, 0, nz]);
      }
      const fh = Math.max(3.2, Math.min(4.2, h / Math.max(1, bld.lv)));
      const start = Math.ceil(yBase / fh) + 1;
      for (let f = start; f * fh + 2.2 < h; f++) {
        if (f % 5 === 0) edgeRibbon(b, pts, c[0], c[1], 1.002, f * fh + 1.1, fh * 0.52, U.mixHex(col, 0xffffff, 0.32), 0, 0);
        edgeRibbon(b, pts, c[0], c[1], 1.002, f * fh + 1.0, fh * 0.52, glass, 0, 8);
      }
      // crown / roof mechanical floors
      fillPoly(b, pts, h, roofCol);
      const roofTop = addBox(b, c[0], h, c[1], Math.min(18, Math.max(5, Math.sqrt((pts[0][0] - c[0]) ** 2 + (pts[0][1] - c[1]) ** 2))), 2.8, Math.min(14, Math.max(5, Math.sqrt((pts[0][0] - c[0]) ** 2 + (pts[0][1] - c[1]) ** 2))), 0, 0x8a9094);
      if (h >= 70) {
        addBox(b, c[0], h + 2.8, c[1], 3.2, 4.2, 3.2, 0, 0x757c81);
        addBox(b, c[0], h + 7, c[1], 0.35, 11, 0.35, 0, 0xdedede);
        addBox(b, c[0], h + 17.5, c[1], 0.7, 0.7, 0.7, 0, 0xff5a4a, { topColor: 0xff5a4a });
      }
      if (bld.n === 'BOK Tower') {
        addBox(b, c[0], h, c[1], 9, 3.2, 9, 0, 0xd8d0bd);
        addBox(b, c[0], h + 3.2, c[1], 5.5, 2.8, 5.5, 0, 0xcfc5ae);
        addBox(b, c[0], h + 6, c[1], 0.5, 8.5, 0.5, 0, 0xe7e2d4);
      }
    } else {
      // low/mid building walls
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], q = pts[(i + 1) % pts.length], dx = q[0] - a[0], dz = q[1] - a[1], L = Math.hypot(dx, dz) || 1;
        let nx = -dz / L, nz = dx / L; if ((a[0] - c[0]) * nx + (a[1] - c[1]) * nz < 0) { nx = -nx; nz = -nz; }
        b.quad([a[0], 0, a[1]], [q[0], 0, q[1]], [q[0], h, q[1]], [a[0], h, a[1]], col, [nx, 0, nz]);
      }
      fillPoly(b, pts, h, roofCol);
      const store = bld.c === 'commercial' || bld.c === 'retail' || bld.c === 'civic' || bld.c === 'apartments';
      if (store) {
        edgeRibbon(b, pts, c[0], c[1], 1.003, 0.45, Math.min(2.8, h * 0.38), GLASS, 0, 5.2);
        if (h > 5) edgeRibbon(b, pts, c[0], c[1], 1.004, 3.45, 0.42, [0xb5483e, 0x2f8172, 0xc78b2f, 0x3f639c][bld.seed % 4], 0, 0);
        if (bld.lv > 1 || h > 7) {
          const fh = Math.max(3.2, Math.min(4.2, h / Math.max(1, bld.lv)));
          for (let f = 1; f * fh + 1.8 < h; f++) edgeRibbon(b, pts, c[0], c[1], 1.003, f * fh + 0.9, 1.55, glass, 0, 4.5);
        }
      } else if (h >= 9) {
        const fh = Math.max(3.2, Math.min(4.2, h / Math.max(1, bld.lv)));
        for (let f = 0; f * fh + 1.8 < h; f++) edgeRibbon(b, pts, c[0], c[1], 1.003, f * fh + 1.0, 1.45, glass, 0, 5.5);
      }
      if (h >= 6 && bld.seed % 3 === 0) {
        const s = 4 + (bld.seed % 5) * 1.5;
        addBox(b, c[0] + ((bld.seed % 7) - 3), h, c[1] + ((bld.seed % 5) - 2), s, 1.8 + (bld.seed % 3) * 0.7, s * 0.8, 0, 0x84898c);
      }
    }
    if (bld.n === 'BOK Tower' || h >= 45) addCollider({ x: c[0], z: c[1], circle: true, r: Math.min(22, Math.max(7, Math.sqrt((pts[0][0] - c[0]) ** 2 + (pts[0][1] - c[1]) ** 2) * 0.92)), h });
    else addPolyCollider(pts, h);
  }

  W.buildStructures = function (scene, map) {
    colliders = []; W.colliders = colliders;
    // 1. all baked houses
    for (const hs of map.houses) {
      const x = hs[0], z = hs[1], a = hs[2], wd = hs[3], dp = hs[4], fl = hs[5], style = hs[6], seed = hs[7], gs = hs[8] | 0, cars = hs[9] | 0, trees = hs[12] == null ? 1 : hs[12];
      bucketHouse(x, z, a, wd, dp, fl, style, seed, gs);
      addBoxCollider(x, z, a, wd / 2 + 0.3, dp / 2 + 0.3, fl === 2 ? 7.4 : 4.7);
      // yard trees (instanced in the same chunk)
      if (trees > 0) addTree(x, z, (gs < 0 ? 1 : -1) * wd * 0.31, dp / 2 + 5.0, a, seed, 0);
      if (trees > 1) addTree(x, z, (gs < 0 ? -1 : 1) * wd * 0.42, dp / 2 + 7.2, a, seed, 1);
    }
    // 2. the internally anchored home: detailed owner house + guaranteed neighbour row
    const hb = map.homeBase, ck = getChunk(hb.x, hb.z), b = ck.b, a = hb.a, gs = Math.sign(hb.x - hb.streetX) || 1;
    const T = trFn(hb.x, hb.z, a);
    const HW = 11.6, HD = 9.4, y0 = 0.35, bh = 5.85, top = y0 + bh, eave = top + 0.1, ridge = eave + 1.65, roof = 0x7a4538;
    // lawn + driveway + walk
    b.quad(T(-HW / 2 - 1.2, 0.035, HD / 2), T(HW / 2 + 1.2, 0.035, HD / 2), T(HW / 2 + 1.2, 0.035, HD / 2 + 9.6), T(-HW / 2 - 1.2, 0.035, HD / 2 + 9.6), 0x5f9d58, [0, 1, 0]);
    addBox(b, ...T(gs * (HW / 2 - 1.1), 0, HD / 2 + 4.8).filter((_, i) => i !== 1), 3.0, 0.08, 9.8, a, 0xbdb9ad, { noTop: true });
    // house shell
    addBox(b, hb.x, y0, hb.z, HW, bh, HD, a, 0xe9d4b3, { noTop: true });
    b.tri(T(-HW / 2, top, HD / 2), T(-HW / 2, top, -HD / 2), T(-HW / 2, ridge, 0), 0xe9d4b3, [-Math.cos(a), 0, Math.sin(a)]);
    b.tri(T(HW / 2, top, -HD / 2), T(HW / 2, top, HD / 2), T(HW / 2, ridge, 0), 0xe9d4b3, [Math.cos(a), 0, -Math.sin(a)]);
    const ox = HW / 2 + 0.62, oz = HD / 2 + 0.62;
    b.quad(T(-ox, eave, oz), T(ox, eave, oz), T(ox, ridge, 0), T(-ox, ridge, 0), roof, [0, 1, 0]);
    b.quad(T(ox, eave, -oz), T(-ox, eave, -oz), T(-ox, ridge, 0), T(ox, ridge, 0), roof, [0, 1, 0]);
    const front = HD / 2 + 0.06, win = (u, y, w, h) => { addPanel(b, hb.x, hb.z, a, 0, u, y - 0.07, w + 0.24, h + 0.24, front, TRIM); addPanel(b, hb.x, hb.z, a, 0, u, y, w, h, front + 0.02, 0x2d5875); };
    win(-3.8, 1.1, 1.55, 1.3); win(-3.8, 4.25, 1.55, 1.25); win(0.9, 4.25, 1.4, 1.25); win(4.1, 4.25, 1.4, 1.25);
    addPanel(b, hb.x, hb.z, a, 0, 0.9, y0 + 0.05, 1.18, 2.1, front, 0x2f6f65);
    addPanel(b, hb.x, hb.z, a, 0, 4.15, y0 + 0.05, 2.5, 2.1, front, 0x8d8f8d);
    // wraparound front porch, painted posts and a broad roof
    addBox(b, ...T(0.4, 0, HD / 2 + 1.15).filter((_, i) => i !== 1), 4.9, 0.2, 2.3, a, 0xbcb6a8);
    for (const u of [-1.7, 0.4, 2.5]) addBox(b, ...T(u, 0, HD / 2 + 2.1).filter((_, i) => i !== 1), 0.24, 2.75, 0.24, a, 0xf1ebdc);
    addBox(b, ...T(0.4, 3.05, HD / 2 + 1.15).filter((_, i) => i !== 1), 5.5, 0.22, 2.6, a, roof);
    addBox(b, ...T(-3.2, top - 0.5, -1.2).filter((_, i) => i !== 1), 0.85, 3.3, 0.85, a, 0xa6604a);
    addBox(b, ...T(gs * (HW / 2 + 2.2), 0, 0.4).filter((_, i) => i !== 1), 3.1, 0.2, 2.4, a, 0x928a6a); // trash bins / shed hint
    // white picket fence along both sides of the yard
    for (const side of [-1, 1]) {
      for (let k = 0; k < 4; k++) addBox(b, ...T(side * (HW / 2 + 0.7), 0.05, HD / 2 + 1.1 + k * 2.6).filter((_, i) => i !== 1), 0.16, 1.25, 0.16, a, 0xf4f1e8);
      addBox(b, ...T(side * (HW / 2 + 0.7), 0.55, HD / 2 + 5.0).filter((_, i) => i !== 1), 0.12, 0.14, 8.0, a, 0xf4f1e8);
    }
    addTree(hb.x, hb.z, -gs * 4.0, HD / 2 + 5.2, a, 42, 0);
    addTree(hb.x, hb.z, gs * 4.9, HD / 2 + 6.8, a, 77, 1);
    addBox(hb.x, 0, hb.z, 0, 0, 0, 0, 0, 0x000000, { noTop: true, noFront: true, noBack: true, noLeft: true, noRight: true }); // no-op keeps builder alive
    addBoxCollider(hb.x, hb.z, a, HW / 2 + 0.45, HD / 2 + 0.45, 7.8);

    // 3. instanced houses (chunked)
    for (const ck2 of W.chunks.values()) {
      for (const [key, bk] of ck2.houses) {
        const v = buildVariant(+key.split('-')[0], +key.split('-')[1]);
        const n = bk.mats.length;
        const wall = new THREE.InstancedMesh(v.wall, v.wallMat, n);
        const detail = new THREE.InstancedMesh(v.detail, v.detailMat, n);
        for (let i = 0; i < n; i++) {
          wall.setMatrixAt(i, bk.mats[i]); detail.setMatrixAt(i, bk.mats[i]);
          wall.setColorAt(i, _c.setHex(bk.cols[i]));
        }
        wall.instanceMatrix.needsUpdate = true; detail.instanceMatrix.needsUpdate = true; if (wall.instanceColor) wall.instanceColor.needsUpdate = true;
        wall.frustumCulled = false; detail.frustumCulled = false; wall.matrixAutoUpdate = false; detail.matrixAutoUpdate = false;
        ck2.objects.push(wall, detail); scene.add(wall, detail);
      }
      ck2.houses.clear();
      // yard trees as two instanced meshes (trunk + canopy)
      if (ck2.trees && ck2.trees.mats.length) {
        const n = ck2.trees.mats.length;
        if (!W.treeGeo) {
          const tb = new G.Builder(); addBox(tb, 0, 0, 0, 0.38, 2.8, 0.38, 0, 0xffffff, { noTop: true }); W.treeTrunk = tb.build();
          const cb = new G.Builder(); const seg = 6, R = 1.9, topY = 5.8, eqY = 3.65, botY = 2.0;
          for (let i = 0; i < seg; i++) {
            const a0 = i / seg * Math.PI * 2, a1 = (i + 1) / seg * Math.PI * 2;
            const x0 = Math.cos(a0) * R, z0 = Math.sin(a0) * R, x1 = Math.cos(a1) * R, z1 = Math.sin(a1) * R;
            cb.tri([0, topY, 0], [x0, eqY, z0], [x1, eqY, z1], 0xffffff, [Math.cos((a0 + a1) / 2), 0.5, Math.sin((a0 + a1) / 2)]);
            cb.tri([0, botY, 0], [x1, eqY, z1], [x0, eqY, z0], 0xffffff, [Math.cos((a0 + a1) / 2), -0.2, Math.sin((a0 + a1) / 2)]);
          }
          W.treeGeo = cb.build();
        }
        const trunkMat = new THREE.MeshLambertMaterial({ color: 0x76543a });
        const canopyMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
        const trunk = new THREE.InstancedMesh(W.treeTrunk, trunkMat, n), canopy = new THREE.InstancedMesh(W.treeGeo, canopyMat, n);
        for (let i = 0; i < n; i++) { trunk.setMatrixAt(i, ck2.trees.mats[i]); canopy.setMatrixAt(i, ck2.trees.mats[i]); canopy.setColorAt(i, _c.setHex(ck2.trees.cols[i])); }
        trunk.instanceMatrix.needsUpdate = true; canopy.instanceMatrix.needsUpdate = true; if (canopy.instanceColor) canopy.instanceColor.needsUpdate = true;
        trunk.frustumCulled = false; canopy.frustumCulled = false; trunk.matrixAutoUpdate = false; canopy.matrixAutoUpdate = false;
        ck2.objects.push(trunk, canopy); scene.add(trunk, canopy);
      }
      ck2.trees = null;
    }

    // 4. buildings
    for (const bld of map.buildings) {
      const c = G.centroid(bld.p), ck2 = getChunk(c[0], c[1]);
      buildOneBuilding(bld, ck2, scene);
    }
    buildDriller(scene);
    // 5. collider spatial hash
    cgrid = new Map(); W.colliderGrid = cgrid;
    for (let i = 0; i < colliders.length; i++) {
      const c = colliders[i], rad = c.circle ? c.r : Math.hypot(c.hx, c.hz);
      const x0 = Math.floor((c.x - rad) / cCell), x1 = Math.floor((c.x + rad) / cCell), z0 = Math.floor((c.z - rad) / cCell), z1 = Math.floor((c.z + rad) / cCell);
      for (let ix = x0; ix <= x1; ix++) for (let iz = z0; iz <= z1; iz++) {
        const k = ix + ',' + iz; let a2 = cgrid.get(k); if (!a2) cgrid.set(k, a2 = []); a2.push(i);
      }
    }
    stamp = new Int32Array(colliders.length);
  };

  // Resolve player against building/house footprints. Mutates a {x,z} and returns hit normal.
  W.resolveColliders = function (pos, py, radius) {
    if (!cgrid.size) return null;
    qid++;
    const ix = Math.floor(pos.x / cCell), iz = Math.floor(pos.z / cCell), R = Math.ceil(radius / cCell) + 1;
    let hit = null;
    for (let ax = ix - R; ax <= ix + R; ax++) for (let az = iz - R; az <= iz + R; az++) {
      const arr = cgrid.get(ax + ',' + az); if (!arr) continue;
      for (const idx of arr) {
        if (stamp[idx] === qid) continue; stamp[idx] = qid;
        const c = colliders[idx]; if (py > c.h + 0.8) continue;
        const dx = pos.x - c.x, dz = pos.z - c.z;
        if (c.circle) {
          const d = Math.hypot(dx, dz), min = c.r + radius; if (d >= min || d < 1e-5) continue;
          const nx = dx / d, nz = dz / d, push = min - d; pos.x += nx * push; pos.z += nz * push; hit = { nx, nz };
        } else {
          const lx = dx * c.c - dz * c.s, lz = dx * c.s + dz * c.c;
          const ex = c.hx + radius, ez = c.hz + radius;
          if (Math.abs(lx) >= ex || Math.abs(lz) >= ez) continue;
          const px = ex - Math.abs(lx), pz = ez - Math.abs(lz);
          if (px < pz) { const sg = lx >= 0 ? 1 : -1; const wx = sg * px * c.c, wz = -sg * px * c.s; pos.x += wx; pos.z += wz; hit = { nx: sg * c.c, nz: -sg * c.s }; }
          else { const sg = lz >= 0 ? 1 : -1; const wx = sg * pz * c.s, wz = sg * pz * c.c; pos.x += wx; pos.z += wz; hit = { nx: sg * c.s, nz: sg * c.c }; }
        }
      }
    }
    return hit;
  };
  W.colliderCount = function () { return colliders.length; };
})();
