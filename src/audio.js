// Procedural WebAudio: adaptive layered synth music + synthesized sound effects.
// No audio files needed, everything is generated in the browser.

const NOTE = (n) => 440 * Math.pow(2, (n - 69) / 12); // MIDI note to Hz

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.musicVol = 0.55;
    this.sfxVol = 0.7;
    this.muted = false;
    this.mood = 'title';      // title | map | drive | explore | horde | victory | defeat | none
    this.intensity = 1;
    this.step = 0;
    this.nextStepTime = 0;
    this.noiseBuf = null;
    this.engineOn = false;
  }

  init() {
    if (this.ready) { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.9;
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -14; comp.knee.value = 20; comp.ratio.value = 5; comp.attack.value = 0.005; comp.release.value = 0.2;
      this.master.connect(comp); comp.connect(this.ctx.destination);
      this.musicBus = this.ctx.createGain(); this.musicBus.gain.value = this.musicVol; this.musicBus.connect(this.master);
      this.sfxBus = this.ctx.createGain(); this.sfxBus.gain.value = this.sfxVol; this.sfxBus.connect(this.master);
      // reverb-ish delay for music
      this.delay = this.ctx.createDelay(0.6); this.delay.delayTime.value = 0.27;
      this.delayFb = this.ctx.createGain(); this.delayFb.gain.value = 0.28;
      this.delayMix = this.ctx.createGain(); this.delayMix.gain.value = 0.22;
      this.delay.connect(this.delayFb); this.delayFb.connect(this.delay); this.delay.connect(this.delayMix); this.delayMix.connect(this.musicBus);

      // noise buffer
      const len = this.ctx.sampleRate * 1.2;
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;

      this.setupEngine();
      this.ready = true;
      this.nextStepTime = this.ctx.currentTime + 0.1;
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    } catch (e) { this.ready = false; }
  }

  setVolumes(music, sfx) {
    this.musicVol = music; this.sfxVol = sfx;
    if (!this.ready) return;
    this.musicBus.gain.setTargetAtTime(this.muted ? 0 : music, this.ctx.currentTime, 0.05);
    this.sfxBus.gain.setTargetAtTime(this.muted ? 0 : sfx, this.ctx.currentTime, 0.05);
  }
  setMuted(m) {
    this.muted = m;
    if (this.ready) {
      this.musicBus.gain.setTargetAtTime(m ? 0 : this.musicVol, this.ctx.currentTime, 0.05);
      this.sfxBus.gain.setTargetAtTime(m ? 0 : this.sfxVol, this.ctx.currentTime, 0.05);
    }
  }

  setMood(mood, intensity = 1) {
    if (this.mood !== mood) {
      this.mood = mood;
      this.step = 0;
      if (this.ready) this.nextStepTime = Math.max(this.nextStepTime, this.ctx.currentTime + 0.08);
    }
    this.intensity = intensity;
  }

  // ------------------------------------------------------------- ENGINE ----
  setupEngine() {
    const c = this.ctx;
    this.engGain = c.createGain(); this.engGain.gain.value = 0;
    this.engFilter = c.createBiquadFilter(); this.engFilter.type = 'lowpass'; this.engFilter.frequency.value = 420; this.engFilter.Q.value = 1.2;
    this.engOsc = c.createOscillator(); this.engOsc.type = 'sawtooth'; this.engOsc.frequency.value = 62;
    this.engOsc2 = c.createOscillator(); this.engOsc2.type = 'square'; this.engOsc2.frequency.value = 31;
    const g2 = c.createGain(); g2.gain.value = 0.5;
    this.engOsc.connect(this.engFilter); this.engOsc2.connect(g2); g2.connect(this.engFilter);
    this.engNoise = c.createBufferSource(); this.engNoise.buffer = this.noiseBuf; this.engNoise.loop = true;
    this.engNoiseFilter = c.createBiquadFilter(); this.engNoiseFilter.type = 'bandpass'; this.engNoiseFilter.frequency.value = 180; this.engNoiseFilter.Q.value = 0.8;
    const ng = c.createGain(); ng.gain.value = 0.35;
    this.engNoise.connect(this.engNoiseFilter); this.engNoiseFilter.connect(ng); ng.connect(this.engFilter);
    this.engFilter.connect(this.engGain); this.engGain.connect(this.sfxBus);
    this.engOsc.start(); this.engOsc2.start(); this.engNoise.start();
  }
  setEngine(level, speed = 0) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this.engGain.gain.setTargetAtTime(level * 0.12, t, 0.12);
    this.engOsc.frequency.setTargetAtTime(50 + speed * 6.5, t, 0.15);
    this.engOsc2.frequency.setTargetAtTime(25 + speed * 3.2, t, 0.15);
    this.engFilter.frequency.setTargetAtTime(300 + speed * 42, t, 0.15);
  }

  // ---------------------------------------------------------- PRIMITIVES ----
  _env(g, t, a, d, peak, sustain = 0) {
    g.gain.cancelScheduledValues(t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0001, sustain), t + a + d);
  }
  _osc({ freq, freqEnd, type = 'sine', t, dur, gain = 0.2, attack = 0.005, bus, detune = 0, filter, dest }) {
    const c = this.ctx;
    const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
    if (freqEnd) o.frequency.exponentialRampToValueAtTime(Math.max(1, freqEnd), t + dur);
    if (detune) o.detune.value = detune;
    const g = c.createGain();
    this._env(g, t, attack, dur, gain);
    let node = o;
    if (filter) {
      const f = c.createBiquadFilter(); f.type = filter.type || 'lowpass'; f.frequency.setValueAtTime(filter.freq, t);
      if (filter.to) f.frequency.exponentialRampToValueAtTime(filter.to, t + dur);
      f.Q.value = filter.q || 1; o.connect(f); node = f;
    }
    node.connect(g); g.connect(dest || bus || this.musicBus);
    o.start(t); o.stop(t + dur + attack + 0.08);
    return o;
  }
  _noise({ t, dur, gain = 0.2, attack = 0.004, type = 'lowpass', freq = 1000, to, q = 1, bus }) {
    const c = this.ctx;
    const s = c.createBufferSource(); s.buffer = this.noiseBuf;
    s.playbackRate.value = 0.8 + Math.random() * 0.4;
    const f = c.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (to) f.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + dur);
    const g = c.createGain(); this._env(g, t, attack, dur, gain);
    s.connect(f); f.connect(g); g.connect(bus || this.sfxBus);
    s.start(t, Math.random() * 0.5); s.stop(t + dur + attack + 0.1);
  }

  // ----------------------------------------------------------------- SFX ----
  play(name, opts = {}) {
    if (!this.ready || this.muted) return;
    const c = this.ctx, t = c.currentTime + 0.001;
    const bus = this.sfxBus;
    const vol = opts.volume ?? 1;
    switch (name) {
      case 'click': this._osc({ freq: 660, freqEnd: 880, type: 'triangle', t, dur: 0.06, gain: 0.12 * vol, bus }); break;
      case 'hover': this._osc({ freq: 440, t, dur: 0.03, gain: 0.05 * vol, bus }); break;
      case 'back': this._osc({ freq: 520, freqEnd: 340, type: 'triangle', t, dur: 0.08, gain: 0.1 * vol, bus }); break;
      case 'swing': this._noise({ t, dur: 0.16, gain: 0.2 * vol, type: 'bandpass', freq: 900, to: 250, q: 1.4, bus }); break;
      case 'hit': this._noise({ t, dur: 0.1, gain: 0.32 * vol, type: 'lowpass', freq: 900, to: 180, bus }); this._osc({ freq: 150, freqEnd: 60, type: 'sine', t, dur: 0.12, gain: 0.3 * vol, bus }); break;
      case 'kill': this._noise({ t, dur: 0.22, gain: 0.3 * vol, type: 'lowpass', freq: 700, to: 140, bus }); this._osc({ freq: 190, freqEnd: 55, type: 'sawtooth', t, dur: 0.22, gain: 0.16 * vol, bus }); break;
      case 'shootPistol': this._noise({ t, dur: 0.11, gain: 0.4 * vol, type: 'highpass', freq: 700, to: 300, bus }); this._osc({ freq: 210, freqEnd: 55, type: 'square', t, dur: 0.1, gain: 0.22 * vol, bus }); break;
      case 'shootRifle': this._noise({ t, dur: 0.2, gain: 0.5 * vol, type: 'bandpass', freq: 1400, to: 300, q: 0.7, bus }); this._osc({ freq: 170, freqEnd: 45, type: 'sawtooth', t, dur: 0.18, gain: 0.3 * vol, bus }); break;
      case 'shootShotgun': this._noise({ t, dur: 0.34, gain: 0.62 * vol, type: 'lowpass', freq: 2200, to: 180, bus }); this._osc({ freq: 110, freqEnd: 35, type: 'square', t, dur: 0.28, gain: 0.38 * vol, bus }); break;
      case 'shootSilenced': this._noise({ t, dur: 0.07, gain: 0.14 * vol, type: 'bandpass', freq: 1800, q: 2, bus }); this._osc({ freq: 300, freqEnd: 120, type: 'sine', t, dur: 0.06, gain: 0.1 * vol, bus }); break;
      case 'empty': this._osc({ freq: 900, freqEnd: 500, type: 'square', t, dur: 0.04, gain: 0.08 * vol, bus }); break;
      case 'pickup': this._osc({ freq: 660, type: 'sine', t, dur: 0.08, gain: 0.16 * vol, bus }); this._osc({ freq: 990, type: 'sine', t: t + 0.07, dur: 0.12, gain: 0.16 * vol, bus }); break;
      case 'heal': this._osc({ freq: 520, freqEnd: 900, type: 'sine', t, dur: 0.3, gain: 0.16 * vol, bus }); this._osc({ freq: 780, freqEnd: 1200, type: 'triangle', t: t + 0.1, dur: 0.28, gain: 0.1 * vol, bus }); break;
      case 'hurt': this._osc({ freq: 240, freqEnd: 75, type: 'sawtooth', t, dur: 0.22, gain: 0.24 * vol, bus }); this._noise({ t, dur: 0.12, gain: 0.2 * vol, type: 'lowpass', freq: 500, bus }); break;
      case 'growl': this._osc({ freq: 78 + Math.random() * 26, freqEnd: 55, type: 'sawtooth', t, dur: 0.5, gain: 0.12 * vol, bus, filter: { type: 'lowpass', freq: 380, to: 180 } }); this._noise({ t, dur: 0.45, gain: 0.08 * vol, type: 'lowpass', freq: 300, to: 120, bus }); break;
      case 'dodge': this._noise({ t, dur: 0.22, gain: 0.22 * vol, type: 'bandpass', freq: 500, to: 1600, q: 1.2, bus }); break;
      case 'break': this._noise({ t, dur: 0.28, gain: 0.36 * vol, type: 'highpass', freq: 1600, to: 500, bus }); this._osc({ freq: 320, freqEnd: 90, type: 'square', t, dur: 0.2, gain: 0.14 * vol, bus }); break;
      case 'crash': this._noise({ t, dur: 0.5, gain: 0.6 * vol, type: 'lowpass', freq: 1800, to: 140, bus }); this._osc({ freq: 130, freqEnd: 38, type: 'sawtooth', t, dur: 0.42, gain: 0.4 * vol, bus }); this._osc({ freq: 520, freqEnd: 180, type: 'square', t, dur: 0.18, gain: 0.12 * vol, bus }); break;
      case 'squish': this._noise({ t, dur: 0.16, gain: 0.32 * vol, type: 'lowpass', freq: 600, to: 100, bus }); this._osc({ freq: 120, freqEnd: 45, type: 'sine', t, dur: 0.14, gain: 0.28 * vol, bus }); break;
      case 'levelup': [523, 659, 784, 1047].forEach((f, i) => this._osc({ freq: f, type: 'triangle', t: t + i * 0.07, dur: 0.16, gain: 0.14 * vol, bus })); break;
      case 'zombieDown': [392, 523, 659].forEach((f, i) => this._osc({ freq: f, type: 'triangle', t: t + i * 0.06, dur: 0.14, gain: 0.12 * vol, bus })); break;
      case 'chest': this._osc({ freq: 330, freqEnd: 660, type: 'triangle', t, dur: 0.18, gain: 0.16 * vol, bus }); this._noise({ t: t + 0.05, dur: 0.12, gain: 0.1 * vol, type: 'bandpass', freq: 1500, q: 2, bus }); break;
      case 'trade': this._osc({ freq: 880, type: 'triangle', t, dur: 0.08, gain: 0.14 * vol, bus }); this._osc({ freq: 1320, type: 'triangle', t: t + 0.07, dur: 0.14, gain: 0.14 * vol, bus }); break;
      case 'deny': this._osc({ freq: 200, freqEnd: 140, type: 'square', t, dur: 0.14, gain: 0.12 * vol, bus }); break;
      case 'roar': this._osc({ freq: 95, freqEnd: 48, type: 'sawtooth', t, dur: 0.9, gain: 0.3 * vol, bus, filter: { type: 'lowpass', freq: 500, to: 160 } }); this._noise({ t, dur: 0.8, gain: 0.2 * vol, type: 'lowpass', freq: 400, to: 120, bus }); break;
      case 'horn': this._osc({ freq: 330, type: 'square', t, dur: 0.3, gain: 0.12 * vol, bus }); this._osc({ freq: 262, type: 'square', t, dur: 0.3, gain: 0.12 * vol, bus }); break;
      case 'victory': [523, 659, 784, 1047, 1319].forEach((f, i) => this._osc({ freq: f, type: 'triangle', t: t + i * 0.12, dur: 0.5, gain: 0.16 * vol, bus })); break;
      case 'defeat': [392, 330, 262, 196].forEach((f, i) => this._osc({ freq: f, type: 'sawtooth', t: t + i * 0.2, dur: 0.5, gain: 0.12 * vol, bus, filter: { type: 'lowpass', freq: 800 } })); break;
      case 'whoosh': this._noise({ t, dur: 0.3, gain: 0.14 * vol, type: 'bandpass', freq: 300, to: 1200, q: 0.9, bus }); break;
      default: break;
    }
  }

  // --------------------------------------------------------------- MUSIC ----
  get tempo() {
    switch (this.mood) {
      case 'drive': return 122 + this.intensity * 6;
      case 'explore': return 96 + this.intensity * 12;
      case 'horde': return 138 + this.intensity * 6;
      case 'victory': return 104;
      case 'defeat': return 70;
      case 'map': return 84;
      default: return 80;
    }
  }

  update() {
    if (!this.ready) return;
    const now = this.ctx.currentTime;
    if (this.nextStepTime < now - 0.3) this.nextStepTime = now + 0.05;
    let guard = 0;
    while (this.nextStepTime < now + 0.14 && guard++ < 8) {
      this.scheduleStep(this.step, this.nextStepTime);
      this.step++;
      this.nextStepTime += (60 / this.tempo) / 4;
    }
  }

  scheduleStep(step, t) {
    const mood = this.mood;
    if (mood === 'none') return;
    const intensity = Math.max(0, Math.min(3, Math.floor(Number(this.intensity) || 0)));
    const bar = Math.floor(step / 16);
    const s = step % 16;
    // Chord progressions (MIDI roots) and qualities
    let prog, minor = true;
    if (mood === 'victory') { prog = [60, 65, 67, 72]; minor = false; }
    else if (mood === 'defeat') { prog = [45, 41, 38, 40]; }
    else if (mood === 'drive') { prog = [50, 53, 57, 55]; }          // D minor-ish road groove
    else if (mood === 'horde') { prog = [45, 48, 50, 44]; }          // tense A minor
    else if (mood === 'explore') { prog = [45, 41, 48, 43]; }        // Am F C G
    else if (mood === 'map') { prog = [45, 41, 48, 50]; }
    else { prog = [45, 41, 48, 43]; }                                // title
    const rootMidi = prog[bar % prog.length];
    const chordLen = 16; // steps per bar
    const chordSteps = mood === 'title' || mood === 'map' ? 32 : 16;
    const root = NOTE(rootMidi);
    const third = NOTE(rootMidi + (minor ? 3 : 4));

    // --- Pad (every chord change)
    if (step % chordSteps === 0) {
      const tel = mood === 'title' ? 0 : (mood === 'drive' ? -5 : 0);
      const dur = (60 / this.tempo) * (chordSteps / 4) * 1.05;
      const padGain = mood === 'title' ? 0.075 : mood === 'map' ? 0.055 : 0.045;
      for (const [freq, det, g] of [[root, -6, padGain], [third, 5, padGain * 0.8], [root * 2, 3, padGain * 0.55], [NOTE(rootMidi + 7), -3, padGain * 0.5]]) {
        const c = this.ctx;
        const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = freq; o.detune.value = det + tel;
        const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(mood === 'title' ? 520 : 760, t); f.frequency.linearRampToValueAtTime(mood === 'title' ? 280 : 420, t + dur); f.Q.value = 0.8;
        const gn = c.createGain();
        gn.gain.setValueAtTime(0.0001, t); gn.gain.linearRampToValueAtTime(g, t + dur * 0.25); gn.gain.linearRampToValueAtTime(0.0001, t + dur);
        o.connect(f); f.connect(gn); gn.connect(this.musicBus); gn.connect(this.delay);
        o.start(t); o.stop(t + dur + 0.1);
      }
    }

    // --- Ambient sparkle (title/map)
    if ((mood === 'title' || mood === 'map') && s % 4 === 0 && (bar % 2 === 0 ? s === 0 : s === 8)) {
      const scale = [0, 3, 5, 7, 10, 12];
      const n = NOTE(rootMidi + 12 + scale[(bar * 2 + (s === 8 ? 1 : 0)) % scale.length]);
      this._osc({ freq: n, type: 'sine', t, dur: 0.9, gain: 0.045, attack: 0.02, dest: this.musicBus });
      this._osc({ freq: n * 2, type: 'sine', t: t + 0.12, dur: 0.7, gain: 0.02, attack: 0.02, dest: this.musicBus });
    }

    // --- Bass
    if (mood !== 'title' && mood !== 'map' && mood !== 'victory' && mood !== 'defeat') {
      const patterns = [
        [0, 3, 6, 8, 11, 14],
        [0, 2, 4, 6, 8, 10, 12, 14],
        [0, 3, 6, 8, 10, 12, 14],
        [0, 3, 6, 8, 11, 12, 14],
      ];
      const pat = patterns[(intensity + (mood === 'drive' ? 1 : 0)) % patterns.length];
      if (pat.includes(s)) {
        const f = (s === 6 || s === 14) ? root * 2 : root / 2;
        const g = mood === 'horde' ? 0.13 : 0.1;
        this._osc({ freq: f, type: 'triangle', t, dur: 0.2, gain: g, dest: this.musicBus });
        this._osc({ freq: f, type: 'sawtooth', t, dur: 0.14, gain: g * 0.35, filter: { type: 'lowpass', freq: 240 }, dest: this.musicBus });
      }
    }

    // --- Pluck arp (drive / explore intense / horde)
    const wantArp = mood === 'horde' || (mood === 'drive' && intensity >= 2) || (mood === 'explore' && intensity >= 2);
    if (wantArp && (s % 2 === 0 || (mood === 'horde' && s % 1 === 0 && s % 4 === 3))) {
      const scale = [0, 3, 5, 7, 10, 12, 15, 12, 10, 7, 5, 7];
      const n = NOTE(rootMidi + 12 + scale[(step + bar * 3) % scale.length]);
      const g = mood === 'horde' ? 0.05 : 0.042;
      this._osc({ freq: n, type: 'triangle', t, dur: 0.16, gain: g, dest: this.musicBus });
      this._osc({ freq: n, type: 'square', t, dur: 0.08, gain: g * 0.25, filter: { type: 'lowpass', freq: 1600 }, dest: this.musicBus });
    }

    // --- Lead motif at horde / high intensity
    if ((mood === 'horde' || (mood === 'drive' && intensity >= 3)) && bar % 2 === 1) {
      const motif = { 0: 12, 4: 15, 6: 17, 8: 19, 12: 17, 14: 15 };
      if (motif[s] !== undefined) this._osc({ freq: NOTE(rootMidi + 12 + motif[s]), type: 'sawtooth', t, dur: 0.22, gain: 0.05, filter: { type: 'lowpass', freq: 1500, to: 700 }, dest: this.musicBus });
    }

    // --- Drums
    const drums = (mood === 'drive') || (mood === 'horde') || (mood === 'explore' && intensity >= 2) || (mood === 'victory');
    if (drums) {
      const heavy = mood === 'horde' || intensity >= 3;
      const kickSteps = heavy ? [0, 4, 8, 10, 12, 14] : [0, 6, 8, 11];
      if (kickSteps.includes(s)) {
        this._osc({ freq: 150, freqEnd: 42, type: 'sine', t, dur: 0.16, gain: mood === 'victory' ? 0.12 : 0.19, attack: 0.002, dest: this.musicBus });
      }
      if (s === 4 || s === 12 || (heavy && s === 15)) {
        this._noise({ t, dur: 0.11, gain: mood === 'victory' ? 0.05 : 0.09, type: 'bandpass', freq: 1900, q: 0.9, bus: this.musicBus });
      }
      if (s % 2 === 0 || (heavy && s % 2 === 1)) {
        this._noise({ t, dur: 0.035, gain: (s % 4 === 2 ? 0.055 : 0.03), type: 'highpass', freq: 7000, bus: this.musicBus });
      }
    }
    if (mood === 'victory' && s === 0) {
      // bright arpeggio
      [0, 4, 7, 12].forEach((n, i) => this._osc({ freq: NOTE(72 + n), type: 'triangle', t: t + i * 0.09, dur: 0.3, gain: 0.06, dest: this.musicBus }));
    }
  }
}

export const audio = new AudioEngine();
