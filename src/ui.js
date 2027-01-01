import * as THREE from 'three';
import { HeroRig } from './hero.js';
import {
  DEFAULT_HERO, HERO_PRESETS, SKIN_TONES, SWATCHES, HAIR_STYLES, FACIAL_HAIR, MASKS, EMBLEMS, PATTERNS, FINISHES,
  CAPES, MUTATIONS, WINGS, TAILS, HORNS, AURAS, ORIGINS, ALIGNMENTS, SUIT_THEMES, CLASS_TITLES,
  POWERS, POWER_BY_ID, POWER_CATS, POWER_STATS_META, FORMS, FORM_BY_ID, FORM_CATS, TIME_PRESETS, WORLD,
  CUSTOM_KINDS, CUSTOM_STYLES, CUSTOM_FOCUS, CUSTOM_MODS,
} from './data/index.js';
import { resolveSlot } from './powerkit.js';

const $ = (sel) => document.querySelector(sel);
const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (k === 'class') n.className = v;
    else if (k === 'html') n.innerHTML = v;
    else if (k === 'style') n.setAttribute('style', v);
    else if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2), v);
    else if (v !== false && v !== undefined && v !== null) n.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) { if (kid === null || kid === undefined || kid === false) continue; n.appendChild(typeof kid === 'string' || typeof kid === 'number' ? document.createTextNode(String(kid)) : kid); }
  return n;
};
const clone = (o) => JSON.parse(JSON.stringify(o));

const SAVE_KEY = 'twinmetro.save.v2';

export class UI {
  constructor(game) {
    this.game = game;
    this.draft = clone(DEFAULT_HERO);
    this.loadout = [];
    this.customPowers = [];
    this.customForms = [];
    this.tab = 'identity';
    this.powerCat = 'All';
    this.formCat = 'all';
    this.previewOpen = false;
    this.modal = null;
    this.currentForm = null;
    this.draftCustom = { kind: 'projectile', fx: 'energy', focus: 'offense', mods: [], name: '' };
    this.draftForm = { baseId: 'dragon', name: '', palette: ['#7c5cff', '#40e0ff', '#ffcf5a'], scaleMul: 1, speed: 1, power: 1 };
    this._load();
    this._build();
    this._buildHud();
    this._buildForge();
    this._initPreview();
    this._bindTouch();
  }

  // ── persistence ──
  _load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const d = JSON.parse(raw);
        if (d.config) this.draft = { ...DEFAULT_HERO, ...d.config };
        if (d.loadout) this.loadout = d.loadout;
        if (d.customForms) this.customForms = d.customForms;
      }
    } catch (e) { /* ignore */ }
    if (!this.loadout.length) {
      const p = HERO_PRESETS[0]; this.draft = { ...DEFAULT_HERO, ...clone(p.config) }; this.loadout = clone(p.loadout);
    }
  }
  save() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify({ config: this.draft, loadout: this.loadout, customForms: this.customForms })); } catch (e) { /* ignore */ }
  }

  // ═══════════════════════════════════════════════════════════════════════════
  //  DOM SKELETON
  // ═══════════════════════════════════════════════════════════════════════════
  _build() {
    const root = $('#app');
    this.hud = el('div', { id: 'hud', class: 'hidden' });
    this.forgeEl = el('div', { id: 'forge', class: 'hidden' });
    this.modalEl = el('div', { id: 'modal', class: 'hidden' });
    this.toasts = el('div', { id: 'toasts' });
    this.announceEl = el('div', { id: 'announce' });
    this.loadingEl = $('#loading');
    root.append(this.hud, this.forgeEl, this.modalEl, this.toasts, this.announceEl);
  }

  // ═══════════════════════════════════════════════════════════════════════════
  //  PREVIEW (forge 3D rig)
  // ═══════════════════════════════════════════════════════════════════════════
  _initPreview() {
    this.previewCanvas = $('#preview-canvas');
    if (!this.previewCanvas) { this.previewCanvas = el('canvas', { id: 'preview-canvas' }); $('#forge-preview').appendChild(this.previewCanvas); }
    const r = new THREE.WebGLRenderer({ canvas: this.previewCanvas, antialias: true, alpha: true });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5)); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.08;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.pRenderer = r;
    this.pScene = new THREE.Scene();
    this.pCamera = new THREE.PerspectiveCamera(34, 1, 0.1, 60); this.pCamera.position.set(0, 1.55, 5.3); this.pCamera.lookAt(0, 1.05, 0);
    const hemi = new THREE.HemisphereLight('#cfe2ff', '#3a2c44', 1.2); this.pScene.add(hemi);
    const key = new THREE.DirectionalLight('#fff1dc', 2.6); key.position.set(3.2, 5, 4); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.camera.left = -3; key.shadow.camera.right = 3; key.shadow.camera.top = 4; key.shadow.camera.bottom = -1; this.pScene.add(key);
    const rim = new THREE.DirectionalLight('#6fd8ff', 1.8); rim.position.set(-3.5, 2.6, -3.5); this.pScene.add(rim);
    const rim2 = new THREE.DirectionalLight('#ff8ad8', 1.0); rim2.position.set(-2.5, 1.2, 3); this.pScene.add(rim2);
    // platform
    const plat = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.75, 0.16, 48), new THREE.MeshStandardMaterial({ color: '#1a2030', roughness: 0.35, metalness: 0.75 }));
    plat.position.y = -0.08; plat.receiveShadow = true; this.pScene.add(plat);
    const ringM = new THREE.MeshBasicMaterial({ color: '#38d8ff', transparent: true, opacity: 0.85, toneMapped: false });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.025, 8, 72), ringM); ring.rotation.x = Math.PI / 2; ring.position.y = 0.01; this.pScene.add(ring);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.012, 6, 72), new THREE.MeshBasicMaterial({ color: '#e9b84a', transparent: true, opacity: 0.5, toneMapped: false })); ring2.rotation.x = Math.PI / 2; ring2.position.y = -0.1; this.pScene.add(ring2);
    this.pRing = ring; this.pRing2 = ring2;
    this.pRig = new HeroRig(this.draft); this.pScene.add(this.pRig.group);
    this.pClock = new THREE.Clock(); this.pTime = 0;
    const tick = () => {
      requestAnimationFrame(tick);
      if (!this.previewOpen) return;
      const dt = Math.min(0.05, this.pClock.getDelta()); this.pTime += dt;
      const w = this.previewCanvas.clientWidth, h = this.previewCanvas.clientHeight;
      if (w > 0 && h > 0 && (this.previewCanvas.width !== Math.floor(w * r.getPixelRatio()) || this.previewCanvas.height !== Math.floor(h * r.getPixelRatio()))) { r.setSize(w, h, false); this.pCamera.aspect = w / h; this.pCamera.updateProjectionMatrix(); }
      this.pRig.update(dt, this.pTime, { mode: 'title', speed: 0 });
      this.pRig.group.rotation.y = Math.sin(this.pTime * 0.55) * 0.55 + 0.15;
      this.pRing.rotation.z = this.pTime * 0.3; this.pRing2.rotation.z = -this.pTime * 0.2;
      const pulse = 0.55 + 0.2 * Math.sin(this.pTime * 2.4); ring.material.opacity = pulse; ring2.material.opacity = pulse * 0.6;
      r.render(this.pScene, this.pCamera);
    };
    requestAnimationFrame(tick);
  }
  _setPreviewOpen(v) { this.previewOpen = v; if (v) this.pClock.getDelta(); }

  // ═══════════════════════════════════════════════════════════════════════════
  //  FORGE (hero editor)
  // ═══════════════════════════════════════════════════════════════════════════
  _buildForge() {
    const f = this.forgeEl; f.innerHTML = '';
    const head = el('div', { class: 'forge-head' },
      el('div', { class: 'brand' }, el('span', { class: 'brand-mark' }, '◆'), el('div', {}, el('div', { class: 'brand-title' }, 'TWIN METRO'), el('div', { class: 'brand-sub' }, 'HERO FORGE // DALLAS · TULSA'))),
      el('div', { class: 'forge-head-actions' },
        el('button', { class: 'btn ghost', onclick: () => this.randomizeHero() }, '🎲 Randomize'),
        el('button', { class: 'btn primary', id: 'enter-city-btn', onclick: () => this.enterCity() }, '⚡ Enter the City')
      )
    );
    this.tabsEl = el('div', { class: 'forge-tabs' });
    const tabDefs = [['identity', 'Identity', '🪪'], ['body', 'Body', '🧍'], ['face', 'Face & Hair', '💇'], ['suit', 'Suit & Armor', '🦸'], ['extras', 'Mutations', '🧬'], ['powers', 'Powers', '⚡']];
    for (const [id, label, icon] of tabDefs) this.tabsEl.append(el('button', { class: 'tab', 'data-tab': id, onclick: () => { this.tab = id; this._renderForgeTab(); } }, el('span', { class: 'tab-ic' }, icon), el('span', {}, label)));
    const main = el('div', { class: 'forge-main' });
    this.previewWrap = el('div', { class: 'forge-preview', id: 'forge-preview' },
      this.previewCanvas,
      el('div', { class: 'preview-tag' }, el('span', { class: 'dot' }), 'LIVE HOLO-FORGE'),
      el('div', { class: 'preview-name' }, el('div', { class: 'pn-name' }, this.draft.name), el('div', { class: 'pn-alias' }, this.draft.alias), el('div', { class: 'pn-tags' }, el('span', { class: 'pill' }, this.draft.origin), el('span', { class: 'pill' }, this.draft.alignment))),
      el('div', { class: 'preview-stats', id: 'preview-stats' })
    );
    this.tabContent = el('div', { class: 'forge-content', id: 'forge-content' });
    main.append(this.previewWrap, this.tabContent);
    f.append(head, this.tabsEl, main);
    this._renderForgeTab();
    this._refreshPreviewInfo();
  }

  _refreshPreviewInfo() {
    const d = this.draft;
    const pn = this.previewWrap?.querySelector('.pn-name'); if (pn) pn.textContent = d.name || 'UNNAMED';
    const pa = this.previewWrap?.querySelector('.pn-alias'); if (pa) pa.textContent = d.alias || '';
    const tags = this.previewWrap?.querySelector('.pn-tags'); if (tags) { tags.innerHTML = ''; tags.append(el('span', { class: 'pill' }, d.origin), el('span', { class: 'pill' }, d.alignment)); }
    // stats
    const stats = [0, 0, 0, 0, 0]; let cls = 'Reality Breaker';
    const counts = {};
    for (const e of this.loadout) {
      const r = resolveSlot(e, {}); if (!r) continue;
      const def = r.def;
      const s = r.def.custom ? [4, 2, 2, 2, 2] : (POWER_BY_ID[e.powerId]?.stats || [2, 2, 2, 2, 2]);
      for (let i = 0; i < 5; i++) stats[i] += s[i] * (0.5 + 0.5 * r.stacks);
      if (!e.custom) counts[def.cat] = (counts[def.cat] || 0) + 1; else counts.Custom = (counts.Custom || 0) + 1;
    }
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    if (top) cls = CLASS_TITLES[top[0]] || 'Reality Breaker';
    const box = this.previewWrap?.querySelector('.preview-stats'); if (box) {
      box.innerHTML = '';
      box.append(el('div', { class: 'ps-class' }, el('span', {}, 'CLASS'), el('b', {}, cls)));
      POWER_STATS_META.forEach(([key, label, color], i) => {
        const val = Math.min(100, Math.round((stats[i] / 22) * 100));
        box.append(el('div', { class: 'ps-row' }, el('span', { class: 'ps-label' }, label), el('div', { class: 'ps-bar' }, el('i', { style: `width:${val}%;background:${color}` }))));
      });
    }
    const ring = this.pRing; if (ring) ring.material.color.set(d.auraColor || '#38d8ff');
  }

  _onDraftChange() {
    this.pRig.setConfig(this.draft);
    this._refreshPreviewInfo();
    this.save();
  }

  randomizeHero() {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const p = pick(HERO_PRESETS);
    const cfg = { ...clone(p.config) };
    const theme = pick(SUIT_THEMES);
    const r = Math.random;
    cfg.name = ['NOVA', 'VORTEX', 'TITAN', 'SPECTER', 'EMBER', 'ZEPHYR', 'QUASAR', 'ONYX', 'SOLSTICE', 'RIPTIDE', 'HALCYON', 'AURORA', 'WRAITH', 'MIRAGE', 'ATLAS'][Math.floor(r() * 15)] + ' ' + ['PRIME', 'X', 'ZERO', 'ONE', 'STRIKE', 'FANG', 'STAR', 'ROOK'][Math.floor(r() * 8)];
    cfg.alias = ['Sentinel of the Twin Metro', 'Guardian of the Trinity', 'The Neon Avenger', 'Voice of the Storm', 'Champion of Two Cities', 'Keeper of the Skyline'][Math.floor(r() * 6)];
    cfg.origin = pick(ORIGINS); cfg.alignment = pick(ALIGNMENTS);
    cfg.skinTone = pick(SKIN_TONES); cfg.height = +(1.62 + r() * 0.46).toFixed(2);
    for (const k of ['build', 'muscle', 'shoulders', 'chest', 'waist', 'arms', 'legs', 'muscleDef', 'jaw', 'brow']) cfg[k] = +(0.25 + r() * 0.65).toFixed(2);
    cfg.hair = pick(HAIR_STYLES)[0]; cfg.facialHair = pick(FACIAL_HAIR)[0]; cfg.mask = pick(MASKS)[0];
    cfg.hairColor = pick(['#1c1512', '#3b2a1d', '#c9a24a', '#e9e4da', '#b33a2a', '#38c96a', '#7a4dff', '#38d7ff']);
    cfg.eyeColor = pick(['#42e6ff', '#ffcf4a', '#ff4f6d', '#7cff6b', '#b07cff', '#ffffff']); cfg.eyeGlow = +(0.3 + r() * 1.0).toFixed(2);
    cfg.suitPattern = pick(PATTERNS)[0]; cfg.finish = pick(FINISHES)[0];
    cfg.primary = r() < 0.5 ? theme.primary : pick(SWATCHES); cfg.secondary = r() < 0.5 ? theme.secondary : pick(SWATCHES);
    cfg.accent = r() < 0.5 ? theme.accent : pick(SWATCHES); cfg.trim = r() < 0.5 ? theme.trim : pick(SWATCHES);
    cfg.emblem = pick(EMBLEMS.slice(1))[0]; cfg.emblemColor = pick(SWATCHES); cfg.emblemGlow = +(0.4 + r() * 0.8).toFixed(2);
    cfg.cape = pick(CAPES)[0]; cfg.capeColor = pick(SWATCHES); cfg.capeTrim = pick(SWATCHES);
    for (const k of ['pauldrons', 'gauntlets', 'chestArmor', 'belt', 'kneePads', 'collar']) cfg[k] = r() < 0.65;
    cfg.wings = pick(WINGS)[0]; cfg.tail = pick(TAILS)[0]; cfg.horns = pick(HORNS)[0]; cfg.extraArms = Math.floor(r() * 3) * 2; cfg.antenna = r() < 0.3; cfg.halo = r() < 0.3;
    cfg.mutation = pick(MUTATIONS)[0]; cfg.aura = pick(AURAS)[0]; cfg.auraColor = pick(SWATCHES); cfg.auraIntensity = +(0.3 + r() * 0.6).toFixed(2);
    this.draft = cfg;
    // random loadout 4-6 powers
    const chosen = []; const pool = [...POWERS]; const n = 5;
    for (let i = 0; i < n; i++) { const idx = Math.floor(r() * pool.length); const p2 = pool.splice(idx, 1)[0]; chosen.push({ powerId: p2.id, stacks: 1 + Math.floor(r() * 3), potency: 4 + Math.floor(r() * 5) }); }
    this.loadout = chosen;
    this._onDraftChange(); this._renderForgeTab();
    this._toast('Hero rerolled from the multiverse', '🎲');
  }

  enterCity() {
    if (!this.loadout.length) { this._toast('Equip at least one power in the Powers tab!', '⚠️'); this.tab = 'powers'; this._renderForgeTab(); return; }
    this.save();
    this.closeForge(true);
  }

  openForge() {
    this.forgeEl.classList.remove('hidden'); this.hud.classList.add('hidden');
    this._setPreviewOpen(true); this.game.setActive(false);
    this._onDraftChange(); this._renderForgeTab();
    requestAnimationFrame(() => { this.pRenderer.setSize(this.previewCanvas.clientWidth || 400, this.previewCanvas.clientHeight || 500, false); });
  }
  closeForge(enter = false) {
    this.forgeEl.classList.add('hidden'); this._setPreviewOpen(false);
    if (enter) {
      this.game.applyHero(clone(this.draft), clone(this.loadout));
      this.hud.classList.remove('hidden');
      this.game.setActive(true);
      this._announce(`${this.draft.name} ENTERS THE TWIN METRO`, this.draft.alias || '');
    }
  }

  _renderForgeTab() {
    for (const b of this.tabsEl.querySelectorAll('.tab')) b.classList.toggle('active', b.dataset.tab === this.tab);
    const c = this.tabContent; c.innerHTML = ''; c.scrollTop = 0;
    const set = (key, val, rebuildLabel) => { this.draft[key] = val; this._onDraftChange(); if (rebuildLabel) c.querySelector(`[data-label="${key}"]`)?.replaceChildren(document.createTextNode(rebuildLabel(val))); };
    const section = (title, sub, ...kids) => el('div', { class: 'fsec' }, el('div', { class: 'fsec-head' }, el('h3', {}, title), sub ? el('span', {}, sub) : null), el('div', { class: 'fsec-body' }, ...kids));
    const swatches = (key, colors = SWATCHES) => el('div', { class: 'swatches' }, colors.map(col => el('button', { class: 'swatch' + (this.draft[key] === col ? ' active' : ''), style: `background:${col}`, title: col, onclick: (ev) => { set(key, col); for (const s of ev.currentTarget.parentElement.children) s.classList.remove('active'); ev.currentTarget.classList.add('active'); } })));
    const chips = (key, list, rebuild = true) => el('div', { class: 'chips' }, list.map(([id, label]) => el('button', { class: 'chip' + (this.draft[key] === id ? ' active' : ''), onclick: (ev) => { set(key, id); for (const s of ev.currentTarget.parentElement.children) s.classList.remove('active'); ev.currentTarget.classList.add('active'); } }, label)));
    const slider = (key, label, min, max, step = 0.01, fmt = v => Math.round(v * 100) + '%') => {
      const valEl = el('span', { class: 'sl-val', 'data-label': key }, fmt(this.draft[key]));
      const inp = el('input', { type: 'range', min, max, step, value: this.draft[key], oninput: (ev) => { this.draft[key] = parseFloat(ev.target.value); valEl.textContent = fmt(this.draft[key]); this._onDraftChange(); } });
      return el('label', { class: 'slider-row' }, el('span', { class: 'sl-name' }, label), inp, valEl);
    };
    const toggle = (key, label, icon) => {
      const on = !!this.draft[key];
      return el('button', { class: 'toggle' + (on ? ' on' : ''), onclick: (ev) => { set(key, !this.draft[key]); ev.currentTarget.classList.toggle('on'); } }, el('span', { class: 'tog-ic' }, icon || '✦'), el('span', {}, label));
    };
    const textInput = (key, label, placeholder) => el('label', { class: 'text-row' }, el('span', {}, label), el('input', { type: 'text', value: this.draft[key] || '', maxlength: 26, placeholder, oninput: (ev) => { this.draft[key] = ev.target.value; this._refreshPreviewInfo(); this.save(); } }));

    if (this.tab === 'identity') {
      c.append(
        section('Codename', 'What the city screams when you arrive', textInput('name', 'Hero Name', 'APEX'), textInput('alias', 'Epithet / Alias', 'The Lone Star Sentinel')),
        section('Origin', 'Where your powers come from', el('div', { class: 'chips wrap' }, ORIGINS.map(o => el('button', { class: 'chip' + (this.draft.origin === o ? ' active' : ''), onclick: (ev) => { set('origin', o); for (const s of ev.currentTarget.parentElement.children) s.classList.remove('active'); ev.currentTarget.classList.add('active'); } }, o)))),
        section('Alignment', 'Your code', el('div', { class: 'chips wrap' }, ALIGNMENTS.map(o => el('button', { class: 'chip' + (this.draft.alignment === o ? ' active' : ''), onclick: (ev) => { set('alignment', o); for (const s of ev.currentTarget.parentElement.children) s.classList.remove('active'); ev.currentTarget.classList.add('active'); } }, o)))),
        section('Legendary Templates', 'Load a fully-built hero as a starting point', el('div', { class: 'preset-grid' }, HERO_PRESETS.map((p, i) => el('button', { class: 'preset-card', onclick: () => { this.draft = { ...DEFAULT_HERO, ...clone(p.config) }; this.loadout = clone(p.loadout); this._onDraftChange(); this._renderForgeTab(); this._toast(`${p.name} template loaded`, '🦸'); } },
          el('div', { class: 'preset-avatar', style: `background:linear-gradient(135deg, ${p.config.primary}, ${p.config.accent || p.config.secondary})` }, p.config.name.slice(0, 1)),
          el('div', {}, el('b', {}, p.name), el('span', {}, p.config.alias))
        )))),
      );
    } else if (this.tab === 'body') {
      c.append(
        section('Physique', 'Body sliders reshape the live model',
          slider('height', 'Height', 1.55, 2.15, 0.01, v => `${v.toFixed(2)} m`),
          slider('build', 'Frame', 0.2, 0.95), slider('muscle', 'Muscle Mass', 0.15, 0.95), slider('shoulders', 'Shoulders', 0.2, 0.95),
          slider('chest', 'Chest', 0.2, 0.95), slider('waist', 'Waist', 0.15, 0.7), slider('arms', 'Arm Size', 0.2, 0.95), slider('legs', 'Leg Size', 0.2, 0.95),
          slider('muscleDef', 'Definition', 0.1, 0.95),
        ),
        section('Skin', 'Tones from across the galaxy', swatches('skinTone', SKIN_TONES.map(s => s))),
        section('Quick Silhouettes', 'Preset builds', el('div', { class: 'chips wrap' }, [['Tank', 0.8, 0.95, 0.9], ['Athlete', 0.6, 0.72, 0.66], ['Agile', 0.42, 0.55, 0.48], ['Colossal', 0.95, 0.9, 0.86]].map(([n, b, m, s]) => el('button', { class: 'chip', onclick: () => { Object.assign(this.draft, { build: b, muscle: m, shoulders: s, chest: s, arms: m, legs: m - 0.05, waist: 0.32 + (s - 0.5) * 0.2 }); this._onDraftChange(); this._renderForgeTab(); } }, n)))),
      );
    } else if (this.tab === 'face') {
      c.append(
        section('Hairstyle', 'Crown of the hero', chips('hair', HAIR_STYLES), el('div', { class: 'sub-label' }, 'Hair Colour'), swatches('hairColor'), el('div', { class: 'sub-label' }, 'Facial Hair'), chips('facialHair', FACIAL_HAIR)),
        section('Eyes', 'Windows to the soul — literally', el('div', { class: 'sub-label' }, 'Eye Colour'), swatches('eyeColor'), slider('eyeGlow', 'Eye Glow', 0, 1.5, 0.05, v => Math.round(v * 100) + '%')),
        section('Face Structure', 'Jaw and brow', slider('jaw', 'Jawline', 0.1, 0.95), slider('brow', 'Brow Ridge', 0.1, 0.95), slider('headScale', 'Head Size', 0.85, 1.2, 0.01, v => v.toFixed(2) + 'x')),
        section('Mask', 'Hide your identity — or don\'t', chips('mask', MASKS), el('div', { class: 'sub-label' }, 'Mask Colour'), swatches('maskColor')),
      );
    } else if (this.tab === 'suit') {
      c.append(
        section('Suit Themes', 'One-tap coordinated palettes', el('div', { class: 'theme-grid' }, SUIT_THEMES.map(t => el('button', { class: 'theme-btn', onclick: () => { Object.assign(this.draft, { primary: t.primary, secondary: t.secondary, accent: t.accent, trim: t.trim, capeColor: t.cape, emblemColor: t.emblem }); this._onDraftChange(); this._renderForgeTab(); } },
          el('span', { class: 'theme-dots' }, el('i', { style: `background:${t.primary}` }), el('i', { style: `background:${t.secondary}` }), el('i', { style: `background:${t.accent}` }), el('i', { style: `background:${t.cape}` })), el('span', {}, t.name))))),
        section('Colours', 'Primary, secondary, accent and trim', el('div', { class: 'sub-label' }, 'Primary'), swatches('primary'), el('div', { class: 'sub-label' }, 'Secondary'), swatches('secondary'), el('div', { class: 'sub-label' }, 'Accent'), swatches('accent'), el('div', { class: 'sub-label' }, 'Trim'), swatches('trim')),
        section('Material', 'Weave and finish', el('div', { class: 'sub-label' }, 'Pattern'), chips('suitPattern', PATTERNS), el('div', { class: 'sub-label' }, 'Finish'), chips('finish', FINISHES)),
        section('Emblem', 'Your crest', chips('emblem', EMBLEMS), el('div', { class: 'sub-label' }, 'Emblem Colour'), swatches('emblemColor'), slider('emblemGlow', 'Emblem Glow', 0, 1.5, 0.05, v => Math.round(v * 100) + '%')),
        section('Cape', 'For drama and dramatic entrances', chips('cape', CAPES), el('div', { class: 'sub-label' }, 'Cape Colour'), swatches('capeColor'), el('div', { class: 'sub-label' }, 'Cape Trim'), swatches('capeTrim')),
        section('Armor Plating', 'Toggle every piece', el('div', { class: 'toggle-grid' }, toggle('pauldrons', 'Pauldrons', '🛡️'), toggle('gauntlets', 'Gauntlets', '🥊'), toggle('chestArmor', 'Chest Plate', '🦺'), toggle('belt', 'Utility Belt', '🧰'), toggle('kneePads', 'Knee Pads', '🦿'), toggle('collar', 'Collar', '👔'))),
      );
    } else if (this.tab === 'extras') {
      c.append(
        section('Wings', 'Take to the skies in style', chips('wings', WINGS)),
        section('Tail', 'Swish with purpose', chips('tail', TAILS)),
        section('Horns & Crown', '', chips('horns', HORNS)),
        section('Extra Limbs & Features', 'Push the human template', slider('extraArms', 'Extra Arms', 0, 6, 1, v => `${Math.round(v / 2) * 2} arms`), el('div', { class: 'toggle-grid' }, toggle('antenna', 'Antennae', '📡'), toggle('halo', 'Halo', '😇'))),
        section('Mutation', 'What your cells decided to become', chips('mutation', MUTATIONS)),
        section('Aura', 'The glow that follows you', chips('aura', AURAS), el('div', { class: 'sub-label' }, 'Aura Colour'), swatches('auraColor'), slider('auraIntensity', 'Aura Intensity', 0, 1.4, 0.05, v => Math.round(v * 100) + '%')),
      );
    } else if (this.tab === 'powers') {
      this._renderPowersTab(c, section);
    }
  }

  _renderPowersTab(c, section) {
    // ── loadout ──
    const slotsWrap = el('div', { class: 'loadout-grid' });
    for (let i = 0; i < 8; i++) {
      const e = this.loadout[i];
      if (!e) { slotsWrap.append(el('div', { class: 'slot-empty' }, el('span', {}, `SLOT ${i + 1}`), el('small', {}, 'empty'))); continue; }
      const r = resolveSlot(e, {});
      const card = el('div', { class: 'slot-card', 'data-fx': r?.fx || 'energy' },
        el('div', { class: 'slot-top' }, el('span', { class: 'slot-ic' }, r?.def.icon || '✨'), el('div', { class: 'slot-name' }, r?.def.name || '???', el('small', {}, `${r?.def.cat || ''} · ${r?.kind || ''}`))),
        el('div', { class: 'slot-stats' },
          el('div', { class: 'stepper' }, el('span', {}, 'STACKS'), el('button', { onclick: () => { e.stacks = Math.max(1, (e.stacks || 1) - 1); this._afterLoadoutChange(); } }, '−'), el('b', {}, String(e.stacks || 1)), el('button', { onclick: () => { e.stacks = Math.min(5, (e.stacks || 1) + 1); this._afterLoadoutChange(); } }, '+')),
          el('div', { class: 'stepper' }, el('span', {}, 'POTENCY'), el('button', { onclick: () => { e.potency = Math.max(1, (e.potency || 5) - 1); this._afterLoadoutChange(); } }, '−'), el('b', {}, String(e.potency || 5)), el('button', { onclick: () => { e.potency = Math.min(10, (e.potency || 5) + 1); this._afterLoadoutChange(); } }, '+'))
        ),
        el('div', { class: 'slot-desc' }, r?.def.desc || ''),
        el('div', { class: 'slot-foot' }, el('span', {}, `⚡${r?.cost || 0} · ⏱${(r?.cd || 1).toFixed(1)}s`), el('button', { class: 'mini-x', onclick: () => { this.loadout.splice(i, 1); this._afterLoadoutChange(); } }, '✕'))
      );
      slotsWrap.append(card);
    }
    c.append(section(`Power Loadout (${this.loadout.length}/8)`, 'Stack powers and crank potency — every point changes the numbers', slotsWrap));

    // ── library ──
    const lib = el('div', { class: 'power-lib' });
    const catRow = el('div', { class: 'chips wrap' }, POWER_CATS.map(cat => el('button', { class: 'chip' + (this.powerCat === cat ? ' active' : ''), onclick: () => { this.powerCat = cat; this._renderForgeTab(); } }, cat)));
    const list = POWERS.filter(p => this.powerCat === 'All' || p.cat === this.powerCat);
    const grid = el('div', { class: 'power-grid' });
    for (const p of list) {
      const owned = this.loadout.some(e => e.powerId === p.id);
      grid.append(el('button', { class: 'power-card' + (owned ? ' owned' : ''), title: p.desc, onclick: () => this._equipPower({ powerId: p.id, stacks: 1, potency: 5 }) },
        el('span', { class: 'pc-ic' }, p.icon), el('span', { class: 'pc-name' }, p.name), el('span', { class: 'pc-cat' }, `${p.cat} · ${p.kind}`), owned ? el('span', { class: 'pc-owned' }, 'EQUIPPED') : null));
    }
    lib.append(el('div', { class: 'sub-label' }, 'Power Library — click to equip'), catRow, grid);
    c.append(section('Library', `${POWERS.length} discoverable powers across 8 categories`, lib));

    // ── custom power forge ──
    const dc = this.draftCustom;
    const customWrap = el('div', { class: 'custom-forge' });
    customWrap.append(
      el('div', { class: 'sub-label' }, '1 · Effect Type'),
      el('div', { class: 'chips wrap' }, CUSTOM_KINDS.map(k => el('button', { class: 'chip' + (dc.kind === k.id ? ' active' : ''), title: k.desc, onclick: () => { dc.kind = k.id; this._renderForgeTab(); } }, `${k.icon} ${k.name}`))),
      el('div', { class: 'sub-label' }, '2 · Visual Style / Element'),
      el('div', { class: 'chips wrap' }, CUSTOM_STYLES.map(([id, name, icon]) => el('button', { class: 'chip' + (dc.fx === id ? ' active' : ''), onclick: () => { dc.fx = id; this._renderForgeTab(); } }, `${icon} ${name}`))),
      el('div', { class: 'sub-label' }, '3 · Focus'),
      el('div', { class: 'chips wrap' }, CUSTOM_FOCUS.map(f => el('button', { class: 'chip' + (dc.focus === f.id ? ' active' : ''), title: f.name, onclick: () => { dc.focus = f.id; this._renderForgeTab(); } }, `${f.icon} ${f.name}`))),
      el('div', { class: 'sub-label' }, '4 · Stack Modifiers (pick any)'),
      el('div', { class: 'chips wrap' }, CUSTOM_MODS.map(m => el('button', { class: 'chip' + (dc.mods.includes(m.id) ? ' active' : ''), title: m.desc, onclick: () => { dc.mods.includes(m.id) ? dc.mods.splice(dc.mods.indexOf(m.id), 1) : dc.mods.push(m.id); this._renderForgeTab(); } }, `${m.icon} ${m.name}`))),
      el('div', { class: 'custom-row' }, el('input', { type: 'text', placeholder: 'Name your creation (optional)', value: dc.name || '', maxlength: 28, oninput: (ev) => { dc.name = ev.target.value; } }), el('button', { class: 'btn primary', onclick: () => {
        const entry = { custom: { ...dc, mods: [...dc.mods], id: undefined }, stacks: 1, potency: 5 };
        if (this.loadout.length >= 8) { this._toast('All 8 slots are full — remove a power first', '⚠️'); return; }
        this.loadout.push(entry); dc.name = ''; this._afterLoadoutChange();
        this._toast('Custom power forged and equipped', '⚗️');
      } }, '⚗️ Forge & Equip')),
    );
    c.append(section('Custom Power Forge', '12 effect types × 14 elements × 5 focuses × 12 stackable modifiers', customWrap));
  }

  _equipPower(entry, quiet = false) {
    if (this.loadout.length >= 8) { if (!quiet) this._toast('All 8 slots are full — remove a power first', '⚠️'); return false; }
    this.loadout.push(entry); this._afterLoadoutChange(); return true;
  }
  _afterLoadoutChange() { this.save(); this._refreshPreviewInfo(); if (this.tab === 'powers' && !this.forgeEl.classList.contains('hidden')) this._renderForgeTab(); }

  // ═══════════════════════════════════════════════════════════════════════════
  //  HUD
  // ═══════════════════════════════════════════════════════════════════════════
  _buildHud() {
    const h = this.hud; h.innerHTML = '';
    // top-left
    this.districtEl = el('div', { class: 'district' }, el('span', { class: 'dist-dot' }), el('div', {}, el('b', {}, 'Twin Metro Plaza'), el('small', {}, 'DALLAS · TULSA')));
    this.timeEl = el('div', { class: 'time-chip' }, '🌇 Golden Hour');
    this.scoreEl = el('div', { class: 'score-chip' }, el('span', { id: 'score-v' }, '0'), el('small', {}, 'SCORE · LV 1'));
    const tl = el('div', { class: 'hud-tl' }, el('div', { class: 'dist-row' }, this.districtEl, this.timeEl), this.scoreEl);
    // top-right buttons
    const tr = el('div', { class: 'hud-tr' },
      el('button', { class: 'hud-btn', id: 'btn-forge', onclick: () => this.openForge() }, el('span', {}, '🦸'), el('small', {}, 'Forge')),
      el('button', { class: 'hud-btn accent', id: 'btn-forms', onclick: () => this.openForms() }, el('span', {}, '🧬'), el('small', {}, 'Shapeshift')),
      el('button', { class: 'hud-btn', id: 'btn-world', onclick: () => this.openWorld() }, el('span', {}, '🌆'), el('small', {}, 'World')),
      el('button', { class: 'hud-btn', id: 'btn-help', onclick: () => this.openWorld() }, el('span', {}, '❔'), el('small', {}, 'Help')),
    );
    this.minimap = el('canvas', { id: 'minimap', width: 168, height: 168 });
    const trWrap = el('div', { class: 'hud-tr-wrap' }, tr, el('div', { class: 'minimap-wrap' }, this.minimap));
    // bottom-left vitals
    this.hpFill = el('i', { class: 'bar-fill hp' }); this.hpText = el('span', { class: 'bar-text' }, '100 / 100');
    this.enFill = el('i', { class: 'bar-fill en' }); this.enText = el('span', { class: 'bar-text' }, '100');
    this.shieldFill = el('i', { class: 'bar-fill sh' });
    this.formChip = el('div', { class: 'form-chip' }, el('span', { class: 'fc-ic' }, '🦸'), el('div', {}, el('b', {}, 'TRUE FORM'), el('small', {}, 'Hero · 1.0× scale')));
    this.vitals = el('div', { class: 'hud-bl' },
      el('div', { class: 'vitals' },
        el('div', { class: 'bar hp' }, this.hpFill, el('span', { class: 'bar-label' }, 'HP'), this.hpText),
        el('div', { class: 'bar en' }, this.enFill, el('span', { class: 'bar-label' }, 'ENERGY'), this.enText),
        el('div', { class: 'bar sh' }, this.shieldFill)
      ), this.formChip);
    // bottom-center hotbar
    this.hotbar = el('div', { class: 'hotbar' });
    // cast button & actions
    this.castBtn = el('button', { class: 'cast-btn', onclick: () => this.game.castPower(this.game.selected) }, el('span', { class: 'cast-ring' }), el('b', {}, 'CAST'), el('small', {}, 'Q / Click'));
    this.flyBtn = el('button', { class: 'round-btn', onclick: () => { const g = this.game; if (g.canFly) { g.flying = !g.flying; if (g.flying) { g.onGround = false; g.vel.y = Math.max(g.vel.y, 3); } } else this._toast('Equip the Flight power or use a flying form', '🕊️'); } }, el('span', {}, '🕊️'), el('small', {}, 'Fly'));
    this.formBtn = el('button', { class: 'round-btn accent', onclick: () => this.openForms() }, el('span', {}, '🧬'), el('small', {}, 'Shift'));
    this.jumpBtn = el('button', { class: 'round-btn jump', onpointerdown: (e) => { e.preventDefault(); this.game.setTouch({ jump: true }); }, onpointerup: (e) => { e.preventDefault(); this.game.setTouch({ jump: false }); }, onpointerleave: () => this.game.setTouch({ jump: false }) }, el('span', {}, '⬆️'), el('small', {}, 'Jump'));
    this.downBtn = el('button', { class: 'round-btn', onpointerdown: (e) => { e.preventDefault(); this.game.setTouch({ down: true }); }, onpointerup: (e) => { e.preventDefault(); this.game.setTouch({ down: false }); }, onpointerleave: () => this.game.setTouch({ down: false }) }, el('span', {}, '⬇️'), el('small', {}, 'Sink'));
    const br = el('div', { class: 'hud-br' }, this.castBtn, el('div', { class: 'round-row' }, this.flyBtn, this.jumpBtn, this.downBtn, this.formBtn));
    // joystick
    this.stickBase = el('div', { class: 'stick-base' }, el('div', { class: 'stick-knob' }));
    this.stickWrap = el('div', { class: 'stick-wrap', id: 'stick' }, this.stickBase, el('small', {}, 'MOVE'));
    // crosshair
    this.crosshair = el('div', { class: 'crosshair' }, el('span'), el('i'), el('i'), el('i'), el('i'));
    // center msgs
    this.bannerEl = el('div', { class: 'banner' });
    h.append(tl, trWrap, this.crosshair, this.vitals, this.hotbar, br, this.stickWrap, this.bannerEl);
    this._lastHudSnap = null;
    this._renderHotbar(null);
  }

  _renderHotbar(snap) {
    if (!this.hotbar) return;
    const loadout = this.loadout;
    // only rebuild when change signature differs
    const sig = loadout.map(e => e.powerId || JSON.stringify(e.custom)).join('|') + '#' + (snap?.slot ?? 0);
    if (this._hotSig === sig) { this._updateHotbarCooldowns(snap); return; }
    this._hotSig = sig; this.hotbar.innerHTML = '';
    loadout.forEach((e, i) => {
      const r = resolveSlot(e, {});
      const btn = el('button', { class: 'hot-slot' + (i === (snap?.slot ?? 0) ? ' selected' : ''), 'data-fx': r?.fx || 'energy', onclick: () => { this.game.selectSlot(i); this.game.castPower(i); this._hotSig = null; } },
        el('span', { class: 'hot-key' }, String(i + 1)),
        el('span', { class: 'hot-ic' }, r?.def.icon || '✨'),
        el('span', { class: 'hot-name' }, r?.def.name || '?'),
        el('span', { class: 'hot-cd' }),
        el('span', { class: 'hot-cost' }, `⚡${r?.cost || 0}`)
      );
      this.hotbar.append(btn);
    });
    this._updateHotbarCooldowns(snap);
  }
  _updateHotbarCooldowns(snap) {
    if (!snap) return;
    const children = this.hotbar.children;
    for (let i = 0; i < children.length; i++) {
      const btn = children[i]; const cd = snap.cooldowns[i] || 0; const max = snap.loadout[i]?.cd || 1;
      const k = Math.max(0, Math.min(1, cd / max));
      const cdEl = btn.querySelector('.hot-cd');
      if (cdEl) { cdEl.style.height = (k * 100) + '%'; }
      btn.classList.toggle('cooling', cd > 0.01);
      btn.classList.toggle('selected', i === snap.slot);
      btn.classList.toggle('noenergy', snap.energy < (snap.loadout[i]?.cost || 0));
    }
  }

  updateHud(snap) {
    this._lastHudSnap = snap;
    if (!snap) return;
    this.hpFill.style.width = `${Math.max(0, (snap.hp / snap.maxHp) * 100)}%`;
    this.hpText.textContent = `${snap.hp} / ${snap.maxHp}`;
    this.enFill.style.width = `${Math.max(0, (snap.energy / snap.maxEnergy) * 100)}%`;
    this.enText.textContent = `${snap.energy}`;
    const sh = Math.min(1, snap.shield / 100); this.shieldFill.style.width = `${sh * 100}%`; this.shieldFill.parentElement.style.opacity = snap.shield > 0 ? 1 : 0.25;
    // form chip
    const f = snap.form;
    const fc = this.formChip;
    if (f) { fc.querySelector('.fc-ic').textContent = f.icon; fc.querySelector('b').textContent = f.name.toUpperCase(); fc.querySelector('small').textContent = `${(f.scale).toFixed(2)}× scale${f.disguiseMax > 0 ? ` · 🎭 disguise ${Math.ceil(f.disguise)}s` : ''}`; fc.classList.add('active'); }
    else { fc.querySelector('.fc-ic').textContent = '🦸'; fc.querySelector('b').textContent = 'TRUE FORM'; fc.querySelector('small').textContent = `${this.draft.name} · hero`; fc.classList.remove('active'); }
    // district/time/score
    if (snap.district !== this._lastDistrict) { this._lastDistrict = snap.district; const b = this.districtEl.querySelector('b'); if (b) b.textContent = snap.district; }
    const tcfg = TIME_PRESETS.find(t => t.id === snap.time); const tt = `${tcfg?.icon || '🌇'} ${tcfg?.name || 'Golden Hour'}`;
    if (this.timeEl.textContent !== tt) this.timeEl.textContent = tt;
    const sv = document.querySelector('#score-v'); if (sv) sv.textContent = String(snap.score);
    const sc = this.scoreEl?.querySelector('small'); if (sc) sc.textContent = `SCORE · LV ${snap.level} · ☠ ${snap.defeated}`;
    this._renderHotbar(snap);
    this.castBtn.classList.toggle('cooling', (snap.cooldowns[snap.slot] || 0) > 0.01);
    this.flyBtn.classList.toggle('on', snap.flying);
    this._drawMinimap(snap);
  }

  _drawMinimap(snap) {
    const c = this.minimap; if (!c) return;
    const ctx = c.getContext('2d'); const S = c.width; const W = WORLD.half * 2;
    const X = (x) => ((x + WORLD.half) / W) * S, Z = (z) => ((z + WORLD.half) / W) * S;
    ctx.clearRect(0, 0, S, S);
    ctx.fillStyle = 'rgba(8,12,24,0.82)'; ctx.fillRect(0, 0, S, S);
    // river
    ctx.strokeStyle = 'rgba(70,150,235,0.85)'; ctx.lineWidth = (WORLD.riverHalf * 2 / W) * S; ctx.beginPath();
    for (let z = -WORLD.half; z <= WORLD.half; z += 12) { const x = WORLD.riverX(z); z === -WORLD.half ? ctx.moveTo(X(x), Z(z)) : ctx.lineTo(X(x), Z(z)); } ctx.stroke();
    // roads
    ctx.strokeStyle = 'rgba(120,140,170,0.35)'; ctx.lineWidth = 1.2;
    for (const r of WORLD.roadCoords) { ctx.beginPath(); ctx.moveTo(X(r), 0); ctx.lineTo(X(r), S); ctx.moveTo(0, Z(r)); ctx.lineTo(S, Z(r)); ctx.stroke(); }
    // landmarks
    ctx.fillStyle = 'rgba(255,210,90,0.9)';
    for (const [x, z] of [[-105, -63], [-63, -105], [105, -63], [189, 63], [-147, 189]]) { ctx.beginPath(); ctx.arc(X(x), Z(z), 3, 0, Math.PI * 2); ctx.fill(); }
    // enemies
    const g = this.game;
    ctx.fillStyle = '#ff4a5a';
    for (const e of g.enemies) { if (e.dead) continue; ctx.beginPath(); ctx.arc(X(e.pos.x), Z(e.pos.z), 2.4, 0, Math.PI * 2); ctx.fill(); }
    // player
    const px = X(g.pos.x), pz = Z(g.pos.z);
    ctx.save(); ctx.translate(px, pz); ctx.rotate(g.yaw + Math.PI);
    ctx.fillStyle = '#3ee8ff'; ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(4.5, 5); ctx.lineTo(0, 2.5); ctx.lineTo(-4.5, 5); ctx.closePath(); ctx.fill();
    ctx.restore();
    // view cone
    ctx.strokeStyle = 'rgba(62,232,255,0.4)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(px, pz); ctx.lineTo(px + Math.sin(g.camYaw) * 14, pz + Math.cos(g.camYaw) * 14); ctx.stroke();
    void snap;
  }

  // touch joystick
  _bindTouch() {
    const wrap = this.stickWrap, base = this.stickBase, knob = base.firstElementChild;
    let active = false, cx = 0, cy = 0, R = 46;
    const start = (e) => { active = true; const r = base.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2; R = r.width * 0.42; move(e); e.preventDefault(); };
    const move = (e) => {
      if (!active) return; const p = e.touches ? e.touches[0] : e; let dx = p.clientX - cx, dy = p.clientY - cy;
      const d = Math.hypot(dx, dy); if (d > R) { dx = dx / d * R; dy = dy / d * R; }
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      this.game.setTouch({ x: dx / R, y: -dy / R });
      e.preventDefault();
    };
    const end = () => { active = false; knob.style.transform = 'translate(0,0)'; this.game.setTouch({ x: 0, y: 0 }); };
    wrap.addEventListener('pointerdown', start); wrap.addEventListener('pointermove', move); wrap.addEventListener('pointerup', end); wrap.addEventListener('pointercancel', end); wrap.addEventListener('pointerleave', (e) => { if (active && !e.buttons) end(); });
  }

  // ═══════════════════════════════════════════════════════════════════════════
  //  MODALS (shapeshift + world)
  // ═══════════════════════════════════════════════════════════════════════════
  _openModal(node) {
    this.modalEl.innerHTML = ''; this.modalEl.append(node); this.modalEl.classList.remove('hidden');
    this.game.setActive(false); this.modal = node;
  }
  closeModal() {
    this.modalEl.classList.add('hidden'); this.modalEl.innerHTML = ''; this.modal = null;
    if (this.forgeEl.classList.contains('hidden') && this.previewOpen === false) { this.game.setActive(true); }
  }

  openForms() {
    const panel = el('div', { class: 'modal-panel forms-panel' });
    const head = el('div', { class: 'modal-head' },
      el('div', {}, el('h2', {}, '🧬 SHAPESHIFT MATRIX'), el('span', { class: 'modal-sub' }, `Current: ${this.currentForm ? this.currentForm.name : 'True Form'} — bend reality into ${FORMS.length + this.customForms.length} forms and counting`)),
      el('div', { class: 'modal-head-actions' }, el('button', { class: 'btn danger', onclick: () => { this.game.setForm(null); this.closeModal(); this._toast('Returned to true form', '🦸'); } }, '↩ True Form'), el('button', { class: 'btn ghost', onclick: () => this.closeModal() }, '✕ Close')));
    const body = el('div', { class: 'modal-body' });
    const cats = el('div', { class: 'chips wrap' }, FORM_CATS.map(([id, label]) => el('button', { class: 'chip' + (this.formCat === id ? ' active' : ''), onclick: () => { this.formCat = id; this.openForms(); } }, label)));
    const grid = el('div', { class: 'form-grid' });
    let list = id => id === 'custom' ? this.customForms : FORMS.filter(f => id === 'all' || f.cat === id);
    for (const f of list(this.formCat)) {
      const isActive = this.currentForm && this.currentForm.id === f.id;
      grid.append(el('button', { class: 'form-card' + (isActive ? ' active' : ''), onclick: () => { if (f.__custom) this.game.setFormCustom(f); else this.game.setForm(f.id); this.currentForm = f; this.closeModal(); this._toast(`Shapeshifted: ${f.name}`, f.icon); }, oncontextmenu: (ev) => { ev.preventDefault(); if (f.__custom) { this.customForms = this.customForms.filter(x => x.id !== f.id); this.save(); this.openForms(); } } },
        el('div', { class: 'fc-top' }, el('span', { class: 'fc-ic' }, f.icon), el('span', { class: 'fc-scale' }, `${(f.scale).toFixed(f.scale < 0.2 ? 2 : 1)}×`)),
        el('b', { class: 'fc-name' }, f.name),
        el('span', { class: 'fc-cat' }, `${(FORM_CATS.find(c => c[0] === f.cat) || [])[1] || 'Custom'}${f.flight ? ' · ✈ flies' : ''}${f.disguise ? ' · 🎭 disguise' : ''}`),
        el('p', {}, f.desc || ''),
        el('div', { class: 'fc-stats' }, el('span', {}, `⚡ ${f.power}×`), el('span', {}, `🏃 ${f.speed}×`), el('span', {}, `🛡 ${f.armor}×`)),
        f.__custom ? el('span', { class: 'fc-del' }, 'right-click to delete') : null
      ));
    }
    if (this.formCat === 'custom' && !this.customForms.length) grid.append(el('div', { class: 'empty-note' }, 'No custom forms yet. Build one below — combine any base form, palette and scale.'));
    body.append(cats, grid);

    // ── custom form builder ──
    const df = this.draftForm; const base = FORM_BY_ID[df.baseId] || FORMS[0];
    const builder = el('div', { class: 'form-builder' },
      el('h3', {}, '⚗️ CUSTOM FORM FORGE'),
      el('p', { class: 'builder-hint' }, 'Fuse any creature, object, elemental, giant or micro-form with your own colours, size and stats.'),
      el('div', { class: 'fb-row' }, el('label', {}, el('span', {}, 'Base Form'), el('select', { onchange: (ev) => { df.baseId = ev.target.value; const b = FORM_BY_ID[df.baseId]; df.palette = [...b.palette]; df.scaleMul = 1; this.openForms(); } }, FORMS.map(f => el('option', { value: f.id, selected: f.id === df.baseId }, `${f.icon} ${f.name} (${f.cat})`)))),
        el('label', {}, el('span', {}, 'Form Name'), el('input', { type: 'text', placeholder: `e.g. Prism ${base.name}`, value: df.name || '', maxlength: 26, oninput: (ev) => { df.name = ev.target.value; } }))),
      el('div', { class: 'fb-row' },
        el('label', {}, el('span', {}, 'Size ×'), el('input', { type: 'range', min: 0.25, max: 2.5, step: 0.05, value: df.scaleMul, oninput: (ev) => { df.scaleMul = parseFloat(ev.target.value); this._updateFbLabel(); } })),
        el('label', {}, el('span', {}, 'Power ×'), el('input', { type: 'range', min: 0.5, max: 2.2, step: 0.05, value: df.power, oninput: (ev) => { df.power = parseFloat(ev.target.value); this._updateFbLabel(); } })),
        el('label', {}, el('span', {}, 'Speed ×'), el('input', { type: 'range', min: 0.5, max: 2.2, step: 0.05, value: df.speed, oninput: (ev) => { df.speed = parseFloat(ev.target.value); this._updateFbLabel(); } })),
      ),
      el('div', { class: 'fb-row' }, el('div', { class: 'fb-colors' }, ['Primary', 'Secondary', 'Accent'].map((l, i) => el('label', { class: 'color-mini' }, el('span', {}, l), el('input', { type: 'color', value: df.palette[i] || '#7c5cff', oninput: (ev) => { df.palette[i] = ev.target.value; } })))),
        el('div', { class: 'fb-preview', id: 'fb-preview' })),
      el('button', { class: 'btn primary', onclick: () => {
        const b = FORM_BY_ID[df.baseId] || FORMS[0];
        const custom = { ...b, id: 'custom_' + Date.now().toString(36), name: (df.name || '').trim() || `Custom ${b.name}`, cat: 'custom', icon: b.icon, palette: [...df.palette], scale: +(b.scale * df.scaleMul).toFixed(3), power: +(b.power * df.power).toFixed(2), speed: +(b.speed * df.speed).toFixed(2), desc: `A custom-built ${b.name} variant fused in your personal forge.`, __custom: true };
        this.customForms.unshift(custom); this.save(); this.formCat = 'custom'; this.game.setFormCustom(custom); this.currentForm = custom; this.closeModal(); this._toast(`Custom form forged: ${custom.name}`, '⚗️');
      } }, '⚗️ Forge & Morph'),
    );
    this._updateFbLabel = () => {
      const pv = panel.querySelector('#fb-preview'); if (!pv) return; const b = FORM_BY_ID[df.baseId] || FORMS[0];
      pv.innerHTML = '';
      pv.append(el('span', { class: 'fb-size' }, `${(b.scale * df.scaleMul).toFixed(2)}× scale`), el('span', {}, `⚡${(b.power * df.power).toFixed(2)}× 🏃${(b.speed * df.speed).toFixed(2)}×`), el('span', { class: 'fb-pal' }, df.palette.map(c => el('i', { style: `background:${c}` }))));
    };
    body.append(builder);
    panel.append(head, body);
    this._openModal(panel);
    this._updateFbLabel();
    // `immediate` doesn't exist; keep modal paused and allow reopening while paused
  }

  openWorld() {
    const panel = el('div', { class: 'modal-panel world-panel' });
    const head = el('div', { class: 'modal-head' },
      el('div', {}, el('h2', {}, '🌆 WORLD CONTROL'), el('span', { class: 'modal-sub' }, 'Bend the Twin Metro to your will — time, place and chaos')),
      el('div', { class: 'modal-head-actions' }, el('button', { class: 'btn ghost', onclick: () => this.closeModal() }, '✕ Close')));
    const body = el('div', { class: 'modal-body world-body' });
    body.append(
      el('section', { class: 'wsec' }, el('h3', {}, 'Time of Day'), el('div', { class: 'time-grid' }, TIME_PRESETS.map(t => el('button', { class: 'time-btn', onclick: () => { this.game.setTime(t.id); this._toast(`Sky shifted: ${t.name}`, t.icon); this._dirtyTimeButtons(); } }, el('span', { class: 'tb-ic' }, t.icon), el('b', {}, t.name), el('small', {}, t.desc)))),
      el('section', { class: 'wsec' }, el('h3', {}, 'Fast Travel'), el('div', { class: 'chips wrap' }, [
        ['Twin Metro Plaza', -9, 8], ['Downtown Dallas', -84, -84], ['Reunion Spire', -84, -63], ['Deep Ellum', -147, 63], ['Downtown Tulsa', 105, -42], ['Golden Driller', 168, 63], ['Tulsa Riverwalk', 42, 21], ['State Fair', -147, 168],
      ].map(([n, x, z]) => el('button', { class: 'chip', onclick: () => { this.game.teleport(x, z); this.closeModal(); this._toast(`Teleported to ${n}`, '✨'); } }, n)))),
      el('section', { class: 'wsec' }, el('h3', {}, 'Chaos Engine'), el('div', { class: 'chips wrap' },
        el('button', { class: 'chip danger', onclick: () => { this.game.spawnWave(3); this.closeModal(); } }, '⚔️ Spawn 3 Villains'),
        el('button', { class: 'chip danger', onclick: () => { this.game.spawnWave(6); this.closeModal(); } }, '⚔️ Spawn 6 Villains'),
        el('button', { class: 'chip danger', onclick: () => { this.game.spawnBoss(); this.closeModal(); } }, '💀 Summon Titan Mech'),
        el('button', { class: 'chip', onclick: () => { this.game.clearEnemies(); this.closeModal(); this._toast('Streets cleared', '🕊️'); } }, '🕊️ Clear Streets'),
        el('button', { class: 'chip', onclick: () => { this.game.teleport(-9, 8); this.game.setForm(null); this.closeModal(); this._toast('Returned to the Plaza', '🏙️'); } }, '🏙️ Return to Plaza'),
      )),
      el('section', { class: 'wsec' }, el('h3', {}, 'Controls'), el('div', { class: 'help-grid' },
        [['W A S D', 'Move'], ['Mouse drag', 'Rotate camera'], ['Wheel', 'Zoom'], ['Shift', 'Sprint / boost'], ['Space', 'Jump · double-jump · hold in air to fly'], ['F', 'Toggle flight (needs Flight power / flying form)'], ['C / Ctrl', 'Descend while flying'], ['1 – 8', 'Select power slot (press again to cast)'], ['Q / Click', 'Cast selected power'], ['E', 'Cycle power'], ['R', 'Return to true form'], ['X', 'Random shapeshift / revert'], ['Touch', 'Left joystick · drag to look · buttons to act']].map(([k, v]) => el('div', { class: 'help-row' }, el('kbd', {}, k), el('span', {}, v))))
      )),
    );
    panel.append(head, body); this._openModal(panel);
  }
  _dirtyTimeButtons() { /* visual state handled on next open */ }

  // ═══════════════════════════════════════════════════════════════════════════
  //  EVENTS / TOASTS
  // ═══════════════════════════════════════════════════════════════════════════
  _toast(text, icon = '✨', kind = '') {
    const t = el('div', { class: 'toast ' + kind }, el('span', { class: 't-ic' }, icon), el('span', {}, text));
    this.toasts.append(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 400); }, 2800);
    while (this.toasts.children.length > 4) this.toasts.firstElementChild.remove();
  }
  _announce(title, sub = '') {
    this.announceEl.innerHTML = '';
    const n = el('div', { class: 'announce-inner' }, el('div', { class: 'ann-title' }, title), sub ? el('div', { class: 'ann-sub' }, sub) : null);
    this.announceEl.append(n); this.announceEl.classList.add('show');
    clearTimeout(this._annT); this._annT = setTimeout(() => { this.announceEl.classList.remove('show'); this.announceEl.innerHTML = ''; }, 3200);
  }
  onEvent(type, data = {}) {
    switch (type) {
      case 'district': this.toastDistrict(data.name); break;
      case 'level': this._announce(`THREAT LEVEL ${data.level}`, 'Villains grow bolder — and stronger'); break;
      case 'boss': this._announce('⚠ TITAN MECH DEPLOYED', 'A walking fortress stalks the streets'); break;
      case 'respawn': this._announce('OVERWHELMED!', 'You reform at Twin Metro Plaza'); break;
      case 'wave': if (data.count >= 3) this._toast(`${data.count} villains incoming`, '⚔️'); break;
      case 'noenergy': this._toast('Not enough energy', '⚡'); break;
      case 'heal': this._toast(`Healed +${data.amount} HP`, '💚'); break;
      case 'shield': this._toast(`Barrier +${data.amount}`, '🛡️'); break;
      case 'stealth': this._toast(`Phased out for ${Math.round(data.duration)}s`, '🌫️'); break;
      case 'slow': this._toast('Time slowed for enemies', '⏳'); break;
      case 'cast': break;
      default: break;
    }
  }
  toastDistrict(name) {
    this._toast(`Entering ${name}`, '📍');
    const b = this.districtEl?.querySelector('b'); if (b) b.textContent = name;
  }
  onFormChange(def) { this.currentForm = def; }
  onSelect(i) { this._hotSig = null; if (this._lastHudSnap) { this._lastHudSnap.slot = i; this._renderHotbar(this._lastHudSnap); } }
  hideLoading() { this.loadingEl?.classList.add('hidden'); }
}
