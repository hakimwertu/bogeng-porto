import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { smoothScrollTo } from '../lib/scrollTo';
import { AnimatePresence, motion } from 'framer-motion';
import { site } from '../data/site';
import { useMedia, useMusic, useSfx, useTheme } from '../lib/hooks';
import { LiquidNavbar } from '@/components/ui/liquid-glass-navbar';
import { toggleFullscreen } from '../lib/fullscreen';

// ikon garis tipis, gaya sama dengan ikon bawaan LiquidNavbar
const ic = (d) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);
const ICONS = {
  home: ic(<><path d="M3.5 11.2 12 4l8.5 7.2" /><path d="M6 9.6V20h12V9.6" /><path className="nv-door" d="M10 20v-5h4v5Z" /></>),
  folder: ic(<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2.2h7a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2Z" />),
  star: ic(<path d="m12 3.8 2.5 5.1 5.6.8-4 3.9 1 5.6-5.1-2.7-5 2.7 1-5.6-4.1-3.9 5.6-.8Z" />),
  image: ic(<><rect x="3.5" y="5" width="17" height="14" rx="2.2" /><circle cx="9" cy="10" r="1.6" /><path d="m4.5 17.5 5-4.8 3.5 3.3 2.4-2.2 4.1 3.7" /></>),
  book: ic(<><path d="M4 5.5c2.6-1 5.4-1 8 .8 2.6-1.8 5.4-1.8 8-.8V19c-2.6-1-5.4-1-8 .8-2.6-1.8-5.4-1.8-8-.8Z" /><path d="M12 6.3v13.5" /></>),
  send: ic(<path d="M21 12.2 3.6 5.4l2.7 6.8-2.7 6.4L21 12.2Zm-14.7 0H13" />),
};

const links = [
  { to: '/', label: 'Beranda', icon: ICONS.home, fx: 'glow' },
  { to: '/proyek', label: 'Proyek', icon: ICONS.folder, fx: 'pop' },
  { to: '/kegiatan', label: 'Kegiatan', icon: ICONS.star, fx: 'spin' },
  { to: '/album', label: 'Album', icon: ICONS.image, fx: 'drop' },
  { to: '/#kontak', label: 'Kontak', icon: ICONS.send, fx: 'plane' },
];

/** Indeks menu yang aktif untuk alamat sekarang (detail proyek/album ikut induknya). */
const activeFor = (path) => {
  const i = links.findIndex((l) => l.to !== '/' && !l.to.includes('#') && path.startsWith(l.to));
  return i >= 0 ? i : 0;
};

/** Gulir ke #kontak di beranda: lompat dekat, lalu meluncur halus. */
const goContact = () => smoothScrollTo('#kontak');

export default function Nav() {
  const sfx = useSfx();
  const music = useMusic();
  const song = music.on && sfx.enabled;
  const [theme, toggleTheme] = useTheme();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const loc = useLocation();
  const go = useNavigate();
  const tight = useMedia('(max-width: 1220px)');
  const [navIdx, setNavIdx] = useState(() => activeFor(loc.pathname));
  useEffect(() => setNavIdx(activeFor(loc.pathname)), [loc.pathname]);

  useEffect(() => setOpen(false), [loc.pathname, loc.hash]);

  // sembunyi saat scroll turun, muncul saat naik
  useEffect(() => {
    let last = scrollY;
    const fn = () => {
      const y = scrollY;
      setHidden(y > 140 && y > last);
      setSolid(y > 40); // begitu menggulir, header diberi latar padat supaya tidak menimpa teks
      last = y;
    };
    addEventListener('scroll', fn, { passive: true });
    return () => removeEventListener('scroll', fn);
  }, []);

  // pintasan keyboard: M = suara, L = lagu, T = tema
  useEffect(() => {
    const k = (e) => {
      if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'm' || e.key === 'M') sfx.toggle();
      if (e.key === 'l' || e.key === 'L') music.toggle();
      if (e.key === 't' || e.key === 'T') {
        sfx.theme(theme === 'dark' ? 'light' : 'dark');
        toggleTheme({ currentTarget: document.querySelector('.theme-btn') });
      }
    };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [toggleTheme, theme]);

  return (
    <>
      <header className={`nav ${hidden && !open ? 'is-hidden' : ''} ${solid ? 'is-solid' : ''}`}>
        <Link to="/" className="nav-logo" data-cursor="Home" onClick={() => sfx.click()}>
          <span className="serif">{site.nickname}</span>
          <sup>®</sup>
        </Link>

        <div className="nav-links">
          <LiquidNavbar
            items={links.map(({ label, icon, fx }) => ({ label, icon, fx }))}
            active={navIdx}
            tone={theme === 'light' ? 'light' : 'dark'}
            compact={tight}
            onChange={(i) => {
              sfx.click();
              const to = links[i].to;
              if (to === '/#kontak') {
                setNavIdx(i);
                if (loc.pathname === '/' && goContact()) return;
                go('/#kontak'); // SmoothScroll yang menggulir setelah beranda siap
                return;
              }
              setNavIdx(i);
              go(to);
            }}
          />
        </div>

        <div className="nav-tools">

          <div className="sound-wrap">
            <button
              className={`icon-btn ${sfx.enabled ? 'is-on' : ''}`}
              onClick={() => sfx.toggle()}
              aria-pressed={sfx.enabled}
              aria-label={sfx.enabled ? 'Matikan suara (M)' : 'Nyalakan suara (M)'}
              title="Suara (M)"
            >
              <span className="eq" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
            </button>
          </div>

          <button
            className={`icon-btn song-btn ${song ? 'is-on' : ''}`}
            onClick={() => { music.toggle(); sfx.click(); }}
            aria-pressed={song}
            aria-label={song ? 'Matikan lagu (L)' : 'Putar lagu (L)'}
            title={song ? 'Matikan lagu (L)' : 'Putar lagu (L)'}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 17.5V6l10-2v11.5" /><circle cx="6.6" cy="17.5" r="2.4" /><circle cx="16.6" cy="15.5" r="2.4" />
              {!song && <path d="M4 4l16 16" />}
            </svg>
          </button>

          <button className="icon-btn hide-sm" onClick={() => toggleFullscreen()} aria-label="Layar penuh (F)" title="Layar penuh (F)">
            <span className="fs-ic" aria-hidden="true" />
          </button>
          <button className="icon-btn" onClick={(e) => { sfx.theme(theme === 'dark' ? 'light' : 'dark'); toggleTheme(e); }} aria-label="Ganti tema (T)" title="Tema (T)">
            <span className={`theme-ic theme-btn ${theme}`} aria-hidden="true" />
          </button>

          <button className={`burger ${open ? 'is-open' : ''}`} onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
            <i />
            <i />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mnav"
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)', transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
            exit={{ clipPath: 'circle(0% at 100% 0%)', transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } }}
          >
            {links.map((l, i) => (
              <motion.div
                key={l.to}
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1, transition: { delay: 0.25 + i * 0.07 } }}
              >
                <Link to={l.to} className="mnav-link" onClick={() => sfx.click()}>
                  <span className="mono">0{i + 1}</span> {l.label}
                </Link>
              </motion.div>
            ))}
            <div className="mnav-foot mono">
              <a href={`mailto:${site.contacts.email}`}>{site.contacts.email}</a>
              <a href={`https://wa.me/${site.contacts.whatsapp}`} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
