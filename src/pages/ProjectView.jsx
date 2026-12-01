import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCollection, getBlob } from '../lib/store';
import { sfx } from '../lib/sound';

/** Penampil proyek: file HTML (statis/upload) atau web lain (Vercel dsb) di dalam iframe. */
export default function ProjectView() {
  const { slug } = useParams();
  const nav = useNavigate();
  const { items, loading } = useCollection('projects');
  const p = items.find((x) => x.slug === slug || x.id === slug);
  const idx = items.indexOf(p);
  const [src, setSrc] = useState('');
  const [err, setErr] = useState('');
  const [key, setKey] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!p) return;
    let revoke = '';
    setErr('');
    setLoaded(false);
    (async () => {
      try {
        if (p.kind === 'html' && p.url && !p.url.startsWith('/')) {
          // file HTML hasil upload (Supabase / lokal) → dibaca & dirender sebagai halaman
          const blob = await getBlob(p.url);
          const text = await blob.text();
          revoke = URL.createObjectURL(new Blob([text], { type: 'text/html' }));
          setSrc(revoke);
        } else setSrc(p.url);
      } catch (e) {
        setErr(String(e.message || e));
      }
    })();
    return () => revoke && URL.revokeObjectURL(revoke);
  }, [p?.id, p?.url]);

  useEffect(() => {
    document.documentElement.classList.add('viewer-open');
    return () => document.documentElement.classList.remove('viewer-open');
  }, []);

  if (loading) return <main className="viewer"><p className="mono muted center">memuat…</p></main>;
  if (!p)
    return (
      <main className="viewer viewer-empty">
        <p className="mono">Proyek "{slug}" tidak ditemukan.</p>
        <Link to="/proyek" className="btn btn-ghost">← Kembali</Link>
      </main>
    );

  const prev = items[(idx - 1 + items.length) % items.length];
  const next = items[(idx + 1) % items.length];
  const full = () => document.querySelector('.viewer-frame')?.requestFullscreen?.();

  return (
    <motion.main className="viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="viewer-bar">
        <button className="vbtn" onClick={() => { sfx.click(); nav('/proyek'); }} aria-label="Kembali ke daftar proyek">←</button>
        <div className="viewer-title">
          <strong>{p.title}</strong>
          <span className="mono muted">{p.group === 'magang' ? 'Proyek nyata' : 'Proyek kuliah'} · {p.when}{p.role ? ` · ${p.role.split(':')[0].split(' · ')[0]}` : ''}</span>
        </div>
        <div className="viewer-actions">
          <button className="vbtn" onClick={() => setKey((k) => k + 1)} title="Muat ulang">↻</button>
          <button className="vbtn" onClick={full} title="Layar penuh">⛶</button>
          <a className="vbtn" href={src} target="_blank" rel="noreferrer" title="Buka di tab baru">↗</a>
          <Link className="vbtn" to={`/proyek/${prev.slug || prev.id}`} title={`Sebelumnya: ${prev.title}`} aria-label={`Proyek sebelumnya: ${prev.title}`} onClick={() => sfx.click()}>‹</Link>
          <Link className="vbtn vbtn-next" to={`/proyek/${next.slug || next.id}`} title={`Berikutnya: ${next.title}`} onClick={() => sfx.click()}>
            <span className="vbtn-label">{next.title.split(' · ')[0]}</span> ›
          </Link>
        </div>
      </div>

      <div className="viewer-stage is-desktop">
        {err ? (
          <div className="viewer-err">
            <p>Gagal memuat file: {err}</p>
          </div>
        ) : (
          <div className="viewer-frame" style={{ width: '100%' }}>
            {!loaded && <div className="viewer-loading mono">memuat {p.title}…</div>}
            {src && (
              <iframe
                key={key + src}
                src={src}
                title={p.title}
                onLoad={() => setLoaded(true)}
                allow="autoplay; fullscreen; clipboard-write"
                allowFullScreen
              />
            )}
          </div>
        )}
      </div>
      {p.kind === 'url' && (
        <p className="viewer-note mono muted">
          Kalau halaman kosong, situs itu menolak ditampilkan di dalam bingkai. Pakai tombol ↗ untuk membukanya.
        </p>
      )}
    </motion.main>
  );
}
