import { useEffect } from 'react';
import Lenis from 'lenis';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from '../lib/hooks';

/** Smooth scroll (Lenis) + scroll ke anchor / atas saat ganti halaman. */
export default function SmoothScroll() {
  const reduced = useReducedMotion();
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.9, touchMultiplier: 1.4 });
    window.__lenis = lenis;
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = null;
    };
  }, [reduced]);

  useEffect(() => {
    // pindah halaman dari dalam dialog/lightbox: pastikan gulir tidak tertinggal terkunci
    window.__lenis?.start();
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    const go = () => {
      if (hash) {
        const el = document.querySelector(hash);
        if (el) return window.__lenis ? window.__lenis.scrollTo(el, { offset: -40 }) : el.scrollIntoView();
      }
      window.__lenis ? window.__lenis.scrollTo(0, { immediate: true }) : scrollTo(0, 0);
    };
    const t = setTimeout(go, hash ? 450 : 0);
    return () => clearTimeout(t);
  }, [pathname, hash]);

  return null;
}
