import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../lib/hooks';

/**
 * Latar hidup ber-opacity rendah:
 *  - blob gradasi lembut yang mengambang pelan (CSS)
 *  - medan titik: titik di sekitar kursor menggembung & menyala
 *  - klik di mana saja → gelombang riak + percikan bintang kecil
 *  - huruf katakana/simbol samar yang melayang naik
 */
const GLYPHS = 'ルクマヌハキムボゲン✳✦+*<>/{}#';

export default function Background() {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext('2d');
    let w, h, dpr, raf;
    let mx = -9999, my = -9999, tmx = -9999, tmy = -9999;
    const ripples = [];
    const sparks = [];
    const floaters = [];
    let colFg = '#fff', colAc = '#f00';
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      colFg = cs.getPropertyValue('--fg').trim() || '#fff';
      colAc = cs.getPropertyValue('--accent').trim() || '#f00';
    };
    readColors();
    const mo = new MutationObserver(readColors);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const resize = () => {
      dpr = Math.min(2, devicePixelRatio || 1);
      w = innerWidth;
      h = innerHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      cv.style.width = w + 'px';
      cv.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    for (let i = 0; i < 14; i++)
      floaters.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, s: 10 + Math.random() * 18, v: 6 + Math.random() * 14, g: GLYPHS[(Math.random() * GLYPHS.length) | 0], r: Math.random() * 6 });

    const move = (e) => {
      tmx = e.clientX;
      tmy = e.clientY;
    };
    const click = (e) => {
      if (reduced) return;
      ripples.push({ x: e.clientX, y: e.clientY, r: 0 });
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 + Math.random() * 0.4;
        const sp = 120 + Math.random() * 220;
        sparks.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, g: Math.random() < 0.5 ? '✦' : '•' });
      }
    };
    addEventListener('resize', resize);
    addEventListener('pointermove', move);
    addEventListener('pointerdown', click);

    const GAP = 34;
    let last = performance.now();
    const draw = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      mx += (tmx - mx) * 0.12;
      my += (tmy - my) * 0.12;
      ctx.clearRect(0, 0, w, h);

      // medan titik
      const off = (scrollY * 0.15) % GAP;
      ctx.fillStyle = colFg;
      for (let y = -GAP + (GAP - off); y < h + GAP; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          let dx = x - mx, dy = y - my;
          let d = Math.hypot(dx, dy);
          let k = Math.max(0, 1 - d / 180);
          let px = x + (dx / (d || 1)) * k * 14;
          let py = y + (dy / (d || 1)) * k * 14;
          for (const rp of ripples) {
            const rd = Math.hypot(x - rp.x, y - rp.y);
            const band = Math.max(0, 1 - Math.abs(rd - rp.r) / 40) * (1 - rp.r / 600);
            k = Math.max(k, band);
            px += ((x - rp.x) / (rd || 1)) * band * 10;
            py += ((y - rp.y) / (rd || 1)) * band * 10;
          }
          ctx.globalAlpha = 0.1 + k * 0.55;
          const r = 1 + k * 2.2;
          ctx.beginPath();
          ctx.arc(px, py, r, 0, 6.283);
          ctx.fill();
        }
      }
      // riak
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 520 * dt;
        ctx.globalAlpha = Math.max(0, 0.35 * (1 - rp.r / 600));
        ctx.strokeStyle = colAc;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, 6.283);
        ctx.stroke();
        if (rp.r > 600) ripples.splice(i, 1);
      }
      // percikan
      ctx.fillStyle = colAc;
      ctx.font = '14px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vx *= 0.92;
        s.vy = s.vy * 0.92 + 260 * dt;
        s.life -= dt * 1.6;
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.fillText(s.g, s.x, s.y);
        if (s.life <= 0) sparks.splice(i, 1);
      }
      // huruf melayang
      ctx.fillStyle = colFg;
      for (const f of floaters) {
        f.y -= f.v * dt;
        f.r += dt * 0.3;
        if (f.y < -40) {
          f.y = h + 40;
          f.x = Math.random() * w;
        }
        ctx.globalAlpha = 0.07;
        ctx.font = `${f.s}px sans-serif`;
        ctx.fillText(f.g, f.x + Math.sin(f.r) * 20, f.y);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    if (!reduced) raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      removeEventListener('resize', resize);
      removeEventListener('pointermove', move);
      removeEventListener('pointerdown', click);
    };
  }, [reduced]);

  return (
    <div className="bg" aria-hidden="true">
      <span className="blob b1" />
      <span className="blob b2" />
      <span className="blob b3" />
      <canvas ref={ref} className="bg-canvas" />
    </div>
  );
}
