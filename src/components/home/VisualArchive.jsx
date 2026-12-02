import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';
import Img from '../Img';

/**
 * "Arsip Visual": sampul-sampul karya tersusun jadi silinder 3D yang berputar mengikuti scroll.
 * Hanya sisi depan silinder yang terlihat (backface disembunyikan), judul ada di atasnya,
 * jadi teks tidak pernah tertutup kartu. Satu transform rotateY untuk seluruh silinder: ringan.
 */
function useCard() {
  const get = () => {
    const w = typeof window === 'undefined' ? 1280 : window.innerWidth;
    return w < 720 ? Math.min(w * 0.42, 190) : Math.min(w * 0.17, 260);
  };
  const [c, set] = useState(get);
  useEffect(() => {
    let lastW = window.innerWidth;
    const on = () => {
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      set(get());
    };
    addEventListener('resize', on);
    return () => removeEventListener('resize', on);
  }, []);
  return c;
}

export default function VisualArchive({ images }) {
  const ref = useRef(null);
  const card = useCard();
  const list = images.slice(0, 12);
  const n = list.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 70, damping: 22, mass: 0.7 });
  const rotateY = useTransform(p, [0, 1], [30, -330]);
  const tilt = useTransform(p, [0, 0.5, 1], [-12, -6, -12]);
  const ringScale = useTransform(p, [0, 0.12, 0.88, 1], [0.8, 1, 1, 0.9]);
  const titleY = useTransform(p, [0, 1], [24, -24]);
  const [front, setFront] = useState(0);
  useMotionValueEvent(rotateY, 'change', (v) => {
    const step = 360 / n;
    const k = ((Math.round(-v / step) % n) + n) % n;
    if (k !== front) setFront(k);
  });
  if (!n) return null;
  const gap = card * 0.08;
  const radius = Math.round((card + gap) / (2 * Math.tan(Math.PI / n)));
  return (
    <section className="va" ref={ref}>
      <div className="va-sticky">
        <motion.div className="va-head" style={{ y: titleY }}>
          <h2 className="va-title">
            Arsip <span className="serif it">Visual</span>
          </h2>
          <p className="va-count mono">
            {String(front + 1).padStart(2, '0')} / {String(n).padStart(2, '0')} · scroll untuk memutar
          </p>
        </motion.div>
        <motion.div className="va-stage" style={{ scale: ringScale }}>
          <motion.div className="va-ring" style={{ rotateX: tilt, rotateY, width: card, height: card * 0.68 }}>
            {list.map((src, i) => (
              <div
                key={src + i}
                className={'va-card' + (i === front ? ' is-front' : '')}
                style={{ transform: `rotateY(${(360 / n) * i}deg) translateZ(${radius}px)`, width: card }}
              >
                <Img src={src} alt="" />
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
