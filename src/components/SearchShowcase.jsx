import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import Img from './Img';
import { TypeCover } from './ProjectCard';
import { sfx } from '../lib/sound';
import { useApp } from '../lib/hooks';

/**
 * Dari video referensi #2: bar pencarian ala browser yang mengetik sendiri (dengan bunyi tuts asli),
 * chip ikon menyelip di tengah kalimat, pill "Searching…", lalu kartu hasil muncul melenting.
 */
const TOOL_CHIPS = [
  { label: 'Figma', color: '#a259ff' },
  { label: 'React', color: '#58c4dc' },
  { label: 'Blender', color: '#ff8a00' },
  { label: 'HTML', color: '#ff5a1f' },
];

export default function SearchShowcase({ projects }) {
  const { started } = useApp();
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.45 });
  const [query, setQuery] = useState('');
  const [phase, setPhase] = useState('idle'); // typing | searching | result
  const [idx, setIdx] = useState(0);
  const [chip, setChip] = useState(0);
  const list = projects.slice(0, 6);

  useEffect(() => {
    const t = setInterval(() => setChip((c) => (c + 1) % TOOL_CHIPS.length), 900);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (!started || !inView || !list.length) return;
    let alive = true;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      let i = idx;
      while (alive) {
        const p = list[i % list.length];
        const q = `karya bogeng: ${p.title.toLowerCase()}`;
        setPhase('typing');
        for (let c = 1; c <= q.length && alive; c++) {
          setQuery(q.slice(0, c));
          await wait(45 + Math.random() * 70);
        }
        if (!alive) return;
        setPhase('searching');
        await wait(900);
        if (!alive) return;
        sfx.whoosh();
        setIdx(i % list.length);
        setPhase('result');
        await wait(3200);
        for (let c = q.length; c >= 0 && alive; c -= 2) {
          setQuery(q.slice(0, c));
          await wait(14);
        }
        i++;
      }
    })();
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, inView, list.length]);

  const p = list[idx];
  const tc = TOOL_CHIPS[chip];

  return (
    <div className="ss" ref={ref}>
      <p className="ss-sentence">
        cara menemukan desain
        <span className="ss-chip-wrap">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={tc.label}
              className="ss-chip"
              initial={{ y: 18, opacity: 0, scale: 0.6, rotate: -8 }}
              animate={{ y: 0, opacity: 1, scale: 1, rotate: 0 }}
              exit={{ y: -18, opacity: 0, scale: 0.6, rotate: 8 }}
              transition={{ type: 'spring', stiffness: 700, damping: 26, opacity: { duration: 0.12 } }}
            >
              <i style={{ background: tc.color }} />
              {tc.label}
            </motion.span>
          </AnimatePresence>
        </span>
        ini?
      </p>

      <div className={`ss-bar is-${phase}`}>
        <span className="ss-nav" aria-hidden="true">‹</span>
        <span className="ss-ic" aria-hidden="true">⌕</span>
        <span className="ss-q mono">
          {query || <span className="muted">ketik…</span>}
          <span className="tw-caret" />
        </span>
        <AnimatePresence>
          {phase === 'searching' && (
            <motion.span className="ss-pill mono" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
              <span className="spin" /> Searching…
            </motion.span>
          )}
        </AnimatePresence>
        <span className="ss-nav" aria-hidden="true">⟳</span>
      </div>

      <div className="ss-results">
        <AnimatePresence mode="wait">
          {phase === 'result' && p && (
            <motion.div
              key={p.id}
              className="ss-card-wrap"
              initial={{ y: 60, scale: 0.7, rotate: -6, opacity: 0, filter: 'blur(12px)' }}
              animate={{ y: 0, scale: 1, rotate: 0, opacity: 1, filter: 'blur(0px)' }}
              exit={{ y: -30, scale: 0.9, opacity: 0, filter: 'blur(10px)' }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            >
              <Link to={`/proyek?lihat=${p.slug || p.id}`} className="ss-card" data-cursor="Buka">
                <div className="ss-card-media">{p.thumb_url ? <Img src={p.thumb_url} alt={p.title} /> : <TypeCover title={p.title} />}</div>
                <div className="ss-card-meta">
                  <strong>{p.title}</strong>
                  <span className="muted">{p.description}</span>
                </div>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
