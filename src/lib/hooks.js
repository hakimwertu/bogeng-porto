import { useEffect, useState, useSyncExternalStore, createContext, useContext } from 'react';
import { sfx } from './sound';
import { music } from './music';
import { ls } from './safeStorage';

export const AppCtx = createContext({ started: false });
export const useApp = () => useContext(AppCtx);

export function useSfx() {
  useSyncExternalStore(
    (cb) => sfx.subscribe(cb),
    () => `${sfx.enabled}|${sfx.preset}`,
  );
  return sfx;
}

export function useMusic() {
  useSyncExternalStore(music.subscribe, music.snapshot);
  return music;
}

export function useMedia(q) {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const fn = () => setM(mq.matches);
    mq.addEventListener('change', fn);
    return () => mq.removeEventListener('change', fn);
  }, [q]);
  return m;
}

// Animasi web ini SELALU jalan, walau Windows/macOS menyetel "kurangi animasi" (banyak laptop Windows
// mematikan efek animasi secara default sehingga web terlihat diam). Untuk mematikannya secara manual:
// localStorage.setItem('reduce-motion', '1') lalu muat ulang.
export const motionOff = () => {
  try {
    return localStorage.getItem('reduce-motion') === '1';
  } catch {
    return false;
  }
};
export const useReducedMotion = () => motionOff();
export const useFinePointer = () => useMedia('(hover: hover) and (pointer: fine)');

export function useTheme() {
  const [theme, setTheme] = useState(() => ls.get('theme-v3', 'dark')); // gelap = default pertama kali buka
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    ls.set('theme-v3', theme);
  }, [theme]);
  // animasi ganti tema: cipratan TINTA organik yang melebar dari tombol (ref. video theme switch)
  const toggle = (e) => {
    const next = theme === 'dark' ? 'light' : 'dark';
    const r = e?.currentTarget?.getBoundingClientRect?.();
    const x = r ? r.left + r.width / 2 : innerWidth - 60;
    const y = r ? r.top + r.height / 2 : 40;
    const S = Math.hypot(innerWidth, innerHeight) * 2.6;
    const apply = () => {
      document.documentElement.dataset.theme = next;
      setTheme(next);
    };
    const reduced = motionOff();
    const frames = {
      maskSize: ['0px 0px', `${S}px ${S}px`],
      maskPosition: [`${x}px ${y}px`, `${x - S / 2}px ${y - S / 2}px`],
      webkitMaskSize: ['0px 0px', `${S}px ${S}px`],
      webkitMaskPosition: [`${x}px ${y}px`, `${x - S / 2}px ${y - S / 2}px`],
    };
    const opts = { duration: 950, easing: 'cubic-bezier(0.45, 0, 0.15, 1)', fill: 'forwards' };
    if (reduced) return apply();
    if (!document.startViewTransition) {
      // fallback: lapisan warna tema baru dengan topeng tinta
      const o = document.createElement('div');
      o.className = `theme-ink to-${next}`;
      document.body.appendChild(o);
      o.animate(frames, opts);
      setTimeout(apply, 540);
      setTimeout(() => o.remove(), 1000);
      return;
    }
    document.documentElement.classList.add('ink-vt');
    const vt = document.startViewTransition(apply);
    vt.ready.then(() => {
      document.documentElement.animate(frames, { ...opts, pseudoElement: '::view-transition-new(root)' });
    });
    vt.finished.finally(() => document.documentElement.classList.remove('ink-vt'));
  };
  return [theme, toggle];
}

export function useClock(tz = 'Asia/Jakarta') {
  const fmt = () =>
    new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: tz })
      .format(new Date())
      .replace(/\./g, ':');
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const i = setInterval(() => setT(fmt()), 1000);
    return () => clearInterval(i);
  }, []);
  return t;
}

export const fmtDate = (d, opts = { day: 'numeric', month: 'long', year: 'numeric' }) => {
  if (!d) return '';
  try {
    return new Intl.DateTimeFormat('id-ID', opts).format(new Date(d + (String(d).length === 10 ? 'T00:00:00' : '')));
  } catch {
    return d;
  }
};

// nama tema aktif ('dark' | 'light'), ikut berubah saat tema diganti
export function useThemeName() {
  const [t, setT] = useState(() => (typeof document !== 'undefined' && document.documentElement.dataset.theme) || 'dark');
  useEffect(() => {
    const mo = new MutationObserver(() => setT(document.documentElement.dataset.theme || 'dark'));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => mo.disconnect();
  }, []);
  return t;
}

// true sekali setelah elemen terlihat (untuk memulai animasi berat hanya saat perlu)
export function useInViewOnce(ref, amount = 0.2) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: amount },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, amount, seen]);
  return seen;
}
