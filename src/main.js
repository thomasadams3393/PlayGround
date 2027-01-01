import '@fontsource/bebas-neue/400.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import './style.css';
import { Game } from './game.js';
import { UI } from './ui.js';

const loadingNote = document.getElementById('loading-note');
const setNote = (t) => { if (loadingNote) loadingNote.textContent = t; };

function boot() {
  const container = document.getElementById('game');
  if (!container) throw new Error('Missing #game container');

  // Touch capability detection (coarse pointer or touch points)
  const isTouch = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || 'ontouchstart' in window || (navigator.maxTouchPoints || 0) > 0;
  if (isTouch) document.body.classList.add('touch-device');

  let game, ui;
  try {
    setNote('Assembling the skyline…');
    game = new Game(container, {
      onHud: (snap) => ui && ui.updateHud(snap),
      onEvent: (type, data) => ui && ui.onEvent(type, data),
      onFormChange: (def) => ui && ui.onFormChange(def),
      onSelect: (i) => ui && ui.onSelect(i),
    });
    window.__game = game;
  } catch (err) {
    console.error('Failed to start Twin Metro engine', err);
    setNote('The engine hit a snag: ' + (err && err.message ? err.message : String(err)));
    return;
  }

  setNote('Opening the Hero Forge…');
  try {
    ui = new UI(game);
    window.__ui = ui;
  } catch (err) {
    console.error('Failed to build UI', err);
    setNote('UI failed to initialise: ' + (err && err.message ? err.message : String(err)));
    return;
  }

  // Hide loading overlay after first rendered frame of the forge
  const reveal = () => {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      ui.hideLoading();
      ui.openForge();
    }));
  };
  reveal();

  // Prevent context menu & double-tap zoom on game canvas only
  container.addEventListener('contextmenu', (e) => e.preventDefault());
  document.addEventListener('gesturestart', (e) => e.preventDefault());
  document.addEventListener('dblclick', (e) => { if (e.target && e.target.closest && e.target.closest('#game')) e.preventDefault(); }, { passive: false });

  // Pause audio / keys when switching tabs
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { game.keys = {}; }
  });

  // Handle mobile orientation resize
  window.addEventListener('orientationchange', () => { setTimeout(() => window.dispatchEvent(new Event('resize')), 250); });

  // Escape closes open world/shapeshift modals
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Escape' && ui.modal) { ui.closeModal(); }
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
