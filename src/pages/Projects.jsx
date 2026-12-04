import { useCallback, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageWrap from '../components/PageWrap';
import ProjectCard from '../components/ProjectCard';
import ProjectPreview from '../components/ProjectPreview';
import SplitReveal from '../components/SplitReveal';
import BounceText from '../components/BounceText';
import Typewriter from '../components/Typewriter';
import { useCollection } from '../lib/store';
import { sfx } from '../lib/sound';

/**
 * Proyek dibagi tiga: proyek nyata dari magang, proyek kuliah pilihan (kartu besar),
 * lalu proyek kuliah lainnya (daftar ringkas). Semua kartu membuka pratinjau dulu,
 * baru tombol di pratinjau yang masuk ke studi kasus lengkap.
 */
const GROUPS = [
  { key: 'magang', no: '01', eyebrow: 'Proyek nyata', title: 'Magang 2026', lead: 'Aplikasi sungguhan untuk masyarakat dan staf perusahaan. Peran utama saya UI/UX designer: alur, layar, dan ikon 3D, ditambah desain grafis untuk materi cetak. Untuk web AspriPay, saya juga membangun frontend-nya.' },
  { key: 'unggulan', no: '02', eyebrow: 'Proyek kuliah', title: 'Pilihan', lead: 'Tiga proyek kuliah yang paling mewakili cara saya bekerja: Android, frontend, dan UI/UX.' },
  { key: 'lainnya', no: '03', eyebrow: 'Proyek kuliah', title: 'Lainnya', lead: 'Web, data, manajemen proyek, dan bisnis. Klik untuk melihat ringkasannya.' },
];

function MiniRow({ p, onOpen }) {
  return (
    <motion.li initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
      <a
        href={`/proyek/${p.slug || p.id}`}
        className="prow"
        data-cursor="Lihat"
        onMouseEnter={() => sfx.hover()}
        onClick={(e) => {
          sfx.click();
          if (e.metaKey || e.ctrlKey || e.shiftKey) return;
          e.preventDefault();
          onOpen(p);
        }}
      >
        <span className="prow-thumb">{p.thumb_url && <img src={p.thumb_url} alt="" loading="lazy" decoding="async" />}</span>
        <span className="prow-main">
          <b>{p.title}</b>
          <span className="prow-role">{p.role}</span>
        </span>
        <span className="prow-when mono">{p.when}</span>
        <span className="prow-go" aria-hidden="true">→</span>
      </a>
    </motion.li>
  );
}

export default function Projects() {
  const { items } = useCollection('projects');
  const [q, setQ] = useState('');
  // ?lihat=slug → pratinjau terbuka (bisa dibagikan, dan tombol kembali menutupnya)
  const [params, setParams] = useSearchParams();
  const open = items.find((p) => (p.slug || p.id) === params.get('lihat')) || null;
  const show = (p) => setParams({ lihat: p.slug || p.id });
  const close = useCallback(() => setParams({}, { replace: true }), [setParams]);

  const match = (p) =>
    !q || `${p.title} ${p.description} ${p.role || ''} ${p.team || ''} ${p.tools || ''} ${(p.tags || []).join(' ')}`.toLowerCase().includes(q.toLowerCase());
  const groups = GROUPS.map((g) => ({ ...g, list: items.filter((p) => p.group === g.key && match(p)) })).filter((g) => g.list.length);
  let n = 0;

  return (
    <PageWrap className="projects-page">
      <header className="page-head section">
        <p className="eyebrow mono"><span>{String(items.length).padStart(2, '0')}</span> Arsip proyek</p>
        <h1 className="h1">
          <BounceText text="Proyek" className="display" /> <SplitReveal text="& karya" className="serif it" delay={0.3} />
        </h1>
        <p className="lead mono">
          <Typewriter lines="> klik proyek untuk lihat ringkasan dan alurnya." speed={40} />
        </p>
      </header>

      <div className="filters section">
        <input className="search mono" placeholder="cari proyek, peran, atau alat…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Cari proyek" />
      </div>

      {groups.map((g) => (
        <section key={g.key} className={`pgroup section pgroup-${g.key}`} aria-labelledby={`pg-${g.key}`}>
          <div className="pgroup-head">
            <p className="eyebrow mono"><span>{g.no}</span> {g.eyebrow}</p>
            <h2 className="h2" id={`pg-${g.key}`}>{g.title}</h2>
            <p className="pgroup-lead">{g.lead}</p>
          </div>
          {g.key === 'lainnya' ? (
            <ul className="prows">
              {g.list.map((p) => (
                <MiniRow key={p.id} p={p} onOpen={show} />
              ))}
            </ul>
          ) : (
            <div className="pgrid">
              {g.list.map((p) => (
                <ProjectCard key={p.id} p={p} i={n++} onOpen={show} />
              ))}
            </div>
          )}
        </section>
      ))}
      {groups.length === 0 && <p className="muted section">Tidak ada proyek yang cocok.</p>}

      <ProjectPreview p={open} onClose={close} />
    </PageWrap>
  );
}
