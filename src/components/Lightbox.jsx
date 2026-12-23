import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useUrl } from '../lib/store';
import { fmtDate } from '../lib/hooks';
import { sfx } from '../lib/sound';

/** Foto besar. Dirender ke <body> (portal) supaya selalu di atas menu & transisi halaman,
 *  dan gambarnya dimuat langsung (bukan lazy) supaya tidak pernah tersisa layar gelap kosong. */
function Photo({ src, alt }) {
  const url = useUrl(src);
  // status disimpan per-URL: foto dari cache tidak memicu onLoad lagi, jadi jangan pernah "reset ke memuat"
  const [done, setDone] = useState({});
  const st = url ? done[url] : undefined;
  const mark = (v) => setDone((d) => (d[url] === v ? d : { ...d, [url]: v }));
  return (
    <div className="lb-photo">
      {!st && <span className="lb-spin mono">memuat foto…</span>}
      {st === 'error' && <span className="lb-spin mono">Foto gagal dimuat.</span>}
      {url && (
        <img
          key={url}
          src={url}
          alt={alt}
          decoding="async"
          loading="eager"
          className={st === 'ok' ? 'is-on' : ''}
          onLoad={() => mark('ok')}
          onError={() => mark('error')}
          ref={(el) => {
            if (el && el.complete && el.naturalWidth) queueMicrotask(() => mark('ok'));
          }}
        />
      )}
    </div>
  );
}

export default function Lightbox({ items, index, onClose: close, onIndex, strip = false }) {
  const onClose = close;
  const open = index != null && items[index];
  const touch = useRef(null);
  const row = useRef(null);
  // deretan gambar kecil: yang aktif selalu di tengah
  useEffect(() => {
    const r = row.current;
    const el = r?.children[index];
    if (el) r.scrollTo({ left: el.offsetLeft - (r.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' });
  }, [index, items]);
  const go = (d) => {
    sfx.tick();
    onIndex((index + d + items.length) % items.length);
  };
  useEffect(() => {
    if (!open) return;
    const k = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    addEventListener('keydown', k);
    document.documentElement.classList.add('no-scroll');
    window.__lenis?.stop();
    return () => {
      removeEventListener('keydown', k);
      document.documentElement.classList.remove('no-scroll');
      window.__lenis?.start();
    };
  });
  const it = open ? items[index] : null;
  if (typeof document === 'undefined') return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className={`lb${strip ? ' has-strip' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label="Foto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - (touch.current ?? 0);
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          }}
        >
          <div className="lb-top mono" onClick={(e) => e.stopPropagation()}>
            <span>
              {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <button className="lb-close" onClick={onClose} aria-label="Tutup" data-cursor="Tutup">
              Tutup ✕
            </button>
          </div>
          <motion.figure
            key={it.id}
            className="lb-fig"
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <Photo src={it.url} alt={it.caption || ''} />
            {(it.caption || it.date) && (
              <figcaption>
                {it.caption && <span>{it.caption}</span>}
                {it.date && <span className="mono muted">{fmtDate(it.date)}</span>}
              </figcaption>
            )}
          </motion.figure>
          {strip && items.length > 1 && (
            <div className="lb-strip" ref={row} onClick={(e) => e.stopPropagation()} onTouchStart={(e) => e.stopPropagation()} onTouchEnd={(e) => e.stopPropagation()} data-lenis-prevent>
              {items.map((p, k) => (
                <button key={p.id} className={k === index ? 'is-on' : ''} aria-label={p.caption} aria-current={k === index} onClick={() => { sfx.tick(); onIndex(k); }}>
                  <img src={p.thumb || p.url} alt="" decoding="async" />
                </button>
              ))}
            </div>
          )}
          {items.length > 1 && (
            <>
              <button className="lb-nav prev" onClick={(e) => (e.stopPropagation(), go(-1))} aria-label="Sebelumnya">←</button>
              <button className="lb-nav next" onClick={(e) => (e.stopPropagation(), go(1))} aria-label="Berikutnya">→</button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
