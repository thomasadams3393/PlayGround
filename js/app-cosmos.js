// PRIMORDIA — cosmos UI logic mixed into the App prototype (galaxy, sector, system, world cards)
import {
  STAGES, GALAXY_WORLDS, STAR_TYPES, buildWorldDescriptor, makeNewSave, classifyPlanet, solSystem,
  sectorSystemList, sectorDensity, generateSystem, generateSystemForStar, generateForgeSystem, applyCustomBodies,
  starName, buildWorldDescriptor as _bwd, TOTAL_EXPLORABLE_SYSTEMS
} from './data.js';
import { escapeHtml, deepClone, hashStr, hashInts, mulberry32, clamp, pick, KEYS, loadJSON, saveJSON, uid, fmt } from './util.js';

const $ = id => document.getElementById(id);
const POOL = [];
for (const [k, n] of [['O', 2], ['B', 3], ['A', 5], ['F', 7], ['G', 11], ['K', 15], ['M', 24], ['RedSupergiant', 2], ['WhiteDwarf', 3], ['BrownDwarf', 3], ['TTauri', 3], ['Pulsar', 1], ['BlackHole', 1]]) for (let i = 0; i < n; i++) POOL.push(k);

export const cosmosMethods = {
  // ───────────── galaxy home ─────────────
  switchToGalaxy(opts = {}) {
    if (this.activeStage) this.leaveStage();
    this.setView('galaxy');
    this.cosmos.showGalaxy(!!opts.reset);
    this.hideWorldCard(); this.closeDrawer();
    this.refreshGalaxyUi();
    this.audio.setAmbient('galaxy');
    this.updateBreadcrumb([{ label: 'MILKY WAY' }]);
    if (opts.focus) this.focusGalaxy(opts.focus.x, opts.focus.z);
  },
  focusGalaxy(x, z, dist = 128) {
    const o = this.cosmos.orbit;
    o.tyaw = Math.atan2(x, z) - 0.42; o.tpitch = 1.02; o.tdist = dist; o.idle = 0;
  },
  refreshGalaxyUi() {
    this.renderLandmarkList('');
    if (this.view === 'galaxy' || !this.activeStage) this.buildGalaxyMarkers();
  },
  buildGalaxyMarkers() {
    const markers = [];
    const saves = Object.values(this.saves);
    const worldKeys = ['sol', 'new_01', 'new_02'];
    const openWorld = key => () => { this.audio.unlock(); this.worldCardByWorld(key); };
    for (const key of worldKeys) {
      const w = GALAXY_WORLDS[key];
      const existing = saves.find(s => s.worldId === key || s.id === w.id);
      markers.push({
        id: key, x: w.gx, y: 0.8, z: w.gz, cls: (key === 'sol' ? 'sol' : 'new') + (existing ? ' save' : ''),
        label: w.label, sub: existing ? `STAGE 0${existing.stage} · CONTINUE` : (key === 'sol' ? 'HOMEWORLD' : ''),
        title: key === 'sol' ? 'Sol · Earth' : w.name, onClick: openWorld(key)
      });
    }
    if (this.secret) {
      const g = GALAXY_WORLDS.genesis;
      const existing = saves.find(s => s.worldId === 'genesis' || s.id === 'genesis_prime');
      markers.push({ id: 'genesis', x: g.gx, y: 0.8, z: g.gz, cls: 'genesis', label: 'GENESIS PRIME', sub: existing ? `STAGE 0${existing.stage}` : 'REBORN WORLD', title: 'Genesis Prime', onClick: openWorld('genesis') });
    }
    for (const s of saves) {
      if (s.worldId && s.worldId.startsWith('custom_') && s.galaxyPos) {
        markers.push({ id: s.id, x: s.galaxyPos.x, y: 0.8, z: s.galaxyPos.z, cls: 'save', label: (s.worldName || 'World').toUpperCase(), sub: `STAGE 0${s.stage}`, title: `${s.worldName} · ${s.species?.name}`, onClick: () => { this.audio.unlock(); this.worldCardBySave(s.id); } });
      }
    }
    for (const e of this.forge.systems) {
      markers.push({ id: 'forge:' + e.id, x: e.gx, y: 0.8, z: e.gz, cls: 'forge', label: e.name.toUpperCase(), sub: 'FORGED', title: `Forged system ${e.name}`, onClick: () => { this.audio.unlock(); this.openForgeSystem(e.id); } });
    }
    this.cosmos.setMarkers(markers);
  },
  landmarks() {
    const list = [
      { id: 'sol', name: 'Sol · Earth', sub: 'Cradle of Humanity', color: '#ffd27a', act: () => this.flyToWorld('sol') },
      { id: 'new_01', name: 'Aster Reach', sub: 'New Frontier · Habitable', color: '#37d5d2', act: () => this.flyToWorld('new_01') },
      { id: 'new_02', name: 'Velara', sub: 'Ocean Candidate', color: '#6f8dff', act: () => this.flyToWorld('new_02') },
      { id: 'sgrA', name: 'Sagittarius A*', sub: 'Galactic Core · Black Hole', color: '#ffb365', act: () => { this.closeDrawer(); this.openSgrA(); } },
      { id: 'genesis', name: 'Genesis Prime', sub: this.secret ? 'Hidden World · Unlocked' : 'Encrypted coordinates', color: '#ffe28a', act: () => this.flyToWorld('genesis') }
    ];
    for (const e of this.forge.systems) list.push({ id: 'forge:' + e.id, name: e.name, sub: 'Forged System', color: STAR_TYPES[e.starClass]?.color || '#ad9dff', act: () => { this.closeDrawer(); this.openForgeSystem(e.id); } });
    return list;
  },
  renderLandmarkList(filter = '') {
    const wrap = $('landmark-list'); if (!wrap) return;
    const f = filter.trim().toLowerCase();
    const items = this.landmarks().filter(l => !f || l.name.toLowerCase().includes(f) || l.sub.toLowerCase().includes(f) || l.id.toLowerCase().includes(f));
    if (!items.length) { wrap.innerHTML = `<div class="sector-empty">No landmark matches “${escapeHtml(filter)}”. Try a sector jump below.</div>`; return; }
    wrap.innerHTML = items.map((l, i) => `<button class="landmark" data-lm="${i}"><span class="l-dot" style="--lc:${l.color}"></span><span class="l-info"><b>${escapeHtml(l.name)}</b><span>${escapeHtml(l.sub)}</span></span><span class="l-arrow">→</span></button>`).join('');
    wrap.querySelectorAll('.landmark').forEach(b => b.addEventListener('click', () => { const l = items[+b.dataset.lm]; this.audio.unlock(); if (l.id === 'genesis' && !this.secret) { this.toast('Genesis Prime is sealed. Complete the journey through Darwin\'s Playground to reveal it.', 'gold'); return; } l.act(); }));
  },
  flyToWorld(key) {
    if (key === 'genesis' && !this.secret) { this.openWorldCardLocked(); this.focusGalaxy(GALAXY_WORLDS.genesis.gx, GALAXY_WORLDS.genesis.gz, 118); return; }
    const w = GALAXY_WORLDS[key];
    this.focusGalaxy(w.gx, w.gz, 118);
    this.worldCardByWorld(key);
  },
  openDrawer() { const d = $('search-drawer'); if (!d) return; d.classList.add('open'); const inp = $('search-input'); this.renderLandmarkList(inp.value); setTimeout(() => inp.focus(), 260); },
  closeDrawer() { $('search-drawer')?.classList.remove('open'); },

  // ───────────── world cards & starting life ─────────────
  hideWorldCard() { const c = $('world-card'); if (c) { c.classList.add('hidden'); c.innerHTML = ''; } this.cardCtx = null; },
  paletteOrb(info, planet) {
    const pal = info.palette || ['#0a1420', '#22384a', '#d9c9a8'];
    let c1 = pal[1] || planet.color || '#3b7bb5', c2 = pal[2] || pal[0] || '#0d2434';
    if (['Molten Magma'].includes(info.cls)) { c1 = '#ff8a3d'; c2 = '#7a1d0c'; }
    if (planet.color) { if (info.cls === 'Lush Biosphere' || info.cls === 'Ocean World') { c1 = pal[1]; c2 = pal[2]; } else if (planet.kind === 'gas' || planet.kind === 'ice') { c1 = planet.color; } }
    return { c1, c2 };
  },
  renderWorldCard(model) {
    const el = $('world-card'); if (!el) return;
    const m = model;
    const systemBtn = m.hasSystem ? `<button class="btn btn-ghost icon-only" data-wc="system" title="Open this star system" aria-label="Open star system">◎</button>` : '';
    let actions;
    if (m.locked) actions = `<button class="btn btn-primary" disabled>SEALED · ✦</button>`;
    else if (m.save) actions = `<button class="btn btn-primary" data-wc="continue">CONTINUE JOURNEY →</button>${systemBtn}<button class="btn btn-ghost icon-only" data-wc="reset" title="Reset this world" aria-label="Reset world">↺</button>`;
    else actions = `<button class="btn btn-primary" data-wc="begin">${m.primaryLabel}</button>${systemBtn}`;
    el.innerHTML = `
      <div class="wc-top">
        <div class="wc-orb ${m.genesis ? 'genesis' : ''}" style="--wc1:${m.c1};--wc2:${m.c2}"></div>
        <div class="wc-name"><span class="kicker">${m.kicker}</span><h3>${escapeHtml(m.title)}</h3><p>${escapeHtml(m.subtitle)}</p></div>
        <button class="mini-x" data-wc="close" aria-label="Close">✕</button>
      </div>
      <p class="wc-desc">${escapeHtml(m.desc)}</p>
      <div class="wc-meta">
        <div><span>Habitability</span><b>${m.locked ? '??' : m.hab + '%'}</b></div>
        <div><span>Class</span><b title="${escapeHtml(m.cls)}">${escapeHtml(m.cls)}</b></div>
        <div><span>Temp</span><b>${m.locked ? '??' : m.temp + ' K'}</b></div>
        <div><span>${m.save ? 'Journey' : 'Status'}</span><b>${m.save ? 'Stage 0' + m.save.stage : (m.locked ? 'Sealed' : (m.genesis ? 'Genesis' : (m.existingWorld ? 'Saved' : 'Open')))}</b></div>
      </div>
      <div class="wc-badges">${m.badges.map(b => `<span class="pill ${b.cls || ''}">${escapeHtml(b.text)}</span>`).join('')}</div>
      <div class="wc-actions">${actions}</div>`;
    el.classList.remove('hidden');
    return el;
  },
  worldCardByWorld(key) {
    const el = $('world-card'); if (!el) return;
    this.closeDrawer();
    if (key === 'genesis' && !this.secret) return this.openWorldCardLocked();
    const desc = buildWorldDescriptor(key);
    const existing = Object.values(this.saves).find(s => s.worldId === key || s.id === desc.saveId) || null;
    const info = classifyPlanet(desc.planet, 1);
    const orb = this.paletteOrb(info, desc.planet);
    const genesis = key === 'genesis';
    const isSol = key === 'sol';
    const tags = [{ text: info.cls, cls: 'teal' }];
    if (genesis) tags.push({ text: 'GENESIS LINEAGE', cls: 'amber' }, { text: 'HELIX CROWN', cls: 'amber' });
    if (isSol) tags.push({ text: 'ANCHORED SYSTEM', cls: '' });
    if (existing) tags.push({ text: `STAGE 0${existing.stage} · ${STAGES[existing.stage - 1].name}`, cls: 'amber' });
    else tags.push({ text: 'UNCLAIMED', cls: '' });
    const descTxt = genesis ? 'A world that should not exist, born from the reborn heart of the galaxy. Genesis lineages begin with a true double-helix crown and 620 DNA.' : (desc.planet.desc || info.note);
    const model = {
      worldId: key, kicker: isSol ? 'CRADLE OF LIFE' : genesis ? 'REBORN WORLD' : 'FRONTIER WORLD', title: desc.worldName, subtitle: `${desc.starName} system · ${info.cls}`,
      desc: descTxt, cls: info.cls, hab: info.habitable, temp: info.temp, c1: orb.c1, c2: orb.c2, badges: tags, genesis,
      save: existing, hasSystem: isSol, primaryLabel: isSol ? 'EMBARK FROM EARTH →' : genesis ? 'CLAIM GENESIS PRIME ✦' : 'BEGIN NEW LIFE HERE →'
    };
    this.cardCtx = { type: 'world', key, desc, info };
    this.renderWorldCard(model);
    this.bindWorldCard();
  },
  openWorldCardLocked() {
    this.cardCtx = { type: 'locked' };
    this.renderWorldCard({
      kicker: 'ENCRYPTED COORDINATES', title: 'Genesis Prime', subtitle: 'Unknown signal · Sealed', desc: 'A hidden world circles a star that appears on no chart. Complete the journey through Darwin\'s Playground to reveal it and claim a Genesis lineage.', cls: 'Unknown', hab: '—', temp: '—', c1: '#ffd36b', c2: '#401d36', badges: [{ text: 'SEALED', cls: 'amber' }], locked: true, genesis: true
    });
    this.bindWorldCard();
  },
  worldCardBySave(id) {
    const save = this.saves[id]; if (!save) return;
    const info = classifyPlanet(save.planet, 1);
    const orb = this.paletteOrb(info, save.planet);
    const hasSystem = this.saveHasSystem(save);
    const model = {
      worldId: save.worldId || save.id, kicker: 'SAVED JOURNEY', title: save.worldName, subtitle: `${save.starName} system · ${info.cls}`,
      desc: (save.planet.desc || info.note) + ` Species ${save.species?.name || 'Primus'} is in Stage 0${save.stage} · ${STAGES[save.stage - 1].name}.`,
      cls: info.cls, hab: info.habitable, temp: info.temp, c1: orb.c1, c2: orb.c2,
      badges: [{ text: info.cls, cls: 'teal' }, { text: `STAGE 0${save.stage}`, cls: 'amber' }, { text: save.genesis ? 'GENESIS LINEAGE' : save.species?.path ? `${save.species.environment || 'land'} · ${save.species.path}` : 'PRIMORDIAL', cls: save.genesis ? 'amber' : '' }],
      save, hasSystem
    };
    this.cardCtx = { type: 'save', saveId: id };
    this.renderWorldCard(model);
    this.bindWorldCard();
  },
  saveHasSystem(save) {
    if (!save) return false;
    if (save.systemKey === 'sol') return true;
    if (save.systemKey?.startsWith('forge:')) return true;
    if (save.origin?.star) return true;
    if (/^-?\d+,-?\d+,-?\d+:\d+$/.test(save.systemKey || '')) return true;
    return false;
  },
  bindWorldCard() {
    const el = $('world-card'); if (!el) return;
    el.querySelectorAll('[data-wc]').forEach(b => b.addEventListener('click', async e => {
      e.stopPropagation();
      const act = b.dataset.wc, ctx = this.cardCtx; this.audio.unlock();
      if (act === 'close') return this.hideWorldCard();
      if (!ctx) return;
      if (act === 'begin') { if (ctx.type === 'world') this.startWorld(ctx.desc); return; }
      if (act === 'continue') {
        if (ctx.type === 'world' && ctx.desc) { const ex = Object.values(this.saves).find(s => s.worldId === ctx.key || s.id === ctx.desc.saveId); if (ex) this.continueSave(ex.id); }
        else if (ctx.type === 'save') this.continueSave(ctx.saveId);
        return;
      }
      if (act === 'system') {
        if (ctx.type === 'world' && ctx.key === 'sol') return this.openSolSystem();
        if (ctx.type === 'save') { const s = this.saves[ctx.saveId]; if (s) return this.openSaveSystem(s); }
        return;
      }
      if (act === 'reset') {
        let save = null;
        if (ctx.type === 'save') save = this.saves[ctx.saveId];
        if (ctx.type === 'world') save = Object.values(this.saves).find(s => s.worldId === ctx.key || s.id === ctx.desc?.saveId);
        if (!save) return;
        const ok = await this.confirm({ title: 'Reset this world?', text: `All progress for ${save.species?.name || 'this lineage'} on ${save.worldName} will be erased. This cannot be undone.`, confirmLabel: 'RESET WORLD', danger: true });
        if (!ok) return;
        this.deleteSave(save.id);
        if (ctx.type === 'world') this.worldCardByWorld(ctx.key); else this.hideWorldCard();
        if (this.view === 'galaxy') this.buildGalaxyMarkers();
      }
    }));
  },
  startWorld(desc) {
    this.audio.unlock();
    const existing = this.saves[desc.saveId];
    if (existing) return this.continueSave(existing.id);
    const save = makeNewSave(desc);
    save.worldId = desc.worldId || save.worldId; save.galaxyPos = desc.galaxyPos || save.galaxyPos;
    this.saves[save.id] = save; this.persistSaves();
    this.currentSave = save; this.currentSaveId = save.id;
    this.hideWorldCard(); this.closeDrawer();
    this.audio.sfx('success');
    this.toast(`A new lineage awakens on ${save.worldName}.`, 'teal');
    this.fadeThen(() => this.enterStage(save, 1));
  },
  continueSave(id) {
    const save = this.saves[id]; if (!save) return;
    this.audio.unlock();
    this.currentSave = save; this.currentSaveId = id;
    this.hideWorldCard(); this.closeDrawer();
    this.closeAllModals();
    this.fadeThen(() => this.enterStage(save, clamp(save.stage || 1, 1, 5)));
  },
  deleteSave(id) {
    delete this.saves[id];
    if (this.currentSaveId === id) { this.currentSave = null; this.currentSaveId = null; }
    this.persistSaves();
    if (this.view === 'galaxy' && !this.activeStage) this.buildGalaxyMarkers();
    this.refreshGalaxyUi();
  },

  // ───────────── sectors ─────────────
  enterSector(coord, opts = {}) {
    const c = [clamp(Math.round(coord[0] || 0), -9999, 9999), clamp(Math.round(coord[1] || 0), -9999, 9999), clamp(Math.round(coord[2] || 0), -9999, 9999)];
    this.hideWorldCard(); this.closeDrawer();
    this.setView('sector');
    const stars = sectorSystemList(c[0], c[1], c[2]);
    const key = c.join(',');
    this.sectorState = { coord: c, key, stars, selected: null };
    this.sectorState.scanned = this.scannedSectors.has(key);
    this.cosmos.showSector(c, stars);
    this.syncSectorUi();
    this.closeSectorInspector();
    this.audio.setAmbient('space');
    this.updateBreadcrumb([{ label: 'MILKY WAY', onClick: () => this.goGalaxy() }, { label: `SECTOR [${c.join(', ')}]` }]);
    if (opts.scan) this.scanSector(true);
    if (opts.selectIndex != null) { const st = stars.find(s => s.index === opts.selectIndex); if (st) this.pickSectorStar(st); }
  },
  syncSectorUi() {
    const st = this.sectorState; if (!st) return;
    const [x, y, z] = st.coord;
    $('sector-title').textContent = `SECTOR [${x}, ${y}, ${z}]`;
    $('sector-sub').textContent = '20 × 20 × 20 light-years · deterministic seed ' + (hashInts(x, y, z, 0x5ec70a) % 100000);
    $('sector-count').textContent = st.stars.length;
    $('sector-density').textContent = sectorDensity(x, y, z).toFixed(2) + '×';
    $('sector-x').value = x; $('sector-y').value = y; $('sector-z').value = z;
    const btn = $('btn-scan-sector');
    btn.classList.toggle('scanned', st.scanned);
    btn.innerHTML = st.scanned ? `<span class="scan-ic">◎</span> SECTOR SCANNED <small>SCAN AGAIN</small>` : `<span class="scan-ic">◎</span> SCAN SECTOR <small>RADAR PING</small>`;
    const tags = $('sector-tags');
    if (!st.scanned) { tags.innerHTML = `<div class="sector-empty">Run a radar scan to reveal anomalous signals in this volume.</div>`; return; }
    const found = [];
    for (const s of st.stars) for (const t of s.tags) if (!found.find(f => f.t === t)) found.push({ t, cls: t === 'Habitable World' ? 'teal' : t === 'Black Hole' || t === 'Pulsar' ? 'amber' : t === 'Multi-Star' ? 'violet' : '' });
    if (st.stars.some(s => !s.habitable && hashInts(x, y, z, s.index, 0x51f15e) % 5 === 0)) { /* flavour only */ }
    tags.innerHTML = found.length ? found.map(f => `<span class="pill ${f.cls}">${escapeHtml(f.t)}</span>`).join('') : `<div class="sector-empty">No anomalous signals detected — quiet space.</div>`;
  },
  scanSector(silent = false) {
    const st = this.sectorState; if (!st) return;
    const first = !st.scanned;
    st.scanned = true; this.scannedSectors.add(st.key);
    try { saveJSON(KEYS.scan, [...this.scannedSectors]); } catch {}
    this.cosmos.scanPing(); this.audio.unlock(); this.audio.sfx('scan');
    this.syncSectorUi();
    if (st.selected) { const s = st.stars.find(k => k.id === st.selected.id); if (s) this.pickSectorStar(s); }
    if (first && !silent) {
      const special = st.stars.filter(s => s.tags.length).length;
      this.toast(special ? `Sector scan complete — ${special} anomalous signal${special > 1 ? 's' : ''} detected.` : 'Sector scan complete — no anomalous signals. Quiet space.', special ? 'teal' : 'info');
    }
  },
  closeSectorInspector() {
    const el = $('sector-inspector'); if (!el) return;
    el.classList.add('hidden'); el.innerHTML = '';
    if (this.sectorState) this.sectorState.selected = null;
    this.cosmos.selectSectorStar(null);
  },
  onSectorStarPick(star) {
    if (!star) { this.closeSectorInspector(); return; }
    this.pickSectorStar(star);
    this.audio.sfx('ui');
  },
  pickSectorStar(star) {
    const st = this.sectorState; if (!st) return;
    st.selected = star; this.cosmos.selectSectorStar(star);
    const el = $('sector-inspector'); if (!el) return;
    const def = STAR_TYPES[star.starClass] || STAR_TYPES.G;
    const dist = Math.hypot(star.pos.x, star.pos.y, star.pos.z).toFixed(1);
    const scanned = st.scanned;
    const tags = scanned
      ? (star.tags.length ? star.tags.map(t => `<span class="pill ${t === 'Habitable World' ? 'teal' : 'amber'}">${escapeHtml(t)}</span>`).join('') : `<span class="pill">No anomalous signals</span>`)
      : `<span class="pill amber">UNSURVEYED SIGNAL</span><span class="pill">SCAN TO IDENTIFY</span>`;
    el.innerHTML = `
      <div class="si-head">
        <div class="si-star ${star.starClass === 'BlackHole' ? 'bh' : ''}" style="--sc:${def.glow}"></div>
        <div class="si-title"><span class="kicker">SECTOR SYSTEM · ${String(star.index + 1).padStart(2, '0')}</span><h3>${escapeHtml(star.name)}</h3><p>${escapeHtml(def.label)}</p></div>
        <button class="mini-x" data-sact="close" aria-label="Close">✕</button>
      </div>
      <p class="si-desc">${scanned ? (star.habitable ? 'A confirmed habitable world orbits in the conservative zone of this star. A rare cradle of life.' : star.starClass === 'BlackHole' ? 'A stellar-mass black hole warps the local volume. Its accretion disk glows with X-rays.' : star.starClass === 'Pulsar' ? 'A rapidly spinning neutron star sweeps the sector with rhythmic radio pulses.' : 'A surveyed star system awaiting a surveyor with patience — or ambition.') : 'This star lies inside the scanned volume, but its worlds remain unidentified until the sector is scanned.'}</p>
      <div class="si-grid">
        <div><span>Spectral class</span><b>${escapeHtml(def.short || star.starClass)} · ${escapeHtml(def.label.split(' ')[0])}</b></div>
        <div><span>Core distance</span><b>${dist} ly</b></div>
        <div><span>Multiplicity</span><b>${star.multi ? 'Binary / Multiple' : 'Single star'}</b></div>
        <div><span>Signals</span><b>${scanned ? (star.tags.length ? star.tags.length + ' anomal' + (star.tags.length > 1 ? 'ies' : 'y') : 'None') : 'Unsurveyed'}</b></div>
      </div>
      <div class="si-tags">${tags}</div>
      <div class="si-actions"><button class="btn btn-primary" data-sact="open">OPEN SYSTEM →</button></div>`;
    el.classList.remove('hidden');
  },
  sectorStep(dx, dy, dz) {
    const c = this.sectorState?.coord || [0, 0, 0];
    this.enterSector([c[0] + dx, c[1] + dy, c[2] + dz]);
  },
  sectorJumpFromInputs() {
    this.enterSector([Number($('sector-x').value) || 0, Number($('sector-y').value) || 0, Number($('sector-z').value) || 0]);
  },
  discoverRandom(kind) {
    this.audio.unlock();
    const coord = [Math.floor((Math.random() - 0.5) * 160), Math.floor((Math.random() - 0.5) * 50), Math.floor((Math.random() - 0.5) * 160)];
    const idx = kind === 'habitable' ? 2 : kind === 'blackhole' ? 13 : 19;
    this.closeDrawer();
    this.enterSector(coord, { scan: true, selectIndex: idx });
    this.toast(kind === 'habitable' ? 'Long-range sensors found a habitable world!' : kind === 'blackhole' ? 'Sensors locked onto a black hole.' : 'Sensors locked onto a pulsar.', 'teal');
  },

  // ───────────── star systems ─────────────
  applyMods(sys) {
    const m = this.mods[sys.key] || (this.mods[sys.key] = { overrides: {}, hiddenRevealed: false, ruinsDone: false });
    m.overrides ||= {};
    const all = [...(sys.planets || []), ...(sys.hiddenBody ? [sys.hiddenBody] : [])];
    for (const p of all) {
      const ov = m.overrides[p.id]; if (!ov) continue;
      for (const k of ['water', 'oxygen', 'co2', 'volcanism', 'orbitAU']) if (ov[k] != null) p[k] = ov[k];
    }
    return m;
  },
  persistMods() { try { saveJSON(KEYS.mods, this.mods); } catch {} },
  setView(view) {
    this.view = view;
    document.body.dataset.view = view;
    for (const name of ['galaxy', 'sector', 'system']) $(name + '-ui').classList.toggle('active', name === view);
    if (view !== 'stage') { document.body.classList.remove('in-stage'); document.body.dataset.stage = '0'; document.getElementById('stage-ui').innerHTML = ''; }
  },
  enterSystem(sys, opts = {}) {
    this.hideWorldCard(); this.closeDrawer();
    this.applyMods(sys);
    this.sys = sys; this.sysSelected = null;
    this.setView('system');
    const revealed = !!this.mods[sys.key]?.hiddenRevealed;
    this.cosmos.showSystem(sys, { revealedHidden: revealed });
    const sim = this.cosmos.sim;
    sim.playing = true; sim.reverse = false; sim.speed = 1; sim.time = 0; sim.animT = 0; sim.era = 'Present Day';
    sim.hz = false;
    this.buildSystemLeft(); this.buildSystemLabels(); this.syncTimeUi(true);
    $('system-inspector').classList.add('hidden'); $('system-inspector').innerHTML = '';
    this.audio.setAmbient(sys.starClass === 'BlackHole' ? 'blackhole' : 'space');
    const crumbs = [{ label: 'MILKY WAY', onClick: () => this.goGalaxy() }];
    const org = sys.origin;
    if (org?.type === 'sector' && org.star) crumbs.push({ label: `SECTOR [${org.star.sector.join(', ')}]`, onClick: () => this.enterSector(org.star.sector) });
    crumbs.push({ label: sys.name.toUpperCase() });
    this.updateBreadcrumb(crumbs);
    this.toast(sys.kind === 'sol' ? 'Sol system — eight worlds, five dwarfs and one secret.' : sys.kind === 'forge' ? `Entering forged system ${sys.name}.` : `Entering ${sys.name}.`, 'info', 2600);
  },
  openSolSystem() {
    this.audio.unlock();
    const sys = solSystem();
    sys.origin = { type: 'sol' };
    this.hideWorldCard(); this.enterSystem(sys, { from: 'sol' });
  },
  openSectorStarSystem(star) {
    const sys = generateSystemForStar(star);
    sys.origin = { type: 'sector', star: { key: star.id, sector: star.sector, index: star.index, name: star.name, starClass: star.starClass, seed: star.seed, kind: 'sector' } };
    this.enterSystem(sys, { from: 'sector' });
  },
  openSgrA() {
    this.audio.unlock(); this.closeDrawer();
    const sys = generateSystem({ key: 'sgrA', name: 'Sagittarius A*', starClass: 'BlackHole', seed: 42, sector: [0, 0, 0], index: 0, planetCount: 0, kind: 'sgrA', hasRuins: true, noHidden: true, tags: ['Supermassive Black Hole', 'Galactic Core'] });
    sys.name = 'Sagittarius A*'; sys.star.name = 'Sagittarius A*';
    sys.origin = { type: 'sgrA' };
    sys.description = 'The supermassive black hole at the heart of the Milky Way. Four million solar masses bend starlight into a glowing ring.';
    this.enterSystem(sys, { from: 'galaxy' });
  },
  openForgeSystem(entryId) {
    const entry = this.forge.systems.find(e => e.id === entryId); if (!entry) return;
    this.audio.unlock(); this.hideWorldCard(); this.closeDrawer();
    const sys = generateForgeSystem(entry);
    const bodies = this.forge.bodies.filter(b => b.systemId === entry.id);
    applyCustomBodies(sys, bodies.map(b => {
      if (b.type === 'moon') { const parent = sys.planets[b.anchorIndex ?? 0] || sys.planets[0]; return { ...b, type: 'moon', anchorPlanetId: parent?.id, name: b.name, size: b.size ?? 0.26, color: b.color || '#d8d4cb' }; }
      if (b.type === 'companion') return { ...b, type: 'companion', name: b.name, starClass: b.starClass || 'K' };
      return { ...b, type: 'planet', kind: b.kind === 'gas' || b.kind === 'ice' ? b.kind : 'terrestrial', orbitAU: b.orbitAU ?? 2.4, water: b.kind === 'gas' || b.kind === 'ice' ? 10 : b.water ?? 50, oxygen: b.kind === 'gas' || b.kind === 'ice' ? 0 : b.oxygen ?? 16, co2: b.co2 ?? 14, volcanism: b.volcanism ?? 14, mass: 1.2, size: b.size ?? 1.0, ring: !!b.ring, color: b.color, moons: (b.moons || []).map((m, i) => ({ ...m, kind: 'moon', id: b.id + ':moon:' + i, dist: 1.55 + i * 0.62, speed: 0.7 + i * 0.1, phase: i * 1.2 })) };
    }));
    sys.name = entry.name; sys.star.name = entry.name;
    sys.origin = { type: 'forge', entryId: entry.id };
    this.enterSystem(sys, { from: 'galaxy' });
  },
  openSaveSystem(save) {
    if (!save) return;
    if (save.systemKey === 'sol') return this.openSolSystem();
    if (save.systemKey?.startsWith('forge:')) return this.openForgeSystem(save.systemKey.slice(6));
    if (save.origin?.star) {
      const o = save.origin.star;
      const sys = o.kind === 'galaxy' ? this._galaxyStarSystem(o) : generateSystemForStar({ ...o, sector: o.sector || [0, 0, 0], pos: o.pos || null, index: o.index ?? 0, tags: o.tags || [] });
      sys.origin = { type: o.kind === 'galaxy' ? 'star' : 'sector', star: o };
      return this.enterSystem(sys, {});
    }
    const m = /^(-?\d+),(-?\d+),(-?\d+):(\d+)$/.exec(save.systemKey || '');
    if (m) {
      const sec = [+m[1], +m[2], +m[3]]; const stars = sectorSystemList(...sec); const star = stars.find(s => s.index === +m[4]);
      if (star) return this.openSectorStarSystem(star);
    }
    this.toast('This world\'s star lies beyond the charted lanes.', 'info');
  },
  _galaxyStarSystem(o) {
    const rng = mulberry32(o.seed);
    const count = 3 + Math.floor(rng() * 7);
    const sys = generateSystem({ key: o.key, name: o.name, starClass: o.starClass, seed: o.seed, sector: o.sector || [0, 0, 0], index: o.index ?? 0, kind: 'galaxy', planetCount: count, habitable: rng() < 0.28 });
    return sys;
  },
  onGalaxyStarPick(hero) {
    this.audio.unlock();
    const rng = mulberry32(hero.seed ^ 0x77aa11);
    const starClass = POOL[Math.floor(rng() * POOL.length)];
    const name = starName(rng);
    const key = 'galaxy:' + hero.id;
    const origin = { key, name, starClass, seed: hero.seed, sector: [0, 0, 0], index: hero.id, kind: 'galaxy' };
    const sys = this._galaxyStarSystem(origin);
    sys.origin = { type: 'star', star: origin };
    this.enterSystem(sys, { from: 'galaxy' });
  },

  // ───────────── system HUD ─────────────
  buildSystemLeft() {
    const sys = this.sys, st = STAR_TYPES[sys.starClass] || STAR_TYPES.G;
    const el = $('system-left');
    const m = this.mods[sys.key];
    const planets = sys.planets || [];
    const moons = planets.reduce((n, p) => n + (p.moons?.length || 0), 0);
    const isBH = sys.starClass === 'BlackHole';
    const sub = isBH ? `Black hole · ${planets.length} bound worlds` : `${planets.length} world${planets.length === 1 ? '' : 's'} · ${moons} moon${moons === 1 ? '' : 's'}${(sys.companions || []).length ? ' · binary companion' : ''}`;
    const desc = sys.description || (sys.kind === 'sol' ? 'The ancestral home of humanity, and a living laboratory of worlds.' : sys.kind === 'forge' ? 'A star system forged by your own hand in the Cosmic Forge.' : sys.custom ? 'A forged world of your own design.' : sys.hasRuins ? 'A surveyed system bearing traces of a civilisation that came before.' : 'A surveyed system charted by long-range interferometry. Select a world to inspect its climate and potential for life.');
    const rows = [];
    rows.push(`<button class="sl-body" data-body="__star"><i style="--pc:${st.color}"></i><b>${escapeHtml(sys.star.name || sys.name)}</b><em>${isBH ? 'BLACK HOLE' : 'STAR · ' + escapeHtml(st.short || sys.starClass)}</em></button>`);
    for (const cp of sys.companions || []) { const cst = STAR_TYPES[cp.starClass] || STAR_TYPES.K; rows.push(`<button class="sl-body" data-body="__comp0"><i style="--pc:${cst.color}"></i><b>${escapeHtml(cp.name)}</b><em>COMPANION · ${escapeHtml(cst.short || cp.starClass)}</em></button>`); }
    for (const p of planets) {
      const info = classifyPlanet(p, sys.star.lum || 1);
      const em = (p.kind === 'gas' || p.kind === 'ice') ? (p.kind === 'gas' ? 'GAS GIANT' : 'ICE GIANT') : (info.habitable >= 55 ? 'HABITABLE' : (p.dwarf ? 'DWARF' : info.cls.split(' ')[0].toUpperCase()));
      const pc = p.kind === 'gas' || p.kind === 'ice' ? p.color : (info.palette[1] || p.color);
      rows.push(`<button class="sl-body ${p.hidden ? 'hidden-scan' : ''}" data-body="${escapeHtml(p.id)}"><i style="--pc:${pc}"></i><b>${escapeHtml(p.hidden ? 'Unknown outer signal' : p.name)}</b><em>${escapeHtml(p.hidden ? 'DEEP SCAN' : em)}</em></button>`);
    }
    if (m?.hiddenRevealed && sys.hiddenBody) {
      const hb = sys.hiddenBody; const info = classifyPlanet(hb, sys.star.lum || 1);
      rows.push(`<button class="sl-body" data-body="${escapeHtml(hb.id)}"><i style="--pc:${info.palette[1] || hb.color}"></i><b>${escapeHtml(hb.name)}</b><em>HIDDEN WORLD · ${info.habitable >= 55 ? 'HABITABLE' : 'ROGUE'}</em></button>`);
    }
    el.innerHTML = `
      <div class="eyebrow"><span class="pulse-dot"></span> ${sys.kind === 'sol' ? 'ANCHORED SYSTEM' : sys.kind === 'forge' ? 'FORGED SYSTEM' : sys.kind === 'sgrA' ? 'GALACTIC CORE' : 'SURVEYED SYSTEM'}</div>
      <h2>${escapeHtml(sys.name)}</h2>
      <div class="sl-sub">${sub}</div>
      <div class="sl-star-row"><div class="sl-star-orb" style="--sc:${st.glow};${isBH ? 'background:#000;box-shadow:0 0 0 2px #ffb365,0 0 22px #ff8a3a;' : ''}"></div><div><b>${escapeHtml(st.label)}</b><span>${(sys.star.lum || 1).toFixed(2)} L☉ · ${(sys.star.mass || 1).toFixed(2)} M☉</span></div></div>
      <p class="sl-desc">${escapeHtml(desc)}</p>
      <div class="sl-list">${rows.join('')}</div>
      <div class="sl-actions">
        <button class="btn btn-ghost btn-sm" data-body-act="deep-scan">⌕ DEEP SCAN</button>
        ${sys.hasRuins ? `<button class="btn btn-ghost btn-sm" data-body-act="ruins">✦ RUINS</button>` : ''}
      </div>`;
  },
  buildSystemLabels() {
    const wrap = $('body-labels'); const sys = this.sys; wrap.innerHTML = '';
    this.sysLabels = [];
    if (!sys) return;
    const add = (entry, name, sub = '', cls = '') => {
      const b = document.createElement('button');
      b.className = 'body-label ' + cls; b.dataset.entry = JSON.stringify(entry);
      b.innerHTML = `<span class="bl-ring"></span><span class="bl-name">${escapeHtml(name)}${sub ? `<small>${escapeHtml(sub)}</small>` : ''}</span>`;
      wrap.appendChild(b);
      this.sysLabels.push({ el: b, entry });
      return b;
    };
    add({ kind: 'star' }, sys.star.name || sys.name, '', 'star');
    const planets = [...(sys.planets || [])];
    if (sys.hiddenBody && this.mods[sys.key]?.hiddenRevealed) planets.push(sys.hiddenBody);
    for (const p of planets) {
      const info = classifyPlanet(p, sys.star.lum || 1);
      const hab = (info.habitable >= 55 && p.kind !== 'gas' && p.kind !== 'ice') ? 'HABITABLE' : '';
      const el = add({ kind: 'planet', planetId: p.id }, p.name, hab, 'planet');
      el.dataset.planet = p.id;
      for (const mo of p.moons || []) {
        const me = add({ kind: 'moon', planetId: p.id, moonId: mo.id }, mo.name, '', 'moon');
        me.dataset.moon = mo.id; me.dataset.planet = p.id; me.classList.add('hidden-label');
      }
    }
    wrap.querySelectorAll('.body-label').forEach(b => b.addEventListener('click', e => {
      e.stopPropagation();
      if (b.classList.contains('hidden-label')) return;
      const entry = JSON.parse(b.dataset.entry);
      if (entry.kind === 'star') this.selectBody('__star', { kind: 'star' });
      else if (entry.kind === 'planet') { const p = planets.find(x => x.id === entry.planetId); if (p) this.selectBody(p.id, { kind: 'planet', planet: p }); }
      else if (entry.kind === 'moon') { const p = planets.find(x => x.id === entry.planetId); const mo = p?.moons?.find(x => x.id === entry.moonId); if (p && mo) this.selectBody(mo.id, { kind: 'moon', planet: p, moon: mo }); }
    }));
  },
  onSystemBodyPick(id, info) { this.audio.sfx('ui'); this.selectBody(id, info); },
  selectBody(id, info) {
    this.sysSelected = id ? { id, ...info } : null;
    const insp = $('system-inspector');
    const labels = $('body-labels');
    // selection classes + moons visibility
    const selectedPlanet = info?.kind === 'planet' ? info.planet : info?.kind === 'moon' ? info.planet : null;
    labels.querySelectorAll('.body-label').forEach(b => {
      const e = JSON.parse(b.dataset.entry);
      const sel = (id === '__star' && e.kind === 'star') || (e.kind === 'planet' && e.planetId === id) || (e.kind === 'moon' && e.moonId === id);
      b.classList.toggle('selected', sel);
      if (e.kind === 'moon') b.classList.toggle('hidden-label', !(selectedPlanet && e.planetId === selectedPlanet.id));
    });
    this.cosmos.selectSystemBody(id && id.startsWith('__comp') ? null : id);
    if (!id) { insp.classList.add('hidden'); insp.innerHTML = ''; return; }
    let html = '';
    if (info.kind === 'star') html = this.starInspectorHtml();
    else if (info.kind === 'companion') html = this.companionInspectorHtml(info.companion);
    else if (info.kind === 'planet') html = this.planetInspectorHtml(info.planet);
    else if (info.kind === 'moon') html = this.moonInspectorHtml(info.planet, info.moon);
    insp.innerHTML = html; insp.classList.remove('hidden'); insp.scrollTop = 0;
  },
  starInspectorHtml() {
    const sys = this.sys, st = STAR_TYPES[sys.starClass] || STAR_TYPES.G, m = this.mods[sys.key];
    const isBH = sys.starClass === 'BlackHole';
    let desc = isBH ? (sys.description || 'A black hole of stellar mass. Its accretion disk glows where matter spirals past the event horizon.') : `${st.label} with ${(sys.star.lum || 1).toFixed(2)} solar luminosities. ${sys.kind === 'sol' ? 'The Sun: a G-type main-sequence star and the anchor of humanity\'s sky.' : 'Its habitable zone is shaded in green when the HZ overlay is on.'}`;
    const ruins = sys.hasRuins ? `<div class="lore-card"><span class="kicker">✦ ANCIENT RUINS${m.ruinsDone ? ' · DECRYPTED' : ''}</span><b>${escapeHtml(sys.ruinName || 'Unnamed Ruins')}</b><p>${escapeHtml(sys.lore || '')}</p>${m.ruinsDone ? '<span class="pill teal">ARCHIVE DECRYPTED</span>' : `<button class="btn btn-amber btn-sm" data-act="ruins">DECRYPT THE ARCHIVE</button>`}</div>` : '';
    return `
      <div class="si-head"><div class="si-star ${isBH ? 'bh' : ''}" style="--sc:${st.glow}"></div><div class="si-title"><span class="kicker">${isBH ? 'SINGULARITY' : 'PRIMARY STAR'}</span><h3>${escapeHtml(sys.star.name || sys.name)}</h3><p>${escapeHtml(st.label)}</p></div><button class="mini-x" data-act="close-inspector" aria-label="Close">✕</button></div>
      <p class="si-desc">${escapeHtml(desc)}</p>
      <div class="si-grid">
        <div><span>Luminosity</span><b>${(sys.star.lum || 1).toFixed(2)} L☉</b></div>
        <div><span>Mass</span><b>${isBH ? '4.1M' : (sys.star.mass || 1).toFixed(2)} M☉</b></div>
        <div><span>Worlds</span><b>${(sys.planets || []).length}</b></div>
        <div><span>Ruins</span><b>${sys.hasRuins ? 'Detected' : 'None'}</b></div>
      </div>
      <div class="si-tags">${(sys.tags || []).map(t => `<span class="pill violet">${escapeHtml(t)}</span>`).join('')}${sys.kind === 'forge' ? '<span class="pill amber">PLAYER-FORGED</span>' : ''}${isBH ? '<span class="pill amber">EVENT HORIZON</span>' : ''}</div>
      ${ruins}`;
  },
  companionInspectorHtml(cp) {
    const st = STAR_TYPES[cp.starClass] || STAR_TYPES.K;
    return `<div class="si-head"><div class="si-star" style="--sc:${st.glow}"></div><div class="si-title"><span class="kicker">BINARY COMPANION</span><h3>${escapeHtml(cp.name || 'Companion')}</h3><p>${escapeHtml(st.label)}</p></div><button class="mini-x" data-act="close-inspector" aria-label="Close">✕</button></div>
      <p class="si-desc">A gravitationally bound companion star sweeping through a shared nursery of comets and debris.</p>
      <div class="si-grid"><div><span>Class</span><b>${escapeHtml(st.short || cp.starClass)}</b></div><div><span>Luminosity</span><b>${(st.lum || 1).toFixed(2)} L☉</b></div></div>`;
  },
  planetInspectorHtml(p) {
    const sys = this.sys, st = STAR_TYPES[sys.starClass] || STAR_TYPES.G;
    const info = classifyPlanet(p, sys.star.lum || 1);
    const isGiant = p.kind === 'gas' || p.kind === 'ice';
    const existing = this.findSaveForPlanet(p);
    const editable = !isGiant;
    const canBegin = editable && info.habitable >= 28;
    const kindLabel = isGiant ? (p.kind === 'gas' ? 'Gas Giant' : 'Ice Giant') : p.dwarf ? 'Dwarf Planet' : p.hidden ? 'Hidden World' : 'Terrestrial World';
    const pct = clamp(info.habitable, 0, 100);
    const verdict = `<div class="lab-verdict" id="lab-verdict"><div class="lv-orb" style="--pc:${info.palette[1] || p.color}"></div><div><b>${escapeHtml(info.cls)}</b><span>live habitability verdict</span><div class="hab-bar"><i style="width:${pct}%"></i></div></div><strong>${info.habitable}%</strong></div>`;
    const slider = (k, label, min, max, step, fmtF = v => v) => `<div class="lab-slider"><div class="ls-top"><span>${label}</span><b data-modv="${k}">${fmtF(p[k])}</b></div><input type="range" data-mod="${k}" min="${min}" max="${max}" step="${step}" value="${p[k]}"></div>`;
    const lab = editable ? `<div class="lab-section"><div class="lab-title"><span class="kicker">MODIFIER LAB · WORLD EDITOR</span><button data-act="reset-mods">RESET</button></div>
        ${verdict}
        ${slider('water', 'Surface water', 0, 100, 1, v => Math.round(v) + '%')}
        ${slider('oxygen', 'Oxygen', 0, 40, 1, v => Math.round(v) + '%')}
        ${slider('co2', 'Carbon dioxide', 0, 100, 1, v => Math.round(v) + '%')}
        ${slider('volcanism', 'Volcanism', 0, 100, 1, v => Math.round(v) + '%')}
        ${slider('orbitAU', 'Orbital distance', 0.2, 14, 0.02, v => Number(v).toFixed(2) + ' AU')}
        <p class="birth-note">Edits are saved automatically in this browser. Worlds with 28%+ habitability can seed a new lineage.</p></div>`
      : `<div class="lab-section"><div class="lab-title"><span class="kicker">MODIFIER LAB</span></div>${verdict}${slider('orbitAU', 'Orbital distance', 0.2, 14, 0.02, v => Number(v).toFixed(2) + ' AU')}<p class="birth-note">Gas and ice giants have no solid surface to terraform — but their moons and gravity wells shape the system.</p></div>`;
    let actions = '';
    if (existing) actions += `<button class="btn btn-primary" data-act="continue" data-save="${existing.id}">CONTINUE JOURNEY · STAGE 0${existing.stage} →</button>`;
    else if (canBegin) actions += `<button class="btn btn-primary" data-act="begin">BEGIN LIFE HERE →</button>`;
    else if (!isGiant) actions += `<button class="btn btn-primary" data-act="begin" disabled>WORLD TOO HOSTILE FOR LIFE</button>`;
    if (existing) actions += `<button class="btn btn-ghost btn-sm" data-act="new-lineage">＋ BEGIN A SECOND LINEAGE</button>`;
    const badges = [];
    if (info.habitable >= 55 && !isGiant) badges.push('<span class="pill teal">HABITABLE</span>');
    if (isGiant) badges.push('<span class="pill violet">GAS ENVELOPE</span>');
    if (p.custom) badges.push('<span class="pill amber">FORGED</span>');
    if (p.hidden) badges.push('<span class="pill amber">HIDDEN WORLD</span>');
    if (p.isHabitable) badges.push('<span class="pill teal">HABITABLE ZONE</span>');
    if (p.ring) badges.push('<span class="pill">RING SYSTEM</span>');
    return `
      <div class="si-head"><div class="si-planet-orb" style="--pc:${info.palette[1] || p.color};--pc2:${info.palette[0] || '#0a1420'}"></div><div class="si-title"><span class="kicker">${kindLabel.toUpperCase()}</span><h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(info.cls)} · ${info.temp} K</p></div><button class="mini-x" data-act="close-inspector" aria-label="Close">✕</button></div>
      <p class="si-desc">${escapeHtml(p.desc || info.note)}</p>
      <div class="si-grid">
        <div><span>Habitability</span><b>${Math.round(info.habitable)}%</b></div>
        <div><span>Orbit</span><b>${(p.orbitAU || 0).toFixed(2)} AU</b></div>
        <div><span>Mass</span><b>${(p.mass || 0) >= 10 ? (p.mass).toFixed(0) : (p.mass || 0).toFixed(2)} M⊕</b></div>
        <div><span>Surface temp</span><b>${info.temp} K</b></div>
        <div><span>Water</span><b>${Math.round(p.water || 0)}%</b></div>
        <div><span>Oxygen</span><b>${Math.round(p.oxygen || 0)}%</b></div>
        <div><span>CO₂</span><b>${Math.round(p.co2 || 0)}%</b></div>
        <div><span>Volcanism</span><b>${Math.round(p.volcanism || 0)}%</b></div>
      </div>
      <div class="si-tags">${badges.join('')}<span class="pill">${(p.moons || []).length} MOON${(p.moons || []).length === 1 ? '' : 'S'}</span></div>
      ${actions ? `<div class="si-actions-col">${actions}</div>` : ''}
      ${(p.moons || []).length ? `<div class="si-moons">${p.moons.map(mo => `<button class="mo-chip" data-moon="${escapeHtml(mo.id)}" data-planet="${escapeHtml(p.id)}"><i></i>${escapeHtml(mo.name)}</button>`).join('')}</div>` : ''}
      <div id="planet-info-zone">${this.planetInfoZone(p, info)}</div>
      ${lab}`;
  },
  planetInfoZone(p, info) {
    // re-rendered on modifier changes: actions + verdict status
    const isGiant = p.kind === 'gas' || p.kind === 'ice';
    const existing = this.findSaveForPlanet(p);
    const canBegin = !isGiant && info.habitable >= 28;
    let a = '';
    if (existing) a += `<button class="btn btn-primary" data-act="continue" data-save="${existing.id}">CONTINUE JOURNEY · STAGE 0${existing.stage} →</button>`;
    else if (canBegin) a += `<button class="btn btn-primary" data-act="begin">BEGIN LIFE HERE →</button>`;
    else if (!isGiant) a += `<button class="btn btn-primary" data-act="begin" disabled>WORLD TOO HOSTILE FOR LIFE</button>`;
    return a ? `<div class="si-actions-col">${a}</div>` : '';
  },
  moonInspectorHtml(p, m) {
    return `<div class="si-head"><div class="si-planet-orb" style="--pc:${m.color || '#c8c5bd'};--pc2:#2a2f38"></div><div class="si-title"><span class="kicker">NATURAL SATELLITE</span><h3>${escapeHtml(m.name)}</h3><p>Moon of ${escapeHtml(p.name)}</p></div><button class="mini-x" data-act="close-inspector" aria-label="Close">✕</button></div>
      <p class="si-desc">A tidally locked companion to ${escapeHtml(p.name)}. Its crust may hide subsurface oceans and the first sparks of life beyond the habitable zone.</p>
      <div class="si-grid"><div><span>Parent</span><b>${escapeHtml(p.name)}</b></div><div><span>Relative size</span><b>${((m.size || 0.2) * 100).toFixed(0)}%</b></div><div><span>Orbital period</span><b>${(1.2 / (m.speed || 0.8)).toFixed(1)} d</b></div><div><span>Class</span><b>${m.custom ? 'Forged moon' : 'Natural moon'}</b></div></div>`;
  },
  findSaveForPlanet(p) {
    const sys = this.sys;
    if (sys.key === 'sol' && p.id === 'sol:earth') return this.saves['sol_earth'] || Object.values(this.saves).find(s => s.worldId === 'sol') || null;
    return Object.values(this.saves).find(s => s.planetId === p.id && s.systemKey === sys.key) || null;
  },
  galaxyPosForSystem(sys) {
    const h = hashStr((sys.key || sys.name) + ':gp');
    const r = 15 + ((h % 1000) / 1000) * 36, a = (((h >>> 10) % 1000) / 1000) * Math.PI * 2;
    return { x: Math.cos(a) * r, z: Math.sin(a) * r };
  },
  startLifeFromSystem(p) {
    const sys = this.sys; if (!sys || !p) return;
    const saveId = 'w_' + hashStr(sys.key + '|' + p.id).toString(36);
    const existing = this.saves[saveId] || this.findSaveForPlanet(p);
    if (existing) return this.continueSave(existing.id);
    const desc = {
      saveId, worldId: saveId, worldName: p.name, starName: sys.name, systemKey: sys.key, planetId: p.id,
      planet: deepClone(p), sector: (sys.sector || [0, 0, 0]).slice(), seed: (hashStr(saveId) % 1e9) || 7,
      genesis: false, galaxyPos: this.galaxyPosForSystem(sys), origin: sys.origin ? deepClone(sys.origin) : null
    };
    const save = makeNewSave(desc);
    save.worldId = desc.worldId; save.galaxyPos = desc.galaxyPos; save.origin = desc.origin;
    save.planet.hidden = false;
    this.saves[save.id] = save; this.persistSaves();
    this.currentSave = save; this.currentSaveId = save.id;
    this.audio.sfx('success');
    this.toast(`A new lineage takes root on ${p.name}.`, 'teal');
    this.fadeThen(() => this.enterStage(save, 1));
  },
  onPlanetModInput(inp) {
    const sys = this.sys, sel = this.sysSelected; if (!sys || sel?.kind !== 'planet') return;
    const p = sel.planet, k = inp.dataset.mod, v = Number(inp.value);
    p[k] = v;
    const m = this.mods[sys.key] || (this.mods[sys.key] = { overrides: {}, hiddenRevealed: false, ruinsDone: false });
    m.overrides ||= {}; (m.overrides[p.id] ||= {})[k] = v;
    const info = classifyPlanet(p, sys.star.lum || 1);
    const vEl = document.getElementById('lab-verdict');
    if (vEl) vEl.innerHTML = `<div class="lv-orb" style="--pc:${info.palette[1] || p.color}"></div><div><b>${escapeHtml(info.cls)}</b><span>live habitability verdict</span><div class="hab-bar"><i style="width:${clamp(info.habitable, 0, 100)}%"></i></div></div><strong>${info.habitable}%</strong>`;
    const vv = document.querySelector(`[data-modv="${k}"]`); if (vv) vv.textContent = k === 'orbitAU' ? v.toFixed(2) + ' AU' : Math.round(v) + '%';
    this.cosmos.updateSystemBody(p.id);
    // refresh quick facts zone (start-life button)
    const zone = document.getElementById('planet-info-zone');
    if (zone) zone.innerHTML = this.planetInfoZone(p, info);
    // update label tag
    const lab = this.sysLabels?.find(l => l.el.dataset.planet === p.id && l.entry.kind === 'planet');
    if (lab) { const small = lab.el.querySelector('.bl-name small'); const want = (info.habitable >= 55 && p.kind !== 'gas' && p.kind !== 'ice') ? 'HABITABLE' : ''; if (want && small) small.textContent = want; else if (want && !small) lab.el.querySelector('.bl-name').insertAdjacentHTML('beforeend', `<small>${want}</small>`); else if (!want && small) small.remove(); }
    // left list tag
    const row = document.querySelector(`.sl-body[data-body="${CSS.escape(p.id)}"] em`); if (row) row.textContent = (info.habitable >= 55 && p.kind !== 'gas' && p.kind !== 'ice') ? 'HABITABLE' : info.cls.split(' ')[0].toUpperCase();
    this.persistMods();
  },
  resetPlanetMods() {
    const sys = this.sys, sel = this.sysSelected; if (!sys || sel?.kind !== 'planet') return;
    const p = sel.planet, m = this.mods[sys.key];
    if (m?.overrides) delete m.overrides[p.id];
    this.persistMods();
    // rebuild fresh system (keeps origin)
    const origin = sys.origin;
    if (sys.kind === 'sol') { const ns = solSystem(); ns.origin = origin; this.enterSystem(ns, {}); }
    else if (origin?.type === 'forge') this.openForgeSystem(origin.entryId);
    else if (origin?.star) { const ns = origin.star.kind === 'galaxy' ? this._galaxyStarSystem(origin.star) : generateSystemForStar({ ...origin.star, sector: origin.star.sector || [0, 0, 0], pos: origin.star.pos || null, index: origin.star.index ?? 0, tags: origin.star.tags || [] }); ns.origin = origin; if (origin.star.kind === 'galaxy') ns.origin = { type: 'star', star: origin.star }; this.enterSystem(ns, {}); }
    else if (origin?.type === 'sgrA') { this.openSgrA(); }
    else if (origin?.type === 'sector') this.openSectorStarSystem(origin.star);
    else if (origin?.type === 'star') { const ns = this._galaxyStarSystem(origin.star); ns.origin = origin; this.enterSystem(ns, {}); }
    // reselect after rebuild
    const np = this.sys?.planets?.find(x => x.id === p.id); if (np) this.selectBody(np.id, { kind: 'planet', planet: np });
    this.toast('World restored to its surveyed baseline.', 'teal');
  },
  deepScan() {
    const sys = this.sys, m = this.mods[sys.key];
    if (!sys.hiddenBody) { this.toast('Deep scan complete — no hidden mass signatures in this system.', 'info'); this.audio.sfx('scan'); return; }
    if (m.hiddenRevealed) { this.toast('Deep scan complete — all bodies already charted.', 'info'); this.audio.sfx('scan'); return; }
    m.hiddenRevealed = true; this.persistMods();
    this.cosmos.showSystem(sys, { revealedHidden: true });
    this.buildSystemLeft(); this.buildSystemLabels();
    if (this.sysSelected) this.selectBody(this.sysSelected.id, this.sysSelected);
    this.audio.sfx('scan'); this.cosmos.scanPing?.();
    this.toast(`Hidden world detected: ${sys.hiddenBody.name} — a ${classifyPlanet(sys.hiddenBody, sys.star.lum || 1).cls.toLowerCase()} on a distant orbit.`, 'gold');
    setTimeout(() => { if (this.view === 'system' && this.sys === sys) { const hb = sys.hiddenBody; this.selectBody(hb.id, { kind: 'planet', planet: hb }); } }, 500);
  },
  investigateRuins() {
    const sys = this.sys, m = this.mods[sys.key];
    if (m.ruinsDone) { this.toast('The archive has already been decrypted.', 'info'); return; }
    m.ruinsDone = true; this.persistMods();
    this.audio.sfx('chime');
    if (this.currentSave) { this.currentSave.dna = (this.currentSave.dna || 0) + 10; this.saveCurrent(); }
    this.toast(`Archive decrypted · ${sys.ruinName} reveals its secrets.${this.currentSave ? ' +10 DNA to your active lineage.' : ''}`, 'gold', 4200);
    if (this.sysSelected?.kind === 'star') this.selectBody('__star', { kind: 'star' });
  },
  syncTimeUi(force = false) {
    const sim = this.cosmos.sim;
    const tl = $('time-label'), tv = $('time-value'), sl = $('time-slider');
    if (!tl || this.view !== 'system') return;
    if (tl.textContent !== sim.era) tl.textContent = sim.era;
    const val = (sim.time >= 0 ? '+' : '') + sim.time.toFixed(2);
    if (tv.textContent !== val) tv.textContent = val;
    if (sl && !this._sliderHeld) sl.value = String(clamp(sim.time, -4.6, 7.5));
    const pb = $('time-play'); if (pb) { pb.textContent = sim.playing ? '❚❚' : '▶'; pb.classList.toggle('active', sim.playing); }
    const rb = $('time-reverse'); if (rb) rb.classList.toggle('active', sim.reverse);
    document.querySelectorAll('.tc-btn.speed').forEach(b => b.classList.toggle('active', Number(b.dataset.speed) === sim.speed));
    const hb = $('btn-hz'); if (hb) hb.classList.toggle('active', sim.hz);
    const er = $('era-row');
    if (er && !er.dataset.built) {
      er.dataset.built = '1';
      const eras = [['Hadean', -4.2], ['Archean', -3.0], ['Cambrian', -0.6], ['Present', 0], ['Near Future', 1.3], ['Stellar', 4.2], ['Deep Time', 7.2]];
      er.innerHTML = eras.map(([n, t]) => `<button class="era-btn" data-era="${t}">${n}</button>`).join('');
      er.querySelectorAll('.era-btn').forEach(b => b.addEventListener('click', () => { this.audio.unlock(); this.cosmos.setPlaying(false); this.cosmos.setTime(Number(b.dataset.era)); this.syncTimeUi(); this.audio.sfx('ui'); }));
    }
    if (er) er.querySelectorAll('.era-btn').forEach(b => { const t = Number(b.dataset.era); const near = Math.abs(sim.time - t) < 0.12 || (t === 7.2 && sim.time > 7.0); b.classList.toggle('active', near); });
  },
  updateSystemFrame() {
    const sys = this.sys, labels = this.sysLabels; if (!sys || !labels) return;
    const w = this.cosmos.w, h = this.cosmos.h;
    for (const l of labels) {
      if (l.el.classList.contains('hidden-label') && (l.entry.kind === 'moon')) continue;
      const pos = this.cosmos.worldPosOf(l.entry, this._tmpV || (this._tmpV = new (this.cosmos.camera.position.constructor)()));
      const s = this.cosmos._screenOf(pos, w, h);
      const off = s.behind || s.x < -60 || s.x > w + 60 || s.y < -40 || s.y > h + 40;
      l.el.style.display = off ? 'none' : '';
      if (!off) { l.el.style.left = s.x.toFixed(1) + 'px'; l.el.style.top = (s.y - (l.entry.kind === 'moon' ? 8 : 4)).toFixed(1) + 'px'; }
    }
    this.syncTimeUi();
  },
  timePlayToggle() { const sim = this.cosmos.sim; sim.playing = !sim.playing; this.audio.sfx('ui'); this.syncTimeUi(); },
};
