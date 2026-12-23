// ─────────────────────────────────────────────────────────────
//  Mesin suara: SFX ketikan keyboard + UI (hover, klik, whoosh).
//  Disintesis dengan Web Audio → tanpa file, ringan, bisa dimatikan.
//  Bisa memakai rekaman sendiri (lihat public/sfx/README.txt).
// ─────────────────────────────────────────────────────────────
import { site } from '../data/site';
import { ls } from './safeStorage';

const cfg = site.sfx || {};
const listeners = new Set();

class SoundEngine {
  ctx = null;
  master = null;
  noise = null;
  samples = [];
  sampleSpace = null;
  sampleEnter = null;
  _gate = {};
  enabled = ls.get('sfx:enabled', true); // suara AKTIF secara default (M untuk mute)
  preset = ls.get('sfx:preset2', cfg.samples?.length ? 'sample' : cfg.defaultPreset || 'thock');
  volume = cfg.volume ?? 0.55;
  last = 0;

  get presets() {
    const p = [
      { id: 'thock', label: 'Thock' },
      { id: 'clicky', label: 'Clicky' },
      { id: 'typewriter', label: 'Typewriter' },
    ];
    if (cfg.samples?.length) p.unshift({ id: 'sample', label: 'Referensi (asli)' });
    return p;
  }

  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }
  notify() {
    listeners.forEach((fn) => fn());
  }

  // Harus dipanggil dari gesture user (klik), aturan autoplay browser.
  async unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC({ latencyHint: 'interactive' });
      this.master = this.ctx.createGain();
      this.master.gain.value = this.volume;
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 4;
      this.master.connect(comp).connect(this.ctx.destination);
      // buffer noise putih 1 detik, dipakai ulang
      const len = this.ctx.sampleRate;
      this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = this.noise.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.loadSamples();
    }
    if (this.ctx.state === 'suspended') await this.ctx.resume();
    if (this.ctx.state === 'running' && !this._on) {
      this._on = true;
      this.notify(); // audio siap: lagu latar ikut mulai
    }
  }

  async loadSamples() {
    const load = async (u) => {
      try {
        const r = await fetch(u);
        if (!r.ok) return null;
        return await this.ctx.decodeAudioData(await r.arrayBuffer());
      } catch {
        return null;
      }
    };
    if (cfg.samples?.length) this.samples = (await Promise.all(cfg.samples.map(load))).filter(Boolean);
    if (cfg.space) this.sampleSpace = await load(cfg.space);
    if (cfg.enter) this.sampleEnter = await load(cfg.enter);
  }

  setEnabled(on) {
    this.enabled = on;
    ls.set('sfx:enabled', on);
    if (on) this.unlock();
    this.notify();
  }
  toggle() {
    this.setEnabled(!this.enabled);
    if (this.enabled) this.click();
  }
  setPreset(p) {
    this.preset = p;
    ls.set('sfx:preset2', p);
    this.notify();
    this.key('a');
  }

  get ready() {
    return this.enabled && this.ctx && this.ctx.state === 'running';
  }

  // ── blok bangunan ─────────────────────────────────────────────
  _noise(t, { dur = 0.02, freq = 3000, q = 1, type = 'bandpass', gain = 0.5, attack = 0.001 }) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(this.master);
    src.start(t, Math.random() * 0.8);
    src.stop(t + dur + 0.02);
  }
  _tone(t, { freq = 200, dur = 0.05, gain = 0.4, type = 'sine', drop = 0.6 }) {
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(30, freq * drop), t + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + dur + 0.02);
  }
  _sample(buf, gain = 1, rate = 1) {
    const s = this.ctx.createBufferSource();
    s.buffer = buf;
    s.playbackRate.value = rate * (0.95 + Math.random() * 0.1);
    const g = this.ctx.createGain();
    g.gain.value = gain * (0.8 + Math.random() * 0.25);
    s.connect(g).connect(this.master);
    s.start();
  }

  // jeda minimum per jenis suara (ms) supaya tidak menumpuk jadi panjang
  _busy(key, gap) {
    const now = performance.now();
    if (now - (this._gate[key] || 0) < gap) return true;
    this._gate[key] = now;
    return false;
  }

  // ── suara publik ──────────────────────────────────────────────
  key(ch = 'a') {
    if (!this.ready) return;
    const now = performance.now();
    if (now - this.last < 18) return; // jangan menumpuk
    this.last = now;
    const t = this.ctx.currentTime + 0.001;
    const r = (a, b) => a + Math.random() * (b - a);
    const isSpace = ch === ' ';
    const isEnter = ch === '\n' || ch === 'Enter';
    const isBack = ch === 'Backspace';

    if (this.preset === 'sample' && this.samples.length) {
      if (isSpace && this.sampleSpace) return this._sample(this.sampleSpace);
      if (isEnter && this.sampleEnter) return this._sample(this.sampleEnter, 0.9);
      const buf = this.samples[(Math.random() * this.samples.length) | 0];
      return this._sample(buf, isSpace ? 0.8 : 1, isSpace ? 0.86 : isBack ? 0.94 : 1);
    }

    if (this.preset === 'clicky') {
      // klik switch biru: dua klik tajam berdekatan + badan ringan
      this._noise(t, { dur: 0.012, freq: r(4200, 5200), q: 2.5, gain: 0.55 });
      this._noise(t + r(0.012, 0.018), { dur: 0.018, freq: r(2600, 3200), q: 1.4, gain: 0.35 });
      this._tone(t, { freq: isSpace ? 140 : r(260, 320), dur: 0.035, gain: 0.18, type: 'triangle' });
      if (isSpace) this._noise(t + 0.03, { dur: 0.04, freq: 900, q: 0.8, gain: 0.25 });
      return;
    }

    if (this.preset === 'typewriter') {
      // hentakan huruf logam + dentum kertas, "ting" saat enter
      this._noise(t, { dur: 0.03, freq: r(1800, 2400), q: 0.9, gain: 0.6 });
      this._tone(t, { freq: r(110, 140), dur: 0.08, gain: 0.35, type: 'sine', drop: 0.5 });
      this._noise(t + 0.006, { dur: 0.05, freq: 600, q: 0.6, gain: 0.25, type: 'lowpass' });
      if (isEnter) {
        this._tone(t + 0.05, { freq: 2093, dur: 0.9, gain: 0.22, type: 'sine', drop: 0.995 });
        this._tone(t + 0.05, { freq: 4186, dur: 0.5, gain: 0.06, type: 'sine', drop: 0.995 });
      }
      return;
    }

    // default "thock": keyboard mekanik creamy, pendek & dalam
    const body = isSpace ? r(85, 100) : isBack ? r(150, 170) : r(170, 230);
    this._tone(t, { freq: body, dur: isSpace ? 0.09 : 0.055, gain: isSpace ? 0.55 : 0.42, type: 'sine', drop: 0.55 });
    this._noise(t, { dur: isSpace ? 0.05 : 0.028, freq: isSpace ? r(700, 900) : r(1400, 2200), q: 0.9, gain: 0.32 });
    this._noise(t + r(0.03, 0.045), { dur: 0.02, freq: r(2500, 3200), q: 1.2, gain: 0.1 }); // pantulan saat tuts naik
    if (isEnter) this._tone(t + 0.06, { freq: 140, dur: 0.07, gain: 0.35, drop: 0.5 });
  }

  hover() {
    if (!this.ready || this._busy('hover', 60)) return;
    const t = this.ctx.currentTime;
    this._tone(t, { freq: 1800, dur: 0.03, gain: 0.05, type: 'sine', drop: 0.8 });
  }
  click() {
    if (!this.ready || this._busy('click', 50)) return;
    const t = this.ctx.currentTime;
    this._tone(t, { freq: 520, dur: 0.06, gain: 0.18, type: 'triangle', drop: 0.5 });
    this._noise(t, { dur: 0.015, freq: 3500, q: 1.5, gain: 0.15 });
  }
  whoosh() {
    if (!this.ready) return;
    if (this._busy('whoosh', 400)) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 0.9;
    f.frequency.setValueAtTime(300, t);
    f.frequency.exponentialRampToValueAtTime(2800, t + 0.18);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.16, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
    src.connect(f).connect(g).connect(this.master);
    src.start(t);
    src.stop(t + 0.27);
  }
  // ganti tema: desir lembut + denting; naik untuk terang, turun untuk gelap
  theme(next = 'light') {
    if (!this.ready || this._busy('theme', 500)) return;
    const t = this.ctx.currentTime;
    const up = next === 'light';
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 1.4;
    f.frequency.setValueAtTime(up ? 500 : 3200, t);
    f.frequency.exponentialRampToValueAtTime(up ? 3200 : 450, t + 0.5);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.12, t + 0.12);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
    src.connect(f).connect(g).connect(this.master);
    src.start(t, Math.random() * 0.3);
    src.stop(t + 0.65);
    const notes = up ? [659.25, 987.77, 1318.5] : [659.25, 493.88, 329.63];
    notes.forEach((fr, i) => {
      const st = t + 0.08 + i * 0.09;
      this._tone(st, { freq: fr, dur: 0.45, gain: 0.06, type: 'sine', drop: 0.999 });
      this._tone(st, { freq: fr * 2, dur: 0.2, gain: 0.015, type: 'sine', drop: 0.999 });
    });
  }
  // "pop" naik-turun pendek seperti blip di video referensi
  pop(i = 0) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    o.type = 'sine';
    const f0 = 420 + (i % 6) * 70;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(f0 * 3.2, t + 0.05);
    o.frequency.exponentialRampToValueAtTime(f0 * 1.4, t + 0.12);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.09, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + 0.15);
  }
  // ───────── SFX sinematik untuk intro ─────────
  // pad ambient lembut (dua oscillator detune + lowpass), bisa di-fade in/out
  ambient(on = true) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    if (on) {
      if (!this.ready || this._amb) return;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.11, t + 2.5);
      const f = this.ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = 900;
      f.Q.value = 0.6;
      const lfo = this.ctx.createOscillator();
      const lfoG = this.ctx.createGain();
      lfo.frequency.value = 0.08;
      lfoG.gain.value = 380;
      lfo.connect(lfoG).connect(f.frequency);
      const notes = [110, 164.81, 220.5, 277.18]; // A2 E3 A3 C#4
      const oscs = notes.map((fr, i) => {
        const o = this.ctx.createOscillator();
        o.type = i % 2 ? 'triangle' : 'sawtooth';
        o.frequency.value = fr;
        o.detune.value = (i - 1.5) * 7;
        const og = this.ctx.createGain();
        og.gain.value = i % 2 ? 0.5 : 0.18;
        o.connect(og).connect(f);
        o.start(t);
        return o;
      });
      f.connect(g).connect(this.master);
      lfo.start(t);
      this._amb = { g, oscs: [...oscs, lfo] };
    } else if (this._amb) {
      const { g, oscs } = this._amb;
      g.gain.cancelScheduledValues(t);
      g.gain.setValueAtTime(g.gain.value, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
      oscs.forEach((o) => o.stop(t + 1.7));
      this._amb = null;
    }
  }
  // desisan naik (riser) selama `dur` detik
  riser(dur = 1.2) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 2.5;
    f.frequency.setValueAtTime(300, t);
    f.frequency.exponentialRampToValueAtTime(5200, t + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.16, t + dur * 0.9);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.08);
    src.connect(f).connect(g).connect(this.master);
    src.start(t);
    src.stop(t + dur + 0.1);
    const o = this.ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(180, t);
    o.frequency.exponentialRampToValueAtTime(720, t + dur);
    const og = this.ctx.createGain();
    og.gain.setValueAtTime(0.0001, t);
    og.gain.exponentialRampToValueAtTime(0.05, t + dur * 0.9);
    og.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.05);
    o.connect(og).connect(this.master);
    o.start(t);
    o.stop(t + dur + 0.1);
  }
  // dentuman rendah (impact / boom)
  impact(strength = 1) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone(t, { freq: 120, dur: 0.45, gain: 0.55 * strength, type: 'sine', drop: 0.3 });
    this._tone(t, { freq: 60, dur: 0.6, gain: 0.35 * strength, type: 'sine', drop: 0.6 });
    this._noise(t, { dur: 0.35, freq: 900, q: 0.5, gain: 0.25 * strength, type: 'lowpass' });
  }
  // denting lembut; chord = arpeggio
  chime(notes = [880], gap = 0.07) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    notes.forEach((fr, i) => {
      const st = t + i * gap;
      this._tone(st, { freq: fr, dur: 0.7, gain: 0.07, type: 'sine', drop: 0.999 });
      this._tone(st, { freq: fr * 2, dur: 0.35, gain: 0.025, type: 'sine', drop: 0.999 });
    });
  }
  // blip "searching"
  blip(i = 0) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._tone(t, { freq: 1200 + (i % 3) * 180, dur: 0.07, gain: 0.05, type: 'square', drop: 0.9 });
  }
  tick() {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this._noise(t, { dur: 0.008, freq: 5000, q: 3, gain: 0.08 });
  }
}

export const sfx = new SoundEngine();
if (typeof window !== 'undefined') window.__sfx = sfx;
