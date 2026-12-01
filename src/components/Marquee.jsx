import { useRef } from 'react';
import { motion, useAnimationFrame, useMotionValue, useScroll, useVelocity, useSpring, useTransform } from 'framer-motion';

const wrap = (min, max, v) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/** Teks berjalan tanpa ujung; arah & kecepatan ikut kecepatan scroll. */
export default function Marquee({ items, speed = 3, className = '' }) {
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(vel, [0, 1000], [0, 5], { clamp: false });
  const x = useTransform(base, (v) => `${wrap(-25, 0, v)}%`);
  const dir = useRef(-1);
  useAnimationFrame((_, delta) => {
    let move = dir.current * speed * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = 1;
    else if (f > 0) dir.current = -1;
    move += dir.current * move * f;
    base.set(base.get() + move);
  });
  const row = [...items, ...items];
  return (
    <div className={`marquee ${className}`} aria-label={items.join(', ')}>
      <motion.div className="marquee-track" style={{ x }} aria-hidden="true">
        {[0, 1, 2, 3].map((k) => (
          <span key={k} className="marquee-group">
            {row.map((t, i) => (
              <span key={i} className={`marquee-item ${i % 2 ? 'is-outline' : ''}`}>
                {t}
                <span className="marquee-star">✳</span>
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
