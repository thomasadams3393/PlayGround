// PRIMORDIA — application shell: cosmos, stages, HUD, modals, forge and saves
import { Cosmos } from './cosmos.js';
import { cosmosMethods } from './app-cosmos.js';
import { AudioEngine } from './audio.js';
import { Cellbound } from './cellbound.js';
import { Evolia } from './evolia.js';
import { Spawnia } from './spawnia.js';
import { Genesia } from './genesia.js';
import { Darwin } from './darwin.js';
import {
  STAGES, stageDef, GALAXY_WORLDS, STAR_TYPES, PATHS, pathDef, loadSaves, persistSaves, loadForge, persistForge,
  makeNewSave, buildWorldDescriptor, classifyPlanet, saveSummary, worldCardForSave, starterSpecies
} from './data.js';
import {
  KEYS, loadJSON, saveJSON, readSecret, writeSecret, escapeHtml, clamp, uid, hashStr, hashInts, fmt, deepClone, mulberry32, pick
} from './util.js';

const $ = id => document.getElementById(id);
const ICON = { info: '◈', teal: '◈', gold: '✦', warn: '⚠', bad: '✕', success: '✓' };

export class App {
  constructor() {
    this.prefs = Object.assign({ muted: false, autoRotate: true, quality: 'auto', showHints: true }, loadJSON(KEYS.prefs, {}));
    this.quality = this.detectQuality();
    this.saves = loadSaves();
    this.forge = loadForge();
    const scan = loadJSON(KEYS.scan, []);
    this.scannedSectors = new Set(Array.isArray(scan) ? scan : []);
    const mods = loadJSON(KEYS.mods, {});
    this.mods = (mods && typeof mods === 'object' && !Array.isArray(mods)) ? mods : {};
    this.secret = readSecret();
    this.currentSave = null; this.currentSaveId = null;
    this.view = 'galaxy'; this.activeStage = null; this.stageNum = 0;
    this.sys = null; this.sysSelected = null; this.sysLabels = null;
    this.sectorState = null; this.cardCtx = null;
    this.modalOpen = false; this.modals = [];
    this.ready = false; this.playAcc = 0;
    this._sliderHeld = false;
    this.isTouch = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
    if (this.isTouch) document.body.classList.add('touch');
    this.stageUI = $('stage-ui');
    this.toastRoot = $('toasts');
    this.audio = new AudioEngine(this);
    this.cosmos = new Cosmos(this);
    this.stages = { 1: new Cellbound(this), 2: new Evolia(this), 3: new Spawnia(this), 4: new Genesia(this), 5: new Darwin(this) };
    this._loop = this._loop.bind(this);
    this._resize = this._resize.bind(this);
    this._key = this._key.bind(this);
  }

  detectQuality() {
    if (this.prefs.quality && this.prefs.quality !== 'auto') return this.prefs.quality;
    const coarse = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
    return (coarse || innerWidth < 760) ? 'mobile' : 'balanced';
  }

  init() {
    this.bindGlobalUi();
    this.bindCosmosUi();
    this.bindSystemUi();
    const bar = $('loader-bar-fill'); if (bar) bar.style.width = '100%';
    const sub = $('loader-sub'); if (sub) sub.textContent = 'Charting 54,644 stars…';
    this.syncMuteUi();
    this.audio.setAmbient('galaxy');
    this.setView('galaxy');
    this.cosmos.showGalaxy(true);
    this.refreshGalaxyUi();
    this.updateBreadcrumb([{ label: 'MILKY WAY' }]);
    requestAnimationFrame(this._loop);
    this.ready = true;
    setTimeout(() => { $('loading')?.classList.add('done'); }, 600);
  }

  // ───────────────────────────── prefs / saves ─────────────────────────────
  savePrefs() { saveJSON(KEYS.prefs, this.prefs); }
  persistSaves() { persistSaves(this.saves); }
  saveCurrent() {
    if (!this.currentSave) return;
    this.currentSave.updatedAt = Date.now();
    if (this.currentSaveId) this.saves[this.currentSaveId] = this.currentSave;
    this.persistSaves();
  }
  setQuality(q) {
    this.prefs.quality = q; this.savePrefs();
    this.quality = this.detectQuality();
    this.cosmos.quality = this.quality; this.cosmos.lowPower = this.quality === 'mobile';
    this.cosmos.resize();
    if (this.activeStage) this.activeStage.resize?.();
    this.toast(`Render quality set to ${this.quality}. Reload to rebuild the full star field at the new density.`, 'info', 3600);
  }
  newGame() {
    this.openWorldCard('__newgame');
  }
  resetAll() {
    try { for (const k of [KEYS.saves, KEYS.forge, KEYS.scan, KEYS.mods, KEYS.secret]) localStorage.removeItem(k); } catch {}
    this.toast('All local progress cleared. Reloading…', 'warn');
    setTimeout(() => location.reload(), 900);
  }

  // ───────────────────────────── UI helpers ─────────────────────────────
  toast(msg, kind = 'info', ms = 3200) {
    if (!this.toastRoot) return;
    const el = document.createElement('div');
    el.className = 'toast ' + (kind === 'teal' ? '' : kind);
    el.innerHTML = `<span class="t-ic">${ICON[kind] || '◈'}</span><span>${escapeHtml(msg)}</span>`;
    this.toastRoot.appendChild(el);
    while (this.toastRoot.children.length > 4) this.toastRoot.firstChild.remove();
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 380); }, ms);
  }
  fadeThen(fn) {
    const f = $('fade'); if (!f) { fn(); return; }
    f.classList.add('on');
    setTimeout(() => { try { fn(); } catch (e) { console.error(e); } setTimeout(() => f.classList.remove('on'), 140); }, 520);
  }
  updateBreadcrumb(items) {
    const el = $('breadcrumb'); if (!el) return;
    el.innerHTML = '';
    items.forEach((it, i) => {
      if (i > 0) { const s = document.createElement('span'); s.className = 'crumb-sep'; s.textContent = '›'; el.appendChild(s); }
      if (it.onClick) {
        const b = document.createElement('button'); b.textContent = it.label; b.addEventListener('click', () => { this.audio.unlock(); it.onClick(); }); el.appendChild(b);
      } else { const s = document.createElement('span'); s.className = 'crumb-cur'; s.textContent = it.label; el.appendChild(s); }
    });
  }
  toggleHud() {
    const hidden = document.body.classList.toggle('hud-hidden');
    $('hud-restore')?.classList.toggle('hidden', !hidden);
  }
  syncMuteUi() {
    const b = $('btn-mute'); if (!b) return;
    b.classList.toggle('off', !!this.prefs.muted);
    b.setAttribute('aria-label', this.prefs.muted ? 'Unmute sound' : 'Mute sound');
  }
  toggleMute() {
    this.audio.unlock();
    const m = this.audio.toggleMute(); this.syncMuteUi();
    this.toast(m ? 'Sound muted.' : 'Sound on.', 'info', 1500);
  }

  // ───────────────────────────── modal system ─────────────────────────────
  openModal({ kicker = '', title = '', subtitle = '', html = '', className = '', onClose = null, dismissible = true }) {
    const root = $('modal-root');
    const backdrop = document.createElement('div'); backdrop.className = 'modal-backdrop';
    const el = document.createElement('div'); el.className = 'modal ' + className;
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    el.innerHTML = `<div class="modal-head"><div>${kicker ? `<span class="kicker">${escapeHtml(kicker)}</span>` : ''}<h2>${escapeHtml(title)}</h2>${subtitle ? `<p>${escapeHtml(subtitle)}</p>` : ''}</div>${dismissible ? '<button class="modal-close" aria-label="Close">✕</button>' : ''}</div><div class="modal-body">${html}</div>`;
    backdrop.appendChild(el); root.appendChild(backdrop);
    const entry = { el, backdrop, dismissible, onClose, closed: false, close: null };
    entry.close = () => {
      if (entry.closed) return; entry.closed = true;
      backdrop.remove();
      const i = this.modals.indexOf(entry); if (i >= 0) this.modals.splice(i, 1);
      this.modalOpen = this.modals.length > 0;
      try { onClose?.(); } catch (e) { console.error(e); }
    };
    el.querySelector('.modal-close')?.addEventListener('click', () => entry.close());
    backdrop.addEventListener('pointerdown', e => { if (e.target === backdrop && entry.dismissible) entry.close(); });
    this.modals.push(entry); this.modalOpen = true;
    this.audio.sfx('ui');
    setTimeout(() => { const f = el.querySelector('input:not([type=range]), select, button.btn-primary'); if (f && matchMedia('(pointer: fine)').matches && f.tagName === 'INPUT') f.focus(); }, 60);
    return entry;
  }
  closeModal(entry) { entry?.close?.(); }
  closeAllModals() { [...this.modals].reverse().forEach(m => m.close()); }
  confirm({ title = 'Are you sure?', text = '', confirmLabel = 'CONFIRM', cancelLabel = 'CANCEL', danger = false }) {
    return new Promise(resolve => {
      let settled = false;
      const done = v => { if (settled) return; settled = true; resolve(v); };
      const m = this.openModal({
        kicker: 'CONFIRM', title, className: 'confirm-modal',
        html: `<p class="confirm-text">${escapeHtml(text)}</p><div class="modal-foot"><button class="btn btn-ghost" data-cf="no">${escapeHtml(cancelLabel)}</button><button class="btn ${danger ? 'btn-rose' : 'btn-primary'}" data-cf="yes">${escapeHtml(confirmLabel)}</button></div>`,
        onClose: () => done(false)
      });
      m.el.querySelector('[data-cf="no"]').addEventListener('click', () => m.close());
      m.el.querySelector('[data-cf="yes"]').addEventListener('click', () => { done(true); settled = true; m.close(); });
    });
  }

  // ───────────────────────────── main loop ─────────────────────────────
  _loop(now) {
    requestAnimationFrame(this._loop);
    const dt = Math.min(0.05, Math.max(0.001, (now - this._lastT) / 1000 || 0.016)); this._lastT = now;
    try {
      if (this.activeStage) {
        this.activeStage.frame(dt);
        if (this.currentSave) { const p = this.playAcc + dt; this.playAcc = p; if (p >= 1) { this.currentSave.playSeconds = (this.currentSave.playSeconds || 0) + p; this.currentSave.playTime = (this.currentSave.playTime || 0) + p; this.playAcc = 0; } }
      } else {
        this.cosmos.frame(dt);
        if (this.view === 'system') this.updateSystemFrame();
      }
    } catch (e) { console.error(e); }
    this._fpsAcc = (this._fpsAcc || 0) + dt; this._fpsN = (this._fpsN || 0) + 1;
    if (this._fpsAcc >= 0.5) {
      const fps = Math.round(this._fpsN / this._fpsAcc); this._fpsAcc = 0; this._fpsN = 0;
      const el = $('fps-pill'); if (el && el.textContent !== fps + ' FPS') el.textContent = fps + ' FPS';
    }
  }
  _resize() {
    this.cosmos.resize();
    if (this.activeStage) this.activeStage.resize?.();
  }

  // ───────────────────────────── global bindings ─────────────────────────────
  bindGlobalUi() {
    window.addEventListener('resize', this._resize);
    window.addEventListener('orientationchange', () => setTimeout(this._resize, 200));
    window.addEventListener('keydown', this._key);
    window.addEventListener('pointerdown', () => this.audio.unlock(), { once: true, passive: true });
    document.addEventListener('touchstart', () => { if (!document.body.classList.contains('touch')) { document.body.classList.add('touch'); this.isTouch = true; } }, { once: true, passive: true });
    $('brand')?.addEventListener('click', () => { this.audio.unlock(); this.goGalaxy(); });
    $('btn-mute')?.addEventListener('click', () => this.toggleMute());
    $('btn-hud')?.addEventListener('click', () => this.toggleHud());
    $('hud-restore')?.addEventListener('click', () => this.toggleHud());
    $('btn-settings')?.addEventListener('click', () => { this.audio.unlock(); this.openSettings(); });
    $('btn-menu')?.addEventListener('click', () => { this.audio.unlock(); this.openMenu(); });
    window.addEventListener('pointerup', () => { this._sliderHeld = false; });
  }
  _key(e) {
    const tag = e.target?.tagName;
    const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
    if (e.key === 'Escape') {
      if (this.modals.length) { if (this.modals[this.modals.length - 1].dismissible) this.modals[this.modals.length - 1].close(); return; }
      if (document.body.classList.contains('hud-hidden')) return this.toggleHud();
      if (this.view === 'galaxy') { this.closeDrawer(); this.hideWorldCard(); }
      else if (this.view === 'system' && this.sysSelected) this.selectBody(null);
      else if (this.view === 'sector' && this.sectorState?.selected) this.closeSectorInspector();
      return;
    }
    if (typing || this.modalOpen) return;
    if (e.key === 'h' || e.key === 'H') { this.toggleHud(); return; }
    if (e.key === '/' && this.view === 'galaxy' && !this.activeStage) { e.preventDefault(); this.openDrawer(); return; }
    if (e.key === '?' ) { this.openHelp(); return; }
    if (!this.activeStage && this.view === 'system') {
      if (e.key === 'ArrowLeft') { this.cosmos.setTime(this.cosmos.sim.time - 0.25); this.syncTimeUi(); }
      if (e.key === 'ArrowRight') { this.cosmos.setTime(this.cosmos.sim.time + 0.25); this.syncTimeUi(); }
    }
  }

  // ───────────────────────────── COSMOS bindings ─────────────────────────────
  bindCosmosUi() {
    $('btn-open-search')?.addEventListener('click', () => { this.audio.unlock(); this.openDrawer(); });
    $('btn-close-search')?.addEventListener('click', () => this.closeDrawer());
    $('search-input')?.addEventListener('input', e => this.renderLandmarkList(e.target.value));
    $('btn-open-sectors')?.addEventListener('click', () => { this.audio.unlock(); this.enterSector(this.sectorState?.coord || [0, 0, 0]); });
    document.querySelectorAll('[data-discover]').forEach(b => b.addEventListener('click', () => this.discoverRandom(b.dataset.discover)));
    $('btn-coord-jump')?.addEventListener('click', () => {
      this.audio.unlock();
      this.enterSector([Number($('coord-x').value) || 0, Number($('coord-y').value) || 0, Number($('coord-z').value) || 0]);
    });
    $('coord-x')?.addEventListener('keydown', e => { if (e.key === 'Enter') $('btn-coord-jump').click(); });
    $('coord-y')?.addEventListener('keydown', e => { if (e.key === 'Enter') $('btn-coord-jump').click(); });
    $('coord-z')?.addEventListener('keydown', e => { if (e.key === 'Enter') $('btn-coord-jump').click(); });

    $('step-grid')?.addEventListener('click', e => {
      const b = e.target.closest('[data-step]'); if (!b) return;
      this.audio.unlock(); const [dx, dy, dz] = b.dataset.step.split(',').map(Number); this.sectorStep(dx, dy, dz);
    });
    $('sector-jump-btn')?.addEventListener('click', () => { this.audio.unlock(); this.sectorJumpFromInputs(); });
    ['sector-x', 'sector-y', 'sector-z'].forEach(id => $(id)?.addEventListener('keydown', e => { if (e.key === 'Enter') $('sector-jump-btn').click(); }));
    $('btn-scan-sector')?.addEventListener('click', () => { this.audio.unlock(); this.scanSector(); });
    $('btn-sector-back')?.addEventListener('click', () => { this.audio.unlock(); this.switchToGalaxy(); });
    $('sector-inspector')?.addEventListener('click', e => {
      const act = e.target.closest('[data-sact]'); if (!act) return;
      this.audio.unlock();
      if (act.dataset.sact === 'close') this.closeSectorInspector();
      else if (act.dataset.sact === 'open' && this.sectorState?.selected) this.openSectorStarSystem(this.sectorState.selected);
    });

    $('btn-open-forge')?.addEventListener('click', () => { this.audio.unlock(); this.openForge(); });
    $('btn-system-galaxy')?.addEventListener('click', () => { this.audio.unlock(); this.goGalaxy(); });
    $('btn-system-sector')?.addEventListener('click', () => {
      this.audio.unlock();
      const org = this.sys?.origin;
      if (org?.type === 'sector' && org.star) this.enterSector(org.star.sector, { selectIndex: org.star.index, scan: false });
      else this.enterSector(this.sys?.sector || [0, 0, 0]);
    });

    // Time engine
    $('time-play')?.addEventListener('click', () => { this.audio.unlock(); this.timePlayToggle(); });
    $('time-reverse')?.addEventListener('click', () => { this.cosmos.setReverse(!this.cosmos.sim.reverse); this.audio.sfx('ui'); this.syncTimeUi(); });
    document.querySelectorAll('.tc-btn.speed').forEach(b => b.addEventListener('click', () => { this.cosmos.setSpeed(Number(b.dataset.speed)); this.audio.sfx('ui'); this.syncTimeUi(); }));
    $('btn-hz')?.addEventListener('click', () => { this.cosmos.toggleHZ(); this.audio.sfx('ui'); this.syncTimeUi(); });
    const slider = $('time-slider');
    slider?.addEventListener('pointerdown', () => { this._sliderHeld = true; });
    slider?.addEventListener('input', () => { this.cosmos.setTime(Number(slider.value)); this.syncTimeUi(); });
    slider?.addEventListener('change', () => { this.cosmos.setTime(Number(slider.value)); this._sliderHeld = false; this.syncTimeUi(); });
  }

  bindSystemUi() {
    $('system-left')?.addEventListener('click', e => {
      const b = e.target.closest('[data-body]'); if (!b || !this.sys) return;
      this.audio.unlock(); const id = b.dataset.body;
      if (id === '__star') this.selectBody('__star', { kind: 'star' });
      else if (id.startsWith('__comp')) {
        const i = parseInt(id.slice(6), 10) || 0; const comp = this.sys.companions?.[i];
        if (comp) this.selectBody(id, { kind: 'companion', companion: comp });
      } else {
        const p = [...(this.sys.planets || []), ...(this.sys.hiddenBody ? [this.sys.hiddenBody] : [])].find(x => x.id === id);
        if (p) this.selectBody(id, { kind: 'planet', planet: p });
      }
      this.audio.sfx('ui');
    });
    $('system-left')?.addEventListener('click', e => {
      const b = e.target.closest('[data-body-act]'); if (!b) return;
      this.audio.unlock();
      if (b.dataset.bodyAct === 'deep-scan') this.deepScan();
      else if (b.dataset.bodyAct === 'ruins') this.investigateRuins();
    });
    $('system-inspector')?.addEventListener('click', e => {
      const b = e.target.closest('[data-act], [data-moon]'); if (!b) return;
      this.audio.unlock();
      if (b.dataset.moon) {
        const selP = this.sysSelected?.planet; const p = this.sys?.planets?.find(x => x.id === b.dataset.planet) || selP;
        const mo = p?.moons?.find(x => x.id === b.dataset.moon);
        if (p && mo) { this.selectBody(mo.id, { kind: 'moon', planet: p, moon: mo }); this.audio.sfx('ui'); }
        return;
      }
      const act = b.dataset.act;
      if (act === 'close-inspector') this.selectBody(null);
      else if (act === 'begin') { const p = this.sysSelected?.planet; if (p) { this.audio.sfx('ui'); this.startLifeFromSystem(p); } }
      else if (act === 'new-lineage') { const p = this.sysSelected?.planet; if (p) this.newLineageFromSystem(p); }
      else if (act === 'continue') { const s = b.dataset.save || this.sysSelected?.existing?.id; if (s) this.continueSave(s); }
      else if (act === 'reset-mods') { this.resetPlanetMods(); }
      else if (act === 'ruins') { this.investigateRuins(); }
    });
    $('system-inspector')?.addEventListener('input', e => {
      const inp = e.target.closest('[data-mod]'); if (inp) this.onPlanetModInput(inp);
    });
  }

  // ───────────────────────────── stage lifecycle ─────────────────────────────
  enterStage(save, stageN = save.stage || 1) {
    if (!save) return;
    const n = clamp(Math.round(stageN), 1, 5);
    if (this.activeStage) { try { this.activeStage.stop(); } catch (e) { console.error(e); } this.activeStage = null; }
    this.closeAllModals();
    this.hideWorldCard(); this.closeDrawer();
    save.stage = Math.max(save.stage || 1, n);
    save.unlockedStage = Math.max(save.unlockedStage || 1, save.stage);
    this.currentSave = save; this.currentSaveId = save.id;
    this.view = 'stage'; this.stageNum = n;
    document.body.dataset.view = 'stage'; document.body.dataset.stage = String(n);
    document.body.classList.add('in-stage');
    for (const name of ['galaxy', 'sector', 'system']) $(name + '-ui')?.classList.remove('active');
    document.body.classList.remove('hud-hidden'); $('hud-restore')?.classList.add('hidden');
    const def = stageDef(n);
    this.updateBreadcrumb([{ label: 'MILKY WAY', onClick: () => this.goGalaxy() }, { label: `${save.worldName || 'World'} · ${def.name}` }]);
    this.activeStage = this.stages[n];
    this.playAcc = 0;
    try { this.activeStage.start(save); } catch (e) { console.error(e); this.toast('The stage failed to start. See console.', 'bad'); }
    this.saveCurrent();
    this._resize();
  }
  leaveStage() {
    if (this.activeStage) { try { this.activeStage.stop(); } catch (e) { console.error(e); } this.activeStage = null; }
    this.stageNum = 0;
    document.body.classList.remove('in-stage'); document.body.dataset.stage = '0';
    this.stageUI.innerHTML = '';
    // the stage overlay canvases are hidden by CSS outside their stage
  }
  goGalaxy() {
    if (this.view === 'stage') { this.saveCurrent(); this.switchToGalaxy(); }
    else this.switchToGalaxy();
  }
  completeStage(n, opts = {}) {
    const save = this.currentSave; if (!save) return;
    const stage = stageDef(n);
    const key = ['cell', 'evol', 'tribe', 'civ', 'darwin'][n - 1];
    if (save.progress[key]) save.progress[key].completed = true;
    const next = n + 1;
    save.unlockedStage = Math.max(save.unlockedStage || 1, Math.min(5, next));
    save.stage = Math.max(save.stage || 1, Math.min(5, next));
    const bonus = opts.bonus ?? 40;
    if (bonus) save.dna = (save.dna || 0) + bonus;
    this.saveCurrent();
    this.audio.sfx('success');
    if (next > 5) return;
    const nxt = stageDef(next);
    const open = () => this.openModal({
      kicker: `STAGE 0${n} COMPLETE`, title: opts.title || `${stage.name} endures`, className: 'stage-complete-modal',
      html: `<div class="sc-ribbon">✦ ${escapeHtml(stage.name.toUpperCase())} · COMPLETE</div>
        <p class="sc-copy">${escapeHtml(opts.text || `${stage.tag} is behind you. Your lineage has earned ${bonus} DNA and the road to ${nxt.name} now lies open.`)}</p>
        <div class="sc-next"><span class="kicker">NEXT CHAPTER</span><h3>${escapeHtml(nxt.name)}</h3><p>${escapeHtml(nxt.tag)}</p></div>
        <div class="modal-foot"><button class="btn btn-ghost" data-sc="stay">STAY A WHILE</button><button class="btn btn-primary" data-sc="go">ENTER ${escapeHtml(nxt.name.toUpperCase())} →</button></div>`,
      onClose: () => {}
    });
    const m = open();
    this.stageModal = m;
    m.el.querySelector('[data-sc="stay"]').addEventListener('click', () => m.close());
    m.el.querySelector('[data-sc="go"]').addEventListener('click', () => {
      m.close();
      save.stage = next; save.unlockedStage = Math.max(save.unlockedStage || 1, next);
      this.saveCurrent();
      this.fadeThen(() => this.enterStage(save, next));
    });
  }

  // ───────────────────────────── top-level menus ─────────────────────────────
  openMenu() {
    const inStage = !!this.activeStage;
    const s = this.currentSave;
    const items = [
      { ic: '↑', t: 'Resume', d: inStage ? 'Back to the current stage' : 'Return to the cosmic atlas', act: () => this.closeAllModals() },
      { ic: '◎', t: 'Save & exit to galaxy', d: inStage ? 'Progress is saved — leave the stage' : 'Go to the Milky Way', act: () => { this.closeAllModals(); this.audio.unlock(); if (inStage) { this.saveCurrent(); this.fadeThen(() => this.switchToGalaxy()); } else this.switchToGalaxy(); } },
      { ic: '✦', t: 'Cosmic Forge', d: 'Forge star systems and worlds', act: () => { this.closeAllModals(); this.openForge(); } },
      { ic: '▤', t: 'Saved lineages', d: `${Object.keys(this.saves).length} lineages in this browser`, act: () => { this.closeAllModals(); this.openSaves(); } },
      { ic: '⌘', t: 'Settings', d: 'Audio, quality and display', act: () => { this.closeAllModals(); this.openSettings(); } },
      { ic: '?', t: 'How to play', d: 'Controls and stage guide', act: () => { this.closeAllModals(); this.openHelp(); } }
    ];
    const html = `${s ? `<div class="menu-current"><span class="kicker">CURRENT LINEAGE</span><b>${escapeHtml(s.species?.name || 'Primus')}</b><small>${escapeHtml(s.worldName || 'World')} · Stage 0${s.stage} ${escapeHtml(stageDef(s.stage).name)} · ${fmt(s.dna || 0)} DNA</small></div>` : ''}
      <div class="menu-grid">${items.map((it, i) => `<button class="menu-item" data-mi="${i}"><span class="mi-ic">${it.ic}</span><span><b>${it.t}</b><span>${it.d}</span></span></button>`).join('')}</div>
      <div class="modal-foot"><button class="btn btn-ghost btn-sm" id="menu-new">＋ NEW LINEAGE</button><button class="btn btn-ghost btn-sm" id="menu-hud">${inStage ? 'HIDE HUD (H)' : 'TOGGLE HUD (H)'}</button></div>`;
    const m = this.openModal({ kicker: 'PRIMORDIA', title: 'Command deck', subtitle: 'Every star is a door. Choose where the journey goes next.', html, className: 'menu-modal medium' });
    m.el.querySelectorAll('[data-mi]').forEach(b => b.addEventListener('click', () => items[+b.dataset.mi].act()));
    m.el.querySelector('#menu-new').addEventListener('click', () => { this.closeAllModals(); if (inStage) { this.saveCurrent(); this.fadeThen(() => this.switchToGalaxy()); } else { this.switchToGalaxy(); this.openDrawer(); this.toast('Choose a pulsing world marker or search a star to begin a new lineage.', 'info', 3600); } });
    m.el.querySelector('#menu-hud').addEventListener('click', () => { m.close(); this.toggleHud(); });
  }

  openSaves() {
    const rows = Object.values(this.saves).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    const html = rows.length ? `<div class="save-list">${rows.map(s => {
      const st = stageDef(s.stage); const cl = classifyPlanet(s.planet, 1); const content = s.progress?.[['cell', 'evol', 'tribe', 'civ', 'darwin'][s.stage - 1]];
      return `<div class="save-row" data-sid="${escapeHtml(s.id)}">
        <span class="sr-orb" style="background:radial-gradient(circle at 34% 30%, #fff, ${cl.palette[1] || '#4fc8c2'} 38%, ${cl.palette[0] || '#173a58'} 82%)"></span>
        <div class="sr-info"><b>${escapeHtml(s.species?.name || 'Primus')} <span class="pill amber">STAGE 0${s.stage}</span></b><span>${escapeHtml(st.name)} · ${escapeHtml(s.worldName || 'World')} · ${fmt(s.dna || 0)} DNA · ${content?.completed ? 'chapter complete' : 'in progress'}</span></div>
        <button class="btn btn-primary btn-sm" data-sact="load">${content?.completed && s.stage < 5 ? 'REPLAY' : 'CONTINUE'}</button>
        <button class="mini-x" data-sact="del" title="Delete lineage" aria-label="Delete lineage">🗑</button>
      </div>`;
    }).join('')}</div>` : `<div class="empty-state"><b>No saved lineages yet</b><p>Close this panel and pick a pulsing world marker in the galaxy — Sol, Aster Reach or Velara — to begin your first lineage.</p></div>`;
    const m = this.openModal({ kicker: 'ARCHIVE', title: 'Saved lineages', subtitle: 'Saved in this browser only. Each lineage keeps its own world, genome and stage progress.', html, className: 'medium' });
    m.el.querySelectorAll('.save-row').forEach(row => {
      const id = row.dataset.sid; const s = this.saves[id];
      row.querySelector('[data-sact="load"]').addEventListener('click', () => { this.closeAllModals(); this.continueSave(id); });
      row.querySelector('[data-sact="del"]').addEventListener('click', async () => {
        const ok = await this.confirm({ title: 'Delete this lineage?', text: `${s?.species?.name || 'This species'} on ${s?.worldName || 'its world'} will be erased from this browser. This cannot be undone.`, confirmLabel: 'DELETE LINEAGE', danger: true });
        if (!ok) return;
        this.deleteSave(id); this.closeAllModals(); this.openSaves();
        this.toast('Lineage deleted.', 'info');
      });
    });
  }

  openSettings() {
    const p = this.prefs;
    const qopt = ['auto', 'ultra', 'balanced', 'mobile'].map(q => `<button class="opt-btn ${p.quality === q ? 'active' : ''}" data-q="${q}">${q === 'auto' ? 'Auto' : q[0].toUpperCase() + q.slice(1)}</button>`).join('');
    const html = `
      <div class="settings-block"><div class="drawer-label">AUDIO</div>
        <div class="toggle-row"><div><b>Procedural soundscape</b><small>Ambient music beds and UI sounds generated live with Web Audio.</small></div><button class="switch ${!p.muted ? 'on' : ''}" id="set-mute" aria-label="Toggle sound"></button></div>
      </div>
      <div class="settings-block"><div class="drawer-label">RENDER QUALITY</div>
        <div class="opt-row" id="set-q">${qopt}</div>
        <p class="birth-note">Higher quality renders more galaxy stars and sharper canvases. Reload after changing to rebuild the full star field.</p>
      </div>
      <div class="settings-block"><div class="drawer-label">DISPLAY</div>
        <div class="toggle-row"><div><b>Galaxy auto-rotation</b><small>Slowly spin the Milky Way while idle on the atlas.</small></div><button class="switch ${p.autoRotate !== false ? 'on' : ''}" id="set-rot" aria-label="Toggle auto-rotate"></button></div>
        <div class="toggle-row"><div><b>Control hints</b><small>Show contextual hints inside stages.</small></div><button class="switch ${p.showHints !== false ? 'on' : ''}" id="set-hints" aria-label="Toggle hints"></button></div>
      </div>
      <div class="settings-block"><div class="drawer-label">DATA</div>
        <div class="toggle-row"><div><b>Reset everything</b><small>Erase all lineages, forged systems and preferences stored in this browser.</small></div><button class="btn btn-rose btn-sm" id="set-reset">RESET ALL</button></div>
      </div>`;
    const m = this.openModal({ kicker: 'SETTINGS', title: 'Calibrate the experience', html, className: 'medium settings-modal' });
    m.el.querySelector('#set-mute').addEventListener('click', e => { const on = !this.audio.muted; this.audio.unlock(); this.audio.setMuted(!on); e.currentTarget.classList.toggle('on', on); this.syncMuteUi(); });
    m.el.querySelector('#set-rot').addEventListener('click', e => { p.autoRotate = !(p.autoRotate !== false); this.savePrefs(); e.currentTarget.classList.toggle('on', p.autoRotate); });
    m.el.querySelector('#set-hints').addEventListener('click', e => { p.showHints = !(p.showHints !== false); this.savePrefs(); e.currentTarget.classList.toggle('on', p.showHints); document.body.classList.toggle('hints-off', !p.showHints); });
    m.el.querySelectorAll('#set-q [data-q]').forEach(b => b.addEventListener('click', () => { m.el.querySelectorAll('#set-q [data-q]').forEach(x => x.classList.toggle('active', x === b)); this.setQuality(b.dataset.q); }));
    m.el.querySelector('#set-reset').addEventListener('click', async () => {
      m.close();
      const ok = await this.confirm({ title: 'Reset everything?', text: 'All lineages, forged systems, discoveries and preferences in this browser will be permanently erased.', confirmLabel: 'ERASE EVERYTHING', danger: true });
      if (ok) this.resetAll();
    });
  }

  openHelp() {
    const stageHelp = [
      ['cell', 'I · Cellbound', 'Swim with WASD / arrows / joystick, dash with Space, call a mate with M to edit your genome. Eat nutrient motes to grow neural mass to 100, then choose a habitat and evolutionary path.'],
      ['paw', 'II · Evolia', 'Move with WASD or the joystick, dash with Space and interact with E. Eat, hunt, socialize with your kin, tame a pet, build a nest and defeat the Apex to grow your brain to 100. Press V to evolve new traits with DNA.'],
      ['flame', 'III · Spawnia', 'Click resources or use the action bar to forage, build huts, craft tools, tame pets, befriend or conquer the rival tribe and raise the totem.'],
      ['city', 'IV · Genesia', 'Grow your civilization: found cities, build districts, research technologies, claim spice geysers, send envoys and armies, and unify every city on the continent.'],
      ['rocket', "V · Darwin's Playground", 'Pilot your flagship across the galaxy. Click a star to travel there, colonize and terraform worlds, trade spice, excavate ruins, uplift species and confront rival empires. Reach the galactic core to complete the odyssey.']
    ];
    const html = `<div class="help-grid">${stageHelp.map(([ic, t, d]) => `<div class="help-card"><span class="hc-ic">${ic === 'cell' ? '◉' : ic === 'paw' ? '❧' : ic === 'flame' ? '♨' : ic === 'city' ? '⌂' : '✦'}</span><div><b>${t}</b><p>${d}</p></div></div>`).join('')}</div>
      <p class="birth-note">Progress saves automatically between areas and stages. Use the menu ☰ to return to the galaxy, visit the Cosmic Forge or switch lineages. On phones and tablets, touch controls appear inside every stage. Press H to hide the HUD for screenshots, Esc to close panels.</p>`;
    this.openModal({ kicker: 'FIELD GUIDE', title: 'How to play', subtitle: 'A five-stage odyssey from a single cell to a galactic civilisation.', html, className: 'medium help-modal' });
  }

  // ───────────────────────────── COSMIC FORGE ─────────────────────────────
  openForge() {
    const starKeys = ['G', 'K', 'F', 'M', 'A', 'B', 'O', 'WhiteDwarf', 'BrownDwarf', 'RedSupergiant'];
    const colors = ['#5a8f82', '#3b7bb5', '#a65432', '#c9a56c', '#7d6bb0', '#4a9f9a', '#c0688a', '#8f8a82', '#d6b28a', '#6f8f4a'];
    const html = `<div class="forge-grid">
      <div class="forge-box">
        <h4>Forge a star system</h4><p>Hang a new sun in the Milky Way. It appears as a violet marker on the galactic atlas.</p>
        <div class="field"><label>System designation</label><input id="fg-name" type="text" maxlength="26" placeholder="e.g. Avaloria" autocomplete="off"></div>
        <div class="field"><label>Stellar class</label><div class="opt-row" id="fg-stars">${starKeys.map((k, i) => `<button class="opt-btn ${i === 0 ? 'active' : ''}" data-sc="${k}"><i class="disc" style="background:${STAR_TYPES[k].color};box-shadow:0 0 8px ${STAR_TYPES[k].glow}"></i>${STAR_TYPES[k].short}</button>`).join('')}</div></div>
        <div class="field-row"><div class="field"><label>Worlds</label><input id="fg-planets" type="number" min="1" max="14" value="5"></div><div class="field"><label>Temperament</label><select id="fg-hab"><option value="1">Habitable cradle</option><option value="0">Barren frontier</option></select></div></div>
        <div class="field-row"><div class="field"><label>Sector X</label><input id="fg-sx" type="number" value="0"></div><div class="field"><label>Sector Z</label><input id="fg-sz" type="number" value="0"></div></div>
        <button class="btn btn-primary full" id="fg-create">✦ FORGE SYSTEM</button>
      </div>
      <div class="forge-box">
        <h4>Body workshop</h4><p>Add worlds, moons and binary companions to any forged system — then open it from the atlas.</p>
        <div class="field"><label>Target system</label><select id="fb-sys"></select></div>
        <div class="field-row"><div class="field"><label>Body name</label><input id="fb-name" type="text" maxlength="24" placeholder="e.g. Aurelia" autocomplete="off"></div><div class="field"><label>Type</label><select id="fb-type"><option value="planet">Planet</option><option value="moon">Moon</option><option value="companion">Binary companion</option></select></div></div>
        <div id="fb-planet-fields">
          <div class="field-row"><div class="field"><label>Kind</label><select id="fb-kind"><option value="terrestrial">Terrestrial</option><option value="gas">Gas giant</option><option value="ice">Ice giant</option></select></div><div class="field"><label>Orbit (AU)</label><input id="fb-orbit" type="number" step="0.05" min="0.2" max="14" value="1.1"></div></div>
        </div>
        <div id="fb-moon-fields" class="field"><label>Anchor planet</label><select id="fb-anchor"></select></div>
        <div id="fb-comp-fields" class="field"><label>Companion class</label><select id="fb-comp">${['K', 'M', 'G', 'F', 'A', 'WhiteDwarf', 'BrownDwarf'].map(k => `<option value="${k}">${STAR_TYPES[k].label}</option>`).join('')}</select></div>
        <div id="fb-climate">
          <div class="range-field"><div class="rf-top"><span>Surface water</span><b id="fb-w-v">62%</b></div><input id="fb-water" type="range" min="0" max="100" value="62"></div>
          <div class="range-field"><div class="rf-top"><span>Oxygen</span><b id="fb-o-v">18%</b></div><input id="fb-oxygen" type="range" min="0" max="40" value="18"></div>
          <div class="range-field"><div class="rf-top"><span>Carbon dioxide</span><b id="fb-c-v">14%</b></div><input id="fb-co2" type="range" min="0" max="100" value="14"></div>
          <div class="range-field"><div class="rf-top"><span>Volcanism</span><b id="fb-v-v">14%</b></div><input id="fb-volc" type="range" min="0" max="100" value="14"></div>
        </div>
        <div id="fb-surface">
          <div class="field"><label>Surface palette</label><div class="color-swatches" id="fb-colors">${colors.map((c, i) => `<button class="swatch ${i === 0 ? 'active' : ''}" data-c="${c}" style="background:${c}" aria-label="Colour ${c}"></button>`).join('')}</div></div>
          <div class="field-row"><div class="field"><label>Size (Earth = 1)</label><input id="fb-size" type="number" step="0.1" min="0.4" max="4" value="1.05"></div><div class="field"><label>Ring system</label><select id="fb-ring"><option value="0">No rings</option><option value="1">Icy rings</option></select></div></div>
        </div>
        <button class="btn btn-amber full" id="fb-add">＋ ADD BODY TO SYSTEM</button>
      </div>
      <div class="forge-box forge-wide"><h4>Forged systems</h4><p>A permanent record of everything you have shaped.</p><div id="fg-list" class="forge-list"></div></div>
      <div class="forge-box forge-wide"><h4>Bodies in workshop</h4><div id="fb-list" class="forge-list"></div></div>
    </div>`;
    const m = this.openModal({ kicker: '✦ COSMIC FORGE', title: 'Shape new worlds', subtitle: 'Star systems and bodies forged here are saved in this browser and can be visited from the atlas.', html, className: 'wide forge-modal' });
    const root = m.el;
    let starClass = 'G', color = colors[0], selSys = this.forge.systems[0]?.id || '';
    const sc = root.querySelector('#fg-stars');
    sc.addEventListener('click', e => { const b = e.target.closest('[data-sc]'); if (!b) return; starClass = b.dataset.sc; sc.querySelectorAll('[data-sc]').forEach(x => x.classList.toggle('active', x === b)); this.audio.sfx('click'); });
    const cols = root.querySelector('#fb-colors');
    cols.addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return; color = b.dataset.c; cols.querySelectorAll('[data-c]').forEach(x => x.classList.toggle('active', x === b)); });
    const bindRange = (id, vid) => { const inp = root.querySelector(id), out = root.querySelector(vid); inp.addEventListener('input', () => { out.textContent = inp.value + '%'; }); };
    bindRange('#fb-water', '#fb-w-v'); bindRange('#fb-oxygen', '#fb-o-v'); bindRange('#fb-co2', '#fb-c-v'); bindRange('#fb-volc', '#fb-v-v');
    const ftype = root.querySelector('#fb-type');
    const syncFbFields = () => {
      const t = ftype.value;
      root.querySelector('#fb-planet-fields').style.display = t === 'planet' ? '' : 'none';
      root.querySelector('#fb-moon-fields').style.display = t === 'moon' ? '' : 'none';
      root.querySelector('#fb-comp-fields').style.display = t === 'companion' ? '' : 'none';
      root.querySelector('#fb-climate').style.display = t === 'companion' ? 'none' : '';
      root.querySelector('#fb-surface').style.display = t === 'planet' ? '' : 'none';
      root.querySelector('#fb-add').textContent = t === 'companion' ? '＋ ADD COMPANION STAR' : t === 'moon' ? '＋ ADD MOON' : '＋ ADD WORLD TO SYSTEM';
    };
    ftype.addEventListener('change', syncFbFields);
    const refreshForgeLists = () => {
      const list = root.querySelector('#fg-list');
      list.innerHTML = this.forge.systems.length ? this.forge.systems.map(e => `<div class="forge-row" data-fid="${escapeHtml(e.id)}"><span class="fr-star" style="--sc:${STAR_TYPES[e.starClass]?.glow || '#ffd27a'}"></span><div class="fr-info"><b>${escapeHtml(e.name)}</b><span>${escapeHtml(STAR_TYPES[e.starClass]?.label || e.starClass)} · ${e.planets} generated world${e.planets === 1 ? '' : 's'}${e.habitable ? ' · habitable' : ''} · sector [${(e.sector || [0, 0, 0]).join(', ')}]</span></div><button class="btn btn-primary btn-sm" data-fopen="${escapeHtml(e.id)}">OPEN →</button><button class="mini-x" data-fdel="${escapeHtml(e.id)}" title="Dismantle system">✕</button></div>`).join('') : `<div class="sector-empty">No forged systems yet — name a star on the left and ignite it.</div>`;
      list.querySelectorAll('[data-fopen]').forEach(b => b.addEventListener('click', () => { const id = b.dataset.fopen; this.closeAllModals(); this.openForgeSystem(id); }));
      list.querySelectorAll('[data-fdel]').forEach(b => b.addEventListener('click', () => { const id = b.dataset.fdel; this.forge.systems = this.forge.systems.filter(e => e.id !== id); this.forge.bodies = this.forge.bodies.filter(x => x.systemId !== id); persistForge(this.forge); if (selSys === id) selSys = this.forge.systems[0]?.id || ''; refreshAll(); if (this.view === 'galaxy' && !this.activeStage) { this.buildGalaxyMarkers(); this.refreshGalaxyUi(); } this.toast('System dismantled.', 'info'); }));
      const sel = root.querySelector('#fb-sys');
      sel.innerHTML = this.forge.systems.length ? this.forge.systems.map(e => `<option value="${escapeHtml(e.id)}">${escapeHtml(e.name)}</option>`).join('') : `<option value="">— no forged systems —</option>`;
      if (this.forge.systems.some(e => e.id === selSys)) sel.value = selSys; else { selSys = this.forge.systems[0]?.id || ''; sel.value = selSys; }
      const entry = this.forge.systems.find(e => e.id === selSys);
      const anchor = root.querySelector('#fb-anchor');
      anchor.innerHTML = entry ? Array.from({ length: entry.planets }, (_, i) => `<option value="${i}">World ${i + 1}</option>`).join('') : '<option value="0">—</option>';
      const fl = root.querySelector('#fb-list');
      const bodies = this.forge.bodies.filter(b => b.systemId === selSys);
      fl.innerHTML = bodies.length ? bodies.map(b => `<div class="forge-row"><span class="fr-body" style="--pc:${b.color || STAR_TYPES[b.starClass]?.color || '#8fb8d8'}"></span><div class="fr-info"><b>${escapeHtml(b.name)}</b><span>${b.type === 'planet' ? `${b.kind === 'gas' ? 'Gas giant' : b.kind === 'ice' ? 'Ice giant' : 'Terrestrial'} · ${Number(b.orbitAU || 1).toFixed(2)} AU` : b.type === 'moon' ? `Moon of world ${(b.anchorIndex ?? 0) + 1}` : `Binary companion · ${STAR_TYPES[b.starClass]?.label || b.starClass}`}</span></div><button class="mini-x" data-bdel="${escapeHtml(b.id)}" title="Remove body">✕</button></div>`).join('') : `<div class="sector-empty">${entry ? 'No hand-forged bodies yet — the system still has its generated worlds.' : 'Forge a system first, then add worlds and moons here.'}</div>`;
      fl.querySelectorAll('[data-bdel]').forEach(b => b.addEventListener('click', () => { this.forge.bodies = this.forge.bodies.filter(x => x.id !== b.dataset.bdel); persistForge(this.forge); refreshAll(); }));
    };
    const refreshAll = () => { refreshForgeLists(); syncFbFields(); };
    root.querySelector('#fb-sys').addEventListener('change', e => { selSys = e.target.value; refreshAll(); });
    root.querySelector('#fg-create').addEventListener('click', () => {
      const nameInp = root.querySelector('#fg-name');
      const rng = mulberry32(hashStr((nameInp.value || 'forge') + Date.now()) ^ (Date.now() & 0xffff));
      const name = (nameInp.value || `${['Avaloria', 'Thalassa', 'Eryndor', 'Cindral', 'Vesperia', 'Morrow', 'Aurelis', 'Nyxara'][Math.floor(rng() * 8)]}-${Math.floor(100 + rng() * 8900)}`).trim();
      const entry = {
        id: uid('fs'), name, starClass, seed: (Math.random() * 1e9) | 0,
        sector: [clamp(Number(root.querySelector('#fg-sx').value) || 0, -999, 999), 0, clamp(Number(root.querySelector('#fg-sz').value) || 0, -999, 999)],
        planets: clamp(Math.round(Number(root.querySelector('#fg-planets').value) || 5), 1, 14),
        habitable: root.querySelector('#fg-hab').value === '1', created: Date.now()
      };
      const h = hashStr(entry.id + entry.name); const ang = ((h % 1000) / 1000) * Math.PI * 2, rad = 18 + ((h >>> 10) % 1000) / 1000 * 28;
      entry.gx = Math.cos(ang) * rad; entry.gz = Math.sin(ang) * rad;
      this.forge.systems.push(entry); selSys = entry.id; persistForge(this.forge);
      nameInp.value = ''; this.audio.sfx('forge');
      refreshAll();
      if (this.view === 'galaxy' && !this.activeStage) { this.buildGalaxyMarkers(); this.renderLandmarkList(root.querySelector('#search-input')?.value || ''); }
      this.toast(`${entry.name} ignites in the forge — ${entry.planets} worlds take shape.`, 'gold', 3600);
    });
    root.querySelector('#fb-add').addEventListener('click', () => {
      const entry = this.forge.systems.find(e => e.id === selSys);
      if (!entry) { this.toast('Forge a star system first.', 'warn'); return; }
      const t = ftype.value;
      const nm = (root.querySelector('#fb-name').value || '').trim() || (t === 'companion' ? `Companion ${STAR_TYPES[root.querySelector('#fb-comp').value].short}` : `${entry.name} ${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][this.forge.bodies.filter(b => b.systemId === entry.id).length % 10]}`);
      const body = { id: uid('body'), systemId: entry.id, name: nm, type: t };
      if (t === 'companion') body.starClass = root.querySelector('#fb-comp').value;
      else {
        body.color = color; body.size = clamp(Number(root.querySelector('#fb-size').value) || 1, 0.4, 4);
        if (t === 'moon') { body.anchorIndex = clamp(parseInt(root.querySelector('#fb-anchor').value, 10) || 0, 0, entry.planets - 1); body.size = 0.28; }
        else {
          body.kind = root.querySelector('#fb-kind').value;
          body.orbitAU = clamp(Number(root.querySelector('#fb-orbit').value) || 1.1, 0.2, 14);
          body.water = Number(root.querySelector('#fb-water').value); body.oxygen = Number(root.querySelector('#fb-oxygen').value);
          body.co2 = Number(root.querySelector('#fb-co2').value); body.volcanism = Number(root.querySelector('#fb-volc').value);
          body.ring = root.querySelector('#fb-ring').value === '1';
        }
      }
      this.forge.bodies.push(body); persistForge(this.forge); this.audio.sfx('chime');
      root.querySelector('#fb-name').value = ''; refreshAll();
      this.toast(`${nm} added to ${entry.name}.`, 'teal');
    });
    refreshAll();
  }
}

// Mix the cosmos UI methods into the App prototype (galaxy, sectors, systems, world cards, planet lab)
Object.assign(App.prototype, cosmosMethods);

const app = new App();
window.primordia = app;
app.init();
