// ─────────────────────────────────────────────────────────────
//  Lagu latar: dua aransemen dari komposisi yang sama (tema terang & gelap).
//  Tempo dan panjangnya identik, jadi saat tema diganti lagunya berpindah halus
//  di posisi yang sama. Diam otomatis saat: suara dimatikan (M), lagu dimatikan (L),
//  tab tidak dilihat, atau studi kasus dibuka (halaman itu punya suara sendiri).
//  Ganti lagu: site.js → `music`.
// ─────────────────────────────────────────────────────────────
import { site } from '../data/site';
import { ls } from './safeStorage';
import { sfx } from './sound';

const cfg = site.music || {};
const subs = new Set();

class Music {
  on = ls.get('music:on', cfg.autoplay ?? false);
  active = false; // true setelah intro selesai
  hold = false; // true di halaman studi kasus
  theme = 'dark';
  tracks = {}; // { light: {buf, src, gain}, dark: … }
  pos = 0;
  t0 = null;

  subscribe = (fn) => {
    subs.add(fn);
    return () => subs.delete(fn);
  };
  snapshot = () => `${this.on}|${sfx.enabled}`;

  toggle() {
    this.on = !this.on;
    ls.set('music:on', this.on);
    // menyalakan lagu saat suara mati = nyalakan suaranya juga
    if (this.on && !sfx.enabled) sfx.setEnabled(true);
    else if (this.on) sfx.unlock().then(() => this.sync());
    subs.forEach((f) => f());
    this.sync();
  }
  set(k, v) {
    if (this[k] === v) return;
    this[k] = v;
    this.sync();
  }

  get want() {
    return this.active && this.on && !this.hold && sfx.enabled && !document.hidden && sfx.ctx?.state === 'running';
  }

  async load(theme) {
    const tr = (this.tracks[theme] ||= {});
    if (!tr.wait) {
      tr.wait = fetch(cfg[theme])
        .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(r.status))))
        .then((b) => sfx.ctx.decodeAudioData(b))
        .then((b) => (tr.buf = b))
        .catch(() => { tr.wait = null; });
    }
    await tr.wait;
    return tr;
  }

  async sync() {
    clearTimeout(this.idle);
    const ctx = sfx.ctx;
    if (!ctx) return;
    if (!this.want) {
      Object.values(this.tracks).forEach((t) => t.gain?.gain.setTargetAtTime(0, ctx.currentTime, 0.25));
      this.idle = setTimeout(() => this.stop(), 1600); // benar-benar berhenti, hemat baterai
      return;
    }
    const theme = this.theme;
    const tr = await this.load(theme);
    if (!tr.buf || !this.want || this.theme !== theme) return;
    const now = ctx.currentTime;
    const [from = 0, len = tr.buf.duration] = cfg.loop || [];
    if (this.t0 === null) this.t0 = now - this.pos;
    if (!tr.src) {
      tr.gain = ctx.createGain();
      tr.gain.gain.value = 0;
      tr.gain.connect(ctx.destination);
      tr.src = ctx.createBufferSource();
      tr.src.buffer = tr.buf;
      tr.src.loop = true;
      tr.src.loopStart = from;
      tr.src.loopEnd = Math.min(from + len, tr.buf.duration);
      tr.src.connect(tr.gain);
      tr.src.start(0, from + ((now - this.t0) % len));
    }
    this.len = len;
    Object.entries(this.tracks).forEach(([k, t]) => t.gain?.gain.setTargetAtTime(k === theme ? cfg.volume ?? 0.25 : 0, now, k === theme ? 0.9 : 0.6));
    // hentikan aransemen lama setelah perpindahannya selesai
    this.idle = setTimeout(() => this.drop((k) => k !== theme), 4500);
  }

  drop(match) {
    Object.entries(this.tracks).forEach(([k, t]) => {
      if (!t.src || !match(k)) return;
      t.src.stop();
      t.src.disconnect();
      t.gain.disconnect();
      t.src = t.gain = null;
    });
  }
  stop() {
    if (this.t0 !== null) this.pos = (sfx.ctx.currentTime - this.t0) % (this.len || 1);
    this.t0 = null;
    this.drop(() => true);
  }
}

export const music = new Music();

if (typeof window !== 'undefined') {
  window.__music = music;
  sfx.subscribe(() => {
    subs.forEach((f) => f());
    music.sync();
  });
  document.addEventListener('visibilitychange', () => music.sync());
  const readTheme = () => music.set('theme', document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  readTheme();
  new MutationObserver(readTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
}
