// Death Road North — UI flow, screens, co-op HUD, map, events, driving & results.
import '@fontsource/press-start-2p/400.css';
import '@fontsource/pixelify-sans/400.css';
import '@fontsource/pixelify-sans/500.css';
import '@fontsource/pixelify-sans/600.css';
import '@fontsource/pixelify-sans/700.css';
import '@fontsource/vt323/400.css';
import './style.css';
import { GameEngine } from './engine.js';
import { Input } from './input.js';
import { audio } from './audio.js';
import * as G from './game.js';
import * as D from './data.js';
import { clamp } from './utils.js';

const $ = (id) => document.getElementById(id);
const overlay = $('overlay');
const hud = $('hud');
const driveHud = $('drive-hud');
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ------------------------------------------------------------------ META ---
const meta = G.loadMeta();
let input, engine, IS_TOUCH = false;

const SUPPLIES = [
  ['food', '🥫', 'Food'], ['gas', '⛽', 'Gas'], ['med', '🩹', 'Medkits'], ['money', '💵', 'Money'], ['parts', '🔩', 'Parts'],
  ['ammoPistol', '🔫', 'Pistol Ammo'], ['ammoRifle', '🎯', 'Rifle Ammo'], ['shells', '💥', 'Shells'],
];
const SUP_LABEL = Object.fromEntries(SUPPLIES.map(s => [s[0], s[2]]));
const NODE_ICONS = { start: '🏁', store: '🛒', gas: '⛽', house: '🏠', farm: '🚜', pharmacy: '💊', police: '🚓', motel: '🏨', gunstore: '🔫', hardware: '🔧', diner: '🍽️', warehouse: '📦', camp: '🏕️', bandit: '☠️', hospital: '🏥', border: '🍁' };
const P_COLORS = ['#ffd166', '#6bb8ff', '#4fd48f', '#ff9457'];

let screen = 'title';
let state = null;
let loc = null;
let setup = null;
let selectedNodeId = null;
let activeEvent = null;
let eventResult = null;
let eventUpkeep = [];
let tradeStock = null;
let pauseOpen = false;
let driveCtx = null;
let walkCtx = null;
let codexTab = 'perks';
let codexFrom = 'title';
let lastTimer = '', lastExitOpen = null, promptKey = '';
let stamBars = new Map();
let mmCtx = null;
let titleKeyHandler = null;
let drtStatusKey = '';

// ----------------------------------------------------------- BOOT ENGINE ---
function boot() {
  input = new Input($('scene'));
  engine = new GameEngine($('scene'), $('float-layer'));
  engine.setInput(input);
  IS_TOUCH = input.isTouch || (navigator.maxTouchPoints > 0 && window.innerWidth < 1024);
  if (IS_TOUCH) document.body.classList.add('touch-on');
  input.bindJoystick($('joystick'), $('joystick-knob'));
  input.bindJoystick($('drive-joystick'), $('drive-joystick-knob'));
  for (const btn of document.querySelectorAll('.touch-btn[data-btn]')) input.bindButton(btn, btn.dataset.btn);
  input.bindButton($('drive-brake'), 'brake');
  input.bindButton($('drive-boost'), 'boost');
  mmCtx = $('minimap').getContext('2d');
  $('hud-pause').onclick = (e) => { e.stopPropagation(); if (screen === 'explore') openPause(); };
  $('drive-pause').onclick = (e) => { e.stopPropagation(); if (screen === 'drive') openPause(); };

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape') {
      if (maker) { closeMaker(false); return; }
      if (screen === 'explore') {
        if (overlay.querySelector('#trade-modal')) closeTrade();
        else if (pauseOpen) closePause();
        else openPause();
      } else if (screen === 'drive') {
        if (pauseOpen) closePause(); else openPause();
      }
    } else if (e.code === 'KeyP' && (screen === 'explore' || screen === 'drive')) {
      if (screen === 'explore' && overlay.querySelector('#trade-modal')) return;
      if (pauseOpen) closePause(); else openPause();
    }
  });
  // click-to-init audio & UI sounds
  document.addEventListener('pointerdown', () => ensureAudio(), { once: false, capture: true });
  overlay.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.silent) return; audio.play('click', { volume: 0.6 });
  });
  overlay.addEventListener('pointerover', (e) => {
    const b = e.target.closest('.btn, .pill, .diff-card, .car-card, .kit-card, .choice, .rnode');
    if (b && b !== lastHover) { lastHover = b; audio.play('hover', { volume: 0.35 }); }
  });
  overlay.addEventListener('pointerout', () => { lastHover = null; });

  // main UI loop (music scheduler)
  const uiTick = () => {
    audio.update();
    if ((screen === 'explore' || screen === 'drive') && input) {
      let startPressed = false;
      for (let p = 0; p < 4; p++) if (input.consume(p, 'start')) startPressed = true;
      if (startPressed && !overlay.querySelector('#trade-modal')) { if (pauseOpen) closePause(); else openPause(); }
    }
    requestAnimationFrame(uiTick);
  };
  requestAnimationFrame(uiTick);

  window.addEventListener('beforeunload', () => { if (screen === 'explore' && state && !state.finished) { try { G.saveRun(state); } catch { /* */ } } });

  showTitle();
}
let lastHover = null;
function ensureAudio() {
  if (!audio.ready) {
    audio.init();
    audio.setVolumes(meta.settings.music ?? 0.55, meta.settings.sfx ?? 0.7);
    audio.setMuted(!!meta.settings.muted);
  }
}
function saveSettings() {
  meta.settings.music = audio.musicVol; meta.settings.sfx = audio.sfxVol; meta.settings.muted = !!audio.muted;
  const sh = $('set-shake'); if (sh) meta.settings.shake = +sh.value;
  const bl = $('set-blood'); if (bl) meta.settings.blood = !!bl.checked;
  G.saveMeta(meta);
}

function toast(text, kind = 'info') {
  const box = $('toasts'); if (!box) return;
  const el = document.createElement('div'); el.className = `toast ${kind}`; el.textContent = text; box.appendChild(el);
  while (box.children.length > 4) box.firstChild.remove();
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 320); }, 2600);
}
function hideHud() { hud.classList.add('hidden'); }
function escape(s) { return esc(s); }

// ================================================================ TITLE ====
// The title screen floats over the live 3D sunset road scene rendered by the engine.
function showTitle() {
  screen = 'title'; input.enabled = false; input.resetTransient(); pauseOpen = false; activeEvent = null;
  driveCtx = null; state = null; loc = null; closeHudExtras();
  hideHud(); driveHud.classList.add('hidden'); overlay.className = '';
  engine.setHooks({});
  engine.startTitle();
  audio.setMood('title', 1);
  const saved = G.hasSavedRun();
  if (titleKeyHandler) { window.removeEventListener('keydown', titleKeyHandler); titleKeyHandler = null; }
  const WRENCH = `<svg viewBox="0 0 48 48" shape-rendering="geometricPrecision" aria-hidden="true"><g transform="rotate(38 24 24)" stroke="#0a0616" stroke-width="2.4" stroke-linejoin="miter"><path d="M14 4h12v14h-4V10h-4v8h4v4H14z" fill="#d9d6ea"/><rect x="18" y="19" width="4" height="21" fill="#c5c1dc"/><rect x="19" y="20" width="1.5" height="19" fill="#f2f0ff" stroke="none"/><rect x="16" y="39" width="8" height="4" fill="#9c97bb"/></g></svg>`;
  overlay.innerHTML = `
  <div class="screen title-screen">
    <div class="title-glow" aria-hidden="true"></div>
    <div class="title-prop title-exit" aria-hidden="true">
      <div class="exit-board"><span class="exit-word">EXIT</span><span class="exit-arrow">➜</span></div>
      <div class="exit-posts"><i></i><i></i></div>
    </div>
    <div class="title-prop title-wrench" aria-hidden="true">${WRENCH}</div>
    <div class="title-center">
      <div class="logo" aria-label="Death Road North">
        <span class="logo-l1">DEATH ROAD</span>
        <span class="logo-l2">NORTH</span>
        <span class="logo-to">3D CO-OP APOCALYPSE</span>
      </div>
      <div class="title-tag">ZOMBIE ROAD TRIP TO THE GREAT WHITE NORTH</div>
      <div class="title-premise">Scavenge supplies. Keep your crew alive. Outrun the horde to <b>CANADA</b>.</div>
      <nav class="title-menu" aria-label="Main menu">
        <button class="btn title-btn hl" id="btn-new" type="button"><span class="skull"></span><span class="tlabel">START GAME</span><span class="skull"></span></button>
        ${saved ? '<button class="btn title-btn" id="btn-continue" type="button"><span class="skull"></span><span class="tlabel">CONTINUE RUN</span><span class="skull"></span></button>' : ''}
        <button class="btn title-btn" id="btn-maker" type="button"><span class="skull"></span><span class="tlabel">CUSTOM CHARACTERS</span><span class="skull"></span></button>
        <button class="btn title-btn" id="btn-codex" type="button"><span class="skull"></span><span class="tlabel">UNLOCKS &amp; CODEX</span><span class="skull"></span></button>
        <button class="btn title-btn" id="btn-how" type="button"><span class="skull"></span><span class="tlabel">HOW TO PLAY</span><span class="skull"></span></button>
        <button class="btn title-btn" id="btn-settings" type="button"><span class="skull"></span><span class="tlabel">SETTINGS</span><span class="skull"></span></button>
      </nav>
      <div class="title-stats">
        <div class="stat-chip"><div class="v">${meta.bestScore || 0}</div><div class="k">BEST</div></div>
        <div class="stat-chip"><div class="v">${meta.zombo || 0}</div><div class="k">ZOMBO</div></div>
        <div class="stat-chip"><div class="v">${meta.wins || 0}</div><div class="k">CANADA</div></div>
        <div class="stat-chip"><div class="v">${meta.runs || 0}</div><div class="k">RUNS</div></div>
        <div class="stat-chip"><div class="v">${Math.round(meta.bestDistance || 0)}<small>km</small></div><div class="k">FURTHEST</div></div>
      </div>
    </div>
    <div class="title-credit" aria-hidden="true">CO-OP ROAD TRIP SURVIVAL · 1–4 SURVIVORS</div>
    <div class="title-hint">P1 WASD + MOUSE · P2 ARROWS + , . / · P3-P4 GAMEPADS · TOUCH ON MOBILE</div>
  </div>`;
  $('btn-new').onclick = () => { ensureAudio(); showSetup(); };
  const bc = $('btn-continue'); if (bc) bc.onclick = () => continueRun();
  $('btn-maker').onclick = () => openMaker('title');
  $('btn-codex').onclick = () => { codexFrom = 'title'; showCodex('perks'); };
  $('btn-how').onclick = () => { codexFrom = 'title'; showCodex('how'); };
  $('btn-settings').onclick = () => openSettings();
  // Reference-style menu: move the gold brackets + skulls with pointer, focus or arrow keys.
  const titleBtns = [...overlay.querySelectorAll('.title-btn')];
  let titleIdx = 0;
  const markTitle = (i) => {
    titleIdx = (i + titleBtns.length) % titleBtns.length;
    titleBtns.forEach((b, j) => b.classList.toggle('hl', j === titleIdx));
  };
  titleBtns.forEach((b, i) => {
    b.addEventListener('mouseenter', () => markTitle(i));
    b.addEventListener('focus', () => markTitle(i));
  });
  titleKeyHandler = (e) => {
    if (screen !== 'title') return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); markTitle(titleIdx + 1); titleBtns[titleIdx].focus({ preventScroll: true }); }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); markTitle(titleIdx - 1); titleBtns[titleIdx].focus({ preventScroll: true }); }
    else if (e.key === 'Enter' && !document.activeElement?.classList?.contains('title-btn')) { e.preventDefault(); titleBtns[titleIdx]?.click(); }
  };
  window.addEventListener('keydown', titleKeyHandler);
}
function closeHudExtras() { $('toasts').innerHTML = ''; $('float-layer').innerHTML = ''; }

function continueRun() {
  ensureAudio();
  const s = G.loadRun();
  if (!s) { toast('No saved run found.', 'warn'); return; }
  // sanitize party fields for old saves
  state = s; state.pending = null;
  for (const c of state.party) { if (c.alive === undefined) c.alive = true; if (!c.flags) c.flags = {}; if (!c.mod) c.mod = G.emptyMod(); }
  G.saveRun(state);
  showMap();
}

// ================================================================ CODEX ====
function showCodex(tab = 'perks') {
  codexTab = tab; screen = codexFrom === 'title' ? 'codex' : screen;
  if (codexFrom === 'title') { engine.startTitle(); }
  renderCodex();
}
function renderCodex() {
  const tabs = [['perks', '⭐ Perks'], ['how', '📖 How to Play'], ['controls', '🎮 Controls'], ['stats', '📊 Profile']];
  let body = '';
  if (codexTab === 'perks') {
    body = `<div class="codex-grid">` + D.PERKS.map(p => {
      const owned = meta.unlocked.includes(p.id);
      const lv = G.perkLevel(meta, p.id);
      const xp = meta.perkXp?.[p.id] || 0;
      const xpNext = lv < 3 ? D.PERK_XP_LEVELS[lv] : null;
      const can = (meta.zombo || 0) >= p.cost;
      return `<div class="perk-card ${owned ? 'owned' : ''}">
        <div class="top"><div class="ic">${p.icon}</div><div><div class="nm">${esc(p.name)}</div><div class="lv">${owned ? `LEVEL ${lv}${lv < 3 ? ` · ${xp}/${xpNext} XP` : ' · MAX'}` : 'LOCKED'}</div></div></div>
        <div class="ds">${esc(p.desc[(owned ? lv : 1) - 1])}${owned && lv < 3 ? `<br><span style="color:#8f99ab">Next: ${esc(p.desc[lv])}</span>` : ''}</div>
        <div class="ft">${owned
          ? `<span class="chip">OWNED</span><span class="note">${p.cost ? `Unlocked for ${p.cost} Zombo` : 'Starter perk'}</span>`
          : `<span class="note">Unlock permanently</span><button class="btn small ${can ? 'amber' : ''}" data-buy-perk="${p.id}" ${can ? '' : 'disabled'}>${p.cost} 🧠 Zombo</button>`}</div>
      </div>`;
    }).join('') + `</div><p class="note" style="margin-top:12px">Earn Zombo Points by finishing runs. Using a perk in the field levels it up (Lv 2 at ${D.PERK_XP_LEVELS[1]} XP, Lv 3 at ${D.PERK_XP_LEVELS[2]} XP).</p>`;
  } else if (codexTab === 'how') {
    body = `<div class="how-list">` + D.HOW_TO_PLAY.loop.map((t, i) => `<div class="how-item"><div class="n">${i + 1}</div><div>${esc(t)}</div></div>`).join('') + `</div>
      <p class="note" style="margin-top:12px">Tips: ${D.TIPS.slice(0, 6).map(esc).join(' · ')}</p>`;
  } else if (codexTab === 'controls') {
    body = `<table class="ctrl-table">` + D.HOW_TO_PLAY.controls.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('') + `</table>
      <p class="note" style="margin-top:12px">In 3D mode: hold <b>F</b> or left mouse to swing repeatedly, hold <b>R</b> or right mouse to keep shooting. P1 aims with the mouse cursor. Rotate the camera with mouse drag, <b>Z / X</b>, or the right stick. <b>G</b> orders AI companions to hold position or follow.</p>`;
  } else {
    body = `<div class="kv-grid" style="grid-template-columns:repeat(3,1fr)">
        <div class="kv"><div class="k">Best score</div><div class="v">${meta.bestScore || 0}</div></div>
        <div class="kv"><div class="k">Zombo points</div><div class="v">${meta.zombo || 0}</div></div>
        <div class="kv"><div class="k">Runs</div><div class="v">${meta.runs || 0}</div></div>
        <div class="kv"><div class="k">Canada reached</div><div class="v good">${meta.wins || 0}</div></div>
        <div class="kv"><div class="k">Total kills</div><div class="v">${meta.totalKills || 0}</div></div>
        <div class="kv"><div class="k">Furthest drive</div><div class="v">${Math.round(meta.bestDistance || 0)} km</div></div>
      </div>
      <div class="card" style="margin-top:14px;background:var(--panel2)">
        <div class="card-title">Road to Hell difficulty <small>${meta.hellUnlocked ? 'UNLOCKED' : 'LOCKED'}</small></div>
        <p class="note">${meta.hellUnlocked ? 'Road to Hell is available when you start a new run. Good luck.' : 'Win any run to unlock Road to Hell — or pay 120 Zombo Points to skip the line.'}</p>
        ${meta.hellUnlocked ? '' : `<button class="btn small amber" id="btn-unlock-hell" ${(meta.zombo || 0) >= 120 ? '' : 'disabled'} style="margin-top:8px">Unlock for 120 🧠 Zombo</button>`}
      </div>
      <div class="card" style="margin-top:14px;background:var(--panel2)">
        <div class="card-title">Audio <small>Settings</small></div>
        ${audioSlidersHtml()}
      </div>`;
  }
  overlay.className = '';
  overlay.innerHTML = `
  <div class="modal-back" id="codex-back" style="align-items:stretch;padding:26px">
    <div class="modal wide" style="margin:auto;max-height:calc(100vh - 52px)">
      <div class="modal-head">
        <div><div class="modal-kicker">SURVIVOR'S HANDBOOK</div><div class="modal-title">PERKS &amp; CODEX</div></div>
        <button class="modal-x" id="codex-close">✕</button>
      </div>
      <div class="codex-tabs">${tabs.map(([id, label]) => `<button class="pill ${codexTab === id ? 'sel' : ''}" data-codex-tab="${id}">${label}</button>`).join('')}</div>
      ${body}
    </div>
  </div>`;
  $('codex-close').onclick = () => { if (codexFrom === 'title') showTitle(); else { overlay.innerHTML = ''; } };
  $('codex-back').addEventListener('pointerdown', (e) => { if (e.target === $('codex-back')) $('codex-close').click(); });
  for (const b of overlay.querySelectorAll('[data-codex-tab]')) b.onclick = () => { codexTab = b.dataset.codexTab; renderCodex(); };
  for (const b of overlay.querySelectorAll('[data-buy-perk]')) b.onclick = () => {
    const res = G.buyPerk(meta, b.dataset.buyPerk);
    audio.play(res.ok ? 'levelup' : 'deny'); toast(res.msg, res.ok ? 'good' : 'warn'); renderCodex();
  };
  const uh = $('btn-unlock-hell'); if (uh) uh.onclick = () => { const res = G.unlockHell(meta); audio.play(res.ok ? 'levelup' : 'deny'); toast(res.msg, res.ok ? 'good' : 'warn'); renderCodex(); };
  bindAudioSliders(renderCodex);
}
function audioSlidersHtml() {
  return `<div class="field"><label>Music volume</label><input type="range" min="0" max="1" step="0.05" value="${audio.musicVol}" id="set-music" style="width:100%"></div>
    <div class="field"><label>Sound effects volume</label><input type="range" min="0" max="1" step="0.05" value="${audio.sfxVol}" id="set-sfx" style="width:100%"></div>
    <button class="btn small" id="set-mute">${audio.muted ? '🔇 Unmute' : '🔊 Mute all'}</button>`;
}
function gameplaySettingsHtml() {
  const sh = typeof meta.settings.shake === 'number' ? meta.settings.shake : 1;
  return `<div class="field"><label>Screen shake <small>${Math.round(sh * 100)}%</small></label><input type="range" min="0" max="2" step="0.1" value="${sh}" id="set-shake" style="width:100%"></div>
    <label class="check-row"><input type="checkbox" id="set-blood" ${meta.settings.blood === false ? '' : 'checked'}> <span>Blood & gore particles</span></label>`;
}
function bindAudioSliders(onChange) {
  const m = $('set-music'), s = $('set-sfx'), mu = $('set-mute');
  if (m) m.oninput = () => { ensureAudio(); audio.setVolumes(+m.value, audio.sfxVol); saveSettings(); };
  if (s) s.oninput = () => { ensureAudio(); audio.setVolumes(audio.musicVol, +s.value); saveSettings(); if (onChange) audio.play('hit', { volume: 0.4 }); };
  if (mu) mu.onclick = () => { ensureAudio(); audio.setMuted(!audio.muted); saveSettings(); onChange && onChange(); };
  const sh = $('set-shake'), bl = $('set-blood');
  if (sh) sh.oninput = () => { saveSettings(); const lab = sh.closest('.field')?.querySelector('small'); if (lab) lab.textContent = `${Math.round(+sh.value * 100)}%`; };
  if (bl) bl.onchange = () => saveSettings();
}
function openSettings() {
  overlay.className = '';
  overlay.innerHTML = `<div class="modal-back" id="set-back"><div class="modal" style="width:min(460px,100%)">
    <div class="modal-head"><div><div class="modal-kicker">OPTIONS</div><div class="modal-title">SETTINGS</div></div><button class="modal-x" id="set-close">✕</button></div>
    ${audioSlidersHtml()}
    <div class="settings-sep"></div>
    ${gameplaySettingsHtml()}
    <p class="note" style="margin-top:12px">Touch controls: ${IS_TOUCH ? 'ON' : 'OFF'} (auto-detected from your device). Progress and settings are saved locally in this browser.</p>
  </div></div>`;
  $('set-close').onclick = () => showTitle();
  $('set-back').addEventListener('pointerdown', (e) => { if (e.target === $('set-back')) showTitle(); });
  bindAudioSliders(() => {/* stay */});
}

// ================================================================ SETUP ====
function newPlayerCfg(idx) {
  const look = D.randomLook(Math.random);
  return {
    name: D.randomName(Math.random), look,
    stats: { strength: 2, fitness: 2, shooting: 2, medical: 1, mechanical: 1, wits: 2 },
    perk: 'athlete', trait: 'practical', kit: 'bat',
  };
}
function initSetup() {
  setup = { difficulty: 'normal', players: 1, carId: 'sedan', tab: 0, chars: [0, 1, 2, 3].map(i => newPlayerCfg(i)) };
  setup.chars[0].name = D.randomName(Math.random);
}
function showSetup() {
  if (!setup) initSetup();
  screen = 'setup'; input.enabled = false; input.resetTransient();
  if (engine.mode !== 'title') engine.startTitle();
  overlay.className = ''; overlay.innerHTML = `<div class="screen dim" id="setup-screen"></div>`;
  renderSetup();
}
function previewChar(cfg, idx) {
  try { return G.createCharacter({ name: cfg.name || 'Survivor', look: cfg.look, stats: cfg.stats, perk: cfg.perk, trait: cfg.trait, kit: cfg.kit }, meta, { playerIndex: idx }); } catch { return null; }
}
// Piece together a low-res pixel survivor portrait in the spirit of the original Character Maker.
function pixelAvatarHtml(look, size = 'small') {
  const l = look || {};
  const hair = l.hairStyle || 'short';
  const acc = l.accessory || 'none';
  const pz = Number(l.size) || 1;
  return `<div class="pixel-avatar ${size}" style="--skin:${esc(l.skin || '#e0a77c')};--hair:${esc(l.hairColor || '#3b2416')};--shirt:${esc(l.shirtColor || '#c0392b')};--pants:${esc(l.pantsColor || '#27364d')};--accent:${esc(l.accent || '#e0b23a')};--pz:${pz}">
    <div class="pix-floor"></div>
    <div class="pix-person">
      ${acc === 'backpack' ? '<div class="px px-pack"></div>' : ''}
      <div class="px px-head">
        <div class="px px-hair hair-${esc(hair)}"></div>
        <div class="px px-face"></div>
        <div class="px px-eyes ${acc === 'glasses' ? 'px-glasses' : acc === 'sunglasses' ? 'px-sunglasses' : ''}"></div>
        ${acc === 'headband' ? '<div class="px px-band"></div>' : ''}
        ${acc === 'flower' ? '<div class="px px-flower"></div>' : ''}
        ${acc === 'eye-patch' ? '<div class="px px-patch"></div>' : ''}
        ${acc === 'cap' ? '<div class="px px-capbrim"></div>' : ''}
      </div>
      <div class="px px-torso"></div>
      <div class="px px-arm l"></div>
      <div class="px px-arm r"></div>
      <div class="px px-legs"><div class="px px-leg l"></div><div class="px px-leg r"></div></div>
      ${acc === 'scarf' ? '<div class="px px-scarf"></div>' : ''}
    </div>
  </div>`;
}
function avatarHtml(look) { return pixelAvatarHtml(look, 'small'); }

// ======================================================= CHARACTER MAKER ====
const MK_SIZES = [0.9, 0.94, 0.97, 1, 1.04, 1.08, 1.12];
const MK_ACCENTS = ['#e0b23a', '#e02f45', '#2f6fb5', '#4fd48f', '#ff8a3a', '#b58cff', '#f2e6c8', '#4a5a6a'];
let maker = null;

function makerOptions() {
  const hairAll = G.availableLooks(meta, 'hairStyles');
  const accAll = G.availableLooks(meta, 'accessories');
  return {
    hairAll,
    hairOpts: hairAll.filter(h => h !== 'cap' && h !== 'beanie'),
    hatOpts: ['none', ...hairAll.filter(h => h === 'cap' || h === 'beanie')],
    accAll,
    shadeOpts: ['none', ...accAll.filter(a => a === 'glasses' || a === 'sunglasses')],
    extraOpts: ['none', ...accAll.filter(a => a !== 'glasses' && a !== 'sunglasses')],
  };
}
function cycleList(arr, cur, dir) {
  if (!arr.length) return cur;
  let i = arr.indexOf(cur); if (i < 0) i = 0;
  return arr[(i + dir + arr.length) % arr.length];
}
function openMaker(from = 'setup') {
  ensureAudio();
  const cfg = from === 'setup' ? setup.chars[setup.tab] : newPlayerCfg(0);
  cfg.look = { ...(cfg.look || D.randomLook(Math.random)) };
  if (cfg.look.size === undefined) cfg.look.size = 1;
  if (!cfg.look.accent) cfg.look.accent = '#e0b23a';
  const o = makerOptions();
  if (!o.hairAll.includes(cfg.look.hairStyle)) cfg.look.hairStyle = 'short';
  if (!o.accAll.includes(cfg.look.accessory || 'none')) cfg.look.accessory = 'none';
  if (!cfg.trait || !D.TRAITS.some(t => t.id === cfg.trait && G.traitAvailable(meta, t))) cfg.trait = 'practical';
  maker = { from, cfg, tab: 'head', id: cfg.customId || null, showSaved: false, hairBase: ['cap', 'beanie'].includes(cfg.look.hairStyle) ? 'short' : cfg.look.hairStyle };
  renderMaker();
}
function applyMakerArrow(key, dir) {
  const look = maker.cfg.look; const o = makerOptions();
  const sw = (arr, v) => cycleList(arr, v, dir);
  switch (key) {
    case 'hair': {
      const cur = o.hairOpts.includes(maker.hairBase) ? maker.hairBase : (o.hairOpts.includes(look.hairStyle) ? look.hairStyle : o.hairOpts[0]);
      const next = sw(o.hairOpts, cur); maker.hairBase = next; look.hairStyle = next; break;
    }
    case 'hat': {
      const curHat = ['cap', 'beanie'].includes(look.hairStyle) ? look.hairStyle : 'none';
      const next = sw(o.hatOpts, curHat);
      look.hairStyle = next === 'none' ? (o.hairOpts.includes(maker.hairBase) ? maker.hairBase : (o.hairOpts[0] || 'short')) : next;
      break;
    }
    case 'hairColor': look.hairColor = sw(D.LOOKS.hairColors, look.hairColor); break;
    case 'skin': look.skin = sw(D.LOOKS.skins, look.skin); break;
    case 'shirt': look.shirtColor = sw(D.LOOKS.shirtColors, look.shirtColor); break;
    case 'pants': look.pantsColor = sw(D.LOOKS.pantsColors, look.pantsColor); break;
    case 'accent': look.accent = sw(MK_ACCENTS, look.accent || MK_ACCENTS[0]); break;
    case 'shades': {
      const cur = o.shadeOpts.includes(look.accessory) ? look.accessory : 'none';
      const next = sw(o.shadeOpts, cur);
      if (next === 'none') { if (o.shadeOpts.includes(look.accessory)) look.accessory = 'none'; }
      else look.accessory = next;
      break;
    }
    case 'extra': {
      const cur = o.extraOpts.includes(look.accessory) ? look.accessory : 'none';
      const next = sw(o.extraOpts, cur);
      if (next === 'none') { if (o.extraOpts.includes(look.accessory)) look.accessory = 'none'; }
      else look.accessory = next;
      break;
    }
    case 'size': {
      const cur = MK_SIZES.indexOf(look.size); const next = MK_SIZES[(Math.max(0, cur) + dir + MK_SIZES.length) % MK_SIZES.length];
      look.size = next; break;
    }
  }
}
function randomizeMaker() {
  const cfg = maker.cfg; const o = makerOptions();
  const look = D.randomLook(Math.random);
  if (!o.hairAll.includes(look.hairStyle)) look.hairStyle = 'short';
  if (!o.accAll.includes(look.accessory)) look.accessory = 'none';
  look.size = MK_SIZES[Math.floor(Math.random() * MK_SIZES.length)];
  look.accent = MK_ACCENTS[Math.floor(Math.random() * MK_ACCENTS.length)];
  cfg.name = D.randomName(Math.random);
  cfg.look = look; cfg.customId = null; maker.id = null; maker.showSaved = false;
  maker.hairBase = ['cap', 'beanie'].includes(look.hairStyle) ? 'short' : look.hairStyle;
}
function saveMakerChar() {
  const entry = G.saveCustomChar(meta, maker.cfg, maker.id || undefined);
  G.saveMeta(meta); maker.id = entry.id; maker.cfg.customId = entry.id; maker.showSaved = true;
  audio.play('levelup', { volume: 0.45 }); toast(`Saved "${entry.name}" to your survivor roster.`, 'good');
  renderMaker();
}
function applySavedChar(id) {
  const c = (meta.customChars || []).find(x => x.id === id); if (!c || !maker) return;
  const cfg = maker.cfg;
  cfg.name = c.name; cfg.look = { ...c.look, size: c.look.size ?? 1, accent: c.look.accent || '#e0b23a' };
  cfg.stats = { ...(c.stats || {}) }; cfg.perk = c.perk; cfg.trait = c.trait; cfg.kit = c.kit; cfg.customId = c.id;
  maker.id = c.id; maker.hairBase = ['cap', 'beanie'].includes(cfg.look.hairStyle) ? 'short' : cfg.look.hairStyle; maker.showSaved = false;
  audio.play('pickup'); toast(`Loaded ${c.name}.`, 'good'); renderMaker();
}
function closeMaker(use) {
  if (!maker) return; const m = maker; maker = null;
  if (m.from === 'setup') { renderSetup(); return; }
  if (!use) { showTitle(); return; }
  if (!setup) initSetup();
  setup.chars[0] = { ...m.cfg, look: { ...m.cfg.look }, stats: { ...m.cfg.stats } };
  setup.tab = 0; showSetup();
}
function renderMaker() {
  if (!maker) return;
  const scroll = $('maker-modal')?.scrollTop || 0;
  const { cfg, tab } = maker; const look = cfg.look; const o = makerOptions();
  const idx0 = Math.max(0, setup?.tab ?? 0);
  const prev = previewChar(cfg, maker.from === 'setup' ? idx0 : 0);
  const unlockedPerks = D.PERKS.filter(p => meta.unlocked.includes(p.id));
  const traits = D.TRAITS.filter(t => G.traitAvailable(meta, t));
  if (!traits.some(t => t.id === cfg.trait)) cfg.trait = 'practical';
  const swatch = (c) => `<span class="mk-swatch" style="background:${esc(c)}"></span>`;
  const idxOf = (arr, v) => `${Math.max(0, arr.indexOf(v)) + 1}/${arr.length}`;
  const hairName = (h) => D.LOOK_LABELS.hairStyles[h] || h;
  const accName = (a) => D.LOOK_LABELS.accessories[a] || a;
  const step = (key, label, html, on = false) => `<div class="mk-step ${on ? 'set' : ''}"><button type="button" class="mk-arrow" data-mk="${key}" data-dir="-1" aria-label="${label} previous">◀</button><div class="mk-val"><span class="mk-label">${label}</span><span class="mk-show">${html}</span></div><button type="button" class="mk-arrow" data-mk="${key}" data-dir="1" aria-label="${label} next">▶</button></div>`;
  const isHat = ['cap', 'beanie'].includes(look.hairStyle);
  const curHair = o.hairOpts.includes(maker.hairBase) ? maker.hairBase : (o.hairOpts.includes(look.hairStyle) ? look.hairStyle : (o.hairOpts[0] || 'short'));
  const curHat = isHat ? look.hairStyle : 'none';
  const curShade = o.shadeOpts.includes(look.accessory) ? look.accessory : 'none';
  const curExtra = o.extraOpts.includes(look.accessory) ? look.accessory : 'none';
  const sizeIdx = Math.max(0, MK_SIZES.indexOf(look.size));
  const accentIdx = Math.max(0, MK_ACCENTS.indexOf(look.accent || MK_ACCENTS[0]));

  let grid = '';
  if (tab === 'head') {
    grid = [
      step('hair', 'HAIR', esc(hairName(curHair))),
      step('hairColor', 'HAIR CLR', `${swatch(look.hairColor)}<span>${idxOf(D.LOOKS.hairColors, look.hairColor)}</span>`),
      step('skin', 'SKIN', `${swatch(look.skin)}<span>${idxOf(D.LOOKS.skins, look.skin)}</span>`),
      step('hat', 'HAT', esc(curHat === 'none' ? 'None' : hairName(curHat)), curHat !== 'none'),
      step('shades', 'SHADES', esc(curShade === 'none' ? 'None' : accName(curShade)), curShade !== 'none'),
      step('extra', 'EXTRA', esc(curExtra === 'none' ? 'None' : accName(curExtra)), curExtra !== 'none'),
    ].join('');
  } else {
    grid = [
      step('shirt', 'TOP', `${swatch(look.shirtColor)}<span>${idxOf(D.LOOKS.shirtColors, look.shirtColor)}</span>`),
      step('pants', 'BOTTOMS', `${swatch(look.pantsColor)}<span>${idxOf(D.LOOKS.pantsColors, look.pantsColor)}</span>`),
      step('accent', 'ACCENT', `${swatch(look.accent)}<span>${accentIdx + 1}/${MK_ACCENTS.length}</span>`),
      step('size', 'SIZE', `<span>${sizeIdx + 1}/${MK_SIZES.length} · ${Math.round((look.size || 1) * 100)}%</span>`),
    ].join('');
  }

  const saved = meta.customChars || [];
  const savedHtml = maker.showSaved ? `<div class="mk-saved-list">
    ${saved.length ? saved.map((c, i) => {
      const pr = D.PERKS.find(p => p.id === c.perk)?.name || 'Survivor';
      const tr = D.TRAITS.find(t => t.id === c.trait)?.name || '';
      return `<div class="mk-saved-item ${maker.id === c.id ? 'current' : ''}" data-apply="${esc(c.id)}" title="Load ${esc(c.name)}">
        <span class="mk-saved-idx">${i + 1}</span>
        <span class="mk-saved-av">${pixelAvatarHtml(c.look, 'mini')}</span>
        <span class="nm">${esc(c.name)}<small>${esc(pr)} · ${esc(tr)}</small></span>
        <button type="button" class="mk-saved-del" data-del="${esc(c.id)}" title="Delete saved survivor">✕</button>
      </div>`;
    }).join('') : `<div class="mk-saved-empty">NO SAVED SURVIVORS YET — CUSTOMIZE ONE AND PRESS SAVE.<br>Saved survivors can be met on the road in Familiar Characters mode.</div>`}
  </div>` : '';

  const statsHtml = prev ? ['strength', 'fitness', 'shooting', 'medical', 'mechanical', 'wits'].map(s => `<span class="mk-stat"><b>${s.slice(0, 3).toUpperCase()}</b>${prev.stats[s]}</span>`).join('') : '';

  overlay.className = '';
  overlay.innerHTML = `<div class="modal-back maker-back" id="maker-back">
    <div class="modal maker-modal" id="maker-modal">
      <div class="mk-title-bar">
        <button type="button" class="mk-back" id="mk-close">◀ ${maker.from === 'setup' ? 'CREW' : 'BACK'}</button>
        <div class="mk-title">CUSTOM CHARACTER</div>
        <button type="button" class="mk-back mk-use-btn" id="mk-use">${maker.from === 'setup' ? 'DONE ✓' : 'USE IN CREW ▶'}</button>
      </div>
      <div class="mk-top">
        <div class="mk-portrait">
          ${pixelAvatarHtml(look, 'large')}
          <div class="mk-mode-tabs">
            <button type="button" class="mk-toggle ${tab === 'head' ? 'sel' : ''}" data-mk-tab="head">HEAD</button>
            <button type="button" class="mk-toggle ${tab === 'body' ? 'sel' : ''}" data-mk-tab="body">BODY</button>
          </div>
        </div>
        <div class="mk-fields">
          <div class="mk-field"><label for="mk-name">NAME</label><input class="mk-input" id="mk-name" maxlength="22" value="${esc(cfg.name)}" placeholder="Survivor name" autocomplete="off"></div>
          <div class="mk-field"><label for="mk-perk">PERK</label><select class="mk-input" id="mk-perk">${unlockedPerks.map(p => { const lv = G.perkLevel(meta, p.id); return `<option value="${p.id}" ${cfg.perk === p.id ? 'selected' : ''}>${p.icon} ${esc(p.name)} Lv${lv}</option>`; }).join('')}</select></div>
          <div class="mk-field"><label for="mk-trait">TRAIT</label><select class="mk-input" id="mk-trait">${traits.map(t => `<option value="${t.id}" ${cfg.trait === t.id ? 'selected' : ''}>${t.icon} ${esc(t.name)}</option>`).join('')}</select></div>
          <div class="mk-field"><label for="mk-kit">KIT</label><select class="mk-input" id="mk-kit">${D.KITS.map(k => `<option value="${k.id}" ${cfg.kit === k.id ? 'selected' : ''}>${k.icon} ${esc(k.name)}</option>`).join('')}</select></div>
          <div class="mk-desc" id="mk-desc">${esc(D.PERKS.find(p => p.id === cfg.perk)?.desc?.[Math.max(0, G.perkLevel(meta, cfg.perk) - 1)] || '')}</div>
          <div class="mk-stats">${statsHtml}<span class="mk-stat hp"><b>HP</b>${prev?.maxHp ?? 3}</span></div>
        </div>
      </div>
      <div class="mk-section-bar">${tab === 'head' ? 'HEAD SETTINGS' : 'BODY SETTINGS'}</div>
      <div class="mk-settings">${grid}</div>
      <div class="mk-saved-bar">
        <button type="button" class="mk-big-btn" id="mk-random">🎲 RANDOM</button>
        <button type="button" class="mk-big-btn" id="mk-save">⬇ SAVE</button>
        <button type="button" class="mk-big-btn ${maker.showSaved ? 'sel' : ''}" id="mk-load">⬆ LOAD (${saved.length})</button>
      </div>
      ${savedHtml}
    </div>
  </div>`;

  const modal = $('maker-modal'); if (modal) modal.scrollTop = scroll;
  $('mk-close').onclick = () => closeMaker(false);
  $('mk-use').onclick = () => closeMaker(true);
  $('maker-back').addEventListener('pointerdown', (e) => { if (e.target === $('maker-back')) closeMaker(false); });
  overlay.querySelectorAll('[data-mk-tab]').forEach(b => b.onclick = () => { maker.tab = b.dataset.mkTab; renderMaker(); });
  overlay.querySelectorAll('[data-mk]').forEach(b => b.onclick = () => { applyMakerArrow(b.dataset.mk, +b.dataset.dir); renderMaker(); });
  $('mk-name').oninput = (e) => { maker.cfg.name = e.target.value; };
  $('mk-perk').onchange = (e) => { maker.cfg.perk = e.target.value; renderMaker(); };
  $('mk-trait').onchange = (e) => { maker.cfg.trait = e.target.value; renderMaker(); };
  $('mk-kit').onchange = (e) => { maker.cfg.kit = e.target.value; renderMaker(); };
  $('mk-random').onclick = () => { randomizeMaker(); renderMaker(); };
  $('mk-save').onclick = () => saveMakerChar();
  $('mk-load').onclick = () => { maker.showSaved = !maker.showSaved; renderMaker(); };
  overlay.querySelectorAll('[data-apply]').forEach(el => el.onclick = (e) => {
    if (e.target.closest('[data-del]')) return;
    applySavedChar(el.dataset.apply);
  });
  overlay.querySelectorAll('[data-del]').forEach(b => b.onclick = (e) => {
    e.stopPropagation();
    if (G.deleteCustomChar(meta, b.dataset.del)) { G.saveMeta(meta); if (maker.id === b.dataset.del) maker.id = null; audio.play('deny'); toast('Saved survivor deleted.', 'info'); renderMaker(); }
  });
}
function renderSetup() {
  const root = $('setup-screen'); if (!root) return;
  const cfg = setup.chars[setup.tab];
  const prev = previewChar(cfg, setup.tab);
  const unlockedPerks = D.PERKS.filter(p => meta.unlocked.includes(p.id));
  const look = cfg.look;
  const lookRow = (key, label, inner) => `<div class="look-row"><div class="lk">${label}</div><div class="lv"><button class="arrow" data-look="${key}" data-dir="-1">‹</button>${inner}<button class="arrow" data-look="${key}" data-dir="1">›</button></div></div>`;
  const colorRow = (key, label) => lookRow(key, label, `<span class="swatch" style="background:${esc(look[key])}"></span><span>${key === 'skin' ? 'Skin tone' : key === 'hairColor' ? 'Hair colour' : key === 'shirtColor' ? 'Shirt colour' : 'Pants colour'}</span>`);
  const stats = prev ? ['strength', 'fitness', 'shooting', 'medical', 'mechanical', 'wits'].map(s => `<div class="stat-bar"><span class="sk">${s}</span><span class="pips">${[1, 2, 3, 4, 5, 6].map(i => `<span class="pip ${i <= prev.stats[s] ? 'on' : ''}"></span>`).join('')}</span><span class="sv">${prev.stats[s]}</span></div>`).join('') : '';
  const diffLocked = (d) => !G.difficultyAvailable(meta, d.id);
  root.innerHTML = `
    <div class="topbar">
      <div><h1>BUILD YOUR CREW</h1><div class="sub">Escape the horde · drive to Canada · up to 4 local survivors</div></div>
      <div class="spacer"></div>
      <button class="btn small ghost" id="setup-back">← Back</button>
    </div>
    <div class="setup-body">
      <div>
        <div class="card">
          <div class="card-title">Difficulty <small>A whole run is one sitting — or save &amp; quit anytime</small></div>
          <div class="diff-grid">${D.DIFFICULTIES.map(d => {
            const locked = diffLocked(d);
            return `<button class="diff-card ${setup.difficulty === d.id ? 'sel' : ''} ${locked ? 'locked' : ''}" data-diff="${d.id}" ${locked ? 'disabled' : ''}>
              <div class="ic">${d.icon}</div><div class="nm">${esc(d.name)}</div><div class="st">${esc(d.subtitle)}</div><div class="ds">${esc(d.desc)}</div>
              ${locked ? '<div class="st" style="color:var(--amber2);margin-top:6px">🔒 Win once or unlock in Profile</div>' : ''}
            </button>`;
          }).join('')}</div>
        </div>
        <div class="card">
          <div class="card-title">Crew size <small>Solo gets an AI survivor companion</small></div>
          <div class="pill-row">${[1, 2, 3, 4].map(n => `<button class="pill ${setup.players === n ? 'sel' : ''}" data-players="${n}">${n} Player${n > 1 ? 's' : ''}${n === 1 ? ' + AI' : ''}</button>`).join('')}</div>
          <div class="card-title" style="margin-top:16px">Ride <small>Your car is your lifeline</small></div>
          <div class="car-row">${Object.values(D.CARS).map(c => `<button class="car-card ${setup.carId === c.id ? 'sel' : ''}" data-car="${c.id}"><div class="ic">${c.icon}</div><div class="nm">${esc(c.name)}</div><div class="st">HP ${c.durability} · ${c.gasUse} gas/leg · ${c.speed} spd</div></button>`).join('')}</div>
          <p class="note" style="margin-top:10px">${esc(D.CARS[setup.carId].desc)}</p>
        </div>
        <div class="card">
          <div class="card-title">Survivor <small>Player ${setup.tab + 1}</small></div>
          <div class="player-tabs">${setup.chars.slice(0, setup.players).map((c, i) => `<button class="ptab ${setup.tab === i ? 'sel' : ''}" data-tab="${i}"><span class="dot" style="background:${P_COLORS[i]}"></span>P${i + 1} · ${esc(c.name.split(' ')[0] || 'Survivor')}</button>`).join('')}</div>
          <div class="field"><label>Name</label><input class="text-input" id="char-name" maxlength="22" value="${esc(cfg.name)}" placeholder="Survivor name"></div>
          <div class="field"><label>Starting kit</label><div class="kit-row">${D.KITS.map(k => `<button class="kit-card ${cfg.kit === k.id ? 'sel' : ''}" data-kit="${k.id}"><div class="nm">${k.icon} ${esc(k.name)}</div><div class="ds">${esc(k.desc)}</div></button>`).join('')}</div></div>
          <div class="field"><label>Perk</label><select class="perk-select" id="char-perk">${unlockedPerks.map(p => { const lv = G.perkLevel(meta, p.id); return `<option value="${p.id}" ${cfg.perk === p.id ? 'selected' : ''}>${p.icon} ${esc(p.name)} (Lv ${lv}) — ${esc(p.desc[lv - 1])}</option>`; }).join('')}</select></div>
          <div class="field"><label>Look</label>
            ${lookRow('hairStyle', 'Hair', `<span>${esc(D.LOOK_LABELS.hairStyles[look.hairStyle] || look.hairStyle)}</span>`)}
            ${colorRow('hairColor', 'Hair colour')}
            ${colorRow('skin', 'Skin')}
            ${colorRow('shirtColor', 'Shirt')}
            ${colorRow('pantsColor', 'Pants')}
            ${lookRow('accessory', 'Extra', `<span>${esc(D.LOOK_LABELS.accessories[look.accessory] || look.accessory)}</span>`)}
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px">
              <button class="btn small" id="char-random">🎲 Randomize survivor</button>
              <button class="btn small amber" id="char-maker">✏️ Character Maker</button>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div class="card">
          <div class="card-title">Survivor Card</div>
          <div class="preview-box">${avatarHtml(look)}<div><div style="font-family:var(--font-head);font-size:28px;line-height:1;letter-spacing:.04em">${esc(cfg.name || 'Survivor')}</div><div class="note" style="margin-top:4px">P${setup.tab + 1} · ${esc(D.KITS.find(k => k.id === cfg.kit)?.name || '')}</div><div class="note">Perk: ${esc(D.PERKS.find(p => p.id === cfg.perk)?.name || '')} · Trait: ${esc(D.TRAITS.find(t => t.id === cfg.trait)?.name || 'Practical')}</div></div></div>
          ${prev ? `<div class="stat-bars">${stats}</div><div class="note" style="margin-top:10px">HP ${prev.maxHp} · Weapon: ${esc(D.WEAPONS[prev.melee?.id || 'fists'].name)}${prev.gun ? ` + ${esc(D.WEAPONS[prev.gun.id].name)}` : ''}</div>` : ''}
        </div>
        <div class="card">
          <div class="card-title">Controls</div>
          <div class="note" style="line-height:1.7">
            <b style="color:var(--amber2)">P1</b> — WASD move · F/LMB melee · R/RMB shoot · E use · Space dodge · Shift sprint · H heal · G squad · Z/X camera<br>
            <b style="color:var(--amber2)">P2</b> — Arrows move · , melee · . shoot · / use · Right Ctrl dodge · Right Shift sprint · Right Alt heal<br>
            <b style="color:var(--amber2)">P3 / P4</b> — Gamepads (left stick move, X melee, Y shoot, B use, A dodge, RT sprint, D-pad up heal, D-pad down squad)<br>
            <b style="color:var(--amber2)">Touch</b> — Left joystick + on-screen buttons
          </div>
        </div>
        <div class="setup-actions">
          <div class="note">${setup.players === 1 ? 'An AI companion will join you on the road.' : `${setup.players} local players — no AI companion.`}</div>
          <button class="btn primary big" id="setup-start">START THE ROAD TRIP →</button>
        </div>
      </div>
    </div>`;
  // bindings
  $('setup-back').onclick = () => showTitle();
  root.querySelectorAll('[data-diff]').forEach(b => b.onclick = () => { if (!b.disabled) { setup.difficulty = b.dataset.diff; renderSetup(); } });
  root.querySelectorAll('[data-players]').forEach(b => b.onclick = () => { setup.players = +b.dataset.players; if (setup.tab >= setup.players) setup.tab = setup.players - 1; renderSetup(); });
  root.querySelectorAll('[data-car]').forEach(b => b.onclick = () => { setup.carId = b.dataset.car; renderSetup(); });
  root.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { setup.tab = +b.dataset.tab; renderSetup(); });
  $('char-name').oninput = (e) => { cfg.name = e.target.value; };
  $('char-name').onchange = () => renderSetup();
  root.querySelectorAll('[data-kit]').forEach(b => b.onclick = () => { cfg.kit = b.dataset.kit; renderSetup(); });
  $('char-perk').onchange = (e) => { cfg.perk = e.target.value; renderSetup(); };
  root.querySelectorAll('[data-look]').forEach(b => b.onclick = () => {
    const key = b.dataset.look, dir = +b.dataset.dir;
    if (key === 'hairStyle') { const arr = D.LOOKS.hairStyles; cfg.look.hairStyle = arr[(arr.indexOf(cfg.look.hairStyle) + dir + arr.length) % arr.length]; }
    else if (key === 'accessory') { const arr = D.LOOKS.accessories; cfg.look.accessory = arr[(arr.indexOf(cfg.look.accessory) + dir + arr.length) % arr.length]; }
    else if (key === 'hairColor') { const arr = D.LOOKS.hairColors; cfg.look.hairColor = arr[(arr.indexOf(cfg.look.hairColor) + dir + arr.length) % arr.length]; }
    else if (key === 'skin') { const arr = D.LOOKS.skins; cfg.look.skin = arr[(arr.indexOf(cfg.look.skin) + dir + arr.length) % arr.length]; }
    else if (key === 'shirtColor') { const arr = D.LOOKS.shirtColors; cfg.look.shirtColor = arr[(arr.indexOf(cfg.look.shirtColor) + dir + arr.length) % arr.length]; }
    else if (key === 'pantsColor') { const arr = D.LOOKS.pantsColors; cfg.look.pantsColor = arr[(arr.indexOf(cfg.look.pantsColor) + dir + arr.length) % arr.length]; }
    renderSetup();
  });
  $('char-random').onclick = () => { const n = newPlayerCfg(setup.tab); setup.chars[setup.tab] = n; renderSetup(); };
  $('char-maker').onclick = () => openMaker('setup');
  $('setup-start').onclick = () => startRunFromSetup();
}
function startRunFromSetup() {
  ensureAudio();
  const players = setup.chars.slice(0, setup.players).map((c) => ({
    name: (c.name || 'Survivor').trim().slice(0, 22) || 'Survivor', look: { ...c.look }, stats: { ...c.stats }, perk: c.perk, trait: c.trait || 'practical', kit: c.kit,
    ...(c.customId ? { customId: c.customId } : {}),
  }));
  state = G.newRun({ difficulty: setup.difficulty, players, addCompanion: setup.players === 1, carId: setup.carId, meta, companionCfg: setup.players === 1 ? null : null });
  G.saveRun(state);
  audio.play('horn', { volume: 0.6 });
  enterExplore();
}

// ================================================================== MAP ====
const MAP_W = 1180, MAP_H = 490;
function nodePos(n, layers) {
  const arr = layers[n.layer] || [n];
  const maxN = Math.max(...layers.map(l => l.length));
  const spacing = maxN >= 5 ? 90 : maxN === 4 ? 100 : maxN === 3 ? 132 : 156;
  const cy = maxN >= 5 ? 260 : 252;
  const cx = 76 + n.layer * 102;
  const y = cy + (n.idx - (arr.length - 1) / 2) * spacing;
  return { x: cx, y };
}
const OBJ_TAG = { trade: 'CAMP', siege: 'SIEGE', border: 'CANADA', loot: 'LOOT', start: 'START' };
function shortTitle(t) { return t.length > 16 ? t.slice(0, 15) + '…' : t; }

function showMap() {
  screen = 'map'; pauseOpen = false; activeEvent = null; eventResult = null; tradeStock = null;
  engine.stop(); input.enabled = false; input.resetTransient(); hideHud(); driveHud.classList.add('hidden');
  audio.setMood('map', 1);
  overlay.className = '';
  // Continuing an unfinished stop should land on that stop (with its Explore button), not skip past it.
  const cur = G.currentNode(state);
  selectedNodeId = cur && !cur.cleared ? cur.id : null;
  renderMap();
}
function renderMap() {
  const layers = state.route.layers; const all = layers.flat();
  const cur = G.currentNode(state); const reach = G.reachableNodes(state); const reachIds = new Set(reach.map(n => n.id));
  if (!selectedNodeId || !all.some(n => n.id === selectedNodeId)) selectedNodeId = reach[0]?.id || cur.id;
  const pos = new Map(all.map(n => [n.id, nodePos(n, layers)]));
  const sel = all.find(n => n.id === selectedNodeId);

  // ---- edges
  let edgesSvg = '';
  for (const [a, b] of state.edges) {
    const pa = pos.get(a), pb = pos.get(b); if (!pa || !pb) continue;
    const na = all.find(n => n.id === a), nb = all.find(n => n.id === b);
    const done = na.visited && nb.visited, on = a === cur.id && reachIds.has(b);
    const mx = (pa.x + pb.x) / 2, my = (pa.y + pb.y) / 2 - 14;
    edgesSvg += `<path class="edge ${on ? 'on' : done ? 'done' : ''}" d="M${pa.x},${pa.y} Q${mx},${my} ${pb.x},${pb.y}"/>`;
  }
  // ---- nodes
  let nodesSvg = '';
  for (const n of all) {
    const p = pos.get(n.id);
    const showLabel = n.id === cur.id || reachIds.has(n.id) || n.cleared || n.id === selectedNodeId;
    const cls = ['rnode', n.id === cur.id ? 'cur' : '', reachIds.has(n.id) ? 'reach' : '', n.cleared ? 'cleared' : '', n.id === selectedNodeId ? 'sel' : '', showLabel ? 'show-label' : '', (!reachIds.has(n.id) && n.id !== cur.id && !n.visited && !n.cleared) ? 'locked' : ''].join(' ');
    const tag = n.id === 'n0_0' ? 'START' : OBJ_TAG[n.objective] || 'LOOT';
    nodesSvg += `<g class="${cls}" data-node="${n.id}" transform="translate(${p.x},${p.y})">
      ${reachIds.has(n.id) ? '<circle class="pulse" r="24"/>' : ''}
      <circle class="nbg" r="23"/>
      <text class="nicon" y="7">${NODE_ICONS[n.type] || '📍'}</text>
      <text class="nsub" y="-31">${n.cleared ? '✓ ' : ''}${tag}</text>
      <text class="nlabel" y="42">${esc(shortTitle(n.title))}</text>
    </g>`;
  }
  // ---- layer headers + canada highlight
  let heads = '';
  const canX = 76 + 10 * 102;
  heads += `<rect class="hi-canada" x="${canX - 62}" y="52" width="124" height="${MAP_H - 92}" rx="18"/>`;
  for (let L = 0; L <= 10; L++) {
    const x = 76 + L * 102;
    const label = L === 0 ? 'START' : L === 10 ? '🍁 CANADA' : `DAY ${L}`;
    // Render labels a little larger now that the route uses the full map height.
  heads += `<text class="layer-label" x="${x}" y="26">${label}</text>`;
  }

  const cost = sel && reachIds.has(sel.id) ? G.travelCost(state, sel) : null;
  const need = G.foodNeeded(state);
  const diff = G.difficultyById(state.difficulty);
  const carDef = D.CARS[state.car.type] || D.CARS.sedan;

  overlay.innerHTML = `
  <div class="screen map-screen">
    <div class="topbar">
      <div><h1>THE ROAD NORTH</h1><div class="sub">Day ${state.day} · ${Math.round(state.km)} / ${state.totalKm} km · ${esc(diff.name)} · Morale ${Number(state.morale).toFixed(1)}</div></div>
      <div class="spacer"></div>
      <button class="btn small" id="map-codex">🏆 Codex</button>
      <button class="btn small ghost" id="map-menu">☰ Pause / Save</button>
    </div>
    <div class="map-wrap">
      <div class="map-main">
        <div class="supply-strip">${SUPPLIES.map(([k, ic, label]) => {
          const v = state.supplies[k] || 0; const warn = (k === 'food' && v < need) || (k === 'gas' && v < 4);
          return `<span class="sup ${warn ? 'warn' : ''}"><span class="i">${ic}</span><span class="k">${label}</span><b>${v}</b></span>`;
        }).join('')}</div>
        <div class="map-toolbar">
          <div class="map-legend"><span><b>●</b> You are here</span><span><b style="color:#ffb703">●</b> Reachable</span><span><b style="color:#4fd48f">✓</b> Cleared</span><span>🍁 Border: Day 10+</span></div>
          <div class="map-zoom-tip">${IS_TOUCH ? 'Tap a stop for intel · swipe map to pan' : 'Click any stop for intel · highlighted stops are reachable'}</div>
        </div>
        <div class="map-canvas-box">
          <div class="map-scroll" id="map-scroll">
            <svg id="route-svg" viewBox="0 0 ${MAP_W} ${MAP_H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Route from Florida to Canada">${heads}${edgesSvg}${nodesSvg}</svg>
          </div>
        </div>
      </div>
      <div class="map-side">${renderMapSide(sel, cur, reachIds, cost, need, carDef)}</div>
    </div>
  </div>`;

  overlay.querySelectorAll('[data-node]').forEach(g => g.addEventListener('click', () => { selectedNodeId = g.dataset.node; audio.play('click', { volume: 0.5 }); renderMap(); }));
  // On narrow screens the route map pans horizontally — start near the party's current day.
  const mapScroll = $('map-scroll');
  if (mapScroll && mapScroll.scrollWidth > mapScroll.clientWidth + 4) {
    const focus = pos.get(cur.id) || { x: 180 };
    mapScroll.scrollLeft = Math.max(0, Math.min(mapScroll.scrollWidth - mapScroll.clientWidth, ((focus.x + 170) / MAP_W) * mapScroll.scrollWidth - mapScroll.clientWidth * 0.42));
  }
  $('map-menu').onclick = () => openMapMenu();
  $('map-codex').onclick = () => { codexFrom = 'map'; renderCodexOverlay(); };
  const bt = $('btn-travel'); if (bt) bt.onclick = () => startTravel(sel);
  const be = $('btn-explore'); if (be) be.onclick = () => enterExplore();
  const br = $('btn-repair'); if (br) br.onclick = () => { const r = G.repairCar(state); audio.play(r.ok ? 'chest' : 'deny'); toast(r.msg, r.ok ? 'good' : 'warn'); if (r.ok) { G.saveRun(state); renderMap(); } };
  const bc = $('btn-camp'); if (bc) bc.onclick = () => { const r = G.campRest(state); audio.play(r.ok ? 'heal' : 'deny'); (r.lines || [r.msg]).forEach(l => toast(l, r.ok ? 'good' : 'warn')); if (r.ok) { G.saveRun(state); renderMap(); } };
}
function renderCodexOverlay() {
  codexTab = 'perks';
  renderCodex();
  const closeBtn = $('codex-close');
  if (closeBtn) closeBtn.onclick = () => { overlay.innerHTML = ''; renderMap(); };
  const back = $('codex-back'); if (back) back.addEventListener('pointerdown', (e) => { if (e.target === back) { overlay.innerHTML = ''; renderMap(); } });
}

function renderMapSide(sel, cur, reachIds, cost, need, carDef) {
  if (!sel) return '';
  const isReach = reachIds.has(sel.id), isCur = sel.id === cur.id;
  const icon = NODE_ICONS[sel.type] || '📍';
  const tag = sel.id === 'n0_0' ? 'START' : OBJ_TAG[sel.objective] || 'LOOT';
  let action = '';
  if (isReach && cost) {
    const gasOk = cost.mode === 'drive';
    const foodOk = state.supplies.food >= need;
    const note = cost.mode === 'drive'
      ? `Driving burns <b>${cost.gasCost} gas</b> and adds a day. Daily upkeep for the party is <b>${need} food</b>.${sel.objective === 'siege' ? ' <b style="color:#ffb450">⚠ This stop is a SIEGE — survive the horde to leave.</b>' : ''}${sel.objective === 'trade' ? ' A safe camp: trade with survivors and rest.' : ''}`
      : `<b style="color:#ffb450">${esc(cost.reason)}</b> You will walk ${cost.legKm} km on foot. Expect trouble on the road and tougher odds.`;
    action = `
      <div class="kv-grid">
        <div class="kv"><div class="k">Distance</div><div class="v">+${cost.legKm} km</div></div>
        <div class="kv"><div class="k">Travel mode</div><div class="v ${gasOk ? 'good' : 'warn'}">${gasOk ? '🚗 Drive' : '🚶 On foot'}</div></div>
        <div class="kv"><div class="k">Gas cost</div><div class="v ${gasOk && state.supplies.gas - cost.gasCost < 6 ? 'warn' : ''}">${gasOk ? `-${cost.gasCost} ⛽ (have ${state.supplies.gas})` : '—'}</div></div>
        <div class="kv"><div class="k">Daily food</div><div class="v ${foodOk ? '' : 'bad'}">${need} needed / ${state.supplies.food} have</div></div>
        <div class="kv"><div class="k">ETA</div><div class="v">~${cost.seconds}s</div></div>
        <div class="kv"><div class="k">Car condition</div><div class="v ${state.car.durability < state.car.maxDurability * 0.3 ? 'bad' : ''}">${Math.round(state.car.durability)} / ${state.car.maxDurability}%</div></div>
      </div>
      <div class="travel-note">${note}</div>
      <button class="btn primary big wide" id="btn-travel">${gasOk ? '🚗 HIT THE ROAD' : '🚶 WALK THE HIGHWAY'}</button>`;
  } else if (isCur) {
    action = `<div class="travel-note">${sel.cleared ? 'This stop is cleared. Pick a highlighted stop on the route to keep heading north.' : 'You are still at this stop.'}</div>
      ${!sel.cleared ? `<button class="btn primary wide" id="btn-explore">${sel.type === 'start' ? '🏁 EXPLORE THE STARTING POINT' : '▶ EXPLORE ' + esc(sel.title.toUpperCase())}</button>` : ''}`;
  } else {
    action = `<div class="travel-note">Not connected to your current position. Pick a <b style="color:var(--amber2)">highlighted</b> stop on the route.</div>`;
  }
  const canRepair = state.supplies.parts >= 1 && state.car.durability < state.car.maxDurability;
  const campBtn = isCur && sel.type === 'camp' ? `<button class="btn wide" id="btn-camp">🔥 Camp &amp; rest (+1 day, heals party)</button>` : '';
  return `
    <div class="side-title">${icon} ${esc(sel.title)} <span class="tag">${tag}</span></div>
    <div class="side-desc">${esc(sel.desc)}</div>
    <div class="kv-grid" style="grid-template-columns:repeat(3,1fr)">
      <div class="kv"><div class="k">Danger</div><div class="v ${sel.danger >= 4 ? 'bad' : sel.danger >= 2.5 ? 'warn' : ''}">${sel.danger}</div></div>
      <div class="kv"><div class="k">Caches</div><div class="v">${sel.caches}</div></div>
      <div class="kv"><div class="k">Day</div><div class="v">${sel.layer === 0 ? 'Start' : sel.layer}</div></div>
    </div>
    ${action}
    ${campBtn}
    <div class="party-hud">${state.party.map(c => partyCardHtml(c, false)).join('')}</div>
    <div class="side-actions">
      <div class="row">${canRepair ? '<button class="btn small" id="btn-repair">🔧 Repair car (1 part)</button>' : ''}<button class="btn small" id="btn-map-save">💾 Save &amp; Quit</button></div>
    </div>`;
}

function openMapMenu() {
  engine.setPaused?.(true);
  const mb = document.createElement('div'); mb.className = 'modal-back'; mb.id = 'map-menu-modal';
  mb.innerHTML = `<div class="modal" style="width:min(440px,100%)">
    <div class="modal-head"><div><div class="modal-kicker">ROAD TRIP PAUSED</div><div class="modal-title">MENU</div></div><button class="modal-x" id="mm-x">✕</button></div>
    <div class="pause-grid">
      <button class="btn" id="mm-resume">▶ Resume</button>
      <button class="btn" id="mm-codex">🏆 Codex</button>
      <button class="btn" id="mm-settings">⚙️ Settings</button>
      <button class="btn danger" id="mm-title">🏠 Save &amp; Main Menu</button>
    </div>
    <p class="note">Progress is saved automatically after every stop. Save &amp; Main Menu keeps your current run so you can continue later.</p>
  </div>`;
  overlay.appendChild(mb);
  const close = () => mb.remove();
  $('mm-x').onclick = close; $('mm-resume').onclick = close;
  mb.addEventListener('pointerdown', (e) => { if (e.target === mb) close(); });
  $('mm-codex').onclick = () => { close(); codexFrom = 'map'; renderCodexOverlay(); };
  $('mm-settings').onclick = () => { close(); openSettingsFromMap(); };
  $('mm-title').onclick = () => { G.saveRun(state); mb.remove(); showTitle(); };
}
function openSettingsFromMap() {
  const mb = document.createElement('div'); mb.className = 'modal-back'; mb.id = 'map-set-modal';
  mb.innerHTML = `<div class="modal" style="width:min(460px,100%)"><div class="modal-head"><div><div class="modal-kicker">OPTIONS</div><div class="modal-title">SETTINGS</div></div><button class="modal-x" id="ms-x">✕</button></div>
    ${audioSlidersHtml()}<div class="settings-sep"></div>${gameplaySettingsHtml()}<p class="note" style="margin-top:12px">Changes apply immediately and are saved to your profile.</p></div>`;
  overlay.appendChild(mb);
  $('ms-x').onclick = () => mb.remove();
  bindAudioSliders(() => { $('ms-x').click(); openSettingsFromMap(); });
}

// map side "save & quit" uses event delegation since id differs from side-actions binding
overlay.addEventListener('click', (e) => {
  const b = e.target.closest('#btn-map-save');
  if (b && state && screen === 'map') { G.saveRun(state); audio.play('pickup'); toast('Run saved. See you on the road!', 'good'); showTitle(); }
});

// =============================================================== PARTY UI ===
function tagHtml(c) {
  if (c.isDog) return '<span class="ptag">DOG</span>';
  if (!c.isCompanion && c.playerIndex >= 0) return `<span class="ptag p${c.playerIndex + 1}">P${c.playerIndex + 1}</span>`;
  return '<span class="ptag">AI</span>';
}
function partyCardHtml(c, showStam) {
  const l = c.look || {};
  const hp = Math.max(0, Math.round(c.hp)), maxHp = Math.round(c.maxHp || 3);
  const hearts = Array.from({ length: maxHp }, (_, i) => `<span class="heart ${i < hp ? 'on' : ''}"></span>`).join('');
  const weapon = c.isDog ? 'Bite' : (D.WEAPONS[c.melee?.id || 'fists']?.name || 'Fists') + (c.gun ? ` · ${D.WEAPONS[c.gun.id]?.name || 'Gun'}` : '');
  const sub = c.isDog ? 'Loyal hound' : `${D.PERKS.find(p => p.id === c.perk)?.name || 'Survivor'}${c.trait ? ` · ${D.TRAITS.find(t => t.id === c.trait)?.name || ''}` : ''}`;
  const col = c.isCompanion || c.isDog ? '#9aa5b8' : P_COLORS[c.playerIndex % 4];
  const portrait = c.isDog
    ? '<div class="pport pp-dog" aria-hidden="true">🐕</div>'
    : `<div class="pport" aria-hidden="true">${pixelAvatarHtml(l, 'hud')}</div>`;
  return `<div class="pcard ${c.alive === false ? 'dead' : ''}" style="border-left:3px solid ${col}">
    ${portrait}
    <div class="pinfo">
      <div class="pname">${esc(c.name)} ${tagHtml(c)}</div>
      <div class="hearts">${hearts}</div>
      <div class="pmeta">${esc(sub)} · ${esc(weapon)}</div>
      ${showStam && !c.isDog && !c.isCompanion ? `<div class="stambox"><div class="stambar" data-cid="${esc(c.id)}"></div></div>` : ''}
    </div>
  </div>`;
}
function renderPartyHud() {
  if (!state) return;
  const ph = $('party-hud'); if (!ph) return;
  ph.innerHTML = state.party.map(c => partyCardHtml(c, true)).join('');
  stamBars = new Map();
  ph.querySelectorAll('.stambar').forEach(b => stamBars.set(b.dataset.cid, b));
  renderHudSupplies();
}
function renderHudSupplies() {
  const hs = $('hud-supplies'); if (!hs || !state) return;
  const thrown = Object.values(D.THROWABLES).filter(t => (state.throwables?.[t.id] || 0) > 0)
    .map(t => `<span class="sup throw" title="${esc(t.name)}"><span class="i">${t.icon}</span><b>${state.throwables[t.id]}</b></span>`).join('');
  hs.innerHTML = SUPPLIES.filter(([k]) => ['food', 'gas', 'med', 'money', 'parts', 'ammoPistol', 'ammoRifle', 'shells'].includes(k)).map(([k, ic, label]) => {
    const v = state.supplies[k] || 0; if (['ammoRifle', 'shells'].includes(k) && v === 0 && !state.party.some(c => c.gun && D.WEAPONS[c.gun.id].ammo === k)) return '';
    return `<span class="sup" title="${label}"><span class="i">${ic}</span><b>${v}</b></span>`;
  }).join('') + thrown;
}
function updateStaminaBars() {
  if (!engine.entities) return;
  for (const e of engine.entities) {
    const bar = stamBars.get(e.char.id); if (!bar) continue;
    bar.style.width = `${Math.round(clamp(e.stam, 0, 100))}%`;
    bar.style.background = e.stam < 20 ? 'linear-gradient(90deg,#ff4d5e,#ff8a5a)' : 'linear-gradient(90deg,#ffb703,#ffe08a)';
  }
}

// ================================================================ TRAVEL ====
function startTravel(node) {
  ensureAudio();
  const plan = G.prepareTravel(state, node.id); if (!plan) return;
  if (plan.mode === 'drive') {
    screen = 'drive'; pauseOpen = false; overlay.className = ''; overlay.innerHTML = '';
    hideHud(); driveHud.classList.remove('hidden');
    input.enabled = true; input.resetTransient();
    driveCtx = { node, plan };
    $('drive-title').textContent = `DAY ${state.day} → ${state.day + 1} · ${plan.legKm} KM`;
    $('drive-dest').textContent = `→ ${node.title}`;
    audio.setMood('drive', 1);
    engine.startDrive(state, plan, node, driveHooks);
  } else startWalkTravel(node, plan);
}
const driveHooks = {
  meta,
  onToast: (t, k) => toast(t, k),
  onDriveHud: (d) => {
    if (screen !== 'drive') return;
    $('drive-bar-fill').style.width = `${(d.progress * 100).toFixed(1)}%`;
    $('drive-car-marker').style.left = `${(d.progress * 100).toFixed(1)}%`;
    $('drive-speed').textContent = Math.round(d.speed * 3.4);
    const dur = Math.max(0, Math.round(d.durability));
    const de = $('drive-durability'); de.textContent = `${dur}%`; de.style.color = dur < 30 ? '#ff6a6a' : dur < 60 ? '#ffb703' : '#4fd48f';
    $('drive-crashes').textContent = d.crashes;
  },
  onDriveDone: () => {
    if (screen !== 'drive') return;
    setTimeout(() => { if (screen !== 'drive') return; engine.stop(); driveHud.classList.add('hidden'); input.enabled = false; driveCtx = null; arriveLeg(); }, 420);
  },
};
function startWalkTravel(node, plan) {
  screen = 'walk'; overlay.className = '';
  const lines = [
    costWalkLine(state, node),
    `You shoulder what you can carry and head north toward ${node.title}.`,
    'The highway is quiet. Too quiet. A shopping cart rolls by for no reason.',
    'A rusted sign reads "NEXT STOP: HOPE". Someone has crossed out "HOPE".',
    'One foot in front of the other. Canada is not going to drive itself — oh wait.',
  ];
  overlay.innerHTML = `<div class="screen walk-screen">
    <div class="walk-card">
      <div class="walk-head"><div class="walk-ic">🚶</div><div><div class="modal-kicker">ON FOOT · DAY ${state.day} → ${state.day + 1}</div><div class="walk-title">WALKING THE HIGHWAY</div><div class="walk-route">${esc(G.currentNode(state).title)} → ${esc(node.title)} · ${plan.legKm} km</div></div></div>
      <div class="walk-lines" id="walk-lines"></div>
      <div class="walk-bar"><div class="walk-bar-fill" id="walk-bar-fill"></div></div>
      <div style="display:flex;justify-content:flex-end;margin-top:14px"><button class="btn small" id="btn-walk-skip">Skip ahead →</button></div>
    </div>
  </div>`;
  audio.setMood('drive', 0.5);
  walkCtx = { t: 0, dur: 5.6, node, plan, shown: 0, lines, timer: null };
  $('btn-walk-skip').onclick = () => finishWalk();
  walkCtx.timer = setInterval(() => {
    if (!walkCtx) return;
    walkCtx.t += 0.1;
    const p = Math.min(1, walkCtx.t / walkCtx.dur);
    const fill = $('walk-bar-fill'); if (fill) fill.style.width = `${(p * 100).toFixed(1)}%`;
    const want = Math.floor(p * lines.length) + 1;
    while (walkCtx.shown < want && walkCtx.shown < lines.length) {
      const d = document.createElement('div'); d.className = 'walk-line'; d.textContent = lines[walkCtx.shown];
      const box = $('walk-lines'); if (box) box.appendChild(d);
      walkCtx.shown++;
    }
    if (p >= 1) finishWalk();
  }, 100);
}
function costWalkLine(s, node) { return `The car is staying put: ${s.car.broken || s.car.durability <= 0 ? 'it is busted' : 'there is not enough gas for the drive'}. Boots it is.`; }
function finishWalk() {
  if (!walkCtx) return;
  clearInterval(walkCtx.timer); walkCtx = null;
  overlay.innerHTML = ''; arriveLeg();
}

function arriveLeg() {
  const pending = state.pending;
  const evId = pending?.eventId || null;
  const mode = pending?.mode || 'drive';
  const upkeepLines = G.commitTravel(state) || [];
  const node = G.currentNode(state);
  // all players starved? defeat
  if (G.livingCount(state) === 0) {
    const sum = G.endRun(state, false, 'Hunger finished what the zombies started.', meta);
    showResults(sum); return;
  }
  G.saveRun(state);
  if (evId) {
    const ev = G.eventById(evId);
    if (ev) { activeEvent = ev; eventUpkeep = upkeepLines; showEventModal(ev); return; }
  }
  // No road event this leg: surface the upkeep briefly on arrival.
  for (const line of upkeepLines) toast(line, /hungry|hunger|collapses|dies|poisonous|walks off|argument/i.test(line) ? 'warn' : 'info');
  if (mode === 'walk') toast(`Arrived on foot — ${state.supplies.food} food left, ${state.car.durability <= 0 ? 'car is busted' : 'car is waiting back at the last stop'}.`, 'info');
  enterExplore();
}

// ================================================================ EVENTS ====
function showEventModal(ev) {
  screen = 'event'; input.enabled = false; input.resetTransient(); hideHud();
  audio.setMood('map', 1);
  overlay.className = '';
  const choices = ev.choices.map((c, i) => ({ c, i })).filter(({ c }) => !c.show || c.show(state));
  overlay.innerHTML = `
  <div class="modal-back" style="background:rgba(4,7,14,0.82);backdrop-filter:blur(7px)">
    <div class="modal">
      <div class="modal-head">
        <div style="display:flex;gap:14px;align-items:center"><div class="ev-icon">${ev.icon || '❓'}</div><div><div class="modal-kicker">ROAD EVENT · ${esc((ev.tone || 'mystery').toUpperCase())}</div><div class="modal-title">${esc(ev.title)}</div></div></div>
      </div>
      <div class="modal-text">${esc(ev.text(state))}</div>
      <div class="choice-list">${choices.map(({ c, i }) => {
        const dis = c.disabled ? c.disabled(state) : null;
        return `<button class="choice" data-choice="${i}" ${dis ? 'disabled' : ''}><span class="ctag">${esc(c.tag || 'Choice')}</span><span class="ctext">${esc(c.label)}</span>${dis ? `<span class="chint">${esc(dis)}</span>` : c.hint ? `<span class="chint">${esc(c.hint)}</span>` : ''}</button>`;
      }).join('')}</div>
      ${eventUpkeep.length ? `<div class="note" style="margin-top:14px;border-top:1px solid var(--line);padding-top:10px">On the road: ${eventUpkeep.map(esc).join(' ')}</div>` : ''}
    </div>
  </div>`;
  overlay.querySelectorAll('[data-choice]').forEach(b => b.onclick = () => {
    const c = ev.choices[+b.dataset.choice];
    chooseEvent(ev, c);
  });
}
function chooseEvent(ev, choice) {
  try {
    const res = G.resolveEventChoice(state, ev, choice, G.makeCtx());
    eventResult = res;
    audio.play(res.tone === 'bad' ? 'hurt' : res.tone === 'good' ? 'levelup' : 'click', { volume: 0.7 });
  } catch (err) {
    console.error('event resolve failed', err);
    eventResult = { text: 'The road provides nothing today.', tone: 'neutral', lines: [] };
  }
  renderEventResult(ev);
}
function chipClass(line) {
  const neg = /^-|loses|dies|Morale -|Car -|hungry|walk off|Starving|Everyone goes/i.test(line);
  return neg ? 'chip neg' : 'chip';
}
function renderEventResult(ev) {
  const r = eventResult;
  overlay.className = '';
  overlay.innerHTML = `
  <div class="modal-back" style="background:rgba(4,7,14,0.82);backdrop-filter:blur(7px)">
    <div class="modal">
      <div class="modal-head">
        <div style="display:flex;gap:14px;align-items:center"><div class="ev-icon">${r.tone === 'good' ? '🎉' : r.tone === 'bad' ? '💀' : ev.icon || '🛣️'}</div><div><div class="modal-kicker">${esc(ev.title)} · OUTCOME</div><div class="modal-title">${r.tone === 'good' ? 'GOOD NEWS' : r.tone === 'bad' ? 'OUCH' : 'AND SO ON'}</div></div></div>
      </div>
      <div class="result-box ${r.tone || ''}">
        <div style="font-size:15px;line-height:1.65;color:#dde3ef">${esc(r.text)}</div>
        ${(r.lines && r.lines.length) ? `<div class="result-lines">${r.lines.map(l => `<span class="${chipClass(l)}">${esc(l)}</span>`).join('')}</div>` : ''}
      </div>
      <div class="note" style="margin-top:12px">Party: ${state.party.map(c => `<b style="color:#e9edf5">${esc(c.name)}</b> ${'❤'.repeat(Math.max(0, Math.round(c.hp)))}`).join(' · ')}</div>
      <div style="display:flex;justify-content:flex-end;margin-top:16px"><button class="btn primary big" id="ev-continue">CONTINUE →</button></div>
    </div>
  </div>`;
  $('ev-continue').onclick = () => {
    activeEvent = null; eventResult = null;
    if (G.livingCount(state) === 0) {
      const sum = G.endRun(state, false, 'The road claimed everyone.', meta);
      showResults(sum); return;
    }
    G.saveRun(state);
    enterExplore();
  };
}

// =============================================================== EXPLORE ====
const exploreHooks = {
  meta,
  onHud: () => { renderPartyHud(); },
  onPartyChanged: () => { renderPartyHud(); },
  onToast: (t, k) => toast(t, k),
  onTrade: () => openTrade(),
  onExit: () => handleNodeExit(),
  onDefeat: () => handleDefeat(),
  onFrame: () => onExploreFrame(),
};

function objectiveInfo(l) {
  if (l.type === 'start') return { kicker: 'STARTING POINT', title: 'Load up', sub: 'Loot what you can, then get back to the car.' };
  if (l.objective === 'trade') return { kicker: 'CAMP · SAFE ZONE', title: 'Trade at the camp', sub: 'Find Wanda the Trader, stock up, then leave when ready.' };
  if (l.objective === 'siege') return { kicker: 'SIEGE', title: 'Survive the horde', sub: 'Hold out until the timer ends, then reach the car.' };
  if (l.objective === 'border') return { kicker: 'FINAL STAND · CANADA', title: 'Break through the border', sub: 'Survive the final horde, then cross the gate.' };
  return { kicker: 'LOOT RUN', title: 'Loot & survive', sub: `Grab supplies (${l.caches} caches), then get back to the car.` };
}
function enterExplore() {
  screen = 'explore'; pauseOpen = false; activeEvent = null; eventResult = null; tradeStock = null;
  lastTimer = ''; lastExitOpen = null; promptKey = '';
  loc = G.getLocation(state, G.currentNode(state));
  overlay.className = ''; overlay.innerHTML = '';
  driveHud.classList.add('hidden'); hud.classList.remove('hidden');
  if (IS_TOUCH) hud.classList.add('touch-on');
  input.enabled = true; input.resetTransient();
  const info = objectiveInfo(loc);
  $('obj-kicker').textContent = info.kicker; $('obj-title').textContent = info.title; $('obj-sub').textContent = info.sub;
  const siege = loc.objective === 'siege' || loc.objective === 'border';
  $('siege-banner').classList.toggle('hidden', !siege);
  if (siege) { $('siege-label').textContent = loc.objective === 'border' ? 'FINAL HORDE!' : 'SIEGE!'; $('siege-sub').textContent = loc.type === 'border' ? 'Hold the border until the barrier lifts' : 'Survive until the timer runs out'; $('siege-time').textContent = `0:${String(Math.floor(loc.siegeTime || 50)).padStart(2, '0')}`; }
  $('prompt').classList.add('hidden');
  renderPartyHud();
  updateDrtStatus(true);
  audio.setMood(siege ? 'horde' : 'explore', loc.objective === 'border' ? 1.4 : siege ? 1.15 : 1);
  engine.startExplore(state, loc, exploreHooks);
  if (loc.type !== 'start' && !siege) toast(`${loc.title} — ${info.sub}`, 'info');
  else if (loc.type === 'start') toast('Loot the crates with E, then get in the car (E) to hit the road.', 'info');
}

function openTrade() {
  ensureAudio();
  if (!tradeStock || tradeStock._node !== state.currentNodeId) { tradeStock = G.generateTradeStock(state); tradeStock._node = state.currentNodeId; }
  engine.setPaused(true); input.resetTransient();
  overlay.className = '';
  overlay.innerHTML = `<div class="modal-back" id="trade-back" style="background:rgba(4,7,14,0.6)">
    <div class="modal wide" id="trade-modal">
      <div class="modal-head">
        <div><div class="modal-kicker">CAMP · WANDA THE TRADER</div><div class="modal-title">"EVERYTHING HAS A PRICE, HONEY."</div></div>
        <button class="modal-x" id="trade-x">✕</button>
      </div>
      <div class="offer-list" id="offer-list"></div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:16px;flex-wrap:wrap">
        <div class="note">You have ${SUPPLIES.map(([k, ic, label]) => `${ic} <b>${state.supplies[k] || 0}</b>`).join(' · ')}</div>
        <button class="btn" id="trade-close">Done trading</button>
      </div>
    </div>
  </div>`;
  const renderOffers = () => {
    const list = $('offer-list'); if (!list) return;
    list.innerHTML = tradeStock.map(o => {
      const afford = !o.bought && G.canAfford(state, o.give);
      const give = Object.entries(o.give).map(([k, v]) => `${v} ${SUP_LABEL[k] || k}`).join(' + ');
      const get = Object.entries(o.get).map(([k, v]) => k === 'weaponMystery' ? 'Mystery Weapon' : `${v} ${SUP_LABEL[k] || k}`).join(' + ');
      const broke = !o.bought && !afford;
      return `<div class="offer ${afford ? 'ok' : ''} ${o.bought ? 'bought' : ''}">
        <div class="oi">${o.icon}</div>
        <div class="oinfo"><div class="onm">${esc(o.title)}</div><div class="ods">${esc(o.desc)}</div><div class="ocost" style="${broke ? 'color:#ff8a8a' : ''}">Give: ${esc(give)} → Get: ${esc(get)}</div></div>
        <button class="btn small ${afford ? 'amber' : ''}" data-offer="${o.uid}" ${afford ? '' : 'disabled'}>${o.bought ? 'SOLD' : 'Trade'}</button>
      </div>`;
    }).join('');
    list.querySelectorAll('[data-offer]').forEach(b => b.onclick = () => {
      const o = tradeStock.find(x => x.uid === b.dataset.offer); if (!o) return;
      const prevNode = state.currentNodeId;
      const curNode = G.currentNode(state);
      const res = G.applyTrade(state, o);
      audio.play(res.ok ? 'trade' : 'deny');
      if (res.ok) { (res.lines || []).forEach(l => toast(l, 'loot')); tradeStock._node = state.currentNodeId; }
      else toast(res.msg, 'warn');
      renderOffers(); renderPartyHud();
    });
  };
  renderOffers();
  const closeTradeFn = () => closeTrade();
  $('trade-x').onclick = closeTradeFn; $('trade-close').onclick = closeTradeFn;
  $('trade-back').addEventListener('pointerdown', (e) => { if (e.target === $('trade-back')) closeTradeFn(); });
}
function closeTrade() {
  const modal = $('trade-back'); if (modal) modal.remove();
  if (screen === 'explore') { engine.setPaused(false); input.resetTransient(); }
}

function updateDrtStatus(force = false) {
  if (!state) return;
  const m = Number(state.morale) || 0;
  const face = m >= 4 ? ':3' : m >= 2.5 ? ':|' : ':(';
  const km = Math.max(0, Math.round((state.totalKm || 0) - (state.km || 0)));
  const day = `DAY ${state.day || 1} · ${km} KM TO CANADA`;
  const key = `${face}|${day}`;
  if (!force && key === drtStatusKey) return;
  drtStatusKey = key;
  const f = $('drt-face'), d = $('drt-day'), box = $('drt-status');
  if (f) f.textContent = face;
  if (d) d.textContent = day;
  if (box) { box.classList.toggle('mid', m >= 2.5 && m < 4); box.classList.toggle('low', m < 2.5); }
}

function onExploreFrame() {
  if (screen !== 'explore' || !engine) return;
  // reference-style top-left morale / distance tag
  updateDrtStatus();
  // prompt
  const pr = engine.prompt;
  const key = pr ? `${pr.type}|${pr.label}|${pr.locked ? 1 : 0}|${pr.playerIndex ?? 0}` : '';
  if (key !== promptKey) {
    promptKey = key; const el = $('prompt');
    if (!pr) el.classList.add('hidden');
    else {
      el.classList.remove('hidden'); el.classList.toggle('locked', !!pr.locked);
      $('prompt-text').textContent = pr.label;
      const pi = pr.playerIndex ?? 0;
      $('prompt-key').textContent = pr.locked ? '🔒' : (IS_TOUCH ? 'USE' : pi === 0 ? 'E' : pi === 1 ? '/' : 'A');
    }
  }
  // siege timer
  if (engine.siegeActive) {
    const t = Math.max(0, engine.siegeLeft);
    const txt = `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
    if (txt !== lastTimer) { lastTimer = txt; $('siege-time').textContent = txt; $('siege-banner').classList.toggle('urgent', t <= 10 && t > 0); }
    if (engine.exitOpen !== lastExitOpen) {
      lastExitOpen = engine.exitOpen;
      $('siege-sub').textContent = engine.exitOpen ? (loc.type === 'border' ? 'The barrier is up — cross into Canada!' : 'The way is open — get to the car!') : (loc.type === 'border' ? 'Hold the border until the barrier lifts' : 'Survive until the timer runs out');
    }
  }
  updateStaminaBars();
  drawMinimap();
}

function drawMinimap() {
  const mm = engine.getMinimap(); if (!mm || !mmCtx) return;
  const ctx = mmCtx, W = 176, H = 176;
  ctx.clearRect(0, 0, W, H);
  const b = mm.bounds; const pad = 2;
  const sx = (W - pad * 2) / (b.maxX - b.minX), sz = (H - pad * 2) / (b.maxZ - b.minZ);
  const X = (x) => pad + (x - b.minX) * sx, Z = (z) => pad + (z - b.minZ) * sz;
  // grid
  ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 1;
  for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(0, H * i / 4); ctx.lineTo(W, H * i / 4); ctx.moveTo(W * i / 4, 0); ctx.lineTo(W * i / 4, H); ctx.stroke(); }
  // border frame
  ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.strokeRect(X(b.minX), Z(b.minZ), (b.maxX - b.minX) * sx, (b.maxZ - b.minZ) * sz);
  // exit
  if (mm.exit) {
    const ex = X(mm.exit.x), ez = Z(mm.exit.z);
    ctx.fillStyle = mm.exitOpen ? 'rgba(79,212,143,0.22)' : 'rgba(255,90,90,0.2)';
    ctx.beginPath(); ctx.arc(ex, ez, 11, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = mm.exitOpen ? '#4fd48f' : '#ff6a6a'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = mm.exitOpen ? '#4fd48f' : '#ff6a6a'; ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('EXIT', ex, ez + 3);
  }
  // loot
  for (const l of mm.loot) {
    if (l.opened) continue;
    ctx.fillStyle = '#ffc94d'; ctx.beginPath(); ctx.arc(X(l.x), Z(l.z), 3.2, 0, Math.PI * 2); ctx.fill();
  }
  if (mm.rescue && !mm.rescue.rescued) { ctx.fillStyle = '#6fe3ff'; ctx.beginPath(); ctx.arc(X(mm.rescue.x), Z(mm.rescue.z), 3.6, 0, Math.PI * 2); ctx.fill(); }
  if (mm.npc) { ctx.fillStyle = '#b58cff'; ctx.beginPath(); ctx.arc(X(mm.npc.x), Z(mm.npc.z), 3.8, 0, Math.PI * 2); ctx.fill(); }
  // enemies
  for (const e of mm.enemies) {
    if (e.dead) continue;
    ctx.fillStyle = e.human ? '#ff9a3d' : '#ff4d5e';
    ctx.beginPath(); ctx.arc(X(e.x), Z(e.z), e.brute ? 3.6 : 2.3, 0, Math.PI * 2); ctx.fill();
  }
  // players
  for (const p of mm.players) {
    if (!p.alive) continue;
    const px = X(p.x), pz = Z(p.z);
    const col = p.human ? P_COLORS[p.idx % 4] : '#dfe5f1';
    ctx.beginPath(); ctx.arc(px, pz, p.human ? 4.6 : 3.4, 0, Math.PI * 2);
    ctx.fillStyle = col; ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = '#0a0d16'; ctx.stroke();
    if (p.leader) { ctx.beginPath(); ctx.arc(px, pz, 7.2, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 1.2; ctx.stroke(); }
  }
}

function handleNodeExit() {
  if (!state) return;
  const node = G.currentNode(state);
  const wasFinal = !!node.isFinal;
  engine.stop(); input.enabled = false; hideHud();
  G.finishNode(state);
  if (wasFinal) {
    const sum = G.endRun(state, true, 'You made it across the border!', meta);
    showResults(sum);
  } else {
    audio.play('levelup', { volume: 0.6 });
    toast(`${node.title} cleared! Pick your next stop.`, 'good');
    showMap();
  }
}
function handleDefeat() {
  if (!state) return;
  engine.stop(); input.enabled = false; hideHud();
  const sum = G.endRun(state, false, 'The party fell on the road.', meta);
  showResults(sum);
}

// ================================================================= PAUSE ====
function openPause() {
  if (screen !== 'explore' && screen !== 'drive') return;
  pauseOpen = true; engine.setPaused(true); input.resetTransient();
  overlay.className = '';
  const inDrive = screen === 'drive';
  const mb = document.createElement('div'); mb.className = 'modal-back'; mb.id = 'pause-modal';
  mb.innerHTML = `<div class="modal" style="width:min(480px,100%)">
    <div class="modal-head"><div><div class="modal-kicker">${inDrive ? 'ON THE ROAD' : esc(loc?.title || '').toUpperCase()}</div><div class="modal-title">PAUSED</div></div></div>
    <div class="pause-grid">
      <button class="btn primary" id="pause-resume">▶ Resume</button>
      <button class="btn" id="pause-settings">⚙️ Settings</button>
      <button class="btn" id="pause-help">🎮 Controls</button>
      <button class="btn danger" id="pause-quit">🏠 Save &amp; Quit to Menu</button>
    </div>
    <div id="pause-extra"></div>
    <p class="note" style="margin-top:10px">${inDrive ? 'Quitting during a drive does not spend gas or food — you will be back at the previous stop.' : 'Save & Quit keeps your party, supplies and position at this stop. You can continue exploring from the map.'}</p>
  </div>`;
  overlay.appendChild(mb);
  $('pause-resume').onclick = () => closePause();
  $('pause-settings').onclick = () => { const ex = $('pause-extra'); ex.innerHTML = `<div class="card" style="background:var(--panel2);margin-top:4px">${audioSlidersHtml()}<div class="settings-sep"></div>${gameplaySettingsHtml()}</div>`; bindAudioSliders(() => openPauseRefresh()); };
  $('pause-help').onclick = () => { const ex = $('pause-extra'); ex.innerHTML = `<div class="card" style="background:var(--panel2);margin-top:4px"><div class="note" style="line-height:1.75"><b style="color:var(--amber2)">P1</b> WASD move · F/LMB melee · R/RMB shoot · Q throw · E use · Space dodge · Shift sprint · H heal · G squad · Z/X camera<br><b style="color:var(--amber2)">P2</b> Arrows · , melee · . shoot · \\\\ throw · / use · RCtrl dodge · RShift sprint · RAlt heal<br><b style="color:var(--amber2)">Gamepads</b> Stick move · X melee · Y shoot · B use · A dodge · LB throw · RT sprint · D-pad ↑ heal · D-pad ↓ squad · Start pause</div></div>`; };
  $('pause-quit').onclick = () => {
    if (screen === 'explore' && state) { try { G.saveRun(state); } catch { /* */ } }
    closePause(false); engine.stop(); showTitle();
  };
  mb.addEventListener('pointerdown', (e) => { if (e.target === mb) closePause(); });
}
function openPauseRefresh() { const p = pauseOpen; closePause(false); openPause(); }
function closePause(unpause = true) {
  const mb = $('pause-modal'); if (mb) mb.remove();
  pauseOpen = false;
  if (unpause && (screen === 'explore' || screen === 'drive')) { engine.setPaused(false); input.resetTransient(); }
}

// =============================================================== RESULTS ====
function showResults(sum) {
  screen = 'results'; pauseOpen = false; input.enabled = false; input.resetTransient();
  engine.stop(); hideHud(); driveHud.classList.add('hidden'); overlay.className = '';
  audio.setMood(sum.victory ? 'victory' : 'defeat', 1);
  audio.play(sum.victory ? 'victory' : 'defeat');
  const win = sum.victory;
  // clear saved run already done by endRun
  overlay.innerHTML = `
  <div class="screen results scroll">
    <div class="result-card">
      <div class="result-kicker">${win ? 'RUN COMPLETE · MADE IT TO CANADA' : 'RUN OVER · THE ROAD WINS'}</div>
      <div class="result-title ${win ? 'win' : 'lose'}">${win ? 'MAPLE LEAF VICTORY' : 'END OF THE ROAD'}</div>
      <div class="result-ending">${esc(sum.endingText || sum.reason)}</div>
      <div class="score-row">
        <div><div class="score-lbl">Final score</div><div class="score-big">${sum.score.toLocaleString()}</div></div>
        <div class="note">${sum.parts.some(p => p.label.includes('Speed') && p.value > 0) || win ? '' : ''}${sum.newBest ? '<span class="chip" style="margin-left:8px">🏆 NEW BEST!</span>' : ''}${sum.unlockedHell ? '<span class="chip" style="margin-left:8px">🔥 ROAD TO HELL UNLOCKED!</span>' : ''}</div>
        <div class="zombo-badge">+${sum.zomboEarned} 🧠<small>ZOMBO POINTS</small></div>
      </div>
      <table class="parts-table"><tbody>${sum.parts.map(p => `<tr><td>${esc(p.label)}<span class="dt">${esc(p.detail)}</span></td><td>${p.value > 0 ? '+' : ''}${Math.round(p.value).toLocaleString()}</td></tr>`).join('')}</tbody></table>
      <div class="result-cols">
        <div>
          <div class="score-lbl" style="margin-bottom:6px">Survivors</div>
          ${sum.survivors.length ? sum.survivors.map(s => `<div class="survivor-row"><span>${esc(s.name)}</span><span>${s.hp}/${s.maxHp} HP</span></div>`).join('') : '<div class="note">Nobody made it. The road remembers.</div>'}
          <div class="note" style="margin-top:8px">Days on the road: <b>${sum.days}</b> · Distance: <b>${sum.km} km</b> · Kills: <b>${sum.kills}</b> · Lost: <b>${sum.dead}</b></div>
        </div>
        <div>
          <div class="score-lbl" style="margin-bottom:6px">Progression</div>
          ${(sum.leveledPerks && sum.leveledPerks.length) ? sum.leveledPerks.map(l => `<div class="levelup">▲ ${esc(l)}</div>`).join('') : '<div class="note">Use perks in the field to level them up.</div>'}
          <div class="note" style="margin-top:8px">Zombo bank: <b>${meta.zombo}</b> · Wins: <b>${meta.wins}</b></div>
        </div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end">
        <button class="btn" id="res-codex">🏆 Spend Zombo in Codex</button>
        <button class="btn" id="res-title">🏠 Main Menu</button>
        <button class="btn primary big" id="res-again">NEW ROAD TRIP →</button>
      </div>
    </div>
  </div>`;
  $('res-again').onclick = () => { initSetup(); showSetup(); };
  $('res-title').onclick = () => showTitle();
  $('res-codex').onclick = () => { codexFrom = 'results'; codexFromScreen = 'results'; showCodex('perks'); };
}
let codexFromScreen = 'title';

// Codex overlay close when opened from non-title screens must return to the right screen
const _renderCodex = renderCodex;
renderCodex = function () {
  _renderCodex();
  if (codexFrom !== 'title') {
    const closeBtn = $('codex-close');
    const backFn = () => {
      overlay.innerHTML = '';
      if (codexFrom === 'results') showResults(meta._lastSummary || { victory: false, reason: '', endingText: '', parts: [], survivors: [], days: 0, km: 0, kills: 0, dead: 0, score: 0, zomboEarned: 0, leveledPerks: [] });
      else renderMap();
    };
    if (closeBtn) closeBtn.onclick = backFn;
    const back = $('codex-back'); if (back) back.addEventListener('pointerdown', (e) => { if (e.target === back) backFn(); });
  }
};

// fix: keep last summary for codex from results
const _showResults = showResults;
showResults = function (sum) { meta._lastSummary = sum; _showResults(sum); };

// ------------------------------------------------------------------ GO! ----
// Runtime verification hook: always available (dev and production builds).
window.__DRN__ = {
  get state() { return state; }, get engine() { return engine; }, get input() { return input; },
  get screen() { return screen; }, get loc() { return loc; }, get meta() { return meta; },
};
boot();
