import { useMemo, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Img from './Img';

function Piece({ src, i, n, progress }) {
  const seed = useMemo(() => {
    const a = (i / n) * Math.PI * 2 + (i % 2 ? 0.4 : -0.2);
    const r = 34 + ((i * 37) % 22);
    return { tx: Math.cos(a) * r, ty: Math.sin(a) * r * 0.75, rot: ((i * 53) % 50) - 25, s: 0.55 + ((i * 29) % 45) / 100 };
  }, [i, n]);
  const x = useTransform(progress, [0, 1], ['0vw', `${seed.tx}vw`]);
  const y = useTransform(progress, [0, 1], ['0vh', `${seed.ty}vh`]);
  const rotate = useTransform(progress, [0, 1], [0, seed.rot]);
  const scale = useTransform(progress, [0, 0.6, 1], [0.25, seed.s, seed.s * 1.15]);
  const opacity = useTransform(progress, [0, 0.12, 0.85, 1], [0, 1, 1, 0.2]);
  return (
    <motion.div className="scatter-piece" style={{ x, y, rotate, scale, opacity, zIndex: i }}>
      <Img src={src} alt="" />
    </motion.div>
  );
}

/** Dari video referensi #4 (premotio): gambar meledak keluar dari tengah mengikuti scroll. */
export default function ScatterField({ images, children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const list = images.slice(0, 12);
  return (
    <section className="scatter" ref={ref}>
      <div className="scatter-sticky">
        {list.map((src, i) => (
          <Piece key={src + i} src={src} i={i} n={list.length} progress={scrollYProgress} />
        ))}
        <div className="scatter-center">{children}</div>
      </div>
    </section>
  );
}
