import { Link } from 'react-router-dom';
import ClothingRailHero from '@/components/ui/product-rail-gallery';
import { useThemeName } from '../../lib/hooks';

/**
 * "Rak layar": layar aplikasi asli dari case study, dijadikan mockup HP yang tergantung di rel.
 * Diam = menghadap samping; berputar ke depan bergiliran; klik = detail + bisa dibalik (depan/belakang).
 * Komponen dasar: src/components/ui/product-rail-gallery.tsx (21st.dev).
 */
const S = (slug) => ({ image: `/media/rail/${slug}.webp`, backImage: `/media/rail/${slug}-back.webp`, sideImage: `/media/rail/${slug}-side.webp` });

const ITEMS = [
  { id: 'ilg-home', name: 'ILG Driver · Beranda', tag: 'ILG', description: 'Beranda driver: status siap kerja, ringkasan hari ini, dan kunjungan berikutnya dalam satu layar.', details: ['Redesain total', 'Ikon 3D custom', 'Alur tetap sama'], ...S('ilg-home') },
  { id: 'cust-home', name: 'MyAspri · Beranda', tag: 'Customer', description: 'Beranda customer dengan pesanan aktif, 14 layanan, dan promo.', details: ['UI/UX', 'Design system', 'Ikon 3D'], ...S('cust-home') },
  { id: 'mitra-splash', name: 'MyAspri Mitra · Splash', tag: 'Mitra', description: 'Layar pembuka aplikasi mitra: kerja fleksibel, penghasilan jelas.', details: ['524 layar', 'Terang & gelap'], ...S('mitra-splash') },
  { id: 'cust-qris', name: 'MyAspri · Bayar QRIS', tag: 'Customer', description: 'Pembayaran QRIS dengan hitung mundur dan langkah bayar yang jelas.', details: ['Checkout', 'QRIS'], ...S('cust-qris') },
  { id: 'ilg-tugas', name: 'ILG Driver · Tugas', tag: 'ILG', description: 'Daftar tugas kunjungan per kabupaten, lengkap dengan status terlambat.', details: ['Daftar tugas', 'Filter'], ...S('ilg-tugas') },
  { id: 'cust-chat', name: 'MyAspri · Chat', tag: 'Customer', description: 'Ruang chat customer dan mitra, dengan pesan suara, foto, dan lokasi langsung.', details: ['Chat', 'Voice note'], ...S('cust-chat') },
  { id: 'mitra-notif', name: 'MyAspri Mitra · Notifikasi', tag: 'Mitra', description: 'Pusat notifikasi mitra: tawaran pesanan, bonus, dan target mingguan.', details: ['Notifikasi', '94 ikon 3D'], ...S('mitra-notif') },
  { id: 'cust-bodyguard', name: 'MyAspri · Bodyguard', tag: 'Customer', description: 'Pemesanan layanan bodyguard personal per hari atau per jam, dengan tingkat pengawalan.', details: ['Layanan keamanan', 'Paket'], ...S('cust-bodyguard') },
];

export default function ScreenRail() {
  const theme = useThemeName();
  return (
    <section className="rail-sec">
      <ClothingRailHero
        items={ITEMS}
        eyebrow="Rak layar"
        heading="Layar-layar yang saya rancang"
        caption="Arahkan kursor ke layar mana pun, klik untuk melihat detail, lalu balik HP-nya."
        autoplay
        interval={2600}
        hanger={theme === 'light' ? 'wood' : 'matte'}
        labels={{ front: 'Depan', back: 'Belakang', close: 'Tutup', show: 'Lihat' }}
        action={
          <Link to="/proyek" className="btn btn-solid">
            Buka semua case study →
          </Link>
        }
      />
    </section>
  );
}
