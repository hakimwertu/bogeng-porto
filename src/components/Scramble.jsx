import { useEffect, useRef, useState, useCallback } from 'react';
import { useInView } from 'framer-motion';
import { sfx } from '../lib/sound';
import { useReducedMotion, useApp } from '../lib/hooks';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=<>/\\_';

/** Teks "decode" acak → jadi kata asli. Jalan saat terlihat & saat hover. */
export default function Scramble({ text, className = '', trigger = 'both', duration = 900, as: Tag = 'span', start: startProp = true }) {
  const { started } = useApp();
  const start = startProp && started;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  const [out, setOut] = useState(text);
  const raf = useRef(0);

  const run = useCallback(() => {
    if (reduced) return setOut(text);
    cancelAnimationFrame(raf.current);
    const t0 = performance.now();
    let lastTick = 0;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      const reveal = Math.floor(p * text.length);
      let s = '';
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === ' ' || i < reveal) s += ch;
        else s += GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      setOut(s);
      if (now - lastTick > 70) {
        sfx.tick();
        lastTick = now;
      }
      if (p < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }, [text, duration, reduced]);

  useEffect(() => {
    if (start && inView && (trigger === 'view' || trigger === 'both')) run();
    return () => cancelAnimationFrame(raf.current);
  }, [inView, start, run, trigger]);

  return (
    <Tag
      ref={ref}
      className={`scramble ${className}`}
      aria-label={text}
      onMouseEnter={trigger === 'hover' || trigger === 'both' ? run : undefined}
    >
      <span aria-hidden="true">{out}</span>
    </Tag>
  );
}
