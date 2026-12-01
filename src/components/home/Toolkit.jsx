import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { site } from '../../data/site';
import BounceText from '../BounceText';
import { sfx } from '../../lib/sound';

/**
 * Toolkit sebagai KEYBOARD: tiap alat adalah tuts 3D. Tekan (klik, atau ketik huruf awalnya
 * di keyboard sungguhan) → tuts turun, bunyi tuts asli, dan layar di atas mengetik keterangannya.
 */
const NOTES = {
  Figma: 'desain antarmuka, prototipe, design system',
  React: 'membangun web interaktif, termasuk web ini',
  Blender: 'membuat & me-render ikon 3D',
  HTML: 'struktur halaman yang rapi & aksesibel',
  CSS: 'layout, animasi, dan detail visual',
  JS: 'logika interaksi & animasi',
  Vite: 'build tool yang cepat untuk React',
  Vercel: 'deploy web dalam hitungan detik',
  Supabase: 'database & penyimpanan file',
  Ps: 'olah foto & aset visual',
  Ai: 'ilustrasi & aset vektor',
  'VS Code': 'tempat menulis kode setiap hari',
};

function Screen({ tool }) {
  const [txt, setTxt] = useState('');
  useEffect(() => {
    if (!tool) return;
    const line = `> ${tool.t.toLowerCase()} — ${NOTES[tool.t] || ''}`;
    let i = 0;
    setTxt('');
    const iv = setInterval(() => {
      i++;
      setTxt(line.slice(0, i));
      if (i >= line.length) clearInterval(iv);
    }, 16);
    return () => clearInterval(iv);
  }, [tool]);
  return (
    <div className="kb-screen mono" aria-live="polite">
      {tool ? txt : '> tekan salah satu tuts, atau ketik huruf awal nama alatnya'}
      <i className="tw-caret" />
    </div>
  );
}

export default function Toolkit() {
  const [active, setActive] = useState(null);
  const [pressed, setPressed] = useState(-1);
  const box = useRef(null);
  const lastRef = useRef(-1);
  const tools = site.toolkit;

  const press = (i) => {
    setPressed(i);
    setActive(tools[i]);
    sfx.key(tools[i].t[0]);
    setTimeout(() => setPressed((p) => (p === i ? -1 : p)), 140);
  };

  // keyboard sungguhan: huruf awal → tuts yang cocok (hanya saat section terlihat)
  useEffect(() => {
    const k = (e) => {
      if (/INPUT|TEXTAREA/.test(document.activeElement?.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
      const r = box.current?.getBoundingClientRect();
      if (!r || r.bottom < 0 || r.top > innerHeight) return;
      const key = e.key.toLowerCase();
      if (key === 'm' || key === 'f' || key === 't') return;
      // huruf yang sama dipakai beberapa alat (V: Vite, Vercel, VS Code) → bergiliran
      const matches = tools.map((t, i) => (t.t[0].toLowerCase() === key ? i : -1)).filter((i) => i >= 0);
      if (!matches.length) return;
      const cur = matches.indexOf(lastRef.current);
      const i = matches[(cur + 1) % matches.length];
      lastRef.current = i;
      press(i);
    };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="toolkit section" id="toolkit">
      <p className="eyebrow mono"><span>04</span> Toolkit</p>
      <h2 className="h2">
        <BounceText text="Alat tempur" /> <span className="serif it">sehari-hari</span>
      </h2>
      <div className="kb" ref={box}>
        <Screen tool={active} />
        <div className="kb-board">
          {tools.map((t, i) => (
            <motion.button
              key={t.t}
              type="button"
              className={`key ${pressed === i ? 'is-down' : ''} ${active?.t === t.t ? 'is-active' : ''}`}
              style={{ '--c': t.c, '--ink': t.ink || '#fff' }}
              initial={{ y: -30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.04, type: 'spring', stiffness: 380, damping: 22 }}
              onPointerDown={() => press(i)}
              onMouseEnter={() => sfx.hover()}
              aria-label={t.t}
            >
              <span className="key-cap">
                <span className="key-k mono">{t.t[0]}</span>
                <span className="key-l">{t.t}</span>
              </span>
            </motion.button>
          ))}
        </div>
        <AnimatePresence>
          {active && (
            <motion.p className="kb-foot mono muted" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {tools.indexOf(active) + 1}/{tools.length} alat
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
