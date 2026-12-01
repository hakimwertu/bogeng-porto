import { useMemo, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Img from '../Img';

function Fly({ src, i, n, progress }) {
  const p = useMemo(() => {
    const side = i % 2 ? 1 : -1;
    return { x: side * (14 + ((i * 37) % 30)), y: ((i * 53) % 60) - 30, start: (i / n) * 0.75, rot: ((i * 29) % 30) - 15 };
  }, [i, n]);
  const z = useTransform(progress, [p.start, p.start + 0.35], [-1800, 700]);
  const opacity = useTransform(progress, [p.start, p.start + 0.06, p.start + 0.3, p.start + 0.35], [0, 1, 1, 0]);
  return (
    <motion.div className="va-item" style={{ x: `${p.x}vw`, y: `${p.y}vh`, z, opacity, rotate: p.rot }}>
      <Img src={src} alt="" />
    </motion.div>
  );
}

/** "Arsip Visual": gambar-gambar terbang menembus layar ke arah kamera saat di-scroll. */
export default function VisualArchive({ images }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const textScale = useTransform(scrollYProgress, [0, 1], [0.9, 1.15]);
  const list = images.slice(0, 14);
  if (!list.length) return null;
  return (
    <section className="va" ref={ref}>
      <div className="va-sticky">
        <motion.h2 className="va-title" style={{ scale: textScale }}>
          Arsip
          <br />
          <span className="serif it">Visual</span>
        </motion.h2>
        <div className="va-space">
          {list.map((src, i) => (
            <Fly key={src + i} src={src} i={i} n={list.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
