import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import Img from './Img';
import { focus } from '../lib/focus';

/**
 * Pembuka halaman Album: foto-foto jadi polaroid yang mengorbit pelan mengelilingi judul.
 * Foto di bagian belakang orbit lebih kecil dan redup, foto yang lewat sejajar judul memudar
 * supaya judul tetap terbaca. Saat di-scroll orbitnya melebar, miring, lalu menghilang.
 * Semua gerak hanya transform + opacity, jadi ringan di HP.
 */
const reduce = () => {
  try {
    return localStorage.getItem('reduce-motion') === '1';
  } catch (e) {
    return false;
  }
};

function useOrbitSize() {
  const get = () => {
    const w = typeof window === 'undefined' ? 1280 : window.innerWidth;
    const h = typeof window === 'undefined' ? 800 : window.innerHeight;
    const mobile = w < 720;
    return {
      rx: mobile ? w * 0.4 : Math.min(w * 0.4, 620),
      ry: mobile ? h * 0.33 : Math.min(h * 0.36, 320),
      card: mobile ? Math.min(w * 0.27, 130) : Math.min(w * 0.12, 190),
    };
  };
  const [s, set] = useState(get);
  useEffect(() => {
    let lastW = window.innerWidth;
    const on = () => {
      if (window.innerWidth === lastW) return; // abaikan naik-turun bar alamat di HP
      lastW = window.innerWidth;
      set(get());
    };
    addEventListener('resize', on);
    return () => removeEventListener('resize', on);
  }, []);
  return s;
}

function Polaroid({ src, i, n, spin, prog, size }) {
  const base = (i / n) * Math.PI * 2;
  const tiltSeed = ((i * 47) % 14) - 7;
  // posisi di orbit
  const angle = useTransform(spin, (s) => base + s);
  const spread = useTransform(prog, [0, 1], [1, 1.45]);
  const x = useTransform([angle, spread], ([a, k]) => Math.cos(a) * size.rx * k);
  const y = useTransform([angle, spread, prog], ([a, k, p]) => Math.sin(a) * size.ry * k - p * 60);
  // kedalaman: sin > 0 = depan (bawah), sin < 0 = belakang (atas)
  const depth = useTransform(angle, (a) => Math.sin(a));
  const scale = useTransform([depth, prog], ([d, p]) => (0.72 + (d + 1) * 0.16) * (1 + p * 0.15));
  const opacity = useTransform([angle, prog], ([a, p]) => {
    const band = Math.abs(Math.sin(a)); // dekat 0 = sejajar judul
    const o = 0.28 + 0.72 * Math.min(1, band * 1.35);
    return o * (1 - Math.max(0, p - 0.55) / 0.45);
  });
  const rotate = useTransform(angle, (a) => tiltSeed + Math.cos(a) * 6);
  const zIndex = useTransform(depth, (d) => Math.round((d + 1) * 10));
  return (
    <motion.figure className="orbit-card" style={{ x, y, scale, opacity, rotate, zIndex, width: size.card }}>
      <Img src={src} alt="" style={{ objectPosition: focus(src) }} />
    </motion.figure>
  );
}

export default function ScatterField({ images, children }) {
  const ref = useRef(null);
  const size = useOrbitSize();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const prog = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.6 });
  const spin = useMotionValue(0);
  const still = useMemo(reduce, []);
  // putaran pelan berbasis waktu + dorongan kecil dari scroll
  useAnimationFrame((t, dt) => {
    if (still) return;
    spin.set(spin.get() + (dt / 1000) * 0.16);
  });
  const list = images.slice(0, 12);
  const titleY = useTransform(prog, [0, 1], [0, -40]);
  const titleO = useTransform(prog, [0.55, 1], [1, 0]);
  return (
    <section className="scatter orbit" ref={ref}>
      <div className="scatter-sticky">
        <motion.div className="orbit-ring" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
          {list.map((src, i) => (
            <Polaroid key={src + i} src={src} i={i} n={list.length} spin={spin} prog={prog} size={size} />
          ))}
        </motion.div>
        <motion.div className="scatter-center" style={{ y: titleY, opacity: titleO }}>
          {children}
        </motion.div>
      </div>
    </section>
  );
}
