import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import Typewriter from '../Typewriter';
import BounceText from '../BounceText';
import RotatingWord from '../RotatingWord';
import Magnetic from '../Magnetic';
import Img from '../Img';
import { site } from '../../data/site';
import { useApp } from '../../lib/hooks';
import { sfx } from '../../lib/sound';

const chips = [
  { t: 'UI/UX', x: '-18%', y: '8%' },
  { t: 'Ikon 3D', x: '60%', y: '-7%' },
  { t: 'React', x: '70%', y: '66%' },
  { t: 'Motion', x: '-14%', y: '56%' },
];

export default function Hero() {
  const { started } = useApp();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  // bergerak naik (menjauh dari baris fakta di bawahnya), bukan turun menimpanya
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-14%']);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const mx = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 80, damping: 18 });
  const rotY = useTransform(mx, [-1, 1], [-14, 14]);
  const rotX = useTransform(my, [-1, 1], [10, -10]);
  const chipX = useTransform(mx, [-1, 1], [-18, 18]);
  const chipY = useTransform(my, [-1, 1], [-14, 14]);
  const [typed, setTyped] = useState(false);

  return (
    <section
      className="hero2"
      ref={ref}
      onPointerMove={(e) => {
        mx.set((e.clientX / innerWidth) * 2 - 1);
        my.set((e.clientY / innerHeight) * 2 - 1);
      }}
    >
      <motion.div className="hero2-grid" style={{ y, opacity: fade }}>
        <div className="hero2-copy">
          <p className="hero2-status mono">
            <span className="pill"><i className="dot-live" /> {site.availability}</span>
            <span className="muted">{site.location}</span>
          </p>
          <p className="hero2-hello mono">
            <Typewriter lines={`> ${site.intro}`} start={started} speed={65} onDone={() => setTyped(true)} />
          </p>
          <h1 className="hero2-name">
            <BounceText text={site.nickname} className="bubble-text display" />
            <span className="hero2-dot">.</span>
          </h1>
          <p className="hero2-full">
            <span className="serif it">{site.name}</span>
            <span className="sep">—</span>
            <RotatingWord words={site.roles} start={typed} />
          </p>
          <motion.p className="hero2-headline" initial={{ opacity: 0, y: 16 }} animate={typed ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
            {site.headline}
          </motion.p>
          <motion.div className="hero2-cta" initial={{ opacity: 0, y: 16 }} animate={typed ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 }}>
            <Magnetic>
              <Link to="/proyek" className="btn btn-solid" data-cursor="Lihat" onClick={() => sfx.click()}>
                Lihat karya →
              </Link>
            </Magnetic>
            <Magnetic>
              <Link to="/#kontak" className="btn btn-ghost" data-cursor="Sapa" onClick={() => sfx.click()}>
                Hubungi saya
              </Link>
            </Magnetic>
            {site.cv && (
              <a className="btn btn-ghost" href={site.cv} download>
                Unduh CV ↓
              </a>
            )}
          </motion.div>
        </div>

        <motion.div
          className="hero2-portrait"
          initial={{ opacity: 0, scale: 0.8, rotate: 8 }}
          animate={started ? { opacity: 1, scale: 1, rotate: 3 } : {}}
          transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.5 }}
          style={{ rotateY: rotY, rotateX: rotX }}
        >
          <div className="polaroid" data-cursor="Halo!">
            <span className="tape" aria-hidden="true" />
            <Img src={site.photo} alt={`Foto ${site.name}`} />
            <p className="serif it">si {site.nickname}, {new Date().getFullYear()}</p>
          </div>
          {chips.map((c, i) => (
            <motion.span
              key={c.t}
              className="orbit-chip mono"
              style={{ left: c.x, top: c.y, x: chipX, y: chipY }}
              initial={{ scale: 0 }}
              animate={started ? { scale: 1 } : {}}
              transition={{ delay: 1 + i * 0.12, type: 'spring', stiffness: 300, damping: 14 }}
            >
              {c.t}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>

      <div className="hero2-facts mono">
        {[
          ['Peran', site.roles.slice(0, 2).join(' & ')],
          ['Fokus', 'Aplikasi mobile & web interaktif'],
          ['Basis', `${site.location} (WIB)`],
          ['Kontak', site.contacts.email],
        ].map(([k, v]) => (
          <div key={k}>
            <span className="muted">{k}</span>
            <span>{v}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
