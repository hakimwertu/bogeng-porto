import { motion } from 'framer-motion';
import { useApp } from '../lib/hooks';

/** Huruf naik dari balik "masker" satu per satu. */
export default function SplitReveal({ text, className = '', delay = 0, stagger = 0.035, start: startProp = true, by = 'char', as = 'span' }) {
  const { started } = useApp();
  const start = startProp && started;
  const Tag = motion[as];
  const words = text.split(' ');
  let idx = 0;
  return (
    <Tag className={`split ${className}`} aria-label={text} initial="hidden" animate={start ? 'show' : 'hidden'}>
      {words.map((w, wi) => (
        <span className="split-word" key={wi} aria-hidden="true">
          {(by === 'word' ? [w] : [...w]).map((ch, ci) => {
            const i = idx++;
            return (
              <span className="split-mask" key={ci}>
                <motion.span
                  className="split-char"
                  variants={{
                    hidden: { y: '115%', rotate: 8 },
                    show: { y: '0%', rotate: 0, transition: { duration: 0.9, ease: [0.19, 1, 0.22, 1], delay: delay + i * stagger } },
                  }}
                >
                  {ch}
                </motion.span>
              </span>
            );
          })}
          {wi < words.length - 1 && <span className="split-space"> </span>}
        </span>
      ))}
    </Tag>
  );
}
