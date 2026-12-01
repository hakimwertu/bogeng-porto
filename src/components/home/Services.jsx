import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { site } from '../../data/site';
import BounceText from '../BounceText';
import { sfx } from '../../lib/sound';

/**
 * Layanan sebagai daftar editorial: baris besar bernomor; arahkan/klik untuk membuka
 * detailnya (tinggi mengalir halus). Tema terang memberi warna tiap baris.
 */
export default function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section className="services section" id="layanan">
      <div className="svc-head">
        <div>
          <p className="eyebrow mono"><span>02</span> Layanan</p>
          <h2 className="h2">
            <BounceText text="Apa yang bisa" /> <span className="serif it">saya bantu?</span>
          </h2>
        </div>
        <p className="lead">Dari ide yang masih di kepala sampai layar yang benar-benar bisa dipakai. Pilih yang kamu butuhkan, atau gabungkan beberapa, lalu kita bahas bersama.</p>
      </div>
      <ul className="svc-list">
        {site.services.map((s, i) => {
          const on = open === i;
          return (
            <li key={s.t} className={`svc-row ${on ? 'is-open' : ''}`} style={{ '--c': s.color }}>
              <button
                type="button"
                className="svc-btn"
                aria-expanded={on}
                onMouseEnter={() => {
                  if (open !== i) {
                    setOpen(i);
                    sfx.tick();
                  }
                }}
                onClick={() => setOpen(i)}
              >
                <span className="svc-n mono">{s.tag}</span>
                <span className="svc-t">{s.t}</span>
                <span className="svc-plus" aria-hidden="true" />
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    className="svc-body"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="svc-inner">
                      <p>{s.d}</p>
                      <ul className="svc-tags">
                        {s.details.map((d, k) => (
                          <motion.li key={d} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 + k * 0.05 }}>
                            {d}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
