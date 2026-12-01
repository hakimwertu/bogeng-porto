import { useEffect, useRef } from 'react';
import { useFinePointer } from '../lib/hooks';

/** Ketebalan huruf (variable font) mengikuti jarak kursor — efek "napas" saat hover. */
export default function WeightText({ text, className = '', min = 300, max = 900, radius = 220 }) {
  const ref = useRef(null);
  const fine = useFinePointer();

  useEffect(() => {
    if (!fine) return;
    const el = ref.current;
    const chars = [...el.querySelectorAll('.wt-c')];
    let mx = -9999;
    let my = -9999;
    let raf = 0;
    const cur = chars.map(() => min);
    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const loop = () => {
      chars.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
        const target = d < radius ? max - (max - min) * (d / radius) : min;
        cur[i] += (target - cur[i]) * 0.14;
        c.style.fontVariationSettings = `"wght" ${cur[i].toFixed(0)}`;
      });
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [fine, min, max, radius]);

  return (
    <span ref={ref} className={`wt ${className}`} aria-label={text}>
      {[...text].map((ch, i) => (
        <span key={i} className="wt-c" aria-hidden="true" style={{ fontVariationSettings: `"wght" ${min}` }}>
          {ch === ' ' ? ' ' : ch}
        </span>
      ))}
    </span>
  );
}
