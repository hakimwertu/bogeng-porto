import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { sfx } from '../lib/sound';
import { site } from '../data/site';
import seed from '../data/seed.json';
import { toggleFullscreen } from '../lib/fullscreen';
import { useThemeName } from '../lib/hooks';
import { LiquidNavbar } from '@/components/ui/liquid-glass-navbar';

const ico = (d) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
);
const SCENE_ICONS = {
  cari: ico(<path d="M8 5.5v13l10-6.5Z" />),
  search: ico(<><circle cx="11" cy="11" r="6" /><path d="m20 20-4.2-4.2" /></>),
  ring: ico(<><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></>),
  name: ico(<><circle cx="12" cy="8.5" r="3.8" /><path d="M4.8 20c1.2-3.4 4-5 7.2-5s6 1.6 7.2 5" /></>),
  done: ico(<path d="m5 12.5 4.5 4.5L19 7.5" />),
};
const SCENE_FX = { cari: 'pop', search: 'spin', ring: 'glow', name: 'wave', done: 'drop' };

/**
 * Pembukaan web, 3 tahap:
 *  1. LOADING   : aset benar-benar dimuat (font, gambar, suara); nama tergores mengikuti progres.
 *  2. GERBANG   : "Mulai". Klik/tombol apa saja. Gesture ini yang membuka audio di browser,
 *                 jadi intro bisa berbunyi penuh (tanpa gesture, browser memblokir semua suara).
 *  3. INTRO ±10s: teks blur, search bar mengetik, dinding karya 3D + hitungan, nama, ceklis,
 *                 dengan ambient pad, whoosh, riser, impact, chime.
 */
const SCENES = [
  { id: 'cari', label: 'Mulai', dur: 2300 },
  { id: 'search', label: 'Cari', dur: 2700 },
  { id: 'ring', label: 'Karya', dur: 3000 },
  { id: 'name', label: 'Kenalan', dur: 2200 },
  { id: 'done', label: 'Siap', dur: 1500 },
];
const QUERY = 'siapa yang bisa bikin web & aplikasi keren?';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const blurWord = {
  hidden: { opacity: 0, filter: 'blur(14px)', y: 14 },
  show: (i) => ({ opacity: 1, filter: 'blur(0px)', y: 0, transition: { delay: i * 0.16, duration: 0.6, ease: [0.22, 1, 0.36, 1] } }),
  exit: { opacity: 0, filter: 'blur(14px)', y: -10, transition: { duration: 0.35 } },
};

function Words({ text, className = '', sound = false }) {
  useEffect(() => {
    if (!sound) return;
    const ts = text.split(' ').map((_, i) => setTimeout(() => sfx.pop(i), i * 160 + 80));
    return () => ts.forEach(clearTimeout);
  }, [text, sound]);
  return (
    <span className={className}>
      {text.split(' ').map((w, i) => (
        <motion.span key={i} custom={i} variants={blurWord} initial="hidden" animate="show" exit="exit" className="iw">
          {w}&nbsp;
        </motion.span>
      ))}
    </span>
  );
}

function SceneCari() {
  return (
    <motion.div className="is-center" exit={{ opacity: 0, filter: 'blur(10px)' }}>
      <h2 className="intro-big glow">
        <Words text="Masih cari" sound />
        <br />
        <Words text="desainer & developer?" className="serif it" />
      </h2>
    </motion.div>
  );
}

function SceneSearch() {
  const [q, setQ] = useState('');
  const [clicked, setClicked] = useState(false);
  useEffect(() => {
    let alive = true;
    let blips;
    (async () => {
      await wait(250);
      for (let i = 1; i <= QUERY.length && alive; i++) {
        setQ(QUERY.slice(0, i));
        sfx.key(QUERY[i - 1]);
        await wait(30 + Math.random() * 30);
      }
      await wait(260);
      if (!alive) return;
      setClicked(true);
      sfx.key('Enter');
      let n = 0;
      blips = setInterval(() => sfx.blip(n++), 160);
    })();
    return () => {
      alive = false;
      clearInterval(blips);
    };
  }, []);
  return (
    <motion.div className="is-center" initial={{ opacity: 0, scale: 0.92, filter: 'blur(10px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, scale: 1.08, filter: 'blur(12px)' }}>
      <div className={`intro-search ${clicked ? 'is-go' : ''}`}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <span className="intro-q">{q}<i className="tw-caret" /></span>
        <motion.span className="intro-go" animate={clicked ? { scale: [1, 0.85, 1.1, 1] } : {}}>↵</motion.span>
        <motion.span
          className="intro-hand"
          initial={{ x: 140, y: 90, opacity: 0 }}
          animate={{ x: clicked ? 0 : 20, y: clicked ? 0 : 30, opacity: 1, scale: clicked ? [1, 0.8, 1] : 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <svg width="22" height="26" viewBox="0 0 22 26"><path d="M2 2 L2 21 L7 16 L11 24 L14 23 L10 15 L17 15 Z" fill="currentColor" stroke="var(--intro-bg, #2a1015)" strokeWidth="1.5" /></svg>
        </motion.span>
      </div>
      <AnimatePresence>
        {clicked && (
          <motion.p className="mono intro-sub" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <span className="spin" /> mencari…
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* Karya: dinding sampul proyek miring 3D yang mengalir (kolom naik-turun bergantian),
   hitungan 000→100 di depannya, lalu "kamera" menerobos masuk ke dinding.
   Dindingnya dirender di level .intro (layar penuh), scene ini hanya teks di depannya. */
const WALL_IMGS = seed.projects.map((p) => p.thumb_url).filter(Boolean);
const WALL_COLS = 6;
const RING_ZOOM_AT = 2150;

function KaryaWall() {
  const [zoom, setZoom] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setZoom(true), RING_ZOOM_AT);
    return () => clearTimeout(t);
  }, []);
  const cols = Array.from({ length: WALL_COLS }, (_, c) => {
    const list = Array.from({ length: 5 }, (_, k) => WALL_IMGS[(c * 5 + k * 3) % WALL_IMGS.length]);
    return [...list, ...list]; // digandakan supaya alirannya mulus tanpa putus
  });
  return (
    <motion.div
      className={'kwall' + (zoom ? ' is-zoom' : '')}
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.4 } }}
      transition={{ duration: 0.6 }}
    >
      <div className="kwall-plane">
        {cols.map((list, c) => (
          <div key={c} className="kwall-col" style={{ '--dur': `${11 + (c % 3) * 2.5}s`, '--dir': c % 2 ? 'reverse' : 'normal' }}>
            {list.map((src, k) => (
              <div key={k} className="kwall-card">
                <img src={src} alt="" decoding="async" />
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="kwall-shade" />
    </motion.div>
  );
}

function SceneRing() {
  const total = seed.projects.length;
  const real = seed.projects.filter((p) => (p.tags || []).includes('Proyek nyata')).length;
  const [n, setN] = useState(0);
  useEffect(() => {
    sfx.riser(2.2);
    let v = 0;
    const t = setInterval(() => {
      v = Math.min(100, v + 3);
      setN(v);
      if (v % 6 === 0) sfx.tick();
      if (v >= 100) clearInterval(t);
    }, 62);
    const hit = setTimeout(() => sfx.impact(0.8), RING_ZOOM_AT);
    return () => {
      clearInterval(t);
      clearTimeout(hit);
    };
  }, []);
  const full = n >= 100;
  return (
    <motion.div className="is-center karya-front" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 1.25, filter: 'blur(12px)' }}>
      <p className="mono intro-sub">memuat karya…</p>
      <div className="ring-count mono">{String(n).padStart(3, '0')}</div>
      <AnimatePresence>
        {full && (
          <motion.p className="karya-sum" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
            <b>{total}</b> karya <span className="mono">· {real} proyek nyata · {total - real} proyek kuliah</span>
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function SceneName() {
  useEffect(() => {
    sfx.riser(0.5);
    const t = setTimeout(() => {
      sfx.impact(1);
      sfx.chime([440, 659.25, 880], 0.05);
    }, 520);
    return () => clearTimeout(t);
  }, []);
  return (
    <motion.div className="is-center" exit={{ opacity: 0, y: -30, filter: 'blur(10px)' }}>
      <p className="mono intro-sub">
        <Words text="kenalan dengan" />
      </p>
      <motion.h1
        className="intro-name bubble-text"
        initial={{ opacity: 0, filter: 'blur(24px)', scale: 1.25, letterSpacing: '0.2em' }}
        animate={{ opacity: 1, filter: 'blur(0px)', scale: 1, letterSpacing: '-0.04em' }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
      >
        {site.nickname}.
      </motion.h1>
      <p className="intro-full">
        <Words text={`${site.name} · ${site.roles[0]} & ${site.roles[1]}`} />
      </p>
    </motion.div>
  );
}

function SceneDone() {
  useEffect(() => {
    sfx.chime([523.25, 659.25, 783.99, 1046.5], 0.09);
  }, []);
  return (
    <motion.div className="is-center" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 18 }}>
      <svg className="intro-check" viewBox="0 0 52 52" aria-hidden="true">
        <circle cx="26" cy="26" r="24" />
        <path d="M15 27 l7 7 l15 -16" />
      </svg>
      <h2 className="intro-mid">Siap berkolaborasi.</h2>
      <p className="mono intro-sub">selamat datang di ruang kerja saya</p>
    </motion.div>
  );
}

const VIEWS = { cari: SceneCari, search: SceneSearch, ring: SceneRing, name: SceneName, done: SceneDone };

/* ── tahap 1: loading aset sungguhan ─────────────────────────────── */
function useAssetLoader() {
  const [p, setP] = useState(0);
  const [label, setLabel] = useState('menyiapkan…');
  useEffect(() => {
    let alive = true;
    const imgs = [...new Set([...seed.projects.map((x) => x.thumb_url).filter(Boolean), site.photo])];
    const sounds = [...(site.sfx.samples || []), site.sfx.enter].filter(Boolean);
    const jobs = [
      { l: 'font', run: () => (document.fonts ? document.fonts.ready : Promise.resolve()) },
      ...imgs.map((src) => ({
        l: 'gambar karya',
        run: () =>
          new Promise((res) => {
            const im = new Image();
            im.onload = im.onerror = res;
            im.src = src;
          }),
      })),
      ...sounds.map((u) => ({ l: 'suara ketikan', run: () => fetch(u).then((r) => r.arrayBuffer()).catch(() => {}) })),
    ];
    let done = 0;
    const t0 = performance.now();
    (async () => {
      await Promise.all(
        jobs.map((j) =>
          j.run().then(() => {
            done++;
            if (!alive) return;
            setLabel(`memuat ${j.l}…`);
            setP(Math.round((done / jobs.length) * 100));
          }),
        ),
      );
      // minimal ±2,4 detik supaya animasi loading sempat dinikmati
      const left = 2400 - (performance.now() - t0);
      if (left > 0) await wait(left);
      if (alive) {
        setP(100);
        setLabel('siap');
      }
    })();
    return () => {
      alive = false;
    };
  }, []);
  return { p, label };
}

function Loader({ progress, label, ready, onStart }) {
  const [shown, setShown] = useState(0);
  // angka berjalan halus menuju progres sebenarnya
  useEffect(() => {
    let raf;
    const step = () => {
      setShown((s) => {
        const n = s + (progress - s) * 0.08;
        return Math.abs(progress - n) < 0.4 ? progress : n;
      });
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [progress]);
  const pct = Math.round(shown);
  return (
    <motion.div className="loader" exit={{ opacity: 0, filter: 'blur(12px)', scale: 1.04, transition: { duration: 0.6 } }}>
      <svg className="loader-name" viewBox="0 0 600 160" aria-hidden="true">
        <text x="50%" y="62%" textAnchor="middle" className="ln-ghost">
          {site.nickname}.
        </text>
        <text x="50%" y="62%" textAnchor="middle" className="ln-draw" style={{ strokeDashoffset: 1400 - (1400 * shown) / 100 }}>
          {site.nickname}.
        </text>
        <text x="50%" y="62%" textAnchor="middle" className="ln-fill" style={{ opacity: Math.max(0, (shown - 75) / 25) }}>
          {site.nickname}.
        </text>
      </svg>
      <div className="loader-row mono">
        <span>{ready ? 'siap' : label}</span>
        <span className="loader-pct">{String(pct).padStart(3, '0')}%</span>
      </div>
      <div className="loader-bar">
        <i style={{ transform: `scaleX(${shown / 100})` }} />
      </div>
      <AnimatePresence>
        {ready && pct >= 100 && (
          <motion.button
            className="loader-start"
            onClick={onStart}
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            <span className="ls-ring" aria-hidden="true" />
            <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4l14 8-14 8z" fill="currentColor" /></svg>
            Mulai
          </motion.button>
        )}
      </AnimatePresence>
      <p className="mono loader-hint">
        {ready && pct >= 100 ? (
          <>klik di mana saja atau tekan tombol apa saja · nyalakan speakermu</>
        ) : (
          <>
            <kbd>M</kbd> suara · <kbd>F</kbd> layar penuh
          </>
        )}
      </p>
    </motion.div>
  );
}

export default function Intro({ onDone }) {
  const { p, label } = useAssetLoader();
  const ready = p >= 100;
  const [stage, setStage] = useState('load'); // load | play
  const [idx, setIdx] = useState(0);
  const [t, setT] = useState(0);
  const [gone, setGone] = useState(false);
  const theme = useThemeName();
  const t0Ref = useRef(0);
  const finished = useRef(false);
  const stageRef = useRef(stage);
  stageRef.current = stage;

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    sfx.ambient(false);
    sfx.whoosh();
    setGone(true);
    setTimeout(onDone, 800);
  };

  const start = async () => {
    if (stageRef.current !== 'load') return;
    await sfx.unlock();
    if (!sfx.enabled) sfx.setEnabled(true);
    sfx.impact(0.6);
    sfx.ambient(true);
    setStage('play');
  };

  // gerbang: klik/tombol apa saja setelah siap
  useEffect(() => {
    const key = (e) => {
      sfx.unlock();
      if (e.key === 'f' || e.key === 'F') return toggleFullscreen();
      if (e.key === 'm' || e.key === 'M') return;
      if (stageRef.current === 'load') {
        if (ready) start();
      } else if (e.key === 'Escape' || e.key === 'Enter') finish();
    };
    const click = () => {
      sfx.unlock();
      if (stageRef.current === 'load' && ready) start();
    };
    addEventListener('keydown', key);
    addEventListener('pointerdown', click);
    return () => {
      removeEventListener('keydown', key);
      removeEventListener('pointerdown', click);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  // jalannya adegan
  useEffect(() => {
    if (stage !== 'play') return;
    t0Ref.current = performance.now();
    let raf;
    let last = -1;
    const loop = (now) => {
      const el = now - t0Ref.current;
      setT(el);
      let acc = 0;
      let i = 0;
      for (; i < SCENES.length; i++) {
        acc += SCENES[i].dur;
        if (el < acc) break;
      }
      if (i >= SCENES.length) return finish();
      if (i !== last) {
        if (last >= 0) sfx.whoosh();
        last = i;
        setIdx(i);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  const View = VIEWS[SCENES[idx].id];

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          className="intro"
          exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          style={{ clipPath: 'inset(0 0 0% 0)' }}
        >
          <AnimatePresence>{stage !== 'load' && SCENES[idx].id === 'ring' && <KaryaWall key="kwall" />}</AnimatePresence>
          <div className="intro-glow" aria-hidden="true" />
          <div className="intro-top mono">
            <span>{site.nickname}® · {new Date().getFullYear()}</span>
            <span className="intro-keys">
              <kbd>M</kbd> suara <kbd>F</kbd> layar penuh
            </span>
          </div>

          <div className="intro-stage">
            <AnimatePresence mode="wait">
              {stage === 'load' ? (
                <Loader key="loader" progress={p} label={label} ready={ready} onStart={start} />
              ) : (
                <View key={SCENES[idx].id} />
              )}
            </AnimatePresence>
          </div>

          <div className="intro-bottom" style={{ visibility: stage === 'play' ? 'visible' : 'hidden' }}>
            <div className="intro-nav">
              <LiquidNavbar
                items={SCENES.map((sc) => ({ label: sc.label, icon: SCENE_ICONS[sc.id], fx: SCENE_FX[sc.id] }))}
                active={idx}
                tone={theme === 'light' ? 'light' : 'dark'}
                onChange={(i) => {
                  // lompat ke awal bab yang dipilih
                  let st = 0;
                  for (let k = 0; k < i; k++) st += SCENES[k].dur;
                  t0Ref.current = performance.now() - st;
                }}
              />
              <span className="intro-prog" aria-hidden="true">
                <i style={{ transform: `scaleX(${Math.min(1, t / SCENES.reduce((a, b) => a + b.dur, 0))})` }} />
              </span>
            </div>
            <button className="intro-skip mono" onClick={finish}>
              Lewati <kbd>↵</kbd>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
