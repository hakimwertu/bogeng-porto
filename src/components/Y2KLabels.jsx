import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../lib/hooks';

/** Dari video referensi #5: label stiker bertumpuk (katakana + teks leet) yang berkedip/glitch. */
const GL = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン';
function useGlitch(text, every = 2600) {
  const [out, setOut] = useState(text);
  useEffect(() => {
    let t1;
    const iv = setInterval(() => {
      let n = 0;
      const run = () => {
        setOut([...text].map((c) => (c !== ' ' && Math.random() < 0.35 ? GL[(Math.random() * GL.length) | 0] : c)).join(''));
        if (++n < 6) t1 = setTimeout(run, 50);
        else setOut(text);
      };
      run();
    }, every + Math.random() * 1200);
    return () => {
      clearInterval(iv);
      clearTimeout(t1);
    };
  }, [text, every]);
  return out;
}

function Label({ text, size = 'm', delay = 0, rot = 0 }) {
  const { started } = useApp();
  const g = useGlitch(text);
  return (
    <motion.span
      className={`y2k-label s-${size}`}
      style={{ rotate: rot }}
      initial={{ clipPath: 'inset(0 100% 0 0)' }}
      animate={started ? { clipPath: 'inset(0 0% 0 0)' } : {}}
      transition={{ delay, duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
    >
      {g}
    </motion.span>
  );
}

export default function Y2KLabels({ lines }) {
  return (
    <div className="y2k" aria-hidden="true">
      {lines.map((l, i) => (
        <Label key={i} text={l.t} size={l.s} delay={1.2 + i * 0.12} rot={l.r || 0} />
      ))}
    </div>
  );
}

/** Rangka grid + crosshair + tanda sudut (juga dari referensi #5). */
export function GridFrame({ kana = '', code = '' }) {
  return (
    <div className="gridframe" aria-hidden="true">
      <i className="gf-h t" />
      <i className="gf-h b" />
      <i className="gf-v l" />
      <i className="gf-v r" />
      <span className="gf-cross">+</span>
      <span className="gf-kana">{kana}</span>
      <span className="gf-code mono">{code}</span>
      <span className="gf-corner" />
    </div>
  );
}
