import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageWrap from '../components/PageWrap';
import SplitReveal from '../components/SplitReveal';
import Typewriter from '../components/Typewriter';
import Img from '../components/Img';
import BounceText from '../components/BounceText';
import Lightbox from '../components/Lightbox';
import { useCollection } from '../lib/store';
import { fmtDate } from '../lib/hooks';
import { focusStyle } from '../lib/focus';
import { sfx } from '../lib/sound';

export default function AlbumDetail() {
  const { id } = useParams();
  const { items: albums, loading } = useCollection('albums');
  const { items: all } = useCollection('photos');
  const [open, setOpen] = useState(null);
  const [q] = useSearchParams();
  const a = albums.find((x) => x.id === id);
  const photos = all.filter((p) => p.album_id === id);
  useEffect(() => {
    const f = q.get('foto');
    if (f != null && photos.length) setOpen(Math.min(photos.length - 1, Number(f) || 0));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [photos.length]);

  if (!loading && !a)
    return (
      <PageWrap>
        <section className="section page-head">
          <p className="mono">Album tidak ditemukan.</p>
          <Link className="btn btn-ghost" to="/album">← Semua album</Link>
        </section>
      </PageWrap>
    );
  if (!a) return null;

  return (
    <PageWrap className="album-detail">
      <header className="page-head section">
        <Link to="/album" className="link-u mono">← Semua album</Link>
        <h1 className="h1">
          <BounceText text={a.title} className="display" />
        </h1>
        <p className="mono muted">{fmtDate(a.date)} · {photos.length} foto</p>
        {a.description && (
          <p className="lead">
            <Typewriter lines={a.description} speed={26} />
          </p>
        )}
      </header>
      <section className="masonry section">
        {photos.map((p, i) => (
          <motion.figure
            key={p.id}
            className="m-item"
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: (i % 4) * 0.05 }}
          >
            <button onClick={() => { setOpen(i); sfx.click(); }} data-cursor="Perbesar" aria-label={`Buka foto ${p.caption || i + 1}`}>
              <Img src={p.url} alt={p.caption || ''} loading="eager" style={focusStyle(p.url)} />
            </button>
            {(p.caption || p.date) && (
              <figcaption>
                {p.caption && <span>{p.caption}</span>}
                {p.date && <span className="mono muted">{fmtDate(p.date, { day: 'numeric', month: 'short', year: 'numeric' })}</span>}
              </figcaption>
            )}
          </motion.figure>
        ))}
        {photos.length === 0 && <p className="muted">Album ini belum berisi foto.</p>}
      </section>
      <Lightbox items={photos} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </PageWrap>
  );
}
