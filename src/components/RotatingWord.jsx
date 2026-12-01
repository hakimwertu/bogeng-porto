import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { sfx } from '../lib/sound';

/** Kata berganti bergiliran, huruf jatuh & naik seperti papan slot. */
export default function RotatingWord({ words, interval = 2400, className = '', start = true }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!start) return;
    const t = setInterval(() => {
      setI((x) => (x + 1) % words.length);
      sfx.tick();
    }, interval);
    return () => clearInterval(t);
  }, [start, words.length, interval]);
  const w = words[i];
  return (
    <span className={`rot ${className}`} aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={w} className="rot-word" aria-label={w}>
          {[...w].map((ch, k) => (
            <motion.span
              key={k}
              aria-hidden="true"
              className="rot-c"
              initial={{ y: '-100%', opacity: 0, filter: 'blur(6px)' }}
              animate={{ y: '0%', opacity: 1, filter: 'blur(0px)', transition: { delay: k * 0.022, duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
              exit={{ y: '100%', opacity: 0, filter: 'blur(6px)', transition: { delay: k * 0.012, duration: 0.28 } }}
            >
              {ch === ' ' ? ' ' : ch}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
