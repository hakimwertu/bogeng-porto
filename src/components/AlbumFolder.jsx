import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import GlassFolder from '@/components/ui/glass-folder-cards';
import { resolveUrl } from '../lib/store';
import { fmtDate, useThemeName, useMedia } from '../lib/hooks';
import { sfx } from '../lib/sound';
import { DESAIN_ALBUM, DESAIN_SEMUA } from '../data/desain';

/** Satu album = satu folder kaca. Sampul di panel belakang, foto-foto jadi file yang menyebar saat dibuka. */
export default function AlbumFolder({ album, photos, i = 0 }) {
  const nav = useNavigate();
  const theme = useThemeName();
  const narrow = useMedia('(max-width: 640px)');
  const [urls, setUrls] = useState(null);

  useEffect(() => {
    let on = true;
    Promise.all([resolveUrl(album.cover_url || photos[0]?.url || ''), ...photos.slice(0, 8).map((p) => resolveUrl(p.url))]).then(([cover, ...ph]) => {
      if (on) setUrls({ cover, ph });
    });
    return () => {
      on = false;
    };
  }, [album.id, album.cover_url, photos.length]);

  if (!urls) return <div className="album-folder-ph" style={{ width: narrow ? 300 : 340, height: (narrow ? 300 : 340) * 0.96 }} />;

  const files = photos.slice(0, 8).map((p, k) => ({
    name: p.caption || `Foto ${k + 1}`,
    meta: p.date ? fmtDate(p.date, { day: 'numeric', month: 'short' }) : '',
    image: urls.ph[k] || urls.cover || undefined,
  }));

  return (
    <div className="album-folder">
      <GlassFolder
        label={album.title}
        meta={[album.date && fmtDate(album.date, { month: 'short', year: 'numeric' }), album.id === DESAIN_ALBUM ? `${DESAIN_SEMUA.length} desain & mockup` : `${photos.length} foto`].filter(Boolean).join(' · ')}
        tone={theme === 'light' ? 'light' : 'dark'}
        art={theme === 'light' ? 'glacier' : 'ember'}
        seed={i * 7 + 3}
        labelPlacement={i % 2 ? 'top-left' : 'bottom-left'}
        files={files.length ? files : [{ name: 'Fotonya menyusul ya', meta: 'segera diisi' }]}
        action="none"
        width={narrow ? 300 : 340}
        appearDelay={i * 140}
        onOpenChange={(o) => (o ? sfx.whoosh() : sfx.tick())}
        onFileSelect={(_, idx) => {
          sfx.click();
          nav(`/album/${album.id}?foto=${idx}`);
        }}
      />
      <button className="link-u mono album-folder-go" onClick={() => nav(`/album/${album.id}`)}>
        Buka album →
      </button>
    </div>
  );
}
