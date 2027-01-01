// Procedural cartoon-3D vehicles: detailed hero cars, traffic instances, parked cars and the garage fleet.
(function () {
  const U = SBF.util;
  const C = {};

  // ------- fleet (9 signature/custom cars + exactly one taxi, extra garage car) -------------
  C.FLEET = [
    { id: 'chiron', name: 'Midnight Reaper', type: 'hyper', color: 0x12408f, colorName: 'Bugatti Blue', driver: 'beann', tag: 'Beann · S-tier', stat: { speed: 98, accel: 96, handling: 86, grip: 92 }, blurb: 'Blue-over-black Chiron energy. Fastest thing on the IDL, and it knows it.' },
    { id: 'overtime', name: 'Overtime', type: 'muscle', color: 0x15161a, colorName: 'Assistant Black', driver: 'nigga', tag: 'The Assistant · S-tier', stat: { speed: 91, accel: 88, handling: 78, grip: 82 }, blurb: 'Blacked-out muscle with gold pinstripe. Not your assistant. The assistant.' },
    { id: 'charger', name: 'Charger', type: 'muscle', color: 0x101114, colorName: 'Charger Black', driver: 'todd', tag: 'Todd', stat: { speed: 90, accel: 87, handling: 80, grip: 83 }, blurb: 'Big smile, black Charger, silver chain. The hood scoop is load-bearing.' },
    { id: 'fourtwenty', name: 'Four-Twenty Express', type: 'wagon', color: 0x7b2f3c, colorName: 'Oxblood', driver: 'scott', tag: 'Scott (goes by Scott)', stat: { speed: 81, accel: 80, handling: 83, grip: 84 }, blurb: 'Long-roof cruiser. Kevin is not in this car. It is Scott. Scott.' },
    { id: 'roundtrip', name: 'Round Trip', type: 'compact', color: 0xe36b4f, colorName: 'Coral', driver: 'tonya', tag: 'Tonya', stat: { speed: 76, accel: 76, handling: 88, grip: 86 }, blurb: 'Small, loud, gets there. Three espressos in a two-seat economy.' },
    { id: 'booster', name: 'Booster Rocket', type: 'hatch', color: 0xf2c33c, colorName: 'School Bus Yellow', driver: 'allen', tag: 'Allen · kid co-pilot', stat: { speed: 74, accel: 78, handling: 88, grip: 86 }, blurb: 'Hatchback with a booster-seat headrest. No smoking, no drinking, all snacks.' },
    { id: 'sidequest', name: 'Side Quest', type: 'tuner', color: 0x6b3bd6, colorName: 'Midnight Violet', driver: 'toby', tag: 'Toby', stat: { speed: 88, accel: 86, handling: 96, grip: 90 }, blurb: 'Tuner wing, green stripe, wide eyes. Takes the exit nobody asked for.' },
    { id: 'pending', name: 'Pending Confirmation', type: 'truck', color: 0xc7ccd1, colorName: 'Raw Stainless', driver: 'eli', tag: 'Eli · style pending', stat: { speed: 86, accel: 85, handling: 72, grip: 88 }, blurb: 'Cybertruck shape, color and style pending Eli’s confirmation. Stainless for now.' },
    { id: 'custom', name: 'Your Call', type: 'sedan', color: 0x2c9d99, colorName: 'Teal', driver: 'custom', tag: 'Custom driver', stat: { speed: 81, accel: 81, handling: 84, grip: 85 }, blurb: 'The custom seat starter. Repaint it and make it yours.' },
    { id: 'taxi', name: 'Tulsa Twister Cab', type: 'taxi', color: 0xf4b41c, colorName: 'Cab Yellow', driver: null, special: true, stat: { speed: 80, accel: 80, handling: 82, grip: 83 }, blurb: 'The only taxi in the whole build. Extra garage car — nobody starts the night in it.' },
  ];
  C.CAR_BY_ID = {}; for (const c of C.FLEET) C.CAR_BY_ID[c.id] = c;
  C.PAINTS = [
    { name: 'Bugatti Blue', hex: 0x12408f }, { name: 'Midnight Black', hex: 0x111216 }, { name: 'Charger Black', hex: 0x101114 },
    { name: 'Pearl White', hex: 0xe9e7df }, { name: 'Cab Yellow', hex: 0xf4b41c }, { name: 'Sunset Orange', hex: 0xe66b31 },
    { name: 'Coral', hex: 0xe36b4f }, { name: 'Four-Twenty Green', hex: 0x3c8c4a }, { name: 'Palace Purple', hex: 0x5a32b8 },
    { name: 'Teal', hex: 0x2c9d99 }, { name: 'Raw Stainless', hex: 0xc7ccd1 }, { name: 'Oxblood', hex: 0x7b2f3c },
    { name: 'School Bus Yellow', hex: 0xf2c33c }, { name: 'Rose Quartz', hex: 0xd987a2 }, { name: 'Tulsa Sky', hex: 0x53a8d8 },
  ];

  C.TRAFFIC_COLORS = [0xd8d8d4, 0x9aa1a8, 0x39424d, 0xb23a36, 0x2f5f8f, 0x385f42, 0xc98d3c, 0x6f4a8e, 0xe0c9a6, 0x4a5058, 0x8c3b55, 0x1f6f7c, 0xbfc3c6, 0xe7e2da, 0x25272b];

  // ------- model profiles ----------------------------------------------------------------
  const PROFILES = {
    hyper: { L: 4.62, W: 2.06, wb: 2.84, r: 0.37, cl: 0.21, beltH: 0.61, roof: 1.17, cabF: -0.86, roofF: -0.25, roofR: 0.52, cabR: 1.14, style: 'hyper' },
    muscle: { L: 4.96, W: 2.0, wb: 2.96, r: 0.38, cl: 0.28, beltH: 0.7, roof: 1.4, cabF: -0.62, roofF: -0.12, roofR: 0.72, cabR: 1.42, style: 'muscle' },
    wagon: { L: 4.86, W: 1.9, wb: 2.86, r: 0.35, cl: 0.27, beltH: 0.73, roof: 1.48, cabF: -1.05, roofF: -0.42, roofR: 1.55, cabR: 2.08, style: 'wagon' },
    taxi: { L: 4.74, W: 1.86, wb: 2.8, r: 0.34, cl: 0.27, beltH: 0.72, roof: 1.46, cabF: -0.98, roofF: -0.36, roofR: 0.88, cabR: 1.48, style: 'taxi' },
    compact: { L: 3.98, W: 1.78, wb: 2.5, r: 0.33, cl: 0.27, beltH: 0.74, roof: 1.47, cabF: -0.9, roofF: -0.38, roofR: 0.86, cabR: 1.35, style: 'compact' },
    hatch: { L: 3.86, W: 1.76, wb: 2.45, r: 0.33, cl: 0.27, beltH: 0.74, roof: 1.5, cabF: -0.86, roofF: -0.28, roofR: 1.05, cabR: 1.6, style: 'hatch' },
    tuner: { L: 4.48, W: 1.9, wb: 2.65, r: 0.35, cl: 0.23, beltH: 0.68, roof: 1.34, cabF: -0.88, roofF: -0.25, roofR: 0.72, cabR: 1.35, style: 'tuner' },
    sedan: { L: 4.62, W: 1.84, wb: 2.78, r: 0.34, cl: 0.27, beltH: 0.72, roof: 1.46, cabF: -0.98, roofF: -0.35, roofR: 0.82, cabR: 1.42, style: 'sedan' },
    suv: { L: 4.78, W: 1.98, wb: 2.88, r: 0.41, cl: 0.33, beltH: 0.86, roof: 1.72, cabF: -1.18, roofF: -0.68, roofR: 1.5, cabR: 2.0, style: 'suv' },
    pickup: { L: 5.35, W: 2.02, wb: 3.3, r: 0.42, cl: 0.36, beltH: 0.82, roof: 1.74, cabF: -0.82, roofF: -0.35, roofR: 0.46, cabR: 0.9, style: 'pickup' },
    truck: { L: 5.55, W: 2.12, wb: 3.4, r: 0.43, cl: 0.38, beltH: 0.8, roof: 1.72, cabF: -1.2, roofF: -0.3, roofR: 1.3, cabR: 2.5, style: 'truck' },
  };
  C.PROFILES = PROFILES;

  // ------- geometry helpers ----------------------------------------------------------------
  function loft(sections) {
    // sections: [{z,hw,y0,y1}] sorted front (negative z) to rear. Flat-shaded, non-indexed.
    const P = [];
    const push = (...v) => { for (const p of v) P.push(p[0], p[1], p[2]); };
    const corners = s => { const a = [s.hw, s.y0, s.z], b = [s.hw, s.y1, s.z], c = [-s.hw, s.y1, s.z], d = [-s.hw, s.y0, s.z]; return { RB: a, RT: b, LT: c, LB: d }; };
    const f = corners(sections[0]), b = corners(sections[sections.length - 1]);
    // caps
    push(f.LT, f.RT, f.RB, f.LT, f.RB, f.LB); // front (-Z)
    push(b.RT, b.LT, b.LB, b.RT, b.LB, b.RB); // rear (+Z)
    for (let i = 0; i < sections.length - 1; i++) {
      const c0 = corners(sections[i]), c1 = corners(sections[i + 1]);
      // top (+Y): LT0, LT1, RT1, RT0
      push(c0.LT, c1.LT, c1.RT, c0.LT, c1.RT, c0.RT);
      // bottom (-Y): LB0, RB0, RB1, LB1
      push(c0.LB, c0.RB, c1.RB, c0.LB, c1.RB, c1.LB);
      // left (-X): LB0, LB1, LT1, LT0
      push(c0.LB, c1.LB, c1.LT, c0.LB, c1.LT, c0.LT);
      // right (+X): RB0, RT0, RT1, RB1
      push(c0.RB, c0.RT, c1.RT, c0.RB, c1.RT, c1.RB);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.computeVertexNormals();
    return g;
  }
  function M(x, y, z, rx, ry, rz, sx, sy, sz) { return U.mat4(x || 0, y || 0, z || 0, rx || 0, ry || 0, rz || 0, sx == null ? 1 : sx, sy == null ? 1 : sy, sz == null ? 1 : sz); }
  function gbox(list, w, h, d, x, y, z, c, rx, ry, rz) { list.push({ g: new THREE.BoxGeometry(w, h, d), c, m: M(x, y, z, rx, ry, rz) }); }
  function gcyl(list, rt, rb, h, seg, x, y, z, c, rx, ry, rz) { list.push({ g: new THREE.CylinderGeometry(rt, rb, h, seg || 8), c, m: M(x, y, z, rx, ry, rz) }); }
  function gbar(list, p1, p2, thick, c) {
    const a = new THREE.Vector3(p1[0], p1[1], p1[2]), b = new THREE.Vector3(p2[0], p2[1], p2[2]);
    const d = b.clone().sub(a); const len = d.length(); d.normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
    const m = new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1));
    list.push({ g: new THREE.BoxGeometry(thick, len, thick), c, m });
  }
  function wheelsMerged(detail, cfg, hw, wb, r, cl) {
    const wx = hw + 0.02, wz = wb / 2, tw = 0.33;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const x = sx * wx, z = sz * wz, y = r;
      gcyl(detail, r, r, tw, 12, x, y, z, 0x15161a, 0, 0, Math.PI / 2);
      gcyl(detail, r * 0.62, r * 0.62, tw + 0.025, 10, x, y, z, 0xb9bec6, 0, 0, Math.PI / 2);
      gcyl(detail, r * 0.24, r * 0.24, tw + 0.04, 8, x, y, z, 0x3a3d43, 0, 0, Math.PI / 2);
    }
  }

  // ------- generic car builder -------------------------------------------------------------
  function buildModel(type) {
    const prof = PROFILES[type]; if (!prof) throw new Error('Unknown car type ' + type);
    const paint = [], detail = [], glow = [];
    const L = prof.L, W = prof.W, wb = prof.wb, r = prof.r, cl = prof.cl, hw = W / 2 - 0.11;
    const belt = cl + prof.beltH;
    const zF = -L / 2, zR = L / 2;
    const style = prof.style;

    if (style === 'truck') {
      // Angular stainless Cybertruck-style wedge. Sharp lofted planes, light bars, chunky tires.
      const body = [
        { z: zF, hw: hw * 0.88, y0: cl + 0.1, y1: belt - 0.12 },
        { z: zF + 0.35, hw: hw * 0.97, y0: cl, y1: belt },
        { z: -0.95, hw: hw, y0: cl, y1: belt + 0.02 },
        { z: 1.5, hw: hw, y0: cl, y1: belt + 0.02 },
        { z: zR - 0.2, hw: hw * 0.98, y0: cl + 0.06, y1: belt + 0.02 },
        { z: zR, hw: hw * 0.9, y0: cl + 0.18, y1: belt - 0.06 },
      ];
      paint.push({ g: loft(body), c: 0xffffff });
      // Glasshouse wedge: one continuous angular peak.
      const glass = [
        { z: -1.35, hw: hw * 0.82, y0: belt, y1: belt + 0.035 },
        { z: -0.32, hw: hw * 0.78, y0: belt, y1: 1.74 },
        { z: 0.5, hw: hw * 0.77, y0: belt, y1: 1.72 },
        { z: 1.42, hw: hw * 0.79, y0: belt, y1: 1.6 },
        { z: 2.35, hw: hw * 0.83, y0: belt, y1: belt + 0.04 },
      ];
      detail.push({ g: loft(glass), c: 0x18232c });
      // Security-glass roof slope in body stainless.
      paint.push({ g: loft([
        { z: -0.34, hw: hw * 0.78, y0: 1.735, y1: 1.79 }, { z: 0.52, hw: hw * 0.77, y0: 1.715, y1: 1.775 },
        { z: 1.42, hw: hw * 0.79, y0: 1.595, y1: 1.65 }, { z: 1.44, hw: hw * 0.79, y0: 1.585, y1: 1.6 }
      ]), c: 0xffffff });
      // triangular A/C pillars
      for (const sx of [-1, 1]) {
        gbar(paint, [sx * hw * 0.84, belt, -1.35], [sx * hw * 0.79, 1.75, -0.33], 0.09, 0xffffff);
        gbar(paint, [sx * hw * 0.8, 1.72, 0.5], [sx * hw * 0.85, belt, 1.42], 0.1, 0xffffff);
        gbar(paint, [sx * hw * 0.8, 1.6, 1.42], [sx * hw * 0.86, belt, 2.38], 0.12, 0xffffff);
        // black fender flares
        gbox(detail, 0.12, 0.22, 1.04, sx * (hw + 0.01), r + 0.36, -wb / 2, 0x17191d);
        gbox(detail, 0.12, 0.22, 1.04, sx * (hw + 0.01), r + 0.36, wb / 2, 0x17191d);
      }
      // full-width light bars
      gbox(glow, hw * 1.64, 0.085, 0.06, 0, belt - 0.18, zF - 0.03, 0xf8f3d4);
      gbox(glow, hw * 1.66, 0.075, 0.06, 0, belt - 0.16, zR + 0.04, 0xe22f34);
      gbox(detail, hw * 1.6, 0.28, 0.12, 0, cl + 0.12, zF - 0.02, 0x1b1d21);
      gbox(detail, hw * 1.6, 0.26, 0.12, 0, cl + 0.14, zR + 0.03, 0x1b1d21);
      gbox(detail, 1.2, 0.05, 0.2, 0, belt - 0.01, zF + 0.9, 0x2b2e33); // frunk shut line
      gbox(detail, 0.9, 0.16, 0.05, 0, cl + 0.48, zF - 0.04, 0xd8dadd); // plate
      // flat bed tonneau
      paint.push({ g: loft([{ z: 1.46, hw: hw * 0.82, y0: 1.34, y1: 1.38 }, { z: 2.42, hw: hw * 0.82, y0: belt + 0.02, y1: belt + 0.06 }]), c: 0xffffff });
    } else {
      // Lower body: sculpted loft.
      let hoodLow = 0.54, noseF = 0.86, tailH = 0.68;
      if (style === 'hyper') { hoodLow = 0.44; noseF = 0.9; tailH = 0.58; }
      if (style === 'muscle') { hoodLow = 0.76; noseF = 0.94; tailH = 0.78; }
      if (style === 'suv' || style === 'pickup') { hoodLow = 0.8; noseF = 0.96; tailH = 0.94; }
      if (style === 'compact' || style === 'hatch') { hoodLow = 0.7; noseF = 0.92; tailH = 0.88; }
      const bodyTop = belt;
      const sections = [
        { z: zF, hw: hw * 0.82, y0: cl + r * 0.38, y1: cl + hoodLow - 0.16 },
        { z: zF + 0.26, hw: hw * 0.96, y0: cl, y1: cl + hoodLow + 0.04 },
        { z: zF + 0.9, hw: hw, y0: cl, y1: bodyTop - 0.02 },
        { z: prof.cabF - 0.15, hw: hw, y0: cl, y1: bodyTop },
        { z: prof.cabR + 0.1, hw: hw, y0: cl, y1: bodyTop + 0.01 },
        { z: zR - 0.35, hw: hw * 0.97, y0: cl + 0.03, y1: bodyTop - 0.02 },
        { z: zR, hw: hw * 0.82, y0: cl + r * 0.42, y1: cl + tailH - 0.14 },
      ];
      paint.push({ g: loft(sections), c: 0xffffff });

      // Glasshouse loft.
      const gBase = belt - 0.015, roof = prof.roof;
      const glass = [
        { z: prof.cabF, hw: hw * 0.8, y0: gBase, y1: gBase + 0.035 },
        { z: prof.roofF, hw: hw * 0.71, y0: gBase, y1: roof },
        { z: prof.roofR, hw: hw * 0.71, y0: gBase, y1: roof },
        { z: prof.cabR, hw: hw * 0.81, y0: gBase, y1: gBase + 0.035 },
      ];
      detail.push({ g: loft(glass), c: 0x1b2a36 });

      // Roof slab in body colour.
      const rf = prof.roofF - 0.045, rr = prof.roofR + 0.045;
      paint.push({ g: loft([
        { z: rf, hw: hw * 0.74, y0: roof - 0.01, y1: roof + 0.065 }, { z: rr, hw: hw * 0.74, y0: roof - 0.01, y1: roof + 0.065 }
      ]), c: 0xffffff });

      // Pillars (body colour) + dark B pillar.
      for (const sx of [-1, 1]) {
        gbar(paint, [sx * hw * 0.815, belt + 0.01, prof.cabF], [sx * hw * 0.725, roof, prof.roofF], 0.075, 0xffffff);
        gbar(paint, [sx * hw * 0.725, roof, prof.roofR], [sx * hw * 0.825, belt + 0.02, prof.cabR], 0.085, 0xffffff);
        // B pillar
        const bz = (prof.roofF + prof.roofR) * 0.5 + (prof.roofR - prof.roofF) * 0.08;
        gbar(detail, [sx * hw * 0.735, belt, bz], [sx * hw * 0.725, roof, bz], 0.075, 0x1b2a36);
        // window belt chrome strip
        gbox(detail, 0.035, 0.038, Math.max(0.2, prof.cabR - prof.cabF - 0.15), sx * (hw * 0.79 + 0.02), belt + 0.02, (prof.cabF + prof.cabR) * 0.5, 0xcdd3d8);
      }
      // Side mirrors (body colour).
      for (const sx of [-1, 1]) {
        gbox(paint, 0.2, 0.13, 0.12, sx * (hw + 0.16), belt + 0.09, prof.cabF + 0.22, 0xffffff);
        gbox(detail, 0.05, 0.09, 0.08, sx * (hw + 0.07), belt + 0.07, prof.cabF + 0.22, 0x262a2f);
      }
      // bumpers, skirts, grille, plates, exhausts.
      gbox(detail, hw * 1.8, 0.24, 0.2, 0, cl + 0.07, zF - 0.015, 0x1d2025);
      gbox(detail, hw * 1.76, 0.22, 0.2, 0, cl + 0.09, zR + 0.01, 0x1d2025);
      gbox(detail, hw * 1.94, 0.12, Math.min(2.1, L * 0.42), 0, cl + 0.035, 0, 0x212429);
      for (const sx of [-1, 1]) gbox(detail, 0.07, 0.14, Math.min(2.0, L * 0.4), sx * (hw + 0.005), cl + 0.12, 0, 0x22252a);
      gbox(detail, style === 'hyper' ? 0.56 : 0.92, style === 'hyper' ? 0.34 : 0.2, 0.07, 0, cl + (style === 'hyper' ? 0.31 : 0.32), zF - 0.075, 0x101114);
      gbox(detail, 0.5, 0.12, 0.04, 0, cl + 0.15, zR + 0.125, 0xeeeade); // rear plate
      gcyl(detail, 0.055, 0.055, 0.18, 8, hw * 0.45, cl + 0.02, zR + 0.05, 0xa9adb2, Math.PI / 2, 0, 0);
      gcyl(detail, 0.055, 0.055, 0.18, 8, -hw * 0.45, cl + 0.02, zR + 0.05, 0xa9adb2, Math.PI / 2, 0, 0);

      // Headlights & taillights (unlit/bright material).
      const hy = cl + hoodLow - 0.05, ty = cl + tailH - 0.11;
      if (style === 'hyper') {
        for (const sx of [-1, 1]) {
          for (let k = 0; k < 4; k++) gbox(glow, 0.115, 0.1, 0.055, sx * (0.28 + k * 0.145), hy + 0.04, zF + 0.015, 0xfff4cf);
          gbox(glow, 0.24, 0.065, 0.05, sx * 0.58, ty + 0.03, zR + 0.075, 0xe63035);
          // black side intake
          gbox(detail, 0.05, 0.34, 1.05, sx * (hw + 0.012), belt - 0.07, 0.62, 0x111317);
        }
        gbox(glow, 0.56, 0.045, 0.04, 0, ty + 0.1, zR + 0.075, 0xff5b4b);
        // rear wing + diffuser
        gbox(paint, hw * 1.4, 0.055, 0.28, 0, belt + 0.16, zR - 0.22, 0xffffff);
        for (const sx of [-1, 1]) gbox(detail, 0.07, 0.22, 0.1, sx * hw * 0.55, belt + 0.04, zR - 0.24, 0x15171b);
        gbox(detail, hw * 1.45, 0.16, 0.22, 0, cl + 0.04, zR + 0.02, 0x121418);
        // two-tone black centre stripe (hood, roof, tail) — signature blue-over-black look.
        gbox(detail, 0.5, 0.025, 1.08, 0, cl + hoodLow + 0.062, zF + 0.75, 0x0e1116);
        gbox(detail, 0.55, 0.022, (prof.roofR - prof.roofF) + 0.06, 0, roof + 0.078, (prof.roofF + prof.roofR) / 2, 0x0e1116);
        gbox(detail, 0.5, 0.02, 0.55, 0, belt + 0.018, zR - 0.55, 0x0e1116);
        // side accent blades in black
        for (const sx of [-1, 1]) gbox(detail, 0.04, 0.1, 0.5, sx * hw * 0.93, belt - 0.04, -0.8, 0x101317, 0.28, 0, 0);
      } else {
        for (const sx of [-1, 1]) {
          gbox(glow, 0.36, 0.13, 0.055, sx * hw * 0.62, hy, zF - 0.065, 0xfff2c2);
          gbox(glow, 0.42, 0.115, 0.055, sx * hw * 0.62, ty, zR + 0.065, 0xe72f35);
        }
      }

      if (style === 'muscle') {
        // long hood scoop, rear spoiler, racing pinstripe.
        gbox(detail, 0.62, 0.095, 0.82, 0, belt + 0.025, zF + 1.08, 0x16181c);
        gbox(detail, 0.46, 0.03, 0.6, 0, belt + 0.082, zF + 1.06, 0x272a30);
        gbox(paint, hw * 1.5, 0.065, 0.34, 0, belt + 0.17, zR - 0.16, 0xffffff);
        for (const sx of [-1, 1]) gbox(paint, 0.08, 0.17, 0.16, sx * hw * 0.68, belt + 0.07, zR - 0.17, 0xffffff);
        gbox(glow, 0.3, 0.055, 0.04, 0, ty + 0.11, zR + 0.066, 0x8f1e21);
        gbox(detail, 0.42, 0.03, 1.25, 0, belt + 0.008, zF + 0.9, 0x2a2c30); // hood vent strip
      } else if (style === 'tuner') {
        // big rear wing, green accent stripes, vented hood.
        gbox(paint, hw * 1.62, 0.06, 0.36, 0, belt + 0.31, zR - 0.22, 0xffffff);
        for (const sx of [-1, 1]) gbox(detail, 0.07, 0.36, 0.12, sx * hw * 0.68, belt + 0.12, zR - 0.22, 0x16181c);
        for (const sx of [-1, 1]) gbox(detail, 0.06, 0.19, 0.42, sx * hw * 0.9, belt + 0.28, zR - 0.22, 0x16181c);
        gbox(detail, 0.22, 0.02, 1.2, 0.34, cl + hoodLow + 0.072, zF + 0.82, 0x57d05a);
        gbox(detail, 0.22, 0.02, 1.2, -0.34, cl + hoodLow + 0.072, zF + 0.82, 0x57d05a);
        gbox(detail, 0.48, 0.055, 0.55, 0, belt + 0.005, zF + 0.8, 0x17191d);
        gbox(detail, 0.42, 0.05, 1.0, 0, cl + 0.035, zR + 0.06, 0x17191d);
      } else if (style === 'wagon') {
        // roof rack rails + wood-ish side trim panel in cream
        for (const sx of [-1, 1]) {
          gbox(detail, 0.055, 0.055, 1.72, sx * hw * 0.64, roof + 0.1, (prof.roofF + prof.roofR) / 2 + 0.05, 0x9a9fa5);
          gbox(detail, 0.04, 0.09, 1.9, sx * (hw + 0.012), belt - 0.26, 0.15, 0xd8c7a6);
        }
      } else if (style === 'pickup') {
        // open cargo bed after the cab: side walls, tailgate, bed floor
        const bz0 = prof.cabR - 0.05, bz1 = zR - 0.04, bl = bz1 - bz0, bzc = (bz0 + bz1) / 2;
        for (const sx of [-1, 1]) gbox(paint, 0.11, 0.5, bl, sx * (hw - 0.06), belt + 0.05, bzc, 0xffffff);
        gbox(paint, hw * 1.9, 0.48, 0.11, 0, belt + 0.05, zR - 0.01, 0xffffff);
        gbox(detail, hw * 1.82, 0.05, bl - 0.12, 0, belt - 0.17, bzc, 0x24272c);
        gbox(glow, 0.2, 0.2, 0.045, hw + 0.04, belt - 0.12, zR - 0.04, 0xe72f35, 0, 0, 0.2);
        gbox(glow, 0.2, 0.2, 0.045, -hw - 0.04, belt - 0.12, zR - 0.04, 0xe72f35, 0, 0, -0.2);
      } else if (style === 'suv') {
        // roof rack, side cladding, step bars
        for (const sx of [-1, 1]) {
          gbox(detail, 0.055, 0.06, 1.9, sx * hw * 0.62, roof + 0.115, (prof.roofF + prof.roofR) / 2, 0x30343a);
          gbox(detail, 0.09, 0.14, 1.85, sx * (hw + 0.02), cl + 0.04, 0, 0x2a2d32);
          gbox(detail, 0.22, 0.06, 1.45, sx * (hw + 0.04), cl - 0.02, 0.03, 0x272b30);
        }
      } else if (style === 'compact' || style === 'hatch') {
        gbox(detail, 0.28, 0.03, 0.95, 0, cl + hoodLow + 0.06, zF + 0.72, 0x2d3137);
        // rear hatch handle
        gbox(detail, 0.7, 0.06, 0.04, 0, belt + 0.09, zR + 0.04, 0x24272c);
      } else if (style === 'taxi') {
        // rooftop illuminated TAXI sign + checker band. Exactly one taxi exists in this build.
        gbox(detail, 0.86, 0.05, 0.3, 0, roof + 0.11, -0.02, 0x26292e);
        gbox(glow, 0.7, 0.24, 0.24, 0, roof + 0.27, -0.02, 0xffe066);
        // checker band across the trunk/rear deck
        for (let k = 0; k < 7; k++) gbox(detail, 0.16, 0.08, 0.025, -0.72 + k * 0.24, belt - 0.14, zR + 0.105, k % 2 ? 0x18191c : 0xf1f0e8);
        for (const sx of [-1, 1]) gbox(detail, 0.025, 0.08, 0.9, sx * (hw + 0.09), belt - 0.18, 0.62, 0x1a1b1e);
      }
    }

    wheelsMerged(detail, prof, hw, wb, r, cl);
    const paintGeo = U.merge(paint, { ignoreExistingColor: true });
    const detailGeo = U.merge(detail);
    const glowGeo = glow.length ? U.merge(glow) : null;
    return { type, paintGeo, detailGeo, glowGeo, prof, hw, wheelR: r, wheelbase: wb };
  }

  const modelCache = {};
  C.getModel = type => modelCache[type] || (modelCache[type] = buildModel(type));

  // ------- wheel geometry for hero cars -----------------------------------------------------
  const wheelCache = {};
  function heroWheel(r) {
    const key = r.toFixed(3); if (wheelCache[key]) return wheelCache[key];
    const list = [];
    // tire
    gcyl(list, r, r, 0.34, 16, 0, 0, 0, 0x15161a, 0, 0, Math.PI / 2);
    // rim dish + spokes
    gcyl(list, r * 0.64, r * 0.64, 0.355, 14, 0, 0, 0, 0xc6cbd1, 0, 0, Math.PI / 2);
    gcyl(list, r * 0.4, r * 0.4, 0.375, 10, 0, 0, 0, 0x2b2e33, 0, 0, Math.PI / 2);
    for (let k = 0; k < 5; k++) {
      const a = k * Math.PI * 2 / 5;
      list.push({ g: new THREE.BoxGeometry(0.39, 0.075, r * 0.92), c: 0xd9dde1, m: M(0, Math.cos(a) * r * 0.34, Math.sin(a) * r * 0.34, a, 0, 0) });
    }
    const geo = U.merge(list);
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
    const res = { geo, mat }; wheelCache[key] = res; return res;
  }

  // ------- hero car (detailed, moving wheels) -----------------------------------------------
  let underglowTex = null;
  function getUnderglowTex() {
    if (underglowTex) return underglowTex;
    underglowTex = U.canvasTexture(64, 64, (ctx, w, h) => {
      const g = ctx.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.55, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    }, { mip: false });
    return underglowTex;
  }
  C.makeHeroCar = function (carId, paintOverride) {
    const car = typeof carId === 'string' ? C.CAR_BY_ID[carId] : carId; if (!car) throw new Error('Unknown car ' + carId);
    const model = C.getModel(car.type);
    const color = paintOverride != null ? paintOverride : car.color;
    const g = new THREE.Group();
    const paintMat = new THREE.MeshLambertMaterial({ color });
    const detailMat = new THREE.MeshLambertMaterial({ vertexColors: true });
    const glowMat = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
    const paintMesh = new THREE.Mesh(model.paintGeo, paintMat); g.add(paintMesh);
    const detailMesh = new THREE.Mesh(model.detailGeo, detailMat); g.add(detailMesh);
    if (model.glowGeo) g.add(new THREE.Mesh(model.glowGeo, glowMat));
    const w = heroWheel(model.wheelR); const wheels = [];
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const pivot = new THREE.Group(); pivot.position.set(sx * (model.hw + 0.02), model.wheelR, sz * model.wheelbase / 2);
      const mesh = new THREE.Mesh(w.geo, w.mat); pivot.add(mesh); g.add(pivot);
      wheels.push({ pivot, mesh, front: sz < 0 });
    }
    // soft underglow pool for hyper/tuner only (cheap transparent quad, no lights or shaders)
    if (car.type === 'hyper' || car.type === 'tuner') {
      const glowColor = car.type === 'hyper' ? 0x37c8ff : 0x8b58ff;
      const gm = new THREE.MeshBasicMaterial({ map: getUnderglowTex(), color: glowColor, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(model.hw * 2 + 2.0, model.prof.L + 1.4), gm);
      plane.rotation.x = -Math.PI / 2; plane.position.y = 0.06; plane.renderOrder = 2; g.add(plane);
    }
    g.userData = { car, type: car.type, model, wheels, wheelR: model.wheelR, roll: 0, paintMat, detailMat };
    return g;
  };

  // ------- traffic / parked instancing helpers ----------------------------------------------
  // Traffic models use two instanced meshes: paint (instanceColor) and detail (fixed vertex colours).
  C.makeTrafficSet = function (type, capacity, parent) {
    const model = C.getModel(type);
    const paintMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
    const detailMat = new THREE.MeshLambertMaterial({ vertexColors: true });
    const paint = new THREE.InstancedMesh(model.paintGeo, paintMat, capacity);
    const detail = new THREE.InstancedMesh(model.detailGeo, detailMat, capacity);
    paint.instanceMatrix.setUsage(THREE.DynamicDrawUsage); detail.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    paint.frustumCulled = false; detail.frustumCulled = false;
    detail.renderOrder = 0; paint.renderOrder = 0;
    if (parent) { parent.add(paint); parent.add(detail); }
    return { type, model, paint, detail, capacity, // count used only when parent==null (global traffic pool)
      set(i, x, y, z, yaw, color) {
        const m = _m4, q = _q, p = _v, s = _s1; p.set(x, y, z); q.setFromAxisAngle(_up, yaw); m.compose(p, q, s);
        paint.setMatrixAt(i, m); detail.setMatrixAt(i, m); paint.setColorAt(i, _col.setHex(color));
      },
      hide(i) { const m = _mZero; paint.setMatrixAt(i, m); detail.setMatrixAt(i, m); },
      flush() { paint.instanceMatrix.needsUpdate = true; detail.instanceMatrix.needsUpdate = true; if (paint.instanceColor) paint.instanceColor.needsUpdate = true; }
    };
  };
  const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _s1 = new THREE.Vector3(1, 1, 1), _up = new THREE.Vector3(0, 1, 0), _col = new THREE.Color();
  const _mZero = new THREE.Matrix4().makeScale(0, 0, 0);

  // Generic static parked-car geometry: one detailed SUV-ish shape, two meshes, instanced per city zone.
  C.PARKED_TYPES = ['suv', 'sedan', 'pickup', 'compact'];
  C.TRAFFIC_TYPES = ['sedan', 'suv', 'hatchback', 'pickup'];
  // traffic type names map to profiles
  PROFILES.hatchback = Object.assign({}, PROFILES.hatch, { style: 'hatch' });
  modelCache.hatchback = buildModel('hatchback');

  // ------- portrait / card vehicle drawing (2D canvas) ---------------------------------------
  // Draws a compact cartoon side view of the car for menus and cards.
  C.drawCarSide = function (ctx, x, y, scale, carId, colorOverride) {
    const car = C.CAR_BY_ID[carId]; if (!car) return;
    const col = '#' + (colorOverride != null ? colorOverride : car.color).toString(16).padStart(6, '0');
    ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
    const dark = '#14161b';
    ctx.lineJoin = 'round'; ctx.lineWidth = 5;
    // shadow
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(150, 93, 125, 12, 0, 0, Math.PI * 2); ctx.fill();
    // body silhouette by type
    const t = car.type;
    ctx.fillStyle = col; ctx.strokeStyle = dark;
    ctx.beginPath();
    if (t === 'truck') {
      ctx.moveTo(34, 76); ctx.lineTo(52, 46); ctx.lineTo(122, 22); ctx.lineTo(238, 25); ctx.lineTo(274, 50); ctx.lineTo(274, 78); ctx.lineTo(38, 80); ctx.closePath();
    } else if (t === 'hyper') {
      ctx.moveTo(28, 72); ctx.quadraticCurveTo(52, 52, 108, 48); ctx.lineTo(166, 30); ctx.quadraticCurveTo(196, 28, 216, 46); ctx.quadraticCurveTo(266, 50, 281, 66); ctx.lineTo(274, 82); ctx.lineTo(36, 82); ctx.closePath();
    } else if (t === 'muscle') {
      ctx.moveTo(28, 66); ctx.lineTo(54, 54); ctx.lineTo(104, 50); ctx.lineTo(140, 28); ctx.lineTo(206, 28); ctx.lineTo(230, 50); ctx.lineTo(276, 55); ctx.lineTo(282, 76); ctx.lineTo(32, 80); ctx.closePath();
    } else if (t === 'wagon' || t === 'suv') {
      ctx.moveTo(32, 72); ctx.lineTo(50, 52); ctx.lineTo(96, 48); ctx.lineTo(122, 24); ctx.lineTo(222, 24); ctx.lineTo(252, 50); ctx.lineTo(278, 58); ctx.lineTo(278, 78); ctx.lineTo(34, 80); ctx.closePath();
    } else if (t === 'pickup') {
      ctx.moveTo(28, 68); ctx.lineTo(48, 52); ctx.lineTo(90, 48); ctx.lineTo(112, 26); ctx.lineTo(178, 26); ctx.lineTo(200, 48); ctx.lineTo(278, 50); ctx.lineTo(278, 78); ctx.lineTo(30, 80); ctx.closePath();
    } else {
      ctx.moveTo(32, 72); ctx.lineTo(56, 54); ctx.lineTo(92, 50); ctx.lineTo(120, 28); ctx.lineTo(198, 28); ctx.lineTo(232, 52); ctx.lineTo(272, 58); ctx.lineTo(276, 78); ctx.lineTo(34, 80); ctx.closePath();
    }
    ctx.fill(); ctx.stroke();
    // glass
    ctx.fillStyle = '#27455a';
    ctx.beginPath();
    if (t === 'truck') { ctx.moveTo(98, 44); ctx.lineTo(126, 29); ctx.lineTo(228, 31); ctx.lineTo(252, 47); ctx.closePath(); }
    else if (t === 'pickup') { ctx.moveTo(118, 46); ctx.lineTo(136, 32); ctx.lineTo(174, 32); ctx.lineTo(191, 47); ctx.closePath(); }
    else if (t === 'hyper') { ctx.moveTo(120, 46); ctx.lineTo(170, 35); ctx.lineTo(208, 44); ctx.lineTo(214, 48); ctx.closePath(); }
    else { ctx.moveTo(124, 48); ctx.lineTo(140, 33); ctx.lineTo(196, 33); ctx.lineTo(218, 48); ctx.closePath(); }
    ctx.fill();
    if (t !== 'truck') { ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(154, 33); ctx.lineTo(158, 48); ctx.stroke(); }
    // chiron stripe
    if (car.id === 'chiron') { ctx.fillStyle = '#0d1015'; ctx.fillRect(66, 53, 38, 6); ctx.beginPath(); ctx.moveTo(140, 33); ctx.lineTo(182, 33); ctx.lineTo(176, 47); ctx.lineTo(130, 47); ctx.closePath(); ctx.fill(); }
    // lights
    ctx.fillStyle = '#fff2b0'; ctx.fillRect(30, 61, 18, 7); ctx.fillStyle = '#f0383d'; ctx.fillRect(266, 60, 15, 8);
    // taxi sign
    if (car.id === 'taxi') { ctx.fillStyle = '#ffe46b'; ctx.strokeStyle = dark; ctx.lineWidth = 4; ctx.fillRect(152, 14, 40, 13); ctx.strokeRect(152, 14, 40, 13); ctx.fillStyle = '#222'; ctx.font = '900 10px Arial'; ctx.textAlign = 'center'; ctx.fillText('TAXI', 172, 24); }
    // spoilers
    if (car.type === 'tuner' || car.type === 'muscle') { ctx.fillStyle = dark; ctx.fillRect(232, 44, 44, 7); ctx.fillRect(246, 50, 7, 12); }
    // wheels
    for (const wx of [82, 230]) {
      ctx.fillStyle = '#15161a'; ctx.beginPath(); ctx.arc(wx, 79, 24, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#c4c9ce'; ctx.beginPath(); ctx.arc(wx, 79, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#33373d'; ctx.beginPath(); ctx.arc(wx, 79, 5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  };

  SBF.cars = C;
})();
