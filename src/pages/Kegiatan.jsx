import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageWrap from '../components/PageWrap';
import SplitReveal from '../components/SplitReveal';
import BounceText from '../components/BounceText';
import Typewriter from '../components/Typewriter';
import Img from '../components/Img';
import { site } from '../data/site';
import Lightbox from '../components/Lightbox';
import { focusStyle } from '../lib/focus';
import { sfx } from '../lib/sound';
import ActivityWall from '../components/kegiatan/ActivityWall';

/** Agenda & kegiatan di luar proyek: PKM, turnamen, sertifikat, organisasi, kepanitiaan, magang. */
export default function Kegiatan() {
  const all = site.activities || [];
  const tags = ['Semua', ...new Set(all.map((a) => a.tag))];
  const [tag, setTag] = useState('Semua');
  const [lb, setLb] = useState(null); // { items, i }: foto dibuka dengan rasio aslinya
  const list = all.filter((a) => tag === 'Semua' || a.tag === tag);

  return (
    <PageWrap className="kegiatan-page">
      <header className="page-head section">
        <p className="eyebrow mono"><span>{String(all.length).padStart(2, '0')}</span> Agenda & kegiatan</p>
        <h1 className="h1">
          <BounceText text="Kegiatan" className="display" /> <SplitReveal text="di luar proyek" className="serif it" delay={0.3} />
        </h1>
        <p className="lead mono">
          <Typewriter lines="> PKM, turnamen, sertifikat, organisasi, dan kepanitiaan." speed={36} />
        </p>
        <div className="kg-filter" role="tablist" aria-label="Saring kegiatan">
          {tags.map((t) => (
            <button key={t} role="tab" aria-selected={tag === t} className={tag === t ? 'is-active' : ''} onClick={() => { setTag(t); sfx.click(); }}>
              {t}
            </button>
          ))}
        </div>
      </header>

      <ActivityWall activities={all} />

      <section className="kg-list section">
        {list.map((a, i) => (
          <motion.article
            key={a.title}
            className="kg-item"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: (i % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="kg-when">
              <span className="kg-tag mono">{a.tag}</span>
              <span className="kg-date mono">{a.when}</span>
            </div>
            <div className="kg-body">
              <h3>{a.title}</h3>
              {a.role && <p className="kg-role mono">{a.role}</p>}
              <p>{a.d}</p>
              {a.points?.length > 0 && (
                <ul>
                  {a.points.map((x) => <li key={x}>{x}</li>)}
                </ul>
              )}
              {a.people?.length > 0 && (
                <div className="kg-people">
                  {a.people.map((n) => (
                    <span key={n} className={n === site.name ? 'me' : ''}>{n}</span>
                  ))}
                </div>
              )}
              <div className="kg-links">
                {a.album && <Link className="link-u mono" to={`/album/${a.album}`} data-cursor="Lihat">Lihat album →</Link>}
                {a.project && <Link className="link-u mono" to={`/proyek/${a.project}`} data-cursor="Buka">Proyek terkait →</Link>}
              </div>
            </div>
            {a.photos?.length > 0 && (
              <div className="kg-media">
                {a.photos.slice(0, 2).map((src, k) => (
                  <button
                    key={src}
                    type="button"
                    data-cursor="Perbesar"
                    aria-label={`Buka foto ${k + 1}: ${a.title}`}
                    onClick={() => { setLb({ items: a.photos.map((u) => ({ id: u, url: u, caption: a.title })), i: k }); sfx.click(); }}
                  >
                    <Img src={src} alt={a.title} style={focusStyle(src)} />
                  </button>
                ))}
              </div>
            )}
          </motion.article>
        ))}
      </section>
      <Lightbox items={lb?.items || []} index={lb ? lb.i : null} onClose={() => setLb(null)} onIndex={(i) => setLb((v) => v && { ...v, i })} />
    </PageWrap>
  );
}
