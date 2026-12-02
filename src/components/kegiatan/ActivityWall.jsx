import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import PictureRailGallery from '@/components/ui/picture-rail-gallery';
import seed from '../../data/seed.json';
import ASPECTS from '../../data/aspects.json';
import { focus } from '../../lib/focus';
import { sfx } from '../../lib/sound';

/**
 * Dinding kenangan: tiap kegiatan digantung sebagai bingkai di rel.
 * Arahkan untuk menyalakan lampunya, klik untuk mengangkat bingkai:
 * di situ ada cerita singkatnya, semua fotonya (pilih lewat thumbnail),
 * dan label di balik bingkai.
 */
const FRAMES = ['black', 'oak', 'white'];
const CAPTION = Object.fromEntries((seed.photos || []).map((p) => [p.url, p.caption]));
const clampAspect = (a) => Math.min(1.45, Math.max(0.72, a || 1));

function toItems(list) {
  return list.map((a, i) => {
    const photos = a.photos.map((src) => ({ src, focus: focus(src), caption: CAPTION[src] || '' }));
    return {
      id: a.title,
      title: a.title,
      artist: a.role,
      year: a.when,
      image: photos[0].src,
      focus: photos[0].focus,
      aspect: clampAspect(ASPECTS[photos[0].src]),
      frame: FRAMES[i % 3],
      mat: i % 2 === 1,
      drop: [0, 0.06, -0.04, 0.1, 0.02][i % 5],
      tag: a.short || a.tag,
      details: [a.tag, a.when, photos.length > 1 ? `${photos.length} foto` : null, ...(a.people || [])].filter(Boolean),
      description: a.d,
      photos,
      extra: (a.album || a.project) && (
        <div className="kw-links">
          {a.album && <Link className="link-u mono" to={`/album/${a.album}`} onClick={() => sfx.click()}>Lihat album →</Link>}
          {a.project && <Link className="link-u mono" to={`/proyek?lihat=${a.project}`} onClick={() => sfx.click()}>Proyek terkait →</Link>}
        </div>
      ),
    };
  });
}

/** Kunci gulir halus (Lenis) selama bingkai dibuka. */
const onOpen = (i) => {
  if (i === null) { sfx.tick(); window.__lenis?.start?.(); }
  else { sfx.whoosh(); window.__lenis?.stop?.(); }
};

const LABELS = { front: 'Foto', back: 'Label belakang', close: 'Tutup', open: 'klik untuk mengangkat' };

const ROWS = [
  { key: 'pondok', eyebrow: 'Dinding kenangan · 01', heading: 'Pondok', caption: 'Enam tahun di Pondok Modern Al-Kautsar. Arahkan ke bingkai buat menyalakan lampunya, klik buat lihat ceritanya.', pick: (a) => /Pondok/i.test(a.role || '') },
  { key: 'kegiatan', eyebrow: 'Dinding kenangan · 02', heading: 'Kegiatan', caption: 'PKM, WSBP, dan turnamen di luar kelas.', pick: (a) => ['PKM', 'Turnamen', 'Kegiatan'].includes(a.tag) && !/Pondok/i.test(a.role || '') },
  { key: 'kuliah', eyebrow: 'Dinding kenangan · 03', heading: 'Kuliah & sertifikat', caption: 'Satu bingkai bisa berisi beberapa foto, pilih lewat thumbnail setelah dibuka.', pick: (a) => ['Proyek kuliah', 'Sertifikat'].includes(a.tag) },
  { key: 'magang', eyebrow: 'Dinding kenangan · 04', heading: 'Magang', caption: 'Empat bulan: dua di PT Indonesia Lestari Group, dua di PT Teknologi Asianta Group.', pick: (a) => a.tag === 'Magang' },
];

export default function ActivityWall({ activities }) {
  // keluar halaman saat bingkai masih terbuka (mis. klik "Lihat album"): buka lagi kunci gulirnya
  useEffect(() => () => {
    window.__lenis?.start?.();
    document.body.style.overflow = '';
  }, []);
  const rows = useMemo(() => {
    const withPhotos = activities.filter((a) => a.photos?.length);
    return ROWS.map((r) => ({ ...r, items: toItems(withPhotos.filter(r.pick)) })).filter((r) => r.items.length);
  }, [activities]);

  return (
    <section className="kw section" aria-label="Dinding kenangan">
      {rows.map((r) => (
        <PictureRailGallery
          key={r.key}
          className="kw-rail"
          eyebrow={r.eyebrow}
          heading={r.heading}
          caption={r.caption}
          items={r.items}
          labels={LABELS}
          onOpenChange={onOpen}
        />
      ))}
    </section>
  );
}
