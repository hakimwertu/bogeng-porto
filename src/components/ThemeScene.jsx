import { useEffect, useId, useRef, useState } from 'react';
import { useReducedMotion } from '../lib/hooks';

/**
 * Latar hidup per tema (di belakang konten):
 *  TERANG  → langit biru, awan, taman bunga yang tumbuh lalu bergoyang & menoleh ke kursor,
 *            lebah yang terbang antar bunga, hinggap sebentar, lalu pergi lagi (satu mengikuti kursor),
 *            klik = hujan kelopak.
 *  GELAP   → garis kontur tipis & sorotan lembut, klik = satu cincin tipis.
 */

/* biji bunga matahari disusun spiral (sudut emas), seperti aslinya */
const SEEDS = Array.from({ length: 46 }, (_, i) => {
  const r = 2.35 * Math.sqrt(i + 0.4);
  const t = i * 2.39996;
  return [50 + Math.cos(t) * r, 50 + Math.sin(t) * r, 0.75 + (r / 16) * 0.55];
});
const PETAL = 'M50 33 C 43.5 26, 43 14, 50 3 C 57 14, 56.5 26, 50 33 Z';

export function Sunflower({ size = 120, className = '', style }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={`sunflower ${className}`} style={style} width={size} height={size * 2.2} viewBox="0 0 100 220" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}p`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFD84A" />
          <stop offset="1" stopColor="#F79A0B" />
        </linearGradient>
        <linearGradient id={`${id}q`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE680" />
          <stop offset="1" stopColor="#FFB20F" />
        </linearGradient>
        <radialGradient id={`${id}d`}>
          <stop offset="0" stopColor="#5b3413" />
          <stop offset="0.62" stopColor="#7a4a1c" />
          <stop offset="1" stopColor="#4a280d" />
        </radialGradient>
        <linearGradient id={`${id}s`} x1="0" x2="1">
          <stop offset="0" stopColor="#6cbf5a" />
          <stop offset="1" stopColor="#3d8f3f" />
        </linearGradient>
      </defs>
      <path d="M50 60 C 46 110, 55 160, 50 222" stroke={`url(#${id}s)`} strokeWidth="4.4" fill="none" strokeLinecap="round" />
      <g className="sf-leaf l1">
        <path d="M50 152 C 40 128, 18 124, 5 134 C 13 152, 34 160, 50 152 Z" fill="#5bb053" />
        <path d="M50 152 C 36 144, 22 138, 9 135" stroke="#3d8f3f" strokeWidth="1.1" fill="none" />
      </g>
      <g className="sf-leaf l2">
        <path d="M51 180 C 60 156, 82 152, 96 162 C 88 180, 67 188, 51 180 Z" fill="#4da34a" />
        <path d="M51 180 C 65 172, 79 166, 92 163" stroke="#37853a" strokeWidth="1.1" fill="none" />
      </g>
      <g className="sf-nod">
        <g className="sf-head">
          {Array.from({ length: 16 }).map((_, i) => (
            <path key={i} d={PETAL} fill={`url(#${id}p)`} transform={`rotate(${i * 22.5 + 11.25} 50 50)`} />
          ))}
          {Array.from({ length: 16 }).map((_, i) => (
            <path key={i} d={PETAL} fill={`url(#${id}q)`} transform={`rotate(${i * 22.5} 50 50) translate(50 50) scale(.88) translate(-50 -50)`} />
          ))}
          <circle cx="50" cy="50" r="18.5" fill={`url(#${id}d)`} />
          {SEEDS.map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={i < 14 ? '#a8742f' : '#d79a45'} opacity="0.85" />
          ))}
        </g>
      </g>
    </svg>
  );
}

/** Bunga kecil pengisi taman: daisy putih atau kosmos biru muda. */
function Daisy({ size, color = '#ffffff', edge = '#cfe8f7' }) {
  return (
    <svg className="sunflower daisy" width={size} height={size * 2} viewBox="0 0 60 120" aria-hidden="true">
      <path d="M30 34 C 27 62, 33 92, 30 122" stroke="#58a552" strokeWidth="2.6" fill="none" />
      <path d="M30 92 C 20 78, 10 80, 5 87 C 12 95, 22 97, 30 92 Z" fill="#5bb053" />
      <g className="sf-nod">
        <g className="sf-head">
          {Array.from({ length: 11 }).map((_, i) => (
            <ellipse key={i} cx="30" cy="17" rx="4.8" ry="11.5" fill={color} stroke={edge} strokeWidth="0.7" transform={`rotate(${i * 32.727} 30 30)`} />
          ))}
          <circle cx="30" cy="30" r="7" fill="#FFC93C" />
          <circle cx="28.4" cy="28.4" r="3.4" fill="#FFE08A" />
        </g>
      </g>
    </svg>
  );
}

export function Bee({ className = '', style, flip = false }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={`bee ${className}`} style={style} width="54" height="44" viewBox="0 0 64 52" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE066" />
          <stop offset="1" stopColor="#F9A90C" />
        </linearGradient>
        <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#bfe6fb" stopOpacity="0.7" />
        </linearGradient>
        <clipPath id={`${id}c`}><ellipse cx="27" cy="32" rx="18" ry="12.5" /></clipPath>
      </defs>
      <g transform={flip ? 'translate(64 0) scale(-1 1)' : undefined}>
        <path d="M10 29 L3 32.5 L10 35 Z" fill="#3a2413" />
        <path className="wing w2" d="M31 22 C 30 8, 42 2, 47 7 C 51 13, 42 21, 31 22 Z" fill={`url(#${id}w)`} stroke="#8fcdee" strokeWidth="0.9" />
        <ellipse cx="27" cy="32" rx="18" ry="12.5" fill={`url(#${id}b)`} />
        <g clipPath={`url(#${id}c)`} fill="none" stroke="#3a2413" strokeWidth="5">
          <path d="M15 18 Q 11 32 15 46" />
          <path d="M25 18 Q 21 32 25 46" />
          <path d="M35 18 Q 31 32 35 46" />
        </g>
        <path d="M14 25 Q 26 18 38 24" stroke="#fff" strokeOpacity="0.45" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <g stroke="#3a2413" strokeWidth="1.5" strokeLinecap="round"><path d="M24 44 l-1.5 4" /><path d="M31 44 l-1 4" /></g>
        <path className="wing w1" d="M27 22 C 15 17, 12 4, 20 2 C 29 1, 32 13, 27 22 Z" fill={`url(#${id}w)`} stroke="#8fcdee" strokeWidth="0.9" />
        <circle cx="46" cy="29" r="9.5" fill={`url(#${id}b)`} />
        <path d="M47 20 Q 48 13 53 12" stroke="#3a2413" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <path d="M51 21.5 Q 54 16 59 17" stroke="#3a2413" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <circle cx="53.4" cy="12" r="1.8" fill="#3a2413" /><circle cx="59.4" cy="17.2" r="1.8" fill="#3a2413" />
        <ellipse cx="49.5" cy="27.5" rx="2.1" ry="2.7" fill="#2a180b" /><circle cx="50.3" cy="26.5" r="0.85" fill="#fff" />
        <ellipse cx="45.6" cy="32.4" rx="2.3" ry="1.5" fill="#FF8A65" opacity="0.65" />
        <path d="M49 32.6 Q 51 34.4 53 32.4" stroke="#3a2413" strokeWidth="1.1" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function Cloud({ className, style }) {
  return (
    <svg className={`cloud ${className}`} style={style} viewBox="0 0 220 110" aria-hidden="true">
      <path
        d="M40 90 C 10 90, 6 58, 34 54 C 30 28, 64 16, 82 34 C 92 8, 140 6, 150 38 C 176 28, 204 46, 194 70 C 214 76, 206 96, 186 96 Z"
        fill="#fff"
      />
    </svg>
  );
}

function useTheme() {
  const [t, setT] = useState(() => document.documentElement.dataset.theme || 'dark');
  useEffect(() => {
    const mo = new MutationObserver(() => setT(document.documentElement.dataset.theme || 'dark'));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => mo.disconnect();
  }, []);
  return t;
}

/**
 * Lebah: terbang melengkung antar titik di tepi layar, sesekali hinggap di bunga (sayap melambat,
 * bunganya mengangguk), lalu lanjut. Lebah pertama menghampiri kursor selama kursor bergerak.
 * Di komputer ada jejak titik-titik tipis di belakangnya.
 */
function Bees() {
  const refs = useRef([]);
  const trail = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const light = matchMedia('(hover: none), (max-width: 820px)').matches;
    const cv = trail.current;
    const ctx = light ? null : cv.getContext('2d');
    const resize = () => {
      if (!ctx) return;
      const dpr = Math.min(1.5, devicePixelRatio || 1);
      cv.width = innerWidth * dpr;
      cv.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    let mx = 0, my = 0, idle = 99;
    const move = (e) => {
      if (e.pointerType === 'touch') return;
      mx = e.clientX;
      my = e.clientY;
      idle = 0;
    };
    addEventListener('pointermove', move, { passive: true });
    addEventListener('resize', resize);

    const rnd = (a, b) => a + Math.random() * (b - a);
    const heads = () => [...document.querySelectorAll('.scene .garden .flower:not(.is-small)')].filter((f) => f.offsetParent !== null || f.getClientRects().length);
    const taken = new Set();
    // titik jelajah sengaja di tepi & atas supaya lebah tidak lama-lama di atas teks
    const wander = () => {
      const W = innerWidth, H = innerHeight, k = Math.random();
      if (k < 0.38) return { x: rnd(0.03, 0.16) * W, y: rnd(0.2, 0.75) * H };
      if (k < 0.76) return { x: rnd(0.84, 0.97) * W, y: rnd(0.2, 0.75) * H };
      return { x: rnd(0.2, 0.8) * W, y: rnd(0.12, 0.24) * H };
    };
    const bees = [0, 1, 2].map((i) => ({
      x: i % 2 ? innerWidth + 60 : -60, y: innerHeight * (0.25 + i * 0.15), vx: 0, vy: 0, ph: i * 2.1,
      face: i % 2 ? -1 : 1, tilt: 0, mode: 'roam', to: wander(), hops: i, rest: 0, fl: null, gone: 0, dots: [], el: null, isRest: false,
    }));
    const leave = (b) => {
      if (b.fl) { taken.delete(b.fl); b.fl.classList.remove('is-visited'); }
      b.fl = null;
      b.mode = 'roam';
      b.to = wander();
    };
    const spot = (f) => {
      const r = (f.querySelector('.sf-head') || f).getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height * 0.4 };
    };
    let raf;
    let last = performance.now();
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      idle += dt;
      if (ctx) ctx.clearRect(0, 0, innerWidth, innerHeight);
      bees.forEach((b, i) => {
        const el = refs.current[i];
        if (!el || (light && i > 0)) return;
        b.ph += dt;
        const chase = i === 0 && idle < 2.6;
        if (chase && b.mode !== 'chase') { leave(b); b.mode = 'chase'; }
        if (!chase && b.mode === 'chase') leave(b);

        if (b.mode === 'chase') {
          b.to = { x: mx + 58 + Math.sin(b.ph * 1.7) * 26, y: my - 46 + Math.cos(b.ph * 2.3) * 18 };
        } else if (b.mode === 'land' || b.mode === 'rest') {
          b.to = spot(b.fl);
        }
        const dx = b.to.x - b.x, dy = b.to.y - b.y, dist = Math.hypot(dx, dy) || 1;

        if (b.mode === 'rest') {
          b.x += dx * Math.min(1, dt * 14);
          b.y += dy * Math.min(1, dt * 14);
          b.vx = b.vy = 0;
          b.rest -= dt;
          if (b.rest <= 0) { leave(b); b.vy = -120; }
        } else {
          const top = b.mode === 'chase' ? 420 : 165;
          const sp = Math.min(top, dist * (b.mode === 'land' ? 1.7 : 2.4) + 14);
          const bend = Math.sin(b.ph * 1.5 + i) * 0.75 * Math.min(1, dist / 240); // jalur melengkung, bukan garis lurus
          const ux = dx / dist, uy = dy / dist;
          const k = 1 - Math.exp(-dt * (b.mode === 'land' ? 5 : 3));
          b.vx += ((ux - uy * bend) * sp - b.vx) * k;
          b.vy += ((uy + ux * bend) * sp - b.vy) * k;
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.gone += dt;
          if (b.mode === 'land' && dist < 7) {
            b.mode = 'rest';
            b.rest = rnd(2.8, 5.5);
            b.fl.classList.add('is-visited');
          } else if (b.mode === 'roam' && (dist < 60 || b.gone > 9)) {
            b.gone = 0;
            b.hops += 1;
            const free = b.hops % 2 === 0 ? heads().filter((f) => !taken.has(f)) : [];
            if (free.length) {
              b.fl = free[(Math.random() * free.length) | 0];
              taken.add(b.fl);
              b.mode = 'land';
            } else b.to = wander();
          }
        }
        const resting = b.mode === 'rest';
        if (resting !== b.isRest) { b.isRest = resting; el.classList.toggle('is-rest', resting); }
        // balik badan & condong secara halus
        if (Math.abs(b.vx) > 14) b.dir = Math.sign(b.vx);
        b.face += ((b.dir || 1) - b.face) * Math.min(1, dt * 9);
        const want = resting ? 0 : Math.max(-24, Math.min(24, b.vy * 0.11 + Math.abs(b.vx) * 0.02));
        b.tilt += (want - b.tilt) * Math.min(1, dt * 6);
        const bob = resting ? 0 : Math.sin(b.ph * 7) * 3.2;
        el.style.transform = `translate3d(${(b.x - 27).toFixed(1)}px, ${(b.y - 26 + bob).toFixed(1)}px, 0) scaleX(${b.face.toFixed(3)}) rotate(${b.tilt.toFixed(1)}deg)`;

        if (ctx) {
          const d = b.dots, e = d[d.length - 1];
          if (!resting && (!e || Math.hypot(e.x - b.x, e.y - b.y) > 15)) d.push({ x: b.x, y: b.y + bob, l: 1 });
          ctx.fillStyle = '#0077B6';
          for (let j = d.length - 1; j >= 0; j--) {
            d[j].l -= dt * 0.75;
            if (d[j].l <= 0) { d.splice(j, 1); continue; }
            if (d.length - j < 3) continue; // jangan menempel di badan lebah
            ctx.globalAlpha = d[j].l * 0.34;
            ctx.beginPath();
            ctx.arc(d[j].x, d[j].y, 1.7, 0, 6.283);
            ctx.fill();
          }
          ctx.globalAlpha = 1;
        }
      });
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', move);
      removeEventListener('resize', resize);
    };
  }, [reduced]);
  return (
    <div className="bees" aria-hidden="true">
      <canvas ref={trail} className="bee-trail" />
      {[0, 1, 2].map((i) => (
        <div key={i} className="bee-wrap" ref={(el) => (refs.current[i] = el)}>
          <Bee />
        </div>
      ))}
    </div>
  );
}

/* l: posisi, s: ukuran, d: jeda tumbuh, t: lama ayunan, k: jenis bunga kecil */
const GARDEN = [
  { l: '-1.5%', s: 128, d: 0.1, t: 5.2 },
  { l: '4.2%', s: 40, d: 0.5, t: 3.6, k: 'w' },
  { l: '6.6%', s: 94, d: 0.3, t: 4.4 },
  { l: '11.4%', s: 48, d: 0.7, t: 3.9, k: 'b' },
  { l: '14%', s: 72, d: 0.55, t: 4.8 },
  { l: '18.4%', s: 34, d: 0.9, t: 3.3, k: 'w' },
  { l: '79.6%', s: 36, d: 0.85, t: 3.5, k: 'b' },
  { l: '82%', s: 82, d: 0.45, t: 4.6 },
  { l: '87.2%', s: 46, d: 0.65, t: 3.7, k: 'w' },
  { l: '89.4%', s: 122, d: 0.2, t: 5.4 },
  { l: '95.6%', s: 42, d: 0.6, t: 3.8, k: 'b' },
  { l: '96.4%', s: 80, d: 0.4, t: 4.5 },
];

/* rumput: rumpun di kiri & kanan, makin pendek ke tengah */
const GRASS = Array.from({ length: 120 }, (_, i) => {
  const x = (i / 119) * 1200;
  const edge = Math.abs(x - 600) / 600;
  const h = 10 + edge * edge * 34 + ((i * 37) % 13);
  const lean = ((i * 53) % 17) - 8;
  return `M${(x - 3.4).toFixed(1)} 70 Q ${(x + lean * 0.3).toFixed(1)} ${(70 - h * 0.6).toFixed(1)} ${(x + lean).toFixed(1)} ${(70 - h).toFixed(1)} Q ${(x + lean * 0.3 + 3).toFixed(1)} ${(70 - h * 0.5).toFixed(1)} ${(x + 3.4).toFixed(1)} 70 Z`;
});

/** Taman: tumbuh saat tema dibuka, bergoyang dengan irama berbeda, dan kepalanya menoleh ke arah kursor. */
function Garden() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let raf = 0, x = 0, y = 0;
    const turn = () => {
      raf = 0;
      ref.current?.querySelectorAll('.flower').forEach((f) => {
        const cx = f.offsetLeft + f.offsetWidth / 2;
        const cy = innerHeight - f.offsetHeight * 0.75;
        const a = Math.max(-1, Math.min(1, (x - cx) / 420));
        const b = Math.max(-1, Math.min(1, (y - cy) / 420));
        f.style.setProperty('--rx', `${(a * 13).toFixed(1)}deg`);
        f.style.setProperty('--tx', `${(a * 3.5).toFixed(1)}px`);
        f.style.setProperty('--ty', `${(b * 2.5).toFixed(1)}px`);
      });
    };
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(turn);
    };
    addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', move);
    };
  }, [reduced]);
  return (
    <div className="garden" ref={ref}>
      {GARDEN.map((f, i) => (
        <div key={i} className={`flower${f.k ? ' is-small' : ''}`} style={{ left: f.l, '--d': `${f.d}s`, '--t': `${f.t}s` }}>
          {f.k ? <Daisy size={f.s} {...(f.k === 'b' ? { color: '#cfe0ff', edge: '#9db9f2' } : {})} /> : <Sunflower size={f.s} />}
        </div>
      ))}
      <svg className="grass" viewBox="0 0 1200 70" preserveAspectRatio="none" aria-hidden="true">
        <path d={GRASS.filter((_, i) => i % 2).join(' ')} fill="#8fd07f" />
        <path d={GRASS.filter((_, i) => !(i % 2)).join(' ')} fill="#5fb457" />
      </svg>
    </div>
  );
}

/** TERANG: hujan kelopak bunga matahari saat klik. */
function Petals() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const cv = ref.current;
    const ctx = cv.getContext('2d');
    let w, h, raf;
    const resize = () => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      w = innerWidth;
      h = innerHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      cv.style.width = w + 'px';
      cv.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const bursts = [];
    const click = (e) => {
      if (e.target.closest?.('input,textarea,button,a,.toolkit-box,.curve')) return;
      for (let i = 0; i < 14; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 90 + Math.random() * 220;
        bursts.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 80, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 8, life: 1 });
      }
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }
    };
    let last = performance.now();
    addEventListener('resize', resize);
    addEventListener('pointerdown', click);
    const draw = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.vx *= 0.96;
        b.vy = b.vy * 0.96 + 300 * dt;
        b.rot += b.vr * dt;
        b.life -= dt * 0.9;
        ctx.save();
        ctx.globalAlpha = Math.max(0, b.life);
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rot);
        ctx.fillStyle = i % 3 ? '#FFC300' : '#FFB000';
        ctx.beginPath();
        ctx.ellipse(0, 0, 4, 10, 0, 0, 6.283);
        ctx.fill();
        ctx.restore();
        if (b.life <= 0) bursts.splice(i, 1);
      }
      // berhenti total kalau tidak ada kelopak (hemat baterai), hidup lagi saat diklik
      raf = bursts.length ? requestAnimationFrame(draw) : 0;
    };
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('resize', resize);
      removeEventListener('pointerdown', click);
    };
  }, [reduced]);
  return <canvas ref={ref} className="bg-canvas" aria-hidden="true" />;
}

/**
 * GELAP (profesional): garis kontur topografi tipis yang mengalir pelan & melengkung di sekitar kursor,
 * sorotan lampu lembut mengikuti kursor, garis kolom editorial, klik = satu cincin tipis.
 */
function Contours() {
  const ref = useRef(null);
  const spot = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext('2d');
    let w, h, raf;
    let mx = innerWidth * 0.7, my = innerHeight * 0.35, tx = mx, ty = my;
    const rings = [];
    // HP / layar sentuh: resolusi 1x, garis lebih sedikit, 30 fps → tetap halus tapi ringan
    const light = matchMedia('(hover: none), (max-width: 820px)').matches;
    const LINES = light ? 11 : 18;
    const STEP = light ? 24 : 16;
    let lastW = 0;
    const resize = () => {
      // di HP, bar alamat yang naik-turun memicu resize tinggi saja; lewati supaya tidak berkedip
      if (light && lastW === innerWidth && h) return;
      lastW = innerWidth;
      const dpr = light ? 1 : Math.min(2, devicePixelRatio || 1);
      w = innerWidth;
      h = light ? Math.max(innerHeight, screen.height || 0) : innerHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      cv.style.width = w + 'px';
      cv.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const move = (e) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const click = (e) => {
      if (e.target.closest?.('input,textarea')) return;
      rings.push({ x: e.clientX, y: e.clientY, r: 4, life: 1 });
    };
    addEventListener('resize', resize);
    addEventListener('pointermove', move);
    addEventListener('pointerdown', click);
    let t = 0;
    let last = performance.now();
    const draw = (now) => {
      raf = requestAnimationFrame(draw);
      if (light && now - last < 30) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += reduced ? 0 : dt;
      mx += (tx - mx) * 0.08;
      my += (ty - my) * 0.08;
      if (spot.current) spot.current.style.transform = `translate3d(${mx - 400}px, ${my - 400}px, 0)`;
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      const off = (scrollY * 0.08) % (h / LINES);
      for (let i = -1; i < LINES + 1; i++) {
        const baseY = (i / LINES) * h + off;
        ctx.beginPath();
        for (let x = -20; x <= w + 20; x += STEP) {
          let y = baseY + Math.sin(x * 0.004 + t * 0.25 + i * 0.6) * 22 + Math.sin(x * 0.011 - t * 0.18 + i) * 8;
          const dx = x - mx, dy = y - my, d = Math.hypot(dx, dy);
          if (d < 220) y += (dy / (d || 1)) * (220 - d) * 0.22; // garis menyingkir dari kursor seperti lensa
          x === -20 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        const near = Math.max(0, 1 - Math.abs(baseY - my) / 260);
        ctx.strokeStyle = `rgba(243,231,211,${0.05 + near * 0.08})`;
        ctx.stroke();
      }
      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i];
        r.r += 260 * dt;
        r.life -= dt * 1.1;
        ctx.strokeStyle = `rgba(232,196,143,${Math.max(0, r.life) * 0.45})`;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r, 0, 6.283);
        ctx.stroke();
        if (r.life <= 0) rings.splice(i, 1);
      }
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('resize', resize);
      removeEventListener('pointermove', move);
      removeEventListener('pointerdown', click);
    };
  }, [reduced]);
  return (
    <>
      <div className="spot" ref={spot} />
      <div className="cols" />
      <canvas ref={ref} className="bg-canvas" aria-hidden="true" />
    </>
  );
}

export default function ThemeScene() {
  const theme = useTheme();
  return (
    <div className={`scene scene-${theme}`} aria-hidden="true">
      {theme === 'light' ? (
        <>
          <div className="sky" />
          <Cloud className="c1" />
          <Cloud className="c2" />
          <Cloud className="c3" />
          <Cloud className="c4" />
          <Garden />
          <Bees />
        </>
      ) : (
        <Contours />
      )}
      {theme === 'light' && <Petals />}
    </div>
  );
}
