import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { site } from '../../data/site';
import ScrollWords from '../ScrollWords';
import AboutVisual from './AboutVisual';
import { sfx } from '../../lib/sound';

function Count({ to, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const t0 = performance.now();
    let raf;
    let lastTick = 0;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / 1400);
      const e = 1 - Math.pow(1 - p, 4);
      setV(Math.round(to * e));
      if (now - lastTick > 90 && p < 1) {
        sfx.tick();
        lastTick = now;
      }
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref} className="count">
      {v.toLocaleString('id-ID')}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="about2 section">
      <p className="eyebrow mono"><span>01</span> Tentang saya</p>
      <div className="about-grid">
        <ScrollWords text={site.bio} className="about-text" highlight={['cerita', 'menghidupkannya', 'sinematik', 'tipografi', 'asyik', 'boring']} />
        <AboutVisual />
      </div>
      <div className="stats">
        {site.stats.map((s) => (
          <div className="stat" key={s.label}>
            <Count to={s.value} suffix={s.suffix} />
            <span className="muted">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
