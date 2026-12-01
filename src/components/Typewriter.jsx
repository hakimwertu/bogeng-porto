import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { sfx } from '../lib/sound';
import { useReducedMotion, useApp } from '../lib/hooks';

/**
 * Mengetik teks huruf per huruf + SFX keyboard.
 * - lines: string | string[]  (array → ketik, hapus, ketik berikutnya; loop opsional)
 * - speed: ms dasar per huruf, diacak supaya terasa manusiawi
 */
export default function Typewriter({
  lines,
  speed = 62,
  start: startProp = true,
  loop = false,
  hold = 1600,
  className = '',
  caret = true,
  sound = false, // ketikan otomatis senyap; suara ketik hanya untuk interaksi
  onDone,
  immediate = false, // true = tidak menunggu terlihat di layar
  as: Tag = 'span',
}) {
  const { started } = useApp();
  const start = startProp && started;
  const list = Array.isArray(lines) ? lines : [lines];
  const ref = useRef(null);
  const seen = useInView(ref, { once: !loop, amount: 0.6 });
  const inView = immediate || seen;
  const reduced = useReducedMotion();
  const [text, setText] = useState('');
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (!start || !inView) return;
    if (reduced) {
      setText(list[list.length - 1]);
      onDone?.();
      return;
    }
    let alive = true;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      let i = 0;
      while (alive) {
        const line = list[i % list.length];
        setTyping(true);
        for (let c = 1; c <= line.length && alive; c++) {
          const ch = line[c - 1];
          setText(line.slice(0, c));
          if (sound) sfx.key(ch);
          let d = speed * (0.55 + Math.random() * 0.9);
          if (ch === ' ') d += speed * 0.4;
          if (/[,.!?]/.test(ch)) d += speed * 4;
          if (Math.random() < 0.06) d += speed * 3; // jeda "mikir"
          await wait(d);
        }
        setTyping(false);
        const last = i === list.length - 1;
        if (last && !loop) {
          if (sound) sfx.key('Enter');
          onDone?.();
          return;
        }
        await wait(hold);
        for (let c = line.length; c >= 0 && alive; c--) {
          setText(line.slice(0, c));
          if (sound && c % 2 === 0) sfx.key('Backspace');
          await wait(speed * 0.35);
        }
        await wait(260);
        i++;
      }
    })();
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start, inView, reduced]);

  return (
    <Tag ref={ref} className={`tw ${className}`} aria-label={list.join(' ')}>
      <span aria-hidden="true">{text}</span>
      {caret && <span className={`tw-caret ${typing ? 'is-typing' : ''}`} aria-hidden="true" />}
    </Tag>
  );
}
