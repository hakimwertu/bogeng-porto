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
import { DESAIN, DESAIN_ALBUM, DESAIN_SEMUA } from '../data/desain';

const fig = (i) => ({
  initial: { opacity: 0, y: 40, scale: 0.97 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.7, delay: (i % 4) * 0.05 },
});

/** Album desain: satu kartu per seri (desain yang mirip tidak berjejer), atau semuanya sekaligus. */
function DesignSeries({ onOpen }) {
  const [semua, setSemua] = useState(false);
  const pick = (v) => { setSemua(v); sfx.click(); };
  return (
    <section className="section">
      <div className="seg big ds-seg" role="group" aria-label="Tampilan album">
        <button className={semua ? '' : 'is-active'} aria-pressed={!semua} onClick={() => pick(false)}>Per seri ({DESAIN.length})</button>
        <button className={semua ? 'is-active' : ''} aria-pressed={semua} onClick={() => pick(true)}>Semua desain ({DESAIN_SEMUA.length})</button>
      </div>
      {semua ? (
        <div className="ds-all" key="semua">
          {DESAIN_SEMUA.map((p, i) => (
            <figure key={p.id} className="ds-one">
              <button onClick={() => { onOpen(DESAIN_SEMUA, i); sfx.click(); }} data-cursor="Perbesar" aria-label={`Buka ${p.caption}`}>
                <img src={p.thumb} alt={p.caption} loading="lazy" decoding="async" />
              </button>
              <figcaption>{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className="masonry ds-grid" key="seri">
          {DESAIN.map((s, i) => (
            <motion.figure key={s.key} className="m-item ds-card" {...fig(i)}>
              <button className={`ds-cover ds-${s.key}`} onClick={() => { onOpen(s.items, 0); sfx.click(); }} data-cursor="Buka" aria-label={`Buka ${s.title}, ${s.items.length} desain`}>
                <Img src={s.items[0].url} alt={s.items[0].caption} loading="eager" />
              </button>
              <div className="ds-thumbs">
                {s.items.slice(1, 5).map((p, k) => {
                  const sisa = s.items.length - 5;
                  return (
                    <button key={p.id} onClick={() => { onOpen(s.items, k + 1); sfx.click(); }} aria-label={k === 3 && sisa > 0 ? `Lihat ${sisa + 1} desain lainnya` : `Buka ${p.caption}`}>
                      <img src={p.thumb} alt="" loading="lazy" decoding="async" />
                      {k === 3 && sisa > 0 && <span>+{sisa + 1}</span>}
                    </button>
                  );
                })}
              </div>
              <figcaption>
                <span>{s.title}</span>
                <button className="link-u mono ds-more" onClick={() => { onOpen(s.items, 0); sfx.click(); }}>Lihat semua {s.items.length} desain →</button>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      )}
    </section>
  );
}

export default function AlbumDetail() {
  const { id } = useParams();
  const { items: albums, loading } = useCollection('albums');
  const { items: all } = useCollection('photos');
  const [open, setOpen] = useState(null);
  const [list, setList] = useState(null); // seri desain yang sedang dibuka
  const desain = id === DESAIN_ALBUM;
  const [q] = useSearchParams();
  const a = albums.find((x) => x.id === id);
  const photos = all.filter((p) => p.album_id === id);
  useEffect(() => {
    const f = q.get('foto');
    if (f != null && photos.length && desain) {
      const url = photos[Math.min(photos.length - 1, Number(f) || 0)].url;
      const s = DESAIN.find((x) => x.items.some((p) => p.url === url));
      if (s) { setList(s.items); setOpen(s.items.findIndex((p) => p.url === url)); }
    } else if (f != null && photos.length) setOpen(Math.min(photos.length - 1, Number(f) || 0));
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
        <p className="mono muted">{a.date ? `${fmtDate(a.date)} · ` : ''}{desain ? `${DESAIN_SEMUA.length} desain · ${DESAIN.length} seri` : `${photos.length} foto`}</p>
        {a.description && (
          <p className="lead">
            <Typewriter lines={a.description} speed={26} />
          </p>
        )}
      </header>
      {desain && <DesignSeries onOpen={(l, i) => { setList(l); setOpen(i); }} />}
      {!desain && <section className="masonry section">
        {photos.map((p, i) => (
          <motion.figure
            key={p.id}
            className="m-item"
            {...fig(i)}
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
      </section>}
      <Lightbox items={desain ? list || [] : photos} strip={desain} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </PageWrap>
  );
}
