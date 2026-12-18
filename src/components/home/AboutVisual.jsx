import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import InkFlowCarousel from '@/components/ui/ink-flow-carousel';
import { sfx } from '../../lib/sound';

/**
 * Sisi kanan "Tentang aku": studio tinta kecil buat main-main.
 * Sampul proyek jadi cat basah: gerakkan kursor buat ngaduk, seret buat
 * ngaduk lebih kuat, klik buat menuang proyek berikutnya tepat di titik itu.
 */
const ITEMS = [
  ['aspripay', 'AspriPay', 'Dompet digital, proyek nyata magang'],
  ['eyeon', 'EyeOn', 'Pelaporan masyarakat Pekanbaru'],
  ['bogeng-coffee', 'Bogeng Coffee Shop', 'Kasir & menu online, live di Vercel'],
  ['siaga-bencana', 'Siaga Bencana', 'Aplikasi Android tanggap bencana'],
  ['toko-alkes', 'Toko Alkes', 'Belanja alat kesehatan, redesign'],
  ['sistem-sekolah', 'Sistem Sekolah MyAspri', 'Web, app wali, app guru, dan panel sekolah'],
  ['freshwrap', 'FreshWrap', 'Bisnis kemasan makanan segar'],
  ['coffee-insights', 'Coffee Insights', 'Dashboard Power BI'],
  ['myaspri-mitra', 'MyAspri Mitra', 'Aplikasi mitra asisten rumah tangga'],
  ['toko-buku', 'SMART-PJ', 'Rekap transaksi toko buku'],
  ['bogeng-crm', 'Bogeng Coffee CRM', 'Member, poin, dan level'],
].map(([slug, title, caption]) => ({ src: `/media/thumbs/${slug}.webp`, title, caption, alt: `Sampul proyek ${title}` }));

export default function AboutVisual() {
  const ref = useRef(null);
  const [i, setI] = useState(0);
  const [played, setPlayed] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useSpring(useTransform(scrollYProgress, [0, 1], [40, -40]), { stiffness: 80, damping: 20 });

  return (
    <motion.div
      ref={ref}
      className="about-visual av-ink"
      style={{ y }}
      initial={{ opacity: 0, scale: 0.94, rotate: -1.5 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      onPointerDown={() => setPlayed(true)}
    >
      <div className="av-ink-frame">
        <div className="av-ink-bar mono" aria-hidden="true">
          <span className="av-dots"><i /><i /><i /></span>
          <span>studio-tinta.bogeng</span>
          <span className="av-rec"><i /> live</span>
        </div>
        <InkFlowCarousel
          items={ITEMS}
          height="100%"
          autoplay={4200}
          duration={1700}
          index={i}
          onIndexChange={(n) => {
            setI(n);
            sfx.pop(n);
          }}
        />
        <span className={'av-ink-hint mono' + (played ? ' is-gone' : '')} aria-hidden="true">
          geser = aduk · klik = tuang
        </span>
      </div>

      <span className="av-chip av-chip-1 mono">✦ tipografi</span>
      <span className="av-chip av-chip-2 mono">▶ sinematik</span>
      <span className="av-chip av-chip-3 mono">:) nggak boring</span>
    </motion.div>
  );
}
