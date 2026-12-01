import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sfx } from '../lib/sound';
import { site } from '../data/site';
import { toggleFullscreen } from '../lib/fullscreen';

/**
 * Hitungan 000→100 lalu langsung masuk (tanpa pilihan suara).
 * Suara aktif otomatis; browser baru mengizinkan bunyi setelah klik/tombol pertama,
 * jadi klik / tekan apa saja di sini sekaligus "menyalakan" audionya.
 */
export default function Preloader({ onEnter }) {
  const [n, setN] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let v = 0;
    const t = setInterval(() => {
      v = Math.min(100, v + Math.ceil(Math.random() * 7));
      setN(v);
      if (v % 3 === 0) sfx.tick();
      if (v >= 100) {
        clearInterval(t);
        setTimeout(() => {
          sfx.whoosh();
          setGone(true);
          setTimeout(onEnter, 700);
        }, 450);
      }
    }, 45);
    const unlock = () => sfx.unlock();
    const key = (e) => {
      unlock();
      if (e.key === 'f' || e.key === 'F') toggleFullscreen();
    };
    addEventListener('pointerdown', unlock);
    addEventListener('keydown', key);
    return () => {
      clearInterval(t);
      removeEventListener('pointerdown', unlock);
      removeEventListener('keydown', key);
    };
  }, []);

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          className="preloader"
          exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] } }}
          style={{ clipPath: 'inset(0 0 0% 0)' }}
        >
          <div className="pre-top mono">
            <span>{site.nickname}® — Portfolio</span>
            <span>{site.katakana}</span>
          </div>
          <div className="pre-center">
            <div className="pre-count">{String(n).padStart(3, '0')}</div>
          </div>
          <div className="pre-keys mono">
            <span><kbd>M</kbd> suara on/off</span>
            <span><kbd>F</kbd> layar penuh</span>
            <span><kbd>T</kbd> ganti tema</span>
          </div>
          <div className="pre-bar">
            <motion.span style={{ scaleX: n / 100 }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
