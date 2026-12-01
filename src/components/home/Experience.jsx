import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { site } from '../../data/site';
import BounceText from '../BounceText';

/** Linimasa perjalanan kerja; garisnya "tergambar" mengikuti scroll. */
export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.6'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <section className="exp section" id="pengalaman">
      <p className="eyebrow mono"><span>03</span> Pengalaman</p>
      <h2 className="h2">
        <BounceText text="Perjalanan" /> <span className="serif it">sejauh ini</span>
      </h2>
      <div className="timeline" ref={ref}>
        <motion.i className="tl-line" style={{ scaleY }} />
        {site.experience.map((e, i) => (
          <motion.div
            key={e.title}
            className="tl-item"
            initial={{ opacity: 0, x: -40, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="tl-dot" />
            <span className="tl-when mono">{e.when}</span>
            <div>
              <h3>
                {e.title} <span className="muted">· {e.role}</span>
              </h3>
              <p>{e.d}</p>
            </div>
            <span className="tl-no mono">{String(i + 1).padStart(2, '0')}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
