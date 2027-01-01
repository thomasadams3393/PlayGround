// PRIMORDIA — procedural Web Audio engine (no audio assets)
export class AudioEngine {
  constructor(app) {
    this.app = app;
    this.ctx = null; this.master = null; this.ambient = null; this.ambientName = null;
    this.muted = !!app.prefs.muted; this.timer = null; this.noiseBuf = null; this.lastTick = 0;
  }
  unlock() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.55;
      this.master.connect(this.ctx.destination);
      // reusable white noise buffer
      const len = this.ctx.sampleRate * 2;
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = this.noiseBuf.getChannelData(0); let last = 0;
      for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.2 + w * 0.25; }
      if (this.pendingAmbient) { const n = this.pendingAmbient; this.pendingAmbient = null; this.setAmbient(n); }
      this.startScheduler();
    } catch { this.ctx = null; }
  }
  setMuted(m) {
    this.muted = m; this.app.prefs.muted = m; this.app.savePrefs?.();
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : 0.55, this.ctx.currentTime, 0.08);
  }
  toggleMute() { this.setMuted(!this.muted); return this.muted; }

  _noise(filterType, freq, q, gain) {
    const c = this.ctx, src = c.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
    const f = c.createBiquadFilter(); f.type = filterType; f.frequency.value = freq; f.Q.value = q || 0.7;
    const g = c.createGain(); g.gain.value = gain;
    src.connect(f).connect(g); src.start();
    return { src, filt: f, gain: g };
  }
  _osc(type, freq, gain, detune = 0) {
    const c = this.ctx, o = c.createOscillator(); o.type = type; o.frequency.value = freq; o.detune.value = detune;
    const g = c.createGain(); g.gain.value = gain; o.connect(g); o.start();
    return { osc: o, gain: g };
  }
  setAmbient(name) {
    if (!this.ctx) { this.pendingAmbient = name; return; }
    if (this.ambientName === name) return;
    this.ambientName = name;
    const c = this.ctx, t = c.currentTime;
    if (this.ambient) {
      const old = this.ambient;
      old.gain.gain.cancelScheduledValues(t); old.gain.gain.setTargetAtTime(0, t, 0.5);
      setTimeout(() => { try { old.nodes.forEach(n => n.stop?.()); old.nodes.forEach(n => n.disconnect?.()); } catch {} }, 1800);
    }
    if (!name) { this.ambient = null; return; }
    const bus = c.createGain(); bus.gain.value = 0; bus.connect(this.master);
    const nodes = [];
    const add = n => { nodes.push(n); return n; };
    const link = (n, vol = 1, dest = bus) => { const g = c.createGain(); g.gain.value = vol; n.connect(g).connect(dest); return n; };
    if (name === 'space' || name === 'galaxy') {
      link(this._osc('sine', 55, 0.08), 1); link(this._osc('sine', 82.4, 0.035, 6), 1); link(this._osc('triangle', 110.2, 0.018), 0.7);
      link(this._noise('lowpass', 180, 0.4, 0.07), 1);
      const shim = this._osc('sine', 660, 0.008); const lfo = this._osc('sine', 0.07, 0.006); lfo.connect(shim.gain); add(shim); add(lfo); link(shim, 1);
    } else if (name === 'soup' || name === 'aquatic') {
      link(this._osc('sine', name === 'soup' ? 48 : 42, 0.09), 1); link(this._osc('sine', 71, 0.025), 1);
      link(this._noise('lowpass', name === 'soup' ? 360 : 280, 0.8, 0.1), 1);
      const wob = this._osc('sine', 0.11, 0.0); // handled in scheduler bubbles
      nodes.push(wob); wob.start?.();
    } else if (name === 'land') {
      link(this._noise('bandpass', 520, 0.5, 0.085), 1); link(this._osc('sine', 98, 0.025), 1); link(this._osc('sine', 147, 0.015), 1);
      const n = this._noise('bandpass', 740, 2.2, 0.02); n.src.loop = true; nodes.push(n.src); 
      const lfo = this._osc('sine', 0.13, 0.012); lfo.connect(n.gain.gain); nodes.push(lfo.osc); link(n, 1);
    } else if (name === 'tribe') {
      link(this._noise('lowpass', 240, 0.4, 0.08), 1); link(this._osc('sine', 65, 0.05), 1); link(this._osc('triangle', 130.8, 0.018), 1);
    } else if (name === 'civ') {
      link(this._osc('sine', 110, 0.035), 0.8); link(this._osc('sine', 164.8, 0.025), 0.6); link(this._osc('triangle', 220, 0.018), 0.5);
      link(this._noise('lowpass', 420, 0.4, 0.04), 1);
    } else if (name === 'darwin') {
      link(this._osc('sine', 55, 0.07), 1); link(this._osc('sine', 82.4, 0.03, 4), 1); link(this._osc('triangle', 164.8, 0.015), 0.6);
      const shim = this._osc('sine', 880, 0.006); const lfo = this._osc('sine', 0.09, 0.004); lfo.connect(shim.gain); add(shim); add(lfo); link(shim, 1);
    } else if (name === 'blackhole') {
      link(this._osc('sine', 34, 0.2), 1); link(this._osc('sawtooth', 41, 0.03, -8), 0.8); link(this._noise('lowpass', 130, 0.9, 0.18), 1);
    }
    bus.gain.setTargetAtTime(0.75, t, 0.9);
    this.ambient = { gain: bus, nodes };
  }
  startScheduler() {
    if (this.timer) clearInterval(this.timer);
    this.timer = setInterval(() => {
      if (!this.ctx || this.ctx.state !== 'running' || this.muted) return;
      const a = this.ambientName, r = Math.random();
      if ((a === 'soup' || a === 'aquatic') && r < 0.55) this.sfx('bubble', 0.22 + Math.random() * 0.25, 300 + Math.random() * 500);
      else if (a === 'land' && r < 0.25) this.chirp();
      else if (a === 'tribe' && r < 0.36) this.drum(0.2, 62 + Math.random() * 22);
      else if ((a === 'space' || a === 'galaxy' || a === 'darwin') && r < 0.2) this.twinkle();
    }, 1250);
  }
  sfx(name, vol = 1, param = 0) {
    if (!this.ctx || this.ctx.state !== 'running' || this.muted) return;
    const c = this.ctx, t = c.currentTime;
    const tone = (type, f0, f1, dur, g, delay = 0) => {
      const o = c.createOscillator(), gn = c.createGain();
      o.type = type; o.frequency.setValueAtTime(f0, t + delay); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + delay + dur);
      gn.gain.setValueAtTime(0.0001, t + delay); gn.gain.exponentialRampToValueAtTime(g * vol, t + delay + 0.012); gn.gain.exponentialRampToValueAtTime(0.0001, t + delay + dur);
      o.connect(gn).connect(this.master); o.start(t + delay); o.stop(t + delay + dur + 0.05);
    };
    const noise = (dur, g, f0, f1, q = 1, delay = 0) => {
      const s = c.createBufferSource(); s.buffer = this.noiseBuf; s.loop = true;
      const fl = c.createBiquadFilter(); fl.type = 'bandpass'; fl.Q.value = q; fl.frequency.setValueAtTime(f0, t + delay); fl.frequency.exponentialRampToValueAtTime(f1, t + delay + dur);
      const gn = c.createGain(); gn.gain.setValueAtTime(0.0001, t + delay); gn.gain.exponentialRampToValueAtTime(g * vol, t + delay + 0.02); gn.gain.exponentialRampToValueAtTime(0.0001, t + delay + dur);
      s.connect(fl).connect(gn).connect(this.master); s.start(t + delay); s.stop(t + delay + dur + 0.05);
    };
    switch (name) {
      case 'bubble': tone('sine', param || 420, (param || 420) * 2.1, 0.11, 0.05); break;
      case 'pop': tone('sine', 520 + Math.random() * 120, 940, 0.09, 0.085); break;
      case 'collect': tone('sine', 660, 990, 0.1, 0.075); tone('sine', 990, 1480, 0.12, 0.045, 0.06); break;
      case 'dna': tone('triangle', 880, 1320, 0.14, 0.06); tone('sine', 1320, 1760, 0.2, 0.045, 0.08); break;
      case 'dash': noise(0.24, 0.13, 280, 1400, 1.2); tone('sine', 160, 90, 0.2, 0.08); break;
      case 'bump': tone('sine', 110, 55, 0.16, 0.15); noise(0.09, 0.06, 600, 220, 1.5); break;
      case 'hit': noise(0.12, 0.12, 900, 200, 2.5); tone('sawtooth', 170, 62, 0.15, 0.07); break;
      case 'hurt': tone('sawtooth', 150, 70, 0.25, 0.08); noise(0.16, 0.06, 500, 150, 1.5); break;
      case 'click': tone('sine', 680, 820, 0.045, 0.035); break;
      case 'ui': tone('sine', 520, 740, 0.07, 0.035); break;
      case 'chime': tone('sine', 523, 523, 0.35, 0.06); tone('sine', 659, 659, 0.4, 0.05, 0.08); tone('sine', 784, 784, 0.5, 0.05, 0.16); break;
      case 'success': [523, 659, 784, 1047].forEach((f, i) => tone('triangle', f, f, 0.4, 0.065, i * 0.1)); break;
      case 'level': [440, 554, 659, 880].forEach((f, i) => tone('sine', f, f * 1.01, 0.35, 0.055, i * 0.09)); break;
      case 'note': tone('triangle', param || 440, (param || 440) * 1.02, 0.3, 0.055); break;
      case 'charm': tone('sine', 700, 980, 0.2, 0.05); tone('sine', 980, 1320, 0.25, 0.04, 0.07); break;
      case 'warp': noise(1.3, 0.16, 140, 2800, 1.1); tone('sine', 70, 320, 1.1, 0.1); tone('triangle', 160, 640, 0.6, 0.035, 0.2); break;
      case 'rumble': noise(1.2, 0.24, 55, 32, 0.9); tone('sine', 42, 27, 1.3, 0.22); break;
      case 'bang': noise(1.8, 0.32, 90, 45, 0.7); tone('sine', 88, 28, 1.8, 0.3); tone('triangle', 440, 70, 0.9, 0.09); break;
      case 'scan': tone('sine', 1200, 480, 0.5, 0.035); tone('sine', 1600, 640, 0.4, 0.02, 0.12); break;
      case 'forge': noise(0.5, 0.12, 180, 1200, 1.2); tone('triangle', 220, 660, 0.5, 0.07); tone('sine', 880, 1320, 0.4, 0.05, 0.25); break;
      case 'eat': tone('sine', 260, 150, 0.12, 0.08); tone('triangle', 420, 220, 0.1, 0.04, 0.03); break;
      case 'heart': tone('sine', 620, 760, 0.18, 0.05); tone('sine', 760, 980, 0.22, 0.04, 0.08); break;
    }
  }
  chirp() {
    const c = this.ctx, t = c.currentTime; const base = 1600 + Math.random() * 900;
    const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; const n = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) { o.frequency.setValueAtTime(base, t + i * 0.11); o.frequency.exponentialRampToValueAtTime(base * 1.45, t + i * 0.11 + 0.07); }
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.018, t + 0.03); g.gain.linearRampToValueAtTime(0.0001, t + n * 0.11);
    o.connect(g).connect(this.master); o.start(t); o.stop(t + n * 0.11 + 0.05);
  }
  drum(vol = 0.2, f = 65) {
    const c = this.ctx, t = c.currentTime; const o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(f * 1.9, t); o.frequency.exponentialRampToValueAtTime(f * 0.55, t + 0.24);
    g.gain.setValueAtTime(vol * 0.35, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    o.connect(g).connect(this.master); o.start(t); o.stop(t + 0.36);
  }
  twinkle() {
    const c = this.ctx, t = c.currentTime; const o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.value = 880 + Math.random() * 1200; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.012, t + 0.2); g.gain.linearRampToValueAtTime(0.0001, t + 1.4);
    o.connect(g).connect(this.master); o.start(t); o.stop(t + 1.5);
  }
  stopAllAmbient() { this.setAmbient(null); }
}
