import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import GlassFolder from '@/components/ui/glass-folder-cards';
import { resolveUrl } from '../lib/store';
import { useThemeName, useMedia } from '../lib/hooks';
import { sfx } from '../lib/sound';

/**
 * Rak folder kaca (komponen GlassFolder). Tiap folder berisi "file":
 * gambar (thumbnail proyek / foto album) yang bisa diklik untuk membuka halamannya.
 * folders: [{ key, label, meta, art, files: [{ name, meta, image, to }] }]
 */
function useResolved(folders) {
  const [out, setOut] = useState(folders);
  useEffect(() => {
    let on = true;
    (async () => {
      const res = await Promise.all(
        folders.map(async (f) => ({
          ...f,
          image: f.image ? await resolveUrl(f.image) : undefined,
          files: await Promise.all(f.files.map(async (x) => ({ ...x, image: x.image ? await resolveUrl(x.image) : undefined }))),
        })),
      );
      if (on) setOut(res);
    })();
    return () => {
      on = false;
    };
  }, [JSON.stringify(folders)]);
  return out;
}

export default function FolderShelf({ folders, hint = 'Arahkan untuk mengintip · klik untuk membuka · klik file untuk melihat' }) {
  const nav = useNavigate();
  const theme = useThemeName();
  const narrow = useMedia('(max-width: 600px)');
  const list = useResolved(folders);
  const width = narrow ? 300 : 340;
  return (
    <div className="shelf">
      <div className="shelf-row">
        {list.map((f, i) => (
          <GlassFolder
            key={f.key + theme + f.files.length}
            label={f.label}
            meta={f.meta}
            tone={theme === 'light' ? 'light' : 'dark'}
            art={f.image ? 'none' : f.art || (theme === 'light' ? 'glacier' : 'ember')}
            image={f.image}
            seed={i * 7 + 3}
            width={width}
            action="none"
            labelPlacement={i % 2 ? 'top-left' : 'bottom-left'}
            appearDelay={i * 140}
            files={f.files.map(({ to, ...rest }) => rest)}
            onOpenChange={(o) => (o ? sfx.whoosh() : sfx.tick())}
            onFileSelect={(_, idx) => {
              sfx.click();
              const to = f.files[idx]?.to;
              if (to) nav(to);
            }}
          />
        ))}
      </div>
      <p className="mono muted shelf-hint">{hint}</p>
    </div>
  );
}
