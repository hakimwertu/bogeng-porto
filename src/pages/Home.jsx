import { Link } from 'react-router-dom';
import PageWrap from '../components/PageWrap';
import Contact from '../components/Contact';
import BounceText from '../components/BounceText';
import SearchShowcase from '../components/SearchShowcase';
import FolderShelf from '../components/FolderShelf';
import { kindLabel } from '../components/ProjectCard';
import Hero from '../components/home/Hero';
import Ribbons from '../components/home/Ribbons';
import Stats from '../components/home/Stats';
import Services from '../components/home/Services';
import Experience from '../components/home/Experience';
import IdCardLanyard from '../components/home/IdCardLanyard';
import VisualArchive from '../components/home/VisualArchive';
import { fmtDate, useThemeName } from '../lib/hooks';
import { useCollection } from '../lib/store';
import { sfx } from '../lib/sound';
import { site } from '../data/site';
import { DESAIN_ALBUM, DESAIN_SEMUA } from '../data/desain';

function Work() {
  const { items } = useCollection('projects');
  const theme = useThemeName();
  const list = items.filter((p) => p.featured).slice(0, 6);
  const show = list.length ? list : items.slice(0, 6);

  return (
    <section className="work section" id="karya">
      <div className="section-head">
        <p className="eyebrow mono"><span>05</span> Karya pilihan</p>
        <Link to="/proyek" className="link-u mono">Semua proyek ({items.length}) →</Link>
      </div>
      <h2 className="h2 want">
        <BounceText text="Mau yang seperti ini?" />
      </h2>
      <SearchShowcase projects={show} />
      <FolderShelf
        folders={[
          {
            key: 'case',
            label: 'Case Study',
            meta: `${items.filter((p) => p.kind !== 'url').length} proyek`,
            art: theme === 'light' ? 'glacier' : 'ember',
            files: items.filter((p) => p.kind !== 'url').map((p) => ({ name: p.title, meta: (p.tags || [])[0] || kindLabel[p.kind], image: p.thumb_url || undefined, to: `/proyek?lihat=${p.slug || p.id}` })),
          },
          {
            key: 'web',
            label: 'Web & Eksperimen',
            meta: `${items.filter((p) => p.kind === 'url').length} web live`,
            art: theme === 'light' ? 'aurora' : 'dusk',
            files: items.filter((p) => p.kind === 'url').map((p) => ({ name: p.title, meta: 'Web live', image: p.thumb_url || undefined, to: `/proyek?lihat=${p.slug || p.id}` })),
          },
          {
            key: 'all',
            label: 'Semua Proyek',
            meta: `${items.length} item`,
            art: theme === 'light' ? 'verdant' : 'dusk',
            files: items.slice(0, 4).map((p) => ({ name: p.title, meta: kindLabel[p.kind], image: p.thumb_url || undefined, to: `/proyek?lihat=${p.slug || p.id}` })),
          },
        ].filter((f) => f.files.length)}
      />
    </section>
  );
}

function AlbumStrip() {
  const { items: albums } = useCollection('albums');
  const { items: photos } = useCollection('photos');
  const theme = useThemeName();
  const folders = albums.map((a) => {
    const ph = photos.filter((p) => p.album_id === a.id);
    return {
      key: a.id,
      label: a.title,
      meta: [a.date && fmtDate(a.date, { month: 'short', year: 'numeric' }), a.id === DESAIN_ALBUM ? `${DESAIN_SEMUA.length} desain` : `${ph.length} foto`].filter(Boolean).join(' · '),
      art: theme === 'light' ? 'aurora' : 'dusk',
      files: (ph.length ? ph : [{ id: 'cover', url: a.cover_url, caption: 'Sampul' }]).slice(-6).map((p) => ({
        name: p.caption || 'Foto',
        meta: p.date ? fmtDate(p.date, { day: 'numeric', month: 'short' }) : '',
        image: p.url || undefined,
        to: `/album/${a.id}`,
      })),
    };
  });
  return (
    <section className="albums-sec section">
      <div className="section-head">
        <p className="eyebrow mono"><span>06</span> Album</p>
        <span style={{ display: 'flex', gap: 18, flexWrap: 'wrap' }}>
          <Link to="/kegiatan" className="link-u mono">Agenda & kegiatan →</Link>
          <Link to="/album" className="link-u mono">Semua album →</Link>
        </span>
      </div>
      <h2 className="h2">
        <BounceText text="Momen di luar" /> <span className="serif it">layar</span>.
      </h2>
      {folders.length === 0 ? <p className="muted">Belum ada album.</p> : <FolderShelf folders={folders.slice(0, 6)} />}
    </section>
  );
}

export default function Home() {
  const { items: projects } = useCollection('projects');
  const { items: photos } = useCollection('photos');
  const images = [...new Set([...projects.map((p) => p.thumb_url), ...photos.map((p) => p.url), site.photo].filter(Boolean))];
  return (
    <PageWrap className="home">
      <Hero />
      <Ribbons />
      <Stats />
      <Services />
      <Experience />
      <Work />
      <IdCardLanyard />
      <VisualArchive images={images} />
      <AlbumStrip />
      <Contact />
    </PageWrap>
  );
}
