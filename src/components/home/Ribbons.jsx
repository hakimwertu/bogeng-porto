import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { site } from '../../data/site';

/** Dua pita teks bersilang yang bergerak berlawanan arah mengikuti scroll. */
function Band({ items, dir, className, progress }) {
  const x = useTransform(progress, [0, 1], dir > 0 ? ['-30%', '0%'] : ['0%', '-30%']);
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className={`band ${className}`}>
      <motion.div className="band-track" style={{ x }}>
        {row.map((t, i) => (
          <span key={i}>
            {t}
            <i>✳</i>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function Ribbons() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  return (
    <section className="ribbons" ref={ref} aria-label={site.ribbons.flat().join(', ')}>
      <Band items={site.ribbons[0]} dir={1} className="b-a" progress={scrollYProgress} />
      <Band items={site.ribbons[1]} dir={-1} className="b-b" progress={scrollYProgress} />
    </section>
  );
}
