import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { sfx } from '../lib/sound';

/**
 * Pratinjau proyek, gaya ringkas seperti keterangan di halaman Kegiatan:
 * sampul, judul, dua kalimat deskripsi, lalu baris keterangan (peran, alur, tim, bimbingan, alat),
 * dan satu tombol menuju studi kasus lengkap.
 */
export default function ProjectPreview({ p, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!p) return;
    window.__lenis?.stop();
    const prev = document.activeElement;
    closeRef.current?.focus({ preventScroll: true });
    const key = (e) => e.key === 'Escape' && onClose();
    addEventListener('keydown', key);
    return () => {
      removeEventListener('keydown', key);
      window.__lenis?.start();
      prev?.focus?.({ preventScroll: true });
    };
  }, [p, onClose]);

  const isReal = p?.group === 'magang';
  const short = p?.title.split(' · ')[0];
  const rows = p
    ? [
        ['Peran', p.role],
        ['Alur', p.flow?.join('  →  ')],
        [isReal ? 'Tempat' : 'Tim', p.team],
        [isReal ? 'Bimbingan' : 'Dosen', p.mentor],
        ['Alat', p.tools],
      ].filter(([, v]) => v)
    : [];

  return createPortal(
    <AnimatePresence>
      {p && (
        <motion.div
          className="pv"
          role="dialog"
          aria-modal="true"
          aria-label={`Ringkasan ${p.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
          data-lenis-prevent
        >
          <motion.article
            className="pv-card"
            initial={{ y: 36, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 30 }}
          >
            <button ref={closeRef} type="button" className="pv-close" onClick={onClose} aria-label="Tutup">
              ✕
            </button>
            <div className="pv-cover">{p.thumb_url && <img src={p.thumb_url} alt={`Sampul ${p.title}`} decoding="async" />}</div>
            <div className="pv-body">
              <p className="pv-eyebrow mono">
                {isReal ? 'Proyek nyata' : 'Proyek kuliah'} · {p.when}
              </p>
              <h2 className="pv-title">{p.title}</h2>
              {p.description && <p className="pv-desc">{p.description}</p>}
              <dl className="pv-rows">
                {rows.map(([k, v]) => (
                  <div key={k}>
                    <dt className="mono">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <Link to={`/proyek/${p.slug || p.id}`} className="btn btn-solid pv-go" data-cursor="Buka" onClick={() => sfx.click()}>
                Ingin tahu {short} lebih lanjut →
              </Link>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
