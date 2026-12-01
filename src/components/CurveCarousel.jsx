import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useAnimationFrame } from 'framer-motion';
import { sfx } from '../lib/sound';

/**
 * Dari video referensi #4: panel yang melengkung seperti layar cembung saat digeser.
 * Kartu di tengah menghadap lurus, kartu di pinggir menekuk (rotateY) & mengecil.
 * Bisa di-drag, digeser roda mouse, dan berjalan pelan sendiri.
 */
export default function CurveCarousel({ children, bend = 38, auto = 18 }) {
  const wrap = useRef(null);
  const track = useRef(null);
  const x = useMotionValue(0);
  const [limits, setLimits] = useState({ left: 0, right: 0 });
  const dragging = useRef(false);
  const dir = useRef(-1);

  useEffect(() => {
    const measure = () => {
      if (!wrap.current || !track.current) return;
      const over = track.current.scrollWidth - wrap.current.clientWidth;
      setLimits({ left: -Math.max(0, over), right: 0 });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap.current);
    ro.observe(track.current);
    return () => ro.disconnect();
  }, [children]);

  useAnimationFrame((_, dt) => {
    const el = wrap.current;
    if (!el || !track.current) return;
    if (!dragging.current && auto && limits.left < 0) {
      let v = x.get() + dir.current * auto * (dt / 1000);
      if (v <= limits.left) dir.current = 1;
      if (v >= 0) dir.current = -1;
      x.set(Math.min(0, Math.max(limits.left, v)));
    }
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    for (const c of track.current.children) {
      const b = c.getBoundingClientRect();
      const d = (b.left + b.width / 2 - cx) / (r.width / 2); // -1..1
      const k = Math.max(-1.4, Math.min(1.4, d));
      c.style.transform = `perspective(1100px) rotateY(${(-k * bend).toFixed(2)}deg) translateZ(${(-Math.abs(k) * 120).toFixed(1)}px) scale(${(1 - Math.abs(k) * 0.08).toFixed(3)})`;
      c.style.opacity = (1 - Math.max(0, Math.abs(k) - 1) * 1.5).toFixed(2);
    }
  });

  return (
    <div
      className="curve"
      ref={wrap}
      onWheel={(e) => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) x.set(Math.min(0, Math.max(limits.left, x.get() - e.deltaX)));
      }}
    >
      <motion.div
        ref={track}
        className="curve-track"
        style={{ x }}
        drag="x"
        dragConstraints={limits}
        dragElastic={0.12}
        onDragStart={() => {
          dragging.current = true;
          sfx.tick();
        }}
        onDragEnd={() => setTimeout(() => (dragging.current = false), 1600)}
        data-cursor="Geser"
      >
        {children}
      </motion.div>
    </div>
  );
}
