import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../lib/hooks';

/**
 * Latar hidup per tema (opacity rendah, di belakang konten):
 *  TERANG  → langit biru (palet Ocean Blue Serenity), awan melayang, bunga matahari bergoyang,
 *            lebah terbang berkeliling & salah satunya mengikuti kursor, klik = hujan kelopak.
 *  GELAP   → maroon lembut dengan debu cahaya cream yang mengambang, menghindar dari kursor,
 *            klik = percikan cahaya.
 */

export function Sunflower({ size = 120, className = '', style }) {
  const petals = Array.from({ length: 18 });
  return (
    <svg className={`sunflower ${className}`} style={style} width={size} height={size * 2.2} viewBox="0 0 100 220" aria-hidden="true">
      <path d="M50 96 C 48 140, 54 170, 50 220" stroke="#3f8f3a" strokeWidth="5" fill="none" />
      <path d="M50 150 C 30 135, 14 140, 8 152 C 24 160, 40 160, 50 150 Z" fill="#4fa64a" />
      <path d="M51 175 C 70 160, 86 164, 93 176 C 78 184, 62 184, 51 175 Z" fill="#45983f" />
      <g className="sf-head">
        {petals.map((_, i) => (
          <ellipse key={i} cx="50" cy="26" rx="7.5" ry="22" fill={i % 2 ? '#FFC300' : '#FFB000'} transform={`rotate(${i * 20} 50 50)`} />
        ))}
        <circle cx="50" cy="50" r="19" fill="#6b3d17" />
        <circle cx="50" cy="50" r="14" fill="#4a2a10" />
        {Array.from({ length: 14 }).map((_, i) => (
          <circle key={i} cx={50 + Math.cos(i * 2.4) * (4 + (i % 4) * 2.4)} cy={50 + Math.sin(i * 2.4) * (4 + (i % 4) * 2.4)} r="1.3" fill="#c98a3a" />
        ))}
      </g>
    </svg>
  );
}

export function Bee({ className = '', style, flip = false }) {
  return (
    <svg className={`bee ${className}`} style={style} width="46" height="38" viewBox="0 0 46 38" aria-hidden="true">
      <g transform={flip ? 'translate(46 0) scale(-1 1)' : undefined}>
        <ellipse className="wing w1" cx="20" cy="9" rx="8" ry="10" fill="rgba(255,255,255,.85)" stroke="#9fd8f5" />
        <ellipse className="wing w2" cx="28" cy="10" rx="7" ry="9" fill="rgba(255,255,255,.75)" stroke="#9fd8f5" />
        <ellipse cx="23" cy="23" rx="15" ry="11" fill="#FFC300" />
        <path d="M17 13 Q 15 23 17 33" stroke="#1d1d1d" strokeWidth="4" fill="none" />
        <path d="M25 12 Q 23 23 25 34" stroke="#1d1d1d" strokeWidth="4" fill="none" />
        <circle cx="36" cy="21" r="6.5" fill="#1d1d1d" />
        <circle cx="38.5" cy="19.5" r="1.6" fill="#fff" />
        <path d="M8 23 L2 24 L8 26 Z" fill="#1d1d1d" />
        <path d="M38 15 Q 41 8 44 8" stroke="#1d1d1d" strokeWidth="1.3" fill="none" />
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

function Bees() {
  const refs = useRef([]);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    let mx = innerWidth * 0.7;
    let my = innerHeight * 0.3;
    let idle = 0;
    const move = (e) => {
      mx = e.clientX;
      my = e.clientY;
      idle = 0;
    };
    addEventListener('pointermove', move);
    const bees = [0, 1, 2].map((i) => ({ x: innerWidth * (0.2 + i * 0.3), y: innerHeight * (0.25 + i * 0.15), vx: 0, vy: 0, ph: i * 2 }));
    let raf;
    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      idle += dt;
      bees.forEach((b, i) => {
        b.ph += dt;
        let tx, ty;
        if (i === 0 && idle < 4) {
          // lebah pertama mengikuti kursor (dengan jarak sopan)
          tx = mx + 60 + Math.sin(b.ph * 3) * 30;
          ty = my - 40 + Math.cos(b.ph * 2.3) * 25;
        } else {
          // lebah lain berkeliling dalam pola angka 8
          const W = innerWidth;
          const H = innerHeight;
          tx = W * (0.5 + 0.38 * Math.sin(b.ph * (0.18 + i * 0.05) + i));
          ty = H * (0.45 + 0.28 * Math.sin(b.ph * (0.36 + i * 0.04) + i * 2));
        }
        b.vx += (tx - b.x) * dt * 1.8;
        b.vy += (ty - b.y) * dt * 1.8;
        b.vx *= 0.92;
        b.vy *= 0.92;
        b.x += b.vx * dt * 3;
        b.y += b.vy * dt * 3 + Math.sin(b.ph * 9) * 0.6;
        const el = refs.current[i];
        if (el) {
          const flip = b.vx < 0;
          el.style.transform = `translate3d(${b.x - 23}px, ${b.y - 19}px, 0) scaleX(${flip ? -1 : 1}) rotate(${Math.max(-20, Math.min(20, b.vy * 0.08))}deg)`;
        }
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', move);
    };
  }, [reduced]);
  return (
    <div className="bees" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <div key={i} className="bee-wrap" ref={(el) => (refs.current[i] = el)}>
          <Bee />
        </div>
      ))}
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
          <div className="field">
            {[
              { l: '-2%', s: 120, d: 0 },
              { l: '6%', s: 90, d: 0.6 },
              { l: '13%', s: 70, d: 1.2 },
              { l: '82%', s: 80, d: 0.3 },
              { l: '89%', s: 115, d: 0.9 },
              { l: '96%', s: 75, d: 1.5 },
            ].map((f, i) => (
              <Sunflower key={i} size={f.s} style={{ left: f.l, animationDelay: `${f.d}s` }} />
            ))}
          </div>
          <Bees />
        </>
      ) : (
        <Contours />
      )}
      {theme === 'light' && <Petals />}
    </div>
  );
}
