import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useRef } from 'react';
import Img from './Img';
import { fmtDate } from '../lib/hooks';
import { sfx } from '../lib/sound';

export const kindLabel = { static: 'Case study', html: 'File HTML', url: 'Web live' };

/** Sampul tipografis untuk proyek tanpa thumbnail. */
export function TypeCover({ title }) {
  return (
    <div className="type-cover" aria-hidden="true">
      <span className="serif it">{title}</span>
    </div>
  );
}

/** Kartu proyek dengan efek miring 3D mengikuti kursor. */
export default function ProjectCard({ p, i = 0, onOpen }) {
  const ref = useRef(null);
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`);
    ref.current.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`);
    ref.current.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
    ref.current.style.setProperty('--my', `${(y + 0.5) * 100}%`);
  };
  const reset = () => {
    ref.current.style.setProperty('--rx', '0deg');
    ref.current.style.setProperty('--ry', '0deg');
  };
  return (
    <motion.article
      className="pcard"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to={`/proyek/${p.slug || p.id}`}
        ref={ref}
        className="pcard-link"
        data-cursor="Lihat"
        onPointerMove={onMove}
        onPointerLeave={reset}
        onMouseEnter={() => sfx.hover()}
        onClick={(e) => {
          sfx.click();
          if (onOpen && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
            e.preventDefault();
            onOpen(p);
          }
        }}
      >
        <div className="pcard-media">
          {p.thumb_url ? <Img src={p.thumb_url} alt={`Pratinjau ${p.title}`} /> : <TypeCover title={p.title} />}
          <span className="pcard-kind mono">{kindLabel[p.kind] || p.kind}</span>
          <span className="pcard-shine" />
        </div>
        <div className="pcard-meta">
          <span className="mono muted">{String(i + 1).padStart(2, '0')}</span>
          <h3>{p.title}</h3>
          <span className="mono muted">{p.when || (p.date ? fmtDate(p.date, { month: 'short', year: 'numeric' }) : '')}</span>
        </div>
        {p.tags?.length > 0 && (
          <div className="tags">
            {p.tags.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        )}
      </Link>
    </motion.article>
  );
}
