import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return (
    <span className="sw-word">
      <motion.span style={{ opacity, y }}>{children}</motion.span>{' '}
    </span>
  );
}

/** Paragraf yang kata-katanya menyala bergiliran mengikuti scroll. */
export default function ScrollWords({ text, className = '', highlight = [] }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={`sw ${className}`} aria-label={text}>
      <span aria-hidden="true">
        {words.map((w, i) => {
          const s = i / words.length;
          const hl = highlight.some((h) => w.toLowerCase().includes(h));
          return (
            <Word key={i} progress={scrollYProgress} range={[s, s + 1 / words.length]}>
              {hl ? <em>{w}</em> : w}
            </Word>
          );
        })}
      </span>
    </p>
  );
}
