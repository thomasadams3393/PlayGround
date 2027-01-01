// PRIMORDIA — Stage 1 Cell Creator / Genome editor
import { CELL_PARTS, PART_ORDER, addCellPart, removePartPair, computeCellStats, partGroups, starterSpecies } from './data.js';
import { drawCell } from './cell-render.js';
import { deepClone, escapeHtml } from './util.js';

const ICONS = {
  flagellum: '<path d="M3 15c4-11 8 11 14-2s7 3 9-2"/><circle cx="3" cy="15" r="1.6" fill="currentColor"/>',
  cilia: '<path d="M5 20l3-7M11 21l2-9M17 20l2-8M22 18l2-6"/><path d="M4 21h20" opacity=".5"/>',
  jet: '<path d="M5 10h12l4 4-4 4H5z"/><path d="M5 12l-4 2 4 2M23 14l4 3M23 14l4-3" opacity=".85"/>',
  spike: '<path d="M3 20L22 8l-8 12z"/><path d="M5 19l6-6" opacity=".5"/>',
  poison: '<circle cx="15" cy="15" r="7"/><circle cx="13" cy="13" r="1.6" fill="currentColor"/><circle cx="18" cy="16" r="1.3" fill="currentColor"/><circle cx="23" cy="8" r="2" opacity=".7"/>',
  electric: '<path d="M14 2L5 15h7l-2 8 10-13h-7z"/>',
  mouth_herb: '<path d="M4 14a10 10 0 0 1 18 0"/><path d="M7 14h12M10 11v6M14 11v6M18 11v6" opacity=".8"/>',
  mouth_carn: '<path d="M4 8c7 0 12 3 18 6-6 3-11 6-18 6z"/><path d="M9 10l2 4-2 1M14 12l2 4-2 1M19 14l2 3-2 1" fill="currentColor"/>',
  mouth_omni: '<path d="M4 14c0-7 16-7 18 0-2 7-18 7-18 0z"/><path d="M8 10l1.5 4M12 8.5l1 4.5M16 9l1 4M20 11l1 3" fill="currentColor"/>',
  eye: '<path d="M2 14c6-8 18-8 24 0-6 8-18 8-24 0z"/><circle cx="14" cy="14" r="4"/><circle cx="15" cy="13" r="1.4" fill="#fff"/>',
  crown: '<path d="M6 24c0-6 12-6 12 0s12 6 12 0" transform="translate(-4 -2)"/><path d="M20 24c0-6-12-6-12 0s-12 6-12 0" transform="translate(4 -2)"/><path d="M10 8h8M10 13h8M10 18h8" opacity=".8"/>'
};
export function partIcon(type) {
  return `<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[type] || '<circle cx="14" cy="14" r="7"/>'}</svg>`;
}

export function openCellCreator(app, controller) {
  const save = controller.save;
  let editing = deepClone(save.species);
  let budget = save.dna;
  let committed = false;
  const startDna = budget;
  const CATS = ['Mobility', 'Diet', 'Defense', 'Sense', 'Genesis'];

  const html = `
    <div class="creator">
      <div class="creator-col left creator-panel" id="cc-palette"></div>
      <div class="creator-col">
        <div class="creator-stage" id="cc-stage">
          <canvas id="cell-preview"></canvas>
          <div class="drop-flash"></div>
          <div class="stage-badges" id="cc-badges"></div>
          <div class="stage-id">GENOME PREVIEW<br><span style="color:var(--teal)">LIVE</span></div>
          <div class="drop-hint">DRAG A PART ONTO THE CELL · POSITION LOCKS TO ITS ANGLE</div>
        </div>
        <div class="creator-foot">
          <div class="dna-meter">DNA RESERVE <b id="cc-dna">${budget}</b></div>
          <span class="pill teal" id="cc-spent">0 SPENT</span>
          <div class="spacer"></div>
          <button class="btn btn-ghost btn-sm" id="cc-reset">RESET GENOME</button>
          <button class="btn btn-primary" id="cc-done">SEAL GENOME ✓</button>
        </div>
        <div class="creator-tip">Mirrored parts are charged once per pair and refunded once on removal. Your starting genome is free; later adaptations cost DNA. Drag parts onto the preview, or tap to auto-place.</div>
      </div>
      <div class="creator-col right creator-panel" id="cc-stats"></div>
    </div>`;

  const modal = app.openModal({
    kicker: 'CELLBOUND · CALL MATE', title: 'CELL CREATOR',
    subtitle: 'Shape the genome of your lineage. Every adaptation changes how it moves, hunts and survives.',
    html, className: 'wide', onClose: () => {
      if (!committed) commit();
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('resize', sizeCanvas);
    }
  });
  const root = modal.el;
  const stage = root.querySelector('#cc-stage');
  const canvas = root.querySelector('#cell-preview');
  const ctx = canvas.getContext('2d');
  let raf = 0, t0 = performance.now();

  function sizeCanvas() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = stage.clientWidth || 600, h = stage.clientHeight || 430;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', sizeCanvas);
  requestAnimationFrame(() => { sizeCanvas(); refresh(); });

  const cats = CATS.filter(c => c !== 'Genesis' || editing.genesis);
  const palette = root.querySelector('#cc-palette');
  function paletteHtml() {
    return cats.map(cat => {
      const items = PART_ORDER.filter(k => CELL_PARTS[k].cat === cat);
      return `<div class="part-cat"><span>${cat.toUpperCase()}</span><div class="part-grid">${items.map(k => {
        const d = CELL_PARTS[k]; const locked = d.special && !editing.genesis; const owned = editing.parts.some(p => p.type === k && !p.isMirror);
        return `<button class="part-card ${budget < d.cost || locked ? 'unaffordable' : ''} ${owned ? 'owned' : ''}" data-part="${k}" draggable="${!locked && budget >= d.cost}" title="${escapeHtml(d.desc)}">
          <span class="pc-ic" style="color:${cat === 'Genesis' ? '#ffd66e' : cat === 'Defense' ? '#ff9a8b' : cat === 'Sense' ? '#9fc9ff' : 'var(--teal)'}">${partIcon(k)}</span>
          <b>${escapeHtml(d.name)}</b><span>${locked ? 'LOCKED' : owned && d.unique ? 'OWNED' : d.cost === 0 ? 'GENESIS' : d.cost + ' DNA'}</span>
        </button>`;
      }).join('')}</div></div>`;
    }).join('');
  }

  function refresh() {
    const stats = computeCellStats(editing);
    palette.innerHTML = paletteHtml();
    root.querySelector('#cc-dna').textContent = budget;
    const spent = startDna - budget;
    const sp = root.querySelector('#cc-spent'); sp.textContent = spent >= 0 ? `${spent} SPENT` : `${-spent} REFUNDED`; sp.className = 'pill ' + (spent > 0 ? 'amber' : 'teal');
    root.querySelector('#cc-badges').innerHTML = `<span class="pill teal">${stats.diet.toUpperCase()}</span>${editing.biolum ? `<span class="pill teal">BIOLUMINESCENT</span>` : ''}${editing.genesis ? '<span class="pill amber">✦ GENESIS LINEAGE</span>' : ''}`;
    // stats column
    const groups = partGroups(editing);
    const crown = groups.find(g => g.type === 'crown');
    const bar = (label, val, max, amber) => `<div class="stat-line ${amber ? 'amber' : ''}"><div class="sl-top"><span>${label}</span><b>${Math.round(val)}</b></div><div class="sl-bar"><i style="width:${Math.max(2, Math.min(100, val / max * 100))}%"></i></div></div>`;
    root.querySelector('#cc-stats').innerHTML = `
      <div class="creator-name-row"><input id="cc-name" maxlength="18" value="${escapeHtml(editing.name)}" aria-label="Species name"><span class="pill teal">${stats.diet}</span></div>
      <h4>VITAL STATISTICS</h4>
      ${bar('Health', stats.health, 190)}${bar('Speed', stats.speed, 160)}${bar('Attack', stats.attack, 90, true)}${bar('Defense', stats.defense, 80)}${bar('Sense', stats.sense, 100)}${bar('Agility', stats.agility, 130)}
      <h4 style="margin-top:12px">PAINT &amp; PATTERN</h4>
      <div class="color-swatches" id="cc-colors">${['#45e0c0', '#62a8ff', '#ff8d6e', '#ffd166', '#c78bff', '#ff7eb6', '#8fe36b', '#e8eef2'].map(c => `<button class="swatch ${editing.color === c ? 'active' : ''}" style="background:${c}" data-color="${c}" aria-label="Body colour ${c}"></button>`).join('')}</div>
      <div class="opt-row" style="margin-top:8px" id="cc-patterns">${['spots', 'stripes', 'veins', 'none'].map(p => `<button class="opt-btn ${editing.pattern === p ? 'active' : ''}" data-pattern="${p}">${p[0].toUpperCase() + p.slice(1)}</button>`).join('')}
        <button class="opt-btn ${editing.biolum ? 'active' : ''}" id="cc-biolum">✦ Biolum</button></div>
      <h4 style="margin-top:12px">INSTALLED GENES <small style="font-weight:400;color:var(--faint)">· TAP TO REMOVE</small></h4>
      <div class="installed-list" id="cc-installed">${groups.map(g => {
        const d = CELL_PARTS[g.type]; const count = 1 + g.mirrors.length;
        return `<button class="installed-chip" data-remove="${g.pairId}" ${d.special ? 'disabled style="opacity:.7;cursor:default"' : ''}><b>${escapeHtml(d.name)}${count > 1 ? ' ×' + count : ''}</b><em>${d.special ? 'GENESIS' : g.costPaid > 0 ? '+' + g.costPaid + ' DNA' : 'CORE'}</em>${d.special ? '' : '<span class="rm">✕</span>'}</button>`;
      }).join('')}</div>
      ${crown ? `<div class="crown-toggle"><b>✦ GENESIS HELIX CROWN · ${crown.main.split ? 'SPLIT PAIR' : 'CENTER-MERGED'}</b><p>True double-helix geometry. Charged once for the pair, refunded on removal. Switch between center-merged and split configuration.</p><button class="opt-btn ${crown.main.split ? 'active' : ''}" id="cc-crown-split">${crown.main.split ? 'SPLIT PAIR · ACTIVE' : 'SWITCH TO SPLIT PAIR'}</button></div>` : ''}
      <div class="toggle-row" style="margin-top:8px"><div>Left / right mirroring<small>Off: single part, still charged once</small></div><button class="switch ${mirrorOn ? 'on' : ''}" id="cc-mirror" aria-label="Toggle mirroring"></button></div>`;
    // bind dynamic
    root.querySelector('#cc-name').addEventListener('input', e => { editing.name = e.target.value.slice(0, 18) || 'Primus'; });
    root.querySelectorAll('#cc-colors .swatch').forEach(b => b.addEventListener('click', () => { editing.color = b.dataset.color; refresh(); }));
    root.querySelectorAll('#cc-patterns [data-pattern]').forEach(b => b.addEventListener('click', () => { editing.pattern = b.dataset.pattern; refresh(); }));
    root.querySelector('#cc-biolum').addEventListener('click', () => { editing.biolum = !editing.biolum; refresh(); });
    root.querySelectorAll('#cc-installed [data-remove]').forEach(b => b.addEventListener('click', () => {
      if (b.disabled) return;
      const res = removePartPair(editing, b.dataset.remove);
      if (res.ok) { budget += res.refund; app.audio.sfx('ui'); if (res.refund) app.toast(`Part removed · +${res.refund} DNA refunded`, 'teal'); refresh(); }
      else if (res.error) app.toast(res.error, 'warn');
    }));
    const splitBtn = root.querySelector('#cc-crown-split'); if (splitBtn) splitBtn.addEventListener('click', () => { if (crown) { crown.main.split = !crown.main.split; app.audio.sfx('chime'); refresh(); } });
    root.querySelector('#cc-mirror').addEventListener('click', () => { mirrorOn = !mirrorOn; refresh(); });
    bindPalette();
  }
  let mirrorOn = true;

  function tryAdd(type, angle = null) {
    const def = CELL_PARTS[type];
    if (def.special && !editing.genesis) { app.toast('The Genesis Helix Crown is granted only to Genesis Prime lineages.', 'gold'); return; }
    if (def.unique && editing.parts.some(p => p.type === type && !p.isMirror)) { app.toast(`${def.name} already installed. Remove it first to replace it.`, 'warn'); return; }
    if (budget < def.cost) { app.toast(`Not enough DNA — ${def.name} costs ${def.cost}.`, 'warn'); return; }
    const res = addCellPart(editing, type, { mirror: mirrorOn, angle });
    if (!res.ok) { app.toast(res.error || 'Cannot add part.', 'warn'); return; }
    budget -= res.cost; app.audio.sfx('ui'); refresh();
  }
  function bindPalette() {
    palette.querySelectorAll('.part-card').forEach(card => {
      const type = card.dataset.part;
      card.addEventListener('click', () => { if (!card.classList.contains('unaffordable')) tryAdd(type); });
      card.addEventListener('dragstart', e => { if (card.classList.contains('unaffordable')) { e.preventDefault(); return; } e.dataTransfer.setData('text/plain', type); e.dataTransfer.effectAllowed = 'copy'; });
    });
  }
  function dropAngle(e) {
    const r = canvas.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height * 0.56;
    let a = Math.atan2(e.clientY - cy, e.clientX - cx);
    // canvas y points down, which matches our local part angle convention
    return a;
  }
  stage.addEventListener('dragover', e => { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; stage.classList.add('dragover'); });
  stage.addEventListener('dragleave', () => stage.classList.remove('dragover'));
  stage.addEventListener('drop', e => {
    e.preventDefault(); stage.classList.remove('dragover');
    const type = e.dataTransfer.getData('text/plain'); if (!CELL_PARTS[type]) return;
    tryAdd(type, dropAngle(e));
  });

  root.querySelector('#cc-done').addEventListener('click', () => { commit(); modal.close(); });
  root.querySelector('#cc-reset').addEventListener('click', () => {
    if (!confirm('Reset to the starter genome? Purchased parts are refunded in full.')) return;
    editing = starterSpecies(editing.genesis); editing.name = root.querySelector('#cc-name')?.value || editing.name; budget = startDna; app.audio.sfx('click'); refresh();
  });

  function commit() {
    if (committed) return; committed = true;
    if (!editing.name.trim()) editing.name = 'Primus';
    save.species = editing; save.dna = budget; save.updatedAt = Date.now();
    controller.rebuildFromGenome(); app.saveCurrent();
  }

  let last = t0;
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const w = canvas.clientWidth || 600, h = canvas.clientHeight || 430;
    if (canvas.width !== Math.round(w * Math.min(2, devicePixelRatio || 1))) sizeCanvas();
    ctx.clearRect(0, 0, w, h);
    drawCell(ctx, editing, w / 2, h * 0.56, Math.min(w, h) * 0.205, now / 1000, { heading: 0, energy: 0 });
    raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);
  return modal;
}
