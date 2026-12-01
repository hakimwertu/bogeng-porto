import { useEffect, useRef, useState } from 'react';
import { useFinePointer } from '../lib/hooks';

/** Kursor kustom: titik + lingkaran yang membesar & memberi label di elemen [data-cursor]. */
export default function Cursor() {
  const fine = useFinePointer();
  const dot = useRef(null);
  const ring = useRef(null);
  const [label, setLabel] = useState('');
  const [state, setState] = useState('');

  useEffect(() => {
    if (!fine) return;
    document.documentElement.classList.add('has-cursor');
    let x = innerWidth / 2;
    let y = innerHeight / 2;
    let rx = x;
    let ry = y;
    let raf;
    const evaluate = (target) => {
      const t = target?.closest?.('[data-cursor], a, button, input, textarea, select, label');
      if (!t) {
        setState('');
        setLabel('');
      } else if (t.dataset.cursor) {
        setState('label');
        setLabel(t.dataset.cursor);
      } else if (/INPUT|TEXTAREA/.test(t.tagName)) {
        setState('text');
        setLabel('');
      } else {
        setState('hover');
        setLabel('');
      }
    };
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (e.target?.tagName !== 'IFRAME') hide(false);
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      evaluate(e.target);
    };
    // elemen bisa hilang/berganti tanpa mouse bergerak (ganti halaman, modal ditutup)
    const recheck = setInterval(() => evaluate(document.elementFromPoint(x, y)), 300);
    const down = () => ring.current?.classList.add('is-down');
    const up = () => ring.current?.classList.remove('is-down');
    // sembunyikan saat mouse keluar jendela atau masuk ke iframe (di dalam iframe kursor asli yang tampil,
    // jadi kursor kustom tidak "membeku" di tepi bingkai)
    const hide = (v) => {
      ring.current?.classList.toggle('is-hidden', v);
      dot.current?.classList.toggle('is-hidden', v);
    };
    const leave = () => hide(true);
    const enter = () => hide(false);
    const over = (e) => hide(e.target?.tagName === 'IFRAME');
    const out = (e) => {
      if (!e.relatedTarget) hide(true);
    };
    const blur = () => hide(true);
    const loop = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    document.addEventListener('pointerleave', leave);
    document.addEventListener('pointerenter', enter);
    document.addEventListener('mouseover', over);
    document.addEventListener('mouseout', out);
    window.addEventListener('blur', blur);
    raf = requestAnimationFrame(loop);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.removeEventListener('pointerleave', leave);
      document.removeEventListener('pointerenter', enter);
      document.removeEventListener('mouseover', over);
      document.removeEventListener('mouseout', out);
      window.removeEventListener('blur', blur);
      cancelAnimationFrame(raf);
      clearInterval(recheck);
    };
  }, [fine]);

  if (!fine) return null;
  return (
    <>
      <div ref={ring} className={`cursor-ring is-${state || 'idle'}`} aria-hidden="true">
        <span className="cursor-label">{label}</span>
      </div>
      <div ref={dot} className={`cursor-dot is-${state || 'idle'}`} aria-hidden="true" />
    </>
  );
}
