import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { site } from '../../data/site';
import BounceText from '../BounceText';
import { sfx } from '../../lib/sound';
import { useReducedMotion, useInViewOnce } from '../../lib/hooks';

/**
 * ID card magang yang tergantung di tali (lanyard).
 *  - Tali = rantai titik (verlet) dengan gravitasi; dicetak tulisan perusahaan di sepanjang talinya.
 *  - Kartu bisa DITARIK & DILEMPAR, lalu berayun kembali. Klik (tanpa menarik) = kartu dibalik.
 *  - Saat section muncul, kartu "jatuh" dari atas lalu memantul di talinya.
 */
const SEG = 16; // jumlah ruas tali
const GRAV = 2200;

export default function IdCardLanyard() {
  const info = site.internship;
  const stage = useRef(null);
  const card = useRef(null);
  const ribbon = useRef(null);
  const ribbonBack = useRef(null);
  const clip = useRef(null);
  const [flipped, setFlipped] = useState(false);
  const reduced = useReducedMotion();
  const seen = useInViewOnce(stage, 0.25);

  useEffect(() => {
    if (!seen) return;
    const el = stage.current;
    let W = el.clientWidth;
    let H = el.clientHeight;
    const cardW = () => card.current?.offsetWidth || 260;
    const cardH = () => card.current?.offsetHeight || 410;
    const anchor = () => ({ x: W / 2, y: -10 });
    const ropeLen = () => Math.max(120, H - cardH() - 70);
    let L = ropeLen() / SEG;

    // titik tali; titik terakhir = penjepit kartu. Mulai dari atas (jatuh masuk)
    const pts = Array.from({ length: SEG + 1 }, (_, i) => {
      const a = anchor();
      // jatuh dari ketinggian sedang (bukan 260px) supaya ayunan awal tidak liar
      const drop = reduced ? -i * L : 110 - i * L * 0.6;
      return { x: a.x + i * 2, y: a.y - (SEG - i) * 2 - drop, px: a.x + i * 2, py: a.y - (SEG - i) * 2 - drop };
    });
    // badan kartu: titik tengah-bawah kartu (memberi rotasi alami)
    const body = { x: pts[SEG].x, y: pts[SEG].y + cardH() * 0.9, px: pts[SEG].x - 7, py: pts[SEG].y + cardH() * 0.9 }; // dorongan awal kecil: ayun pelan, tidak terbalik

    let drag = null;
    let downAt = null;
    let moved = false;
    let flip = 0;
    let flipTarget = 0;
    let raf;
    let last = performance.now();
    const born = performance.now();
    let lastSwingSnd = 0;

    const toLocal = (e) => {
      const r = el.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onDown = (e) => {
      const p = toLocal(e);
      drag = { ox: pts[SEG].x - p.x, oy: pts[SEG].y - p.y, x: p.x, y: p.y };
      downAt = { x: p.x, y: p.y, t: performance.now() };
      moved = false;
      card.current.setPointerCapture(e.pointerId);
      card.current.classList.add('is-grab');
      sfx.tick();
    };
    const onMove = (e) => {
      if (!drag) return;
      const p = toLocal(e);
      drag.x = p.x;
      drag.y = p.y;
      if (downAt && Math.hypot(p.x - downAt.x, p.y - downAt.y) > 6) moved = true;
    };
    const onUp = () => {
      if (!drag) return;
      card.current.classList.remove('is-grab');
      if (!moved && performance.now() - downAt.t < 350) {
        flipTarget = flipTarget ? 0 : 180;
        setFlipped(!!flipTarget);
        sfx.pop(3);
        // sentakan kecil saat dibalik
        pts[SEG].px -= 8;
      } else sfx.whoosh();
      drag = null;
    };
    const c = card.current;
    c.addEventListener('pointerdown', onDown);
    c.addEventListener('pointermove', onMove);
    c.addEventListener('pointerup', onUp);
    c.addEventListener('pointercancel', onUp);

    // dorongan saat scroll cepat → kartu ikut bergoyang
    let lastScroll = scrollY;
    const onScroll = () => {
      const v = scrollY - lastScroll;
      lastScroll = scrollY;
      const k = Math.max(-30, Math.min(30, v));
      pts[SEG].px += k * 0.25;
      body.px += k * 0.5;
    };
    addEventListener('scroll', onScroll, { passive: true });
    const ro = new ResizeObserver(() => {
      W = el.clientWidth;
      H = el.clientHeight;
      L = ropeLen() / SEG;
    });
    ro.observe(el);

    const pathOf = (ps) => {
      // kurva halus melewati titik-titik (Catmull-Rom → bezier)
      let d = `M${ps[0].x},${ps[0].y}`;
      for (let i = 0; i < ps.length - 1; i++) {
        const p0 = ps[i - 1] || ps[i];
        const p1 = ps[i];
        const p2 = ps[i + 1];
        const p3 = ps[i + 2] || p2;
        d += ` C${p1.x + (p2.x - p0.x) / 6},${p1.y + (p2.y - p0.y) / 6} ${p2.x - (p3.x - p1.x) / 6},${p2.y - (p3.y - p1.y) / 6} ${p2.x},${p2.y}`;
      }
      return d;
    };

    const step = (now) => {
      const dt = Math.min(1 / 30, (now - last) / 1000);
      last = now;
      const a = anchor();
      const ch = cardH();
      // integrasi verlet
      const all = [...pts.slice(1), body];
      for (const p of all) {
        // redaman lebih kuat di detik-detik awal supaya cepat tenang, lalu kembali normal
        const damp = now - born < 1600 ? 0.955 : 0.982;
        const vx = (p.x - p.px) * damp;
        const vy = (p.y - p.py) * damp;
        p.px = p.x;
        p.py = p.y;
        p.x += vx;
        p.y += vy + GRAV * dt * dt;
      }
      pts[0].x = a.x;
      pts[0].y = a.y;
      if (drag) {
        pts[SEG].x = drag.x + drag.ox;
        pts[SEG].y = drag.y + drag.oy;
      }
      // batasan panjang
      for (let it = 0; it < 18; it++) {
        for (let i = 0; i < SEG; i++) {
          const p1 = pts[i];
          const p2 = pts[i + 1];
          const dx = p2.x - p1.x;
          const dy = p2.y - p1.y;
          const d = Math.hypot(dx, dy) || 0.001;
          const diff = (d - L) / d;
          if (i === 0) {
            if (!(drag && i + 1 === SEG)) {
              p2.x -= dx * diff;
              p2.y -= dy * diff;
            }
          } else if (drag && i + 1 === SEG) {
            p1.x += dx * diff;
            p1.y += dy * diff;
          } else {
            p1.x += dx * diff * 0.5;
            p1.y += dy * diff * 0.5;
            p2.x -= dx * diff * 0.5;
            p2.y -= dy * diff * 0.5;
          }
        }
        // badan kartu kaku terhadap penjepit
        const cl = pts[SEG];
        const dx = body.x - cl.x;
        const dy = body.y - cl.y;
        const d = Math.hypot(dx, dy) || 0.001;
        const want = ch * 0.9;
        const diff = (d - want) / d;
        if (drag) {
          body.x -= dx * diff;
          body.y -= dy * diff;
        } else {
          cl.x += dx * diff * 0.3;
          cl.y += dy * diff * 0.3;
          body.x -= dx * diff * 0.7;
          body.y -= dy * diff * 0.7;
        }
        // jangan tembus batas bawah
        const floor = H - 8;
        if (body.y > floor) body.y = floor;
      }

      // render tali (dua lapis: depan bercetak tulisan, belakang lebih gelap)
      const d = pathOf(pts);
      ribbon.current?.setAttribute('d', d);
      ribbonBack.current?.setAttribute('d', d);

      // render kartu: posisi di penjepit, rotasi dari arah badan
      const cl = pts[SEG];
      const ang = Math.atan2(body.x - cl.x, body.y - cl.y);
      const vx = cl.x - cl.px;
      flip += (flipTarget - flip) * 0.14;
      const tiltY = Math.max(-28, Math.min(28, vx * 2.4)) + flip;
      if (card.current) {
        card.current.style.transform = `translate3d(${cl.x - cardW() / 2}px, ${cl.y}px, 0) rotate(${(-ang * 180) / Math.PI}deg) rotateY(${tiltY}deg)`;
      }
      if (clip.current) clip.current.style.transform = `translate3d(${cl.x}px, ${cl.y}px, 0) rotate(${(-ang * 180) / Math.PI}deg)`;
      // bunyi "kresek" kecil saat berayun kencang
      if (Math.abs(vx) > 9 && now - lastSwingSnd > 380) {
        sfx.tick();
        lastSwingSnd = now;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      removeEventListener('scroll', onScroll);
      c.removeEventListener('pointerdown', onDown);
      c.removeEventListener('pointermove', onMove);
      c.removeEventListener('pointerup', onUp);
      c.removeEventListener('pointercancel', onUp);
    };
  }, [seen, reduced]);

  const strapText = Array(10).fill(`${info.strap} · ${site.nickname.toUpperCase()} · `).join('');

  return (
    <section className="intern section" id="magang">
      <div className="intern-copy">
        <p className="eyebrow mono"><span>04</span> Pengalaman magang</p>
        <h2 className="h2">
          <BounceText text="Pernah magang di" /> <span className="serif it">{info.company}</span>
        </h2>
        <p className="lead">{info.text}</p>
        <ul className="intern-points">
          {info.points.map((p, i) => (
            <motion.li key={p} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }}>
              <span className="mono">0{i + 1}</span>
              {p}
            </motion.li>
          ))}
        </ul>
        <p className="mono muted intern-hint">tarik & lempar kartunya · klik untuk membalik</p>
      </div>

      <div className="lanyard" ref={stage}>
        <svg className="strap" aria-hidden="true">
          <defs>
            <linearGradient id="strapShade" x1="0" x2="1">
              <stop offset="0" stopColor="#000" stopOpacity="0.25" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.08" />
              <stop offset="1" stopColor="#000" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          <path ref={ribbonBack} className="strap-edge" fill="none" />
          <path ref={ribbon} id="strapPath" className="strap-body" fill="none" />
          <text className="strap-text" dy="4">
            <textPath href="#strapPath" startOffset="0">
              {strapText}
            </textPath>
          </text>
        </svg>
        <div className="clip" ref={clip} aria-hidden="true">
          <i className="clip-ring" />
          <i className="clip-hook" />
        </div>
        <div className={`idcard ${flipped ? 'is-flipped' : ''}`} ref={card} data-cursor="Tarik" role="button" aria-label="Kartu ID magang. Klik untuk membalik." tabIndex={0} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setFlipped((f) => !f)}>
          <div className="idcard-hole" aria-hidden="true" />
          <div className="idcard-face front">
            <img src={info.card} alt={`ID card magang ${site.name} di ${info.company}`} draggable={false} />
            <span className="idcard-gloss" />
          </div>
          <div className="idcard-face back">
            <p className="mono back-k">KARTU MAGANG</p>
            <p className="back-name">{site.name}</p>
            <p className="back-role">{info.role}</p>
            <div className="back-line" />
            <p className="mono back-k">PERUSAHAAN</p>
            <p className="back-v">{info.company}</p>
            <p className="mono back-k">PRODUK</p>
            <p className="back-v">AspriPay · MyAspri</p>
            <p className="mono back-k">PANGGILAN</p>
            <p className="back-v">{site.nickname}</p>
            <div className="back-barcode" aria-hidden="true">
              {Array.from({ length: 38 }).map((_, i) => (
                <i key={i} style={{ width: `${1 + ((i * 7) % 4)}px` }} />
              ))}
            </div>
            <span className="idcard-gloss" />
          </div>
        </div>
      </div>
    </section>
  );
}
