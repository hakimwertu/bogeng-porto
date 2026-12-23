import { lazy, Suspense, useEffect, useState } from 'react';
import { sfx } from './lib/sound';
import { music } from './lib/music';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AppCtx } from './lib/hooks';
import { ToastProvider } from './components/Toast';
import Intro from './components/Intro';
import Cursor from './components/Cursor';
import Nav from './components/Nav';
import Footer from './components/Footer';
import SmoothScroll from './components/SmoothScroll';
import ScrollProgress from './components/ScrollProgress';
import SoundHint from './components/SoundHint';
import ThemeScene from './components/ThemeScene';
import { toggleFullscreen } from './lib/fullscreen';
import Home from './pages/Home';
// halaman selain beranda dimuat saat dibuka saja, supaya pembukaan pertama ringan
const Projects = lazy(() => import('./pages/Projects'));
const ProjectView = lazy(() => import('./pages/ProjectView'));
const Albums = lazy(() => import('./pages/Albums'));
const Kegiatan = lazy(() => import('./pages/Kegiatan'));
const AlbumDetail = lazy(() => import('./pages/AlbumDetail'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  const loc = useLocation();
  const bare = loc.pathname.startsWith('/proyek/');
  // preloader hanya untuk halaman publik
  // intro tampil SETIAP web baru dibuka / di-refresh (bukan saat pindah halaman di dalam web).
  // Lewati dengan Enter/Esc, atau buka dengan ?nointro untuk melewatinya.
  const skipIntro = typeof location !== 'undefined' && new URLSearchParams(location.search).has('nointro');
  const [started, setStarted] = useState(bare || skipIntro);
  const enter = () => setStarted(true);

  // lagu latar: mulai setelah intro, diam selama studi kasus dibuka
  useEffect(() => music.set('active', started), [started]);
  useEffect(() => music.set('hold', bare), [bare]);

  // whoosh tiap pindah halaman (seperti transisi di video referensi)
  useEffect(() => {
    sfx.whoosh();
  }, [loc.pathname]);

  // audio browser butuh gesture: buka kunci di setiap klik/tombol (murah, aman dipanggil berulang)
  // + F = layar penuh di mana saja
  useEffect(() => {
    const unlock = () => sfx.enabled && sfx.unlock();
    const key = (e) => {
      unlock();
      if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
      if ((e.key === 'f' || e.key === 'F') && started) toggleFullscreen();
    };
    addEventListener('pointerdown', unlock);
    addEventListener('keydown', key);
    return () => {
      removeEventListener('pointerdown', unlock);
      removeEventListener('keydown', key);
    };
  }, [started]);

  return (
    <AppCtx.Provider value={{ started }}>
      <ToastProvider>
        {!started && <Intro onDone={enter} />}
        <ThemeScene />
        <Cursor />
        <SmoothScroll />
        {!bare && <ScrollProgress />}
        {!loc.pathname.startsWith('/proyek/') && <Nav />}
        <Suspense fallback={<div className="page-loading" aria-hidden="true" />}>
        <Routes location={loc} key={loc.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/proyek" element={<Projects />} />
            <Route path="/proyek/:slug" element={<ProjectView />} />
            <Route path="/album" element={<Albums />} />
            <Route path="/kegiatan" element={<Kegiatan />} />
            <Route path="/album/:id" element={<AlbumDetail />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
        {!bare && <Footer />}
        <SoundHint />
        <div className="grain" aria-hidden="true" />
      </ToastProvider>
    </AppCtx.Provider>
  );
}
