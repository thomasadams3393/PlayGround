// Unified input: keyboard (4 local players), mouse, touch joystick/buttons, gamepads.
const KEYMAP = [
  { // Player 1
    left: ['KeyA'], right: ['KeyD'], up: ['KeyW'], down: ['KeyS'],
    sprint: ['ShiftLeft'], attack: ['KeyF'], shoot: ['KeyR'], interact: ['KeyE'], dodge: ['Space'], heal: ['KeyH'], squad: ['KeyG'], throw: ['KeyQ'],
  },
  { // Player 2
    left: ['ArrowLeft'], right: ['ArrowRight'], up: ['ArrowUp'], down: ['ArrowDown'],
    sprint: ['ShiftRight'], attack: ['Comma', 'Numpad1'], shoot: ['Period', 'Numpad2'], interact: ['Slash', 'Numpad0'], dodge: ['ControlRight', 'Numpad3'], heal: ['AltRight', 'Numpad5'], squad: ['Quote', 'Numpad7'], throw: ['Backslash', 'Numpad8'],
  },
  { left: [], right: [], up: [], down: [], sprint: [], attack: [], shoot: [], interact: [], dodge: [], heal: [], squad: [], throw: [] },
  { left: [], right: [], up: [], down: [], sprint: [], attack: [], shoot: [], interact: [], dodge: [], heal: [], squad: [], throw: [] },
];
const ACTIONS = ['attack', 'shoot', 'interact', 'dodge', 'heal', 'squad', 'throw'];
const GP_BTN = { attack: 2, shoot: 3, interact: 1, dodge: 0, sprint: 7, sprint2: 5, heal: 12, squad: 13, throw: 4, start: 9 };
const PREVENT_CODES = new Set(['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab', 'Slash', 'Quote', 'Comma', 'Period']);

export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = new Set();
    this.queued = [new Set(), new Set(), new Set(), new Set()];
    this.touch = { mx: 0, my: 0, attack: false, shoot: false, interact: false, dodge: false, sprint: false, healing: false, squad: false, throw: false };
    this.touchActive = false;
    this.mouse = { down: [false, false, false], dragging: false, lastX: 0, lastY: 0, moved: 0, dx: 0, dy: 0, pointerId: null };
    this.camDX = 0; this.camDY = 0; this.zoom = 0;
    this.gp = [null, null, null, null];
    this.gpPrev = [{}, {}, {}, {}];
    this.gpEdges = [new Set(), new Set(), new Set(), new Set()];
    this.enabled = false;
    this.isTouch = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || (navigator.maxTouchPoints > 0 && window.innerWidth < 900);
    this._bind();
  }

  _isTyping() {
    const a = document.activeElement;
    return a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.tagName === 'SELECT' || a.isContentEditable);
  }

  _bind() {
    window.addEventListener('keydown', (e) => {
      if (this._isTyping()) return;
      if (PREVENT_CODES.has(e.code) && (this.enabled || e.code !== 'Tab')) e.preventDefault();
      this.keys.add(e.code);
      if (e.repeat) return;
      for (let p = 0; p < 4; p++) {
        for (const action of ACTIONS) {
          if (KEYMAP[p][action].includes(e.code)) this.queued[p].add(action);
        }
      }
    });
    window.addEventListener('keyup', (e) => { this.keys.delete(e.code); });
    window.addEventListener('blur', () => { this.keys.clear(); this.releaseTouch(); });

    const c = this.canvas;
    c.addEventListener('contextmenu', (e) => e.preventDefault());
    c.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') {
        this.mouse.down[e.button] = true;
        if (e.button === 0) {
          this.mouse.pointerId = e.pointerId; this.mouse.dragging = false; this.mouse.moved = 0;
          this.mouse.lastX = e.clientX; this.mouse.lastY = e.clientY;
          try { c.setPointerCapture(e.pointerId); } catch { /* ignore */ }
        } else if (e.button === 2) {
          this.queued[0].add('shoot');
        }
      } else {
        // touch on canvas = camera drag
        this.mouse.pointerId = e.pointerId; this.mouse.dragging = true; this.mouse.moved = 0;
        this.mouse.lastX = e.clientX; this.mouse.lastY = e.clientY;
        try { c.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      }
    });
    c.addEventListener('pointermove', (e) => {
      if (this.mouse.pointerId !== e.pointerId) return;
      const dx = e.clientX - this.mouse.lastX, dy = e.clientY - this.mouse.lastY;
      this.mouse.lastX = e.clientX; this.mouse.lastY = e.clientY;
      this.mouse.moved += Math.abs(dx) + Math.abs(dy);
      if (e.pointerType === 'mouse') {
        if (this.mouse.down[0] && this.mouse.moved > 6) this.mouse.dragging = true;
        if (this.mouse.dragging) { this.mouse.dx += dx; this.mouse.dy += dy; }
      } else {
        this.mouse.dx += dx; this.mouse.dy += dy;
      }
    });
    const endPointer = (e) => {
      if (this.mouse.pointerId !== e.pointerId) return;
      if (e.pointerType === 'mouse' && e.button === 0) {
        this.mouse.down[0] = false;
        if (!this.mouse.dragging && this.mouse.moved <= 8 && this.enabled) this.queued[0].add('attack');
        this.mouse.dragging = false;
      } else if (e.pointerType === 'mouse' && e.button === 2) {
        this.mouse.down[2] = false;
      } else if (e.pointerType !== 'mouse') {
        this.mouse.dragging = false;
      }
      this.mouse.pointerId = null;
      try { c.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
    };
    c.addEventListener('pointerup', endPointer);
    c.addEventListener('pointercancel', endPointer);
    c.addEventListener('wheel', (e) => { e.preventDefault(); this.zoom += Math.sign(e.deltaY) * 1.0; }, { passive: false });
  }

  // Touch controls (called by UI once elements exist)
  bindJoystick(base, knob) {
    let pid = null; const R = 46;
    const update = (e) => {
      const rect = base.getBoundingClientRect();
      const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
      let dx = e.clientX - cx, dy = e.clientY - cy;
      const len = Math.hypot(dx, dy);
      if (len > R) { dx = dx / len * R; dy = dy / len * R; }
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      this.touch.mx = dx / R; this.touch.my = -dy / R; this.touchActive = true;
    };
    base.addEventListener('pointerdown', (e) => { e.preventDefault(); pid = e.pointerId; try { base.setPointerCapture(pid); } catch { /* ignore */ } update(e); });
    base.addEventListener('pointermove', (e) => { if (e.pointerId === pid) update(e); });
    const end = (e) => { if (e.pointerId !== pid) return; pid = null; this.touch.mx = 0; this.touch.my = 0; this.touchActive = false; knob.style.transform = 'translate(0px, 0px)'; };
    base.addEventListener('pointerup', end); base.addEventListener('pointercancel', end);
  }
  bindButton(el, name) {
    if (!el) return;
    const down = (e) => {
      e.preventDefault(); e.stopPropagation();
      this.touch[name] = true;
      if (ACTIONS.includes(name)) this.queued[0].add(name);
      el.classList.add('pressed');
    };
    const up = (e) => { e.preventDefault(); this.touch[name] = false; el.classList.remove('pressed'); };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('pointerleave', up);
    el.addEventListener('lostpointercapture', up);
  }
  releaseTouch() {
    this.touch.mx = 0; this.touch.my = 0;
    for (const k of ['attack', 'shoot', 'interact', 'dodge', 'sprint', 'healing', 'squad', 'throw', 'brake', 'boost']) this.touch[k] = false;
    document.querySelectorAll('.touch-btn.pressed').forEach(b => b.classList.remove('pressed'));
  }

  // Called once per frame by the engine
  update(dt) {
    // gamepads
    let pads = [];
    try { pads = navigator.getGamepads ? navigator.getGamepads() : []; } catch { pads = []; }
    for (let i = 0; i < 4; i++) {
      const gp = pads && pads[i];
      this.gp[i] = gp && gp.connected ? gp : null;
      this.gpEdges[i].clear();
      if (!this.gp[i]) { this.gpPrev[i] = {}; continue; }
      const b = gp.buttons;
      const pressed = (idx) => !!(b[idx] && (b[idx].pressed || b[idx].value > 0.5));
      const now = { attack: pressed(GP_BTN.attack), shoot: pressed(GP_BTN.shoot), interact: pressed(GP_BTN.interact), dodge: pressed(GP_BTN.dodge), sprint: pressed(GP_BTN.sprint) || pressed(GP_BTN.sprint2), heal: pressed(GP_BTN.heal), squad: pressed(GP_BTN.squad), throw: pressed(GP_BTN.throw), start: pressed(GP_BTN.start) };
      const prev = this.gpPrev[i];
      for (const a of ACTIONS) if (now[a] && !prev[a]) this.gpEdges[i].add(a);
      if (now.start && !prev.start) this.queued[i].add('start');
      this.gpPrev[i] = now;
      // camera from right stick
      const rx = gp.axes[2] || 0, ry = gp.axes[3] || 0;
      if (Math.abs(rx) > 0.18) this.camDX += rx * 2.6 * dt * 60 / 60;
      if (Math.abs(ry) > 0.3 && i === 0) this.camDY += ry * 1.4 * dt;
    }
    // keyboard camera (P1: Z/X, P2: PageUp/PageDown? keep Z/X + bracket keys)
    if (!this._isTyping()) {
      const kl = (this.keys.has('KeyZ') || this.keys.has('BracketLeft') ? 1 : 0), kr = (this.keys.has('KeyX') || this.keys.has('BracketRight') ? 1 : 0);
      if (kl || kr) this.camDX += (kr - kl) * 2.4 * dt;
    }
  }

  takeCamera() {
    const out = { dx: this.camDX + this.mouse.dx, dy: this.camDY + this.mouse.dy, zoom: this.zoom };
    this.camDX = 0; this.camDY = 0; this.mouse.dx = 0; this.mouse.dy = 0; this.zoom = 0;
    return out;
  }

  _keyDown(p, action) {
    const codes = KEYMAP[p][action]; if (!codes) return false;
    for (const c of codes) if (this.keys.has(c)) return true;
    return false;
  }
  _gpDown(p, action) {
    const st = this.gpPrev[p]; if (!st) return false;
    if (action === 'heal') return !!st.heal; if (action === 'squad') return !!st.squad;
    return !!st[action];
  }
  _gpAxis(p) {
    const gp = this.gp[p]; if (!gp) return null;
    let x = gp.axes[0] || 0, y = gp.axes[1] || 0;
    const dz = 0.18;
    if (Math.hypot(x, y) < dz) { x = 0; y = 0; } else { x = Math.max(-1, Math.min(1, x)); y = Math.max(-1, Math.min(1, y)); }
    // dpad (standard mapping): 12 up, 13 down, 14 left, 15 right
    const b = gp.buttons;
    if (b[12] && b[12].pressed) y = 1;
    if (b[13] && b[13].pressed) y = -1;
    if (b[15] && b[15].pressed) x = 1;
    if (b[14] && b[14].pressed) x = -1;
    return { x, y };
  }

  getMove(p) {
    if (!this.enabled) return { x: 0, y: 0 };
    let x = 0, y = 0;
    if (this._keyDown(p, 'left')) x -= 1; if (this._keyDown(p, 'right')) x += 1;
    if (this._keyDown(p, 'down')) y -= 1; if (this._keyDown(p, 'up')) y += 1;
    if (p === 0 && (Math.abs(this.touch.mx) > 0.05 || Math.abs(this.touch.my) > 0.05)) { x = this.touch.mx; y = this.touch.my; }
    const ax = this._gpAxis(p);
    if (ax && (Math.abs(ax.x) > 0.01 || Math.abs(ax.y) > 0.01)) { x = ax.x; y = ax.y; }
    const len = Math.hypot(x, y);
    if (len > 1) { x /= len; y /= len; }
    return { x, y };
  }

  isDown(p, action) {
    if (!this.enabled) return false;
    if (this._keyDown(p, action)) return true;
    if (action === 'shoot' && p === 0 && this.mouse.down[2]) return true;
    if (p === 0) {
      if (action === 'attack' && this.touch.attack) return true;
      if (action === 'shoot' && this.touch.shoot) return true;
      if (action === 'sprint' && this.touch.sprint) return true;
    }
    if (this._gpDown(p, action)) return true;
    return false;
  }

  consume(p, action) {
    let ok = false;
    if (this.queued[p].has(action)) { this.queued[p].delete(action); ok = true; }
    if (this.gpEdges[p] && this.gpEdges[p].has(action)) { this.gpEdges[p].delete(action); ok = true; }
    return ok;
  }

  // Driving steering aggregate across keyboard P1/P2, touch, and all gamepads
  steer() {
    if (!this.enabled) return { x: 0, boost: 0, brake: false };
    let x = 0, boost = 0, brake = false;
    if (this.keys.has('KeyA')) x -= 1; if (this.keys.has('KeyD')) x += 1;
    if (this.keys.has('ArrowLeft')) x -= 1; if (this.keys.has('ArrowRight')) x += 1;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) boost = 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) brake = true;
    if (Math.abs(this.touch.mx) > 0.08) x += this.touch.mx;
    if (this.touch.brake) brake = true;
    if (this.touch.boost) boost = 1;
    for (let i = 0; i < 4; i++) {
      const gp = this.gp[i]; if (!gp) continue;
      const ax = gp.axes[0] || 0; if (Math.abs(ax) > 0.15) x += ax;
      if (gp.buttons[0] && gp.buttons[0].pressed) { /* A = nothing */ }
      if (gp.buttons[7] && gp.buttons[7].value > 0.3) boost = 1;
      if (gp.buttons[6] && gp.buttons[6].value > 0.3) brake = true;
    }
    x = Math.max(-1, Math.min(1, x));
    return { x, boost, brake };
  }

  resetTransient() {
    for (const q of this.queued) q.clear();
    for (const e of this.gpEdges) e.clear();
    this.mouse.down = [false, false, false]; this.mouse.dragging = false; this.mouse.pointerId = null;
    this.camDX = 0; this.camDY = 0; this.mouse.dx = 0; this.mouse.dy = 0; this.zoom = 0;
    this.releaseTouch();
  }
}
