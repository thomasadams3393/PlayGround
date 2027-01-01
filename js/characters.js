// Locked driver roster: illustrated portraits + toy-like 3D title characters.
// Beann is #1, S-tier, and the headline pick. The reference pictures supplied by the player
// (blue/black Chiron Beann, black Charger Todd) guide the art direction here.
(function () {
  const U = SBF.util;
  const D = {};

  D.LIST = [
    { id: 'beann', name: 'Beann', num: 1, tier: 'S-TIER', carId: 'chiron', carName: 'BUGATTI CHIRON', fleetCar: 'Midnight Reaper', tagline: 'Always smoking. Never hurrying. Still first.', look: {
      skin: 0xc98f5b, hair: 'braids', hairColor: 0x151311, beard: 0x171412, top: 0x16171b, topType: 'hoodie', pants: 0x26324b, pantsType: 'grin', shoe: 0x1c2742, shoeSole: 0xf2f0e8, chain: true, chainColor: 0xe6e2d4, leaf: true, blunt: true, smile: 'smirk', scale: 0.9, chainMedal: 'B'
    } },
    { id: 'nigga', name: 'Nigga', num: 2, tier: 'S-TIER', carId: 'overtime', carName: 'OVERTIME', fleetCar: 'Overtime', tagline: 'The assistant. Not YOUR assistant. There is a difference and it is payroll.', look: {
      skin: 0x7c4a2d, hair: 'cornrows', hairColor: 0x141210, top: 0x17181c, topType: 'tank', pants: 0x55789e, pantsType: 'preme', shoe: 0x1c1d22, shoeRed: true, chain: true, chainColor: 0xd9dce0, smile: 'grump', noseWide: true, scale: 0.92, noBlush: true
    } },
    { id: 'todd', name: 'Todd', num: 3, tier: 'A-TIER', carId: 'charger', carName: 'DODGE CHARGER', fleetCar: 'Charger', tagline: 'Big smile. Black Charger. Silver chain. Hood scoop is load-bearing.', look: {
      skin: 0x7b4a2e, hair: 'afro', hairColor: 0x151311, beard: 0x171412, top: 0x18191d, topType: 'tee', pants: 0x3e6fa3, pantsType: 'jeans', shoe: 0xeeeeea, chain: true, chainColor: 0xe7e4da, smile: 'big', scale: 0.93, chainMedal: 'T', shirtMark: 'dodge'
    } },
    { id: 'scott', name: 'Kevin "Scott"', num: 4, tier: 'A-TIER', carId: 'fourtwenty', carName: 'FOUR-TWENTY EXPRESS', fleetCar: 'Four-Twenty Express', tagline: 'Goes by Scott. Wears a blue cap and a whole lot of plaid energy.', look: {
      skin: 0xf0c49e, hair: 'short', hairColor: 0xb4532a, beard: 0xb4532a, top: 0x7a8582, topType: 'tee', pants: 0x3d4a5c, pantsType: 'jeans', shoe: 0x2b2f36, cap: 0x2f6dc4, brimShades: true, leaf: true, plaids: true, smile: 'smile', scale: 0.9
    } },
    { id: 'tonya', name: 'Tonya', num: 5, tier: 'A-TIER', carId: 'roundtrip', carName: 'ROUND TRIP', fleetCar: 'Round Trip', tagline: 'Three espressos and a nap. Let’s ruin somebody’s evening politely.', look: {
      skin: 0x8e5b3c, hair: 'curly', hairColor: 0xb98346, top: 0x33283e, topType: 'blouse', pants: 0x30333c, pantsType: 'jeans', shoe: 0xef8b5b, smile: 'smile', roundFace: true, scale: 0.87, lashes: true
    } },
    { id: 'allen', name: 'Allen', num: 6, tier: 'B-TIER', carId: 'booster', carName: 'BOOSTER ROCKET', fleetCar: 'Booster Rocket', tagline: 'Little brother, big booster seat. Snacks are a love language.', look: {
      skin: 0xd0a070, hair: 'braidsShort', hairColor: 0x1b1714, top: 0xe4a13a, topType: 'tee', pants: 0x3b5f8a, pantsType: 'jeans', shoe: 0xdd5a3e, smile: 'big', scale: 0.86, chubby: true, shirtMark: 'rocket', kid: true
    } },
    { id: 'toby', name: 'Toby', num: 7, tier: 'B-TIER', carId: 'sidequest', carName: 'SIDE QUEST', fleetCar: 'Side Quest', tagline: 'Wide eyes, one yellow bandana, zero impulse control on exit ramps.', look: {
      skin: 0xc48c5e, hair: 'dreads', hairColor: 0x1a1512, top: 0x5a35c0, topType: 'tee', pants: 0x23262d, pantsType: 'jeans', shoe: 0x55d05b, goatee: true, bandana: 0xf2c53c, smile: 'neutral', wideEyes: true, scale: 0.84, slim: true
    } },
    { id: 'eli', name: 'Eli', num: 8, tier: 'ROOKIE', carId: 'pending', carName: 'PENDING CONFIRMATION', fleetCar: 'Pending Confirmation', tagline: 'Wants a Cybertruck. Likeness and final color/style pending his confirmation.', look: {
      skin: 0xd6a47c, hair: 'short', hairColor: 0x2a211b, top: 0x4f5e59, topType: 'hoodie', pants: 0x343a43, pantsType: 'jeans', shoe: 0xe8e6df, smile: 'smile', scale: 0.9, pending: true
    } },
    { id: 'custom', name: 'Custom', num: 9, tier: 'YOUR SEAT', carId: 'custom', carName: 'YOUR CALL', fleetCar: 'Your Call', tagline: 'Your name, your colors, your call.', look: {
      skin: 0xb67c52, hair: 'short', hairColor: 0x2a2019, top: 0x2c9d99, topType: 'hoodie', pants: 0x333a47, pantsType: 'jeans', shoe: 0xe9e7df, smile: 'smile', scale: 0.9, custom: true
    } },
  ];
  D.BY_ID = {}; for (const d of D.LIST) D.BY_ID[d.id] = d;
  D.get = function (id, customLook, customName) {
    const base = D.BY_ID[id] || D.BY_ID.custom;
    if (base.id !== 'custom' || !customLook) { if (customName && base.id === 'custom') return Object.assign({}, base, { name: customName || base.name }); return base; }
    const lk = Object.assign({}, base.look, customLook);
    const nm = (customName || 'Custom').trim().slice(0, 16) || 'Custom';
    return Object.assign({}, base, { name: nm, carName: 'YOUR CALL', look: lk });
  };

  function hex(c) { return '#' + (c >>> 0).toString(16).padStart(6, '0'); }
  function rr(ctx, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function star(ctx, cx, cy, r) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5; const q = i % 2 ? r * 0.45 : r; ctx.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); } ctx.closePath(); }
  function leaf(ctx, cx, cy, s, col, stem) {
    ctx.save(); ctx.translate(cx, cy); ctx.fillStyle = col || '#4fbf58';
    for (let i = 0; i < 7; i++) { const a = -Math.PI * 0.92 + i * Math.PI * 0.92 / 6; ctx.save(); ctx.rotate(a + Math.PI / 2); ctx.beginPath(); ctx.ellipse(0, -s * 0.62, s * 0.15, s * 0.62, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    if (stem !== false) { ctx.strokeStyle = '#2b7a36'; ctx.lineWidth = s * 0.1; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, s * 0.3); ctx.lineTo(0, s * 0.95); ctx.stroke(); }
    ctx.restore();
  }
  D._leaf = leaf;

  // --------------------------- illustrated portrait (2D) --------------------------------------
  D.drawPortrait = function (canvas, driver, opts) {
    opts = opts || {}; const W = canvas.width, H = canvas.height; const ctx = canvas.getContext('2d'); const lk = driver.look;
    const sx = W / 360, sy = H / 430; ctx.save(); ctx.scale(sx, sy);
    // sky + rays
    const bg = ctx.createLinearGradient(0, 0, 0, 430); bg.addColorStop(0, '#2f8fe0'); bg.addColorStop(0.55, '#8fd1f4'); bg.addColorStop(1, '#f7e8c7'); ctx.fillStyle = bg; ctx.fillRect(0, 0, 360, 430);
    ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = '#fff4b8'; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(180, 155); const a = i * Math.PI / 6; ctx.lineTo(180 + Math.cos(a) * 500, 155 + Math.sin(a) * 500); ctx.lineTo(180 + Math.cos(a + 0.14) * 500, 155 + Math.sin(a + 0.14) * 500); ctx.closePath(); ctx.fill(); } ctx.restore();
    // clouds
    ctx.fillStyle = 'rgba(255,255,255,.85)'; for (const [cx, cy, s] of [[62, 70, 1], [288, 58, 0.8], [312, 135, 0.55]]) { ctx.beginPath(); ctx.ellipse(cx, cy, 38 * s, 14 * s, 0, 0, 7); ctx.ellipse(cx + 22 * s, cy - 9 * s, 24 * s, 14 * s, 0, 0, 7); ctx.ellipse(cx - 22 * s, cy - 4 * s, 22 * s, 12 * s, 0, 0, 7); ctx.fill(); }
    // Tulsa skyline silhouette
    ctx.fillStyle = 'rgba(31,72,104,.32)';
    const sky = [[14, 212, 26, 68], [44, 192, 20, 88], [70, 220, 34, 60], [110, 200, 24, 80], [142, 228, 30, 52], [180, 205, 22, 75], [210, 216, 34, 64], [252, 196, 22, 84], [280, 224, 34, 56], [320, 208, 28, 72]];
    for (const [x, y, w, h] of sky) ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(20,50,76,.5)'; ctx.fillRect(248, 128, 14, 70); ctx.beginPath(); ctx.moveTo(243, 128); ctx.lineTo(255, 100); ctx.lineTo(267, 128); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.ellipse(298, 244, 40, 16, 0, 0, 7); ctx.fill();
    // street
    ctx.fillStyle = '#59616c'; ctx.fillRect(0, 262, 360, 64); ctx.fillStyle = '#6c7682'; ctx.fillRect(0, 260, 360, 8);
    // --- body / shoulders ---
    const top = hex(lk.top), skin = hex(lk.skin), hair = hex(lk.hairColor), pants = hex(lk.pants);
    ctx.fillStyle = hair; ctx.beginPath(); ctx.ellipse(180, 134, 115, 116, 0, 0, 7); ctx.fill(); // back hair volume
    if (lk.hair === 'curly') { for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; ctx.beginPath(); ctx.arc(180 + Math.cos(a) * 104, 142 + Math.sin(a) * 102, 30, 0, 7); ctx.fill(); } }
    if (lk.hair === 'dreads') { for (let i = 0; i < 14; i++) { const a = Math.PI * (0.04 + 0.92 * i / 13); ctx.save(); ctx.translate(180 + Math.cos(a) * 98, 140 + Math.sin(a) * 78); ctx.rotate(Math.cos(a) * 0.35); ctx.fillStyle = i % 3 ? hair : '#2b211a'; rr(ctx, -11, 0, 22, 118 + (i % 4) * 12, 11); ctx.fill(); ctx.restore(); } }
    // torso
    const shW = lk.slim ? 91 : lk.chubby ? 116 : 103;
    ctx.fillStyle = top; ctx.strokeStyle = '#121317'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(180 - shW, 420); ctx.quadraticCurveTo(180 - shW - 4, 312, 180 - 60, 286); ctx.lineTo(180 + 60, 286); ctx.quadraticCurveTo(180 + shW + 4, 312, 180 + shW, 420); ctx.closePath(); ctx.fill(); ctx.stroke();
    // hoodie / tank / blouse details
    if (lk.topType === 'hoodie') { ctx.strokeStyle = lk.custom ? 'rgba(255,255,255,.8)' : '#e8e8e8'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (const off of [-22, 22]) { ctx.beginPath(); ctx.moveTo(180 + off, 292); ctx.lineTo(180 + off * 1.15, 356); ctx.stroke(); } ctx.fillStyle = 'rgba(0,0,0,.22)'; rr(ctx, 122, 380, 116, 42, 14); ctx.fill(); }
    if (lk.topType === 'tank') { ctx.strokeStyle = '#0e0f11'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(128, 288); ctx.quadraticCurveTo(180, 330, 232, 288); ctx.stroke(); ctx.fillStyle = skin; ctx.beginPath(); ctx.moveTo(146, 286); ctx.quadraticCurveTo(180, 330, 214, 286); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#0e0f11'; ctx.beginPath(); ctx.moveTo(164, 286); ctx.quadraticCurveTo(180, 320, 196, 286); ctx.lineTo(196, 402); ctx.lineTo(164, 402); ctx.closePath(); ctx.fill(); // tank straps + body
      // caterpillar + mushroom graphic
      for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? '#6fd35f' : '#4db94e'; ctx.beginPath(); ctx.arc(128 + i * 17, 366 + Math.sin(i * 1.4) * 5, 13, 0, 7); ctx.fill(); ctx.strokeStyle = '#23652a'; ctx.lineWidth = 2; ctx.stroke(); }
      ctx.fillStyle = '#d8453c'; ctx.beginPath(); ctx.ellipse(232, 356, 22, 13, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#f4e6c4'; rr(ctx, 221, 356, 22, 22, 5); ctx.fill(); ctx.fillStyle = '#fff'; for (const [ax, ay] of [[224, 349], [238, 351], [230, 345]]) { ctx.beginPath(); ctx.arc(ax, ay, 2.6, 0, 7); ctx.fill(); }
    }
    if (lk.plaids) { ctx.save(); ctx.beginPath(); ctx.moveTo(180 - shW, 420); ctx.quadraticCurveTo(180 - shW - 4, 312, 180 - 60, 286); ctx.lineTo(180 + 60, 286); ctx.quadraticCurveTo(180 + shW + 4, 312, 180 + shW, 420); ctx.closePath(); ctx.clip(); ctx.strokeStyle = 'rgba(35,45,49,.32)'; ctx.lineWidth = 6; for (let x = 70; x < 300; x += 30) { ctx.beginPath(); ctx.moveTo(x, 280); ctx.lineTo(x, 420); ctx.stroke(); } for (let y = 300; y < 420; y += 30) { ctx.beginPath(); ctx.moveTo(60, y); ctx.lineTo(300, y); ctx.stroke(); } ctx.restore(); }
    if (lk.topType === 'blouse') { ctx.fillStyle = 'rgba(255,255,255,.13)'; ctx.beginPath(); ctx.moveTo(146, 290); ctx.quadraticCurveTo(180, 326, 214, 290); ctx.lineTo(196, 420); ctx.lineTo(164, 420); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#f2c14e'; ctx.beginPath(); ctx.arc(180, 344, 7, 0, 7); ctx.fill(); }
    if (lk.shirtMark === 'rocket') { ctx.save(); ctx.translate(180, 360); ctx.rotate(0.25); ctx.fillStyle = '#fff7e6'; ctx.beginPath(); ctx.moveTo(0, -40); ctx.quadraticCurveTo(24, -8, 16, 22); ctx.lineTo(-16, 22); ctx.quadraticCurveTo(-24, -8, 0, -40); ctx.fill(); ctx.fillStyle = '#dd4b3e'; ctx.beginPath(); ctx.moveTo(-16, 18); ctx.lineTo(-30, 38); ctx.lineTo(-10, 30); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(16, 18); ctx.lineTo(30, 38); ctx.lineTo(10, 30); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#3f79bd'; ctx.beginPath(); ctx.arc(0, -6, 8, 0, 7); ctx.fill(); ctx.fillStyle = '#ffd24a'; ctx.beginPath(); ctx.moveTo(-9, 24); ctx.lineTo(9, 24); ctx.lineTo(0, 58); ctx.closePath(); ctx.fill(); ctx.restore(); }
    if (lk.shirtMark === 'dodge') { ctx.fillStyle = '#d7dadd'; ctx.font = '900 18px Arial'; ctx.textAlign = 'center'; ctx.fillText('DODGE', 224, 348); ctx.strokeStyle = '#d7dadd'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(222, 334, 11, 0, 7); ctx.moveTo(214, 334); ctx.lineTo(230, 334); ctx.moveTo(222, 326); ctx.lineTo(222, 342); ctx.stroke(); }
    if (lk.leaf) leaf(ctx, 198, 356, 30, '#51bd59');
    // chain
    if (lk.chain) { ctx.strokeStyle = hex(lk.chainColor || 0xe7e4da); ctx.lineWidth = 8; ctx.setLineDash([10, 5]); ctx.beginPath(); ctx.moveTo(124, 292); ctx.quadraticCurveTo(180, 378, 236, 292); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = hex(lk.chainColor || 0xe7e4da); ctx.beginPath(); ctx.arc(180, 343, lk.chainMedal ? 18 : 11, 0, 7); ctx.fill(); ctx.strokeStyle = '#1a1b1e'; ctx.lineWidth = 3; ctx.stroke(); if (lk.chainMedal) { ctx.fillStyle = '#202227'; ctx.font = '900 22px Arial'; ctx.textAlign = 'center'; ctx.fillText(lk.chainMedal, 180, 351); } }
    // neck
    ctx.fillStyle = skin; ctx.strokeStyle = '#121317'; ctx.lineWidth = 5; rr(ctx, 154, 254, 52, 44, 18); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(0,0,0,.14)'; ctx.beginPath(); ctx.ellipse(180, 280, 26, 10, 0, 0, 7); ctx.fill();
    // ears
    ctx.fillStyle = skin; ctx.strokeStyle = '#121317'; ctx.lineWidth = 5; for (const ex of [-71, 71]) { ctx.beginPath(); ctx.ellipse(180 + ex, 192, 13, 20, 0, 0, 7); ctx.fill(); ctx.stroke(); }
    // head
    const faceRx = lk.roundFace ? 77 : 68, faceRy = lk.roundFace ? 77 : 82;
    ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(180, 188, faceRx, faceRy, 0, 0, 7); ctx.fill(); ctx.stroke();
    // subtle cheek shading (no blush for Nigga; nobody gets pink blush)
    if (!lk.noBlush) { ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.beginPath(); ctx.ellipse(145, 196, 17, 12, -0.2, 0, 7); ctx.fill(); }
    // eyes
    const eyeDrop = lk.wideEyes ? 1.12 : 1; for (const ex of [-25, 25]) {
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#121317'; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.ellipse(180 + ex, 178, 17, 20 * eyeDrop, 0, 0, 7); ctx.fill(); ctx.stroke();
      const lookX = lk.smile === 'grump' ? -2 : 1; ctx.fillStyle = '#3a2618'; ctx.beginPath(); ctx.arc(180 + ex + lookX, 180, 8.5, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(180 + ex + lookX + 3, 176, 3, 0, 7); ctx.fill();
    }
    // eyebrows
    ctx.strokeStyle = lk.hairColor === 0xb98346 || lk.hairColor === 0xb4532a ? '#7a421f' : '#1b1512'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    if (lk.smile === 'grump') { ctx.beginPath(); ctx.moveTo(145, 153); ctx.lineTo(172, 160); ctx.moveTo(215, 153); ctx.lineTo(188, 160); ctx.stroke(); } else { ctx.beginPath(); ctx.moveTo(144, 157); ctx.quadraticCurveTo(158, 148, 173, 154); ctx.moveTo(216, 157); ctx.quadraticCurveTo(202, 148, 187, 154); ctx.stroke(); }
    if (lk.lashes) { ctx.lineWidth = 3; for (const ex of [-41, 41]) { for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(180 + ex + k * 8, 164); ctx.lineTo(180 + ex + k * 10, 155); ctx.stroke(); } } }
    // nose
    const noseW = lk.noseWide ? 23 : 15; ctx.fillStyle = skin; ctx.strokeStyle = '#121317'; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(180, 184); ctx.quadraticCurveTo(180 - noseW, 204, 180 - 5, 208); ctx.lineTo(180 + 5, 208); ctx.quadraticCurveTo(180 + noseW, 204, 180, 184); ctx.fill(); ctx.stroke();
    // mouth by mood
    ctx.lineWidth = 6; ctx.lineCap = 'round';
    if (lk.beard || lk.goatee || (lk.id === 'nigga')) { /* handled below */ }
    if (lk.beard) {
      ctx.fillStyle = hex(lk.beard || lk.hairColor); ctx.strokeStyle = '#121317'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(122, 202); ctx.quadraticCurveTo(128, 252, 180, 262); ctx.quadraticCurveTo(232, 252, 238, 202); ctx.quadraticCurveTo(222, 234, 180, 226); ctx.quadraticCurveTo(138, 234, 122, 202); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff'; rr(ctx, 162, 218, 36, 10, 4); ctx.fill(); ctx.strokeStyle = '#121317'; ctx.lineWidth = 3; ctx.stroke();
    }
    if (lk.smile === 'big') { ctx.fillStyle = '#fff'; ctx.strokeStyle = '#121317'; ctx.lineWidth = 5.5; ctx.beginPath(); ctx.moveTo(149, 218); ctx.quadraticCurveTo(180, 254, 211, 218); ctx.quadraticCurveTo(180, 226, 149, 218); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(153, 222); ctx.quadraticCurveTo(180, 238, 207, 222); ctx.stroke(); }
    else if (lk.smile === 'smile' || lk.smile === 'smirk') { ctx.strokeStyle = '#2a1414'; ctx.beginPath(); if (lk.smile === 'smirk') { ctx.moveTo(156, 224); ctx.quadraticCurveTo(184, 238, 207, 220); } else { ctx.moveTo(156, 220); ctx.quadraticCurveTo(180, 240, 204, 220); } ctx.stroke(); if (lk.smile === 'smile') { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(162, 224); ctx.quadraticCurveTo(180, 234, 198, 224); ctx.quadraticCurveTo(180, 228, 162, 224); ctx.fill(); } }
    else if (lk.smile === 'grump') { ctx.strokeStyle = '#2a1414'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(159, 230); ctx.quadraticCurveTo(180, 220, 202, 230); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(163, 233); ctx.lineTo(197, 233); ctx.stroke(); }
    else { ctx.strokeStyle = '#2a1414'; ctx.beginPath(); ctx.moveTo(163, 226); ctx.lineTo(197, 226); ctx.stroke(); }
    if (lk.goatee) { ctx.fillStyle = hair; ctx.beginPath(); ctx.ellipse(180, 244, 14, 13, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#2a1414'; ctx.beginPath(); ctx.ellipse(180, 234, 13, 5, 0, 0, 7); ctx.fill(); }
    if (lk.beard) { // mustache over mouth
      ctx.fillStyle = hex(lk.beard || lk.hairColor); ctx.beginPath(); ctx.ellipse(163, 218, 18, 8, 0.25, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(197, 218, 18, 8, -0.25, 0, 7); ctx.fill();
    }
    // hair fronts / headwear
    if (lk.hair === 'braids') {
      ctx.fillStyle = hair; ctx.beginPath(); ctx.ellipse(180, 132, 74, 45, 0, Math.PI, 0); ctx.fill();
      // long beaded braids over shoulders
      for (let i = 0; i < 12; i++) { const side = i < 6 ? -1 : 1, k = i % 6; const x0 = 180 + side * (48 + k * 8), y0 = 122 + k * 4; ctx.strokeStyle = i % 2 ? '#1d1915' : '#2a211a'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 + side * 34, y0 + 72, x0 + side * (12 + k * 6), 300 - k * 8); ctx.stroke(); for (let b = 0; b < 4; b++) { ctx.fillStyle = ['#e8b63a', '#4fb7c8', '#e9e5d8', '#c8584e'][(b + i) % 4]; ctx.beginPath(); ctx.arc(x0 + side * (18 + b * 2), y0 + 65 + b * 24, 5.2, 0, 7); ctx.fill(); } }
    } else if (lk.hair === 'cornrows') {
      ctx.fillStyle = hair; ctx.beginPath(); ctx.ellipse(180, 130, 72, 42, 0, Math.PI, 0); ctx.fill();
      ctx.strokeStyle = '#3a2c22'; ctx.lineWidth = 3; for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(180 + k * 16, 96); ctx.quadraticCurveTo(180 + k * 21, 120, 180 + k * 17, 145); ctx.stroke(); }
    } else if (lk.hair === 'afro') {
      ctx.fillStyle = hair; ctx.beginPath(); ctx.ellipse(180, 122, 84, 64, 0, Math.PI, 0); ctx.fill(); for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.arc(114 + i * 19, 112 + (i % 2) * 6, 20, 0, 7); ctx.fill(); }
      if (lk.goatee === undefined && lk.beard) { ctx.fillStyle = hex(lk.beard); ctx.beginPath(); ctx.ellipse(180, 244, 22, 10, 0, 0, 7); ctx.fill(); }
    } else if (lk.hair === 'curly' || lk.hair === 'dreads') {
      ctx.fillStyle = hair; ctx.beginPath(); ctx.ellipse(180, 124, 78, 46, 0, Math.PI, 0); ctx.fill();
      if (lk.hair === 'curly') { for (let i = 0; i < 11; i++) { ctx.beginPath(); ctx.arc(104 + i * 15.2, 128 + Math.sin(i * 1.7) * 10, 22, 0, 7); ctx.fill(); } }
    } else if (lk.hair === 'braidsShort') {
      ctx.fillStyle = hair; ctx.beginPath(); ctx.ellipse(180, 126, 72, 45, 0, Math.PI, 0); ctx.fill(); for (const side of [-1, 1]) for (let k = 0; k < 3; k++) { ctx.strokeStyle = '#1d1915'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(180 + side * (48 + k * 11), 118); ctx.quadraticCurveTo(180 + side * (78 + k * 8), 160, 180 + side * (70 + k * 9), 224); ctx.stroke(); ctx.fillStyle = '#f2c53c'; ctx.beginPath(); ctx.arc(180 + side * (70 + k * 9), 228, 5, 0, 7); ctx.fill(); }
    } else {
      ctx.fillStyle = hair; ctx.beginPath(); ctx.ellipse(180, 126, 72, 40, 0, Math.PI, 0); ctx.fill();
      ctx.beginPath(); ctx.moveTo(112, 132); ctx.quadraticCurveTo(140, 104, 178, 112); ctx.quadraticCurveTo(150, 118, 120, 148); ctx.closePath(); ctx.fill();
    }
    if (lk.bandana) { ctx.fillStyle = hex(lk.bandana); ctx.strokeStyle = '#121317'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(108, 142); ctx.quadraticCurveTo(180, 104, 252, 142); ctx.lineTo(252, 162); ctx.quadraticCurveTo(180, 126, 108, 162); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(246, 152); ctx.lineTo(286, 176); ctx.lineTo(266, 190); ctx.lineTo(238, 164); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    if (lk.cap) { ctx.fillStyle = hex(lk.cap); ctx.strokeStyle = '#121317'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(180, 124, 76, 48, 0, Math.PI, 0); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(180, 127, 82, 16, 0, 0, Math.PI); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#1b2b45'; rr(ctx, 104, 122, 70, 22, 8); ctx.fill(); ctx.stroke(); rr(ctx, 186, 122, 70, 22, 8); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#9ed7ff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(114, 130); ctx.lineTo(162, 130); ctx.moveTo(196, 130); ctx.lineTo(244, 130); ctx.stroke(); }
    if (lk.beard && lk.hair === 'short') { ctx.fillStyle = hex(lk.beard); ctx.beginPath(); ctx.ellipse(180, 226, 46, 28, 0, 0, Math.PI); ctx.fill(); }
    // blunt for Beann, with drifting smoke
    if (lk.blunt) {
      ctx.save(); ctx.translate(276, 300); ctx.rotate(-0.55); ctx.fillStyle = '#9b6b3d'; ctx.strokeStyle = '#121317'; ctx.lineWidth = 4; rr(ctx, -44, -7, 88, 14, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#ff9c2e'; ctx.beginPath(); ctx.arc(44, 0, 8, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
      ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(298, 268); ctx.bezierCurveTo(320, 240, 280, 218, 308, 194); ctx.bezierCurveTo(326, 178, 302, 164, 312, 144); ctx.stroke();
      ctx.strokeStyle = '#121317'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(274, 326, 27, 16, -0.3, 0, 7); ctx.stroke();
    }
    // bottom glass banner
    ctx.fillStyle = '#101319'; ctx.fillRect(0, 356, 360, 74); ctx.fillStyle = '#f2b632'; ctx.fillRect(0, 356, 360, 6);
    ctx.textBaseline = 'middle';
    // name
    let name = (driver.name || 'CUSTOM').toUpperCase(); let fs = name.length > 12 ? 38 : name.length > 8 ? 46 : 56;
    ctx.font = `italic 900 ${fs}px Impact, "Arial Black", sans-serif`; ctx.textAlign = 'left';
    const maxTextW = 246; while (ctx.measureText(name).width > maxTextW && fs > 24) { fs -= 2; ctx.font = `italic 900 ${fs}px Impact, "Arial Black", sans-serif`; }
    ctx.lineWidth = 8; ctx.strokeStyle = '#000'; ctx.strokeText(name, 18, 389); ctx.fillStyle = '#fff'; ctx.fillText(name, 18, 389);
    // car name
    ctx.font = '800 17px "Arial Narrow", Arial, sans-serif'; ctx.fillStyle = '#f5c442'; ctx.fillText('• ' + driver.carName, 20, 418);
    // number badge
    ctx.fillStyle = '#f5c442'; ctx.strokeStyle = '#101319'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(318, 384, 27, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#121317'; ctx.font = '900 28px Impact, Arial Black, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(String(driver.num), 318, 386);
    if (lk.pending) { ctx.fillStyle = '#e7e0cf'; ctx.strokeStyle = '#121317'; ctx.lineWidth = 4; rr(ctx, 232, 10, 118, 34, 8); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#1b1d22'; ctx.font = '900 15px Arial'; ctx.textAlign = 'center'; ctx.fillText('STYLE PENDING', 291, 29); }
    ctx.restore();
  };

  // ----------------------------- 3D title characters ------------------------------------------
  function ell(list, c, x, y, z, sx, sy, sz, ws, hs) { list.push({ g: new THREE.SphereGeometry(1, ws || 10, hs || 8), c, m: U.mat4(x, y, z, 0, 0, 0, sx, sy, sz) }); }
  function bx(list, c, w, h, d, x, y, z, rx, ry, rz) { list.push({ g: new THREE.BoxGeometry(w, h, d), c, m: U.mat4(x, y, z, rx, ry, rz, 1, 1, 1) }); }
  function cy(list, c, rt, rb, h, x, y, z, rx, ry, rz, seg) { list.push({ g: new THREE.CylinderGeometry(rt, rb, h, seg || 10), c, m: U.mat4(x, y, z, rx, ry, rz, 1, 1, 1) }); }
  function limbC(list, c, r1, r2, p1, p2) {
    const a = new THREE.Vector3(p1[0], p1[1], p1[2]), b = new THREE.Vector3(p2[0], p2[1], p2[2]); const d = b.clone().sub(a); const len = d.length(); d.normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
    list.push({ g: new THREE.CylinderGeometry(r2, r1, len, 9), c, m: new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1)) });
  }
  function leaf3D(list, cx, cyy, cz, s, color, rot) {
    // fan of flattened ellipsoids as a chest graphic
    for (let i = 0; i < 5; i++) { const a = -0.9 + i * 0.45; const px = cx + Math.sin(a) * s * 0.42, py = cyy + Math.cos(a) * s * 0.42; list.push({ g: new THREE.SphereGeometry(1, 6, 5), c: color, m: U.mat4(px, py, cz, 0, 0, -a + (rot || 0), s * 0.16, s * 0.42, 0.035) }); }
  }

  D.createCharacter = function (driver) {
    const lk = driver.look || D.BY_ID.custom.look; const list = []; const glow = [];
    const skin = lk.skin, top = lk.top, hair = lk.hairColor, pants = lk.pants;
    const chubby = !!lk.chubby, slim = !!lk.slim; const tw = slim ? 0.84 : chubby ? 1.2 : 1;
    // shoes
    for (const sx of [-1, 1]) {
      bx(list, lk.shoe, 0.25, 0.12, 0.44, sx * 0.18, 0.09, 0.06); ell(list, lk.shoe, sx * 0.18, 0.11, 0.26, 0.135, 0.075, 0.14, 8, 6);
      bx(list, lk.shoeSole || 0xf1efe8, 0.26, 0.055, 0.46, sx * 0.18, 0.028, 0.07);
      if (lk.shoeRed) { bx(list, 0xcf2f35, 0.27, 0.08, 0.08, sx * 0.18, 0.1, 0.03); bx(list, 0xcf2f35, 0.27, 0.045, 0.18, sx * 0.18, 0.16, -0.02); }
    }
    // legs
    for (const sx of [-1, 1]) {
      bx(list, pants, 0.27 + (chubby ? 0.035 : 0), 0.8, 0.28, sx * (0.17 + (chubby ? 0.03 : 0)), 0.52, 0);
      if (lk.pantsType === 'grin') { // Cheshire Cat grin stripes on the outer legs
        for (let k = 0; k < 4; k++) { bx(list, k % 2 ? 0xb04ec7 : 0xe77ab5, 0.03, 0.055, 0.2, sx * (0.31 + (chubby ? 0.02 : 0)), 0.78 - k * 0.14, 0.03, 0, 0, sx * (k - 1.5) * 0.2); }
        ell(list, 0xf4f1ff, sx * 0.31, 0.5, 0.05, 0.03, 0.16, 0.035, 6, 5);
      }
      if (lk.pantsType === 'preme') { bx(list, 0xf0efe8, 0.2, 0.075, 0.035, sx * 0.17, 0.86, 0.15); for (let k = 0; k < 2; k++) bx(list, 0xc9c9c9, 0.035, 0.25, 0.03, sx * 0.17 + (k ? 1 : -1) * 0.055, 0.72, 0.15); }
    }
    // hips / belt
    bx(list, pants, 0.58 * tw, 0.2, 0.32, 0, 0.94, 0); bx(list, 0x1c1d21, 0.6 * tw, 0.065, 0.335, 0, 1.0, 0); bx(list, 0xe5b93a, 0.12, 0.085, 0.04, 0, 1.0, 0.17);
    // torso
    cy(list, top, 0.37 * tw, 0.32 * tw, 0.68, 0, 1.33, 0, 0, 0, 0, 12);
    list[list.length - 1].m = U.mat4(0, 1.33, 0, 0, 0, 0, 1, 1, 0.64);
    // chest volume fills front for graphics
    if (lk.topType === 'hoodie') { ell(list, top, 0, 1.52, -0.06, 0.38 * tw, 0.21, 0.24, 10, 8); bx(list, 0x0d0e10, 0.5 * tw, 0.05, 0.03, 0, 1.32, 0.245); for (const sx of [-1, 1]) cy(list, 0xe8e8e8, 0.018, 0.018, 0.31, sx * 0.075, 1.39, 0.255, 0.08, 0, 0, 6); ell(list, top, 0, 1.64, -0.17, 0.3, 0.12, 0.16, 8, 6); }
    if (lk.topType === 'tank') { for (const sx of [-1, 1]) { ell(list, skin, sx * 0.25 * tw, 1.5, 0.04, 0.13, 0.2, 0.2, 8, 6); bx(list, top, 0.1, 0.25, 0.32, sx * 0.16 * tw, 1.56, 0, 0, 0, sx * 0.1); } }
    if (lk.topType === 'blouse') { ell(list, top, 0, 1.5, -0.04, 0.38 * tw, 0.22, 0.23, 10, 8); ell(list, 0xf2c14e, 0, 1.4, 0.245, 0.045, 0.055, 0.03, 6, 5); }
    if (lk.leaf) leaf3D(list, 0.14, 1.4, 0.27, 0.24, 0x54bd59, 0.1);
    if (lk.shirtMark === 'rocket') { bx(list, 0xfff5df, 0.12, 0.24, 0.03, 0, 1.4, 0.27); bx(list, 0x3f79bd, 0.075, 0.075, 0.035, 0, 1.46, 0.275); bx(list, 0xd94b3f, 0.06, 0.12, 0.03, -0.08, 1.3, 0.265, 0, 0, 0.6); bx(list, 0xd94b3f, 0.06, 0.12, 0.03, 0.08, 1.3, 0.265, 0, 0, -0.6); bx(list, 0xf2c53c, 0.06, 0.12, 0.03, 0, 1.25, 0.265); }
    if (lk.shirtMark === 'dodge') { for (let k = -1; k <= 1; k++) bx(list, 0xd8dbde, 0.035, 0.03, 0.03, k * 0.05, 1.47, 0.27); cy(list, 0xd8dbde, 0.09, 0.09, 0.022, 0.13, 1.45, 0.265, Math.PI / 2, 0, 0, 12); }
    if (driver.id === 'nigga') { // caterpillar + mushroom chest graphic
      for (let i = 0; i < 4; i++) ell(list, i % 2 ? 0x72d35f : 0x4db94e, -0.2 + i * 0.075, 1.3 + (i % 2 ? 0.035 : 0), 0.265, 0.055, 0.055, 0.03, 7, 5);
      bx(list, 0xf2e2bf, 0.075, 0.1, 0.03, 0.16, 1.27, 0.265); ell(list, 0xd8453c, 0.16, 1.34, 0.27, 0.085, 0.055, 0.04, 8, 5);
    }
    if (lk.chain) {
      // chunky chain links around the neck with medallion
      const cc = lk.chainColor || 0xe7e4da;
      for (let i = 0; i <= 10; i++) { const t = i / 10; const x = U.lerp(-0.28, 0.28, t), y = 1.61 - Math.sin(t * Math.PI) * 0.24, z = 0.24 + Math.sin(t * Math.PI) * 0.06; ell(list, cc, x, y, z, 0.04, 0.045, 0.035, 6, 5); }
      ell(list, cc, 0, 1.36, 0.29, lk.chainMedal ? 0.115 : 0.075, lk.chainMedal ? 0.13 : 0.08, 0.035, 10, 8);
      if (lk.chainMedal) bx(list, 0x22242a, 0.08, 0.1, 0.025, 0, 1.36, 0.325);
    }
    // arms
    const sleeve = lk.topType === 'tank' ? skin : top; const armR = chubby ? 0.115 : 0.095;
    for (const sx of [-1, 1]) {
      const shoulder = [sx * 0.4 * tw, 1.57, 0];
      let elbow = [sx * 0.54 * tw, 1.26, 0.02], hand = [sx * 0.53 * tw, 0.98, 0.1];
      if (sx === 1 && lk.blunt) { elbow = [0.53, 1.29, 0.12]; hand = [0.44, 1.26, 0.47]; }
      if (sx === -1 && (driver.id === 'todd')) { elbow = [-0.52, 1.24, 0.1]; hand = [-0.25, 1.1, 0.33]; }
      limbC(list, sleeve, armR * 1.1, armR * 0.95, shoulder, elbow);
      const fore = lk.topType === 'tank' ? skin : (lk.topType === 'tee' ? skin : sleeve);
      // short sleeves show forearms for tees/tanks: split forearm into upper (sleeve) and lower (skin)
      if (lk.topType === 'tee' && !(sx === 1 && lk.blunt)) { const mid = [(elbow[0] + hand[0]) / 2, (elbow[1] + hand[1]) / 2 + 0.03, (elbow[2] + hand[2]) / 2]; limbC(list, skin, armR * 0.92, armR * 0.8, elbow, hand); }
      else limbC(list, fore, armR * 0.95, armR * 0.8, elbow, hand);
      ell(list, skin, hand[0], hand[1], hand[2], armR * 1.06, armR * 1.06, armR * 1.06, 8, 6);
    }
    // neck + head
    cy(list, skin, 0.15, 0.17, 0.2, 0, 1.68, 0, 0, 0, 0, 10);
    const hy = 1.95, hz = 0.02; const faceRx = lk.roundFace ? 0.415 : 0.36, faceRy = lk.roundFace ? 0.41 : 0.4;
    ell(list, skin, 0, hy, hz, faceRx, faceRy, 0.37, 14, 10);
    for (const sx of [-1, 1]) ell(list, skin, sx * (faceRx - 0.015), hy - 0.02, hz, 0.075, 0.115, 0.075, 8, 6); // ears
    // eyes (big cartoon whites + dark pupils)
    const es = lk.wideEyes ? 1.16 : 1;
    for (const sx of [-1, 1]) {
      ell(list, 0xffffff, sx * 0.135, hy + 0.045, hz + 0.325, 0.09, 0.115 * es, 0.055, 10, 8);
      ell(list, 0x2a1b12, sx * 0.135 + (lk.smile === 'grump' ? -0.012 : 0.008), hy + 0.042, hz + 0.375, 0.045, 0.055, 0.03, 8, 6);
      ell(list, 0xffffff, sx * 0.135 + 0.025, hy + 0.07, hz + 0.397, 0.014, 0.017, 0.01, 5, 4);
      // brows
      const browC = lk.hairColor === 0xb98346 || lk.hairColor === 0xb4532a ? 0x7a421f : 0x1b1512;
      bx(list, browC, 0.16, 0.035, 0.045, sx * 0.14, hy + 0.18, hz + 0.335, 0, 0, lk.smile === 'grump' ? sx * 0.22 : -sx * 0.08);
    }
    // nose
    const nw = lk.noseWide ? 0.1 : 0.062; ell(list, U.mixHex(skin, 0x7a3a22, 0.14), 0, hy - 0.04, hz + 0.39, nw, 0.062, 0.075, 8, 6);
    // mouth: smile arc (torus half) / grump line / neutral
    if (!lk.beard) {
      if (lk.smile === 'big' || lk.smile === 'smile') {
        const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.023, 5, 12, Math.PI), new THREE.MeshLambertMaterial({ color: 0x3a1717 }));
        // bake into merged geometry (colored) instead of separate mesh
        const gg = U.colorGeo(new THREE.TorusGeometry(0.115, 0.023, 5, 12, Math.PI), 0x3a1717); gg.rotateZ(Math.PI); gg.translate(0, hy - 0.16, hz + 0.35); list.push({ g: gg });
        if (lk.smile === 'big') { list.push({ g: U.colorGeo(new THREE.SphereGeometry(1, 8, 5), 0xffffff), m: U.mat4(0, hy - 0.205, hz + 0.35, 0, 0, 0, 0.1, 0.035, 0.02) }); }
      } else if (lk.smile === 'grump') { bx(list, 0x3a1717, 0.17, 0.045, 0.04, 0, hy - 0.19, hz + 0.35); }
      else bx(list, 0x3a1717, 0.14, 0.04, 0.04, 0, hy - 0.19, hz + 0.35);
    }
    // facial hair + hair
    const hs = lk.hair;
    if (lk.beard) {
      const bc = lk.beard || hair;
      ell(list, bc, 0, hy - 0.2, hz + 0.23, faceRx * 0.94, 0.23, 0.26, 12, 8);
      ell(list, bc, 0, hy - 0.37, hz + 0.27, faceRx * 0.55, 0.13, 0.14, 10, 7);
      bx(list, 0xffffff, 0.13, 0.038, 0.03, 0, hy - 0.16, hz + 0.39);
      for (const sx of [-1, 1]) ell(list, bc, sx * 0.085, hy - 0.105, hz + 0.385, 0.085, 0.04, 0.04, 7, 5);
    }
    if (lk.goatee) { ell(list, hair, 0, hy - 0.32, hz + 0.33, 0.06, 0.085, 0.05, 8, 6); ell(list, hair, 0, hy - 0.155, hz + 0.385, 0.08, 0.025, 0.03, 7, 5); }
    if (hs === 'afro') { ell(list, hair, 0, hy + 0.16, hz - 0.05, 0.45, 0.33, 0.42, 12, 9); ell(list, hair, 0, hy + 0.08, hz - 0.12, 0.43, 0.28, 0.4, 10, 8); for (let i = 0; i < 7; i++) { const a = -1.2 + i * 0.4; ell(list, hair, Math.sin(a) * 0.35, hy + 0.34, hz - 0.05 + Math.cos(a) * 0.08, 0.15, 0.15, 0.15, 7, 5); } }
    else if (hs === 'short') { ell(list, hair, 0, hy + 0.17, hz - 0.05, 0.395, 0.31, 0.37, 12, 8); ell(list, hair, 0, hy + 0.11, hz - 0.2, 0.38, 0.36, 0.25, 10, 8); }
    else if (hs === 'braids' || hs === 'braidsShort' || hs === 'dreads') {
      ell(list, hair, 0, hy + 0.17, hz - 0.06, 0.39, 0.3, 0.37, 12, 8);
      const cnt = hs === 'braids' ? 12 : hs === 'dreads' ? 12 : 6; const len = hs === 'braids' ? 0.74 : hs === 'dreads' ? 0.62 : 0.3;
      for (let i = 0; i < cnt; i++) {
        const side = i % 2 ? 1 : -1, k = Math.floor(i / 2); const a = 0.4 + k * 0.33;
        const x0 = side * Math.cos(a) * 0.36, z0 = hz - 0.04 - Math.sin(a) * 0.3; const x1 = side * (0.42 + k * 0.035), z1 = z0 + 0.16 + (k % 2) * 0.12;
        const yTop = hy + 0.2 - k * 0.025, yBot = hy + 0.2 - len - k * 0.02;
        limbC(list, hair, 0.035, 0.026, [x0, yTop, z0], [x1, yBot, z1]);
        if (hs === 'braids') for (let b = 0; b < 3; b++) { const bb = ['#e8b63a', '#4fb7c8', '#e9e5d8'][(b + i) % 3]; ell(list, parseInt(bb.slice(1), 16), x0 + (x1 - x0) * (0.55 + b * 0.18), yTop + (yBot - yTop) * (0.55 + b * 0.18), z0 + (z1 - z0) * 0.6, 0.04, 0.045, 0.04, 6, 5); }
        if (hs === 'braidsShort') ell(list, 0xf2c53c, x1, yBot - 0.02, z1, 0.05, 0.055, 0.05, 6, 5);
      }
    }
    else if (hs === 'cornrows') {
      ell(list, hair, 0, hy + 0.16, hz - 0.07, 0.39, 0.28, 0.36, 12, 8);
      for (let k = -3; k <= 3; k++) { const g = U.colorGeo(new THREE.CylinderGeometry(0.026, 0.026, 0.66, 6), 0x201c19); g.rotateX(Math.PI / 2 - 0.18); g.translate(k * 0.095, hy + 0.37 - Math.abs(k) * 0.035, hz - 0.12); list.push({ g }); }
    }
    else if (hs === 'curly') {
      ell(list, hair, 0, hy + 0.14, hz - 0.05, 0.43, 0.3, 0.4, 12, 8);
      for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; const r = 0.35 + (i % 3) * 0.045; ell(list, i % 4 === 0 ? U.mixHex(hair, 0xf1d59a, 0.28) : hair, Math.cos(a) * r, hy + 0.04 + Math.sin(a * 2) * 0.1, hz - 0.1 + Math.sin(a) * 0.22, 0.17, 0.18, 0.17, 7, 5); }
      for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) ell(list, hair, sx * (0.38 + k * 0.02), hy - 0.2 - k * 0.14, hz - 0.05, 0.17, 0.18, 0.18, 8, 6);
    }
    if (lk.bandana) { const g = U.colorGeo(new THREE.TorusGeometry(0.365, 0.062, 6, 16), lk.bandana); g.rotateX(Math.PI / 2); g.translate(0, hy + 0.235, hz - 0.02); list.push({ g }); for (let k = 0; k < 2; k++) bx(list, lk.bandana, 0.07, 0.28, 0.045, 0.42 + k * 0.05, hy + 0.0 - k * 0.05, hz - 0.18, 0.25, 0, -0.25 - k * 0.25); }
    if (lk.cap) {
      ell(list, lk.cap, 0, hy + 0.2, hz - 0.03, 0.4, 0.27, 0.41, 12, 8);
      const br = new THREE.CylinderGeometry(0.28, 0.3, 0.045, 14, 1, false, 0, Math.PI); br.rotateY(Math.PI); br.rotateX(0.1); const bg = U.colorGeo(br, lk.cap); bg.translate(0, hy + 0.13, hz + 0.27); list.push({ g: bg });
      // sunglasses perched on brim
      for (const sx of [-1, 1]) { bx(list, 0x141d2c, 0.16, 0.09, 0.045, sx * 0.105, hy + 0.21, hz + 0.39, -0.18, 0, 0); }
      bx(list, 0x9bd8ff, 0.09, 0.018, 0.02, -0.105, hy + 0.23, hz + 0.417, -0.18, 0, 0); bx(list, 0x9bd8ff, 0.09, 0.018, 0.02, 0.105, hy + 0.23, hz + 0.417, -0.18, 0, 0);
    }
    // Beann's blunt with ember + a little smoke (glow merged separately)
    if (lk.blunt) {
      const hx = 0.44, hy2 = 1.26, hz2 = 0.47; const g = U.colorGeo(new THREE.CylinderGeometry(0.035, 0.04, 0.36, 8), 0x9b6b3d); g.rotateX(Math.PI / 2 + 0.18); g.rotateZ(-0.3); g.translate(hx, hy2 + 0.04, hz2 + 0.1); list.push({ g });
      glow.push({ g: new THREE.SphereGeometry(0.052, 8, 6), c: 0xff9a2c, m: U.mat4(hx + 0.075, hy2 + 0.085, hz2 + 0.28, 0, 0, 0, 1, 1, 1) });
    }
    const merged = U.merge(list);
    const group = new THREE.Group(); const mesh = new THREE.Mesh(merged, new THREE.MeshLambertMaterial({ vertexColors: true })); group.add(mesh);
    if (glow.length) group.add(new THREE.Mesh(U.merge(glow), new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false })));
    group.scale.setScalar(lk.scale || 0.9);
    group.userData = { driverId: driver.id, height: 2.2 * (lk.scale || 0.9), smoke: lk.blunt ? new THREE.Vector3(0.52, 1.48, 0.84).multiplyScalar(lk.scale || 0.9) : null };
    return group;
  };

  SBF.drivers = D;
  SBF.characters = D;
})();
