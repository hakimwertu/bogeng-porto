/**
 * Titik fokus foto (biasanya wajah) untuk object-position, supaya foto yang
 * dipotong ke kotak 4:3 tetap menampilkan muka, bukan dada atau langit.
 * Dihitung otomatis dari deteksi wajah lalu dicek manual. Tambahkan baris baru
 * untuk foto baru: '/media/album/nama.webp': 'x% y%'.
 */
export const FOCUS = {
  "/media/album/wsbp-mindmap.webp": "50% 60%",
  "/media/album/umkm-dokumentasi.webp": "50% 60%",
  "/media/album/siaga-coding.webp": "50% 46%",
  "/media/album/pondok-asrama.webp": "55% 45%",
  "/media/album/pondok-kunjungan-1.webp": "53% 48%",
  "/media/album/pondok-kunjungan-2.webp": "51% 49%",
  "/media/album/datmin-1.webp": "55% 60%",
  "/media/album/datmin-2.webp": "45% 37%",
  "/media/album/esport-kelas.webp": "53% 37%",
  "/media/album/esport-sertifikat.webp": "49% 59%",
  "/media/album/esport-tim.webp": "46% 20%",
  "/media/album/eyeon-presentasi.webp": "56% 25%",
  "/media/album/foto-profil.webp": "50% 34%",
  "/media/album/magang-ilg-meeting.webp": "47% 62%",
  "/media/album/magang-ilg-tim.webp": "51% 63%",
  "/media/album/magang-potret.webp": "50% 14%",
  "/media/album/magang-tag-kantor.webp": "0% 50%",
  "/media/album/pkm-1.webp": "53% 52%",
  "/media/album/pkm-2.webp": "50% 50%",
  "/media/album/pkm-3.webp": "47% 56%",
  "/media/album/pkm-4.webp": "49% 52%",
  "/media/album/pondok-angkatan.webp": "50% 46%",
  "/media/album/pondok-khataman.webp": "58% 40%",
  "/media/album/pondok-pelantikan-2.webp": "52% 49%",
  "/media/album/pondok-pg-foto.webp": "50% 60%",
  "/media/album/pondok-pg-kru.webp": "48% 43%",
  "/media/album/siaga-1.webp": "50% 41%",
  "/media/album/siaga-2.webp": "50% 38%",
  "/media/album/siaga-3.webp": "50% 30%",
  "/media/idcard-asianta.webp": "49% 34%",
  "/media/profile-2026.jpg": "50% 33%",
  "/media/album/pondok-pelantikan-1.webp": "50% 62%",
  "/media/album/pondok-pg-panggung.webp": "50% 62%",
  "/media/album/esport-poster.webp": "50% 17%",
};

export const focus = (url) => (url && FOCUS[url.split('?')[0]]) || '50% 40%';
export const focusStyle = (url) => ({ objectPosition: focus(url) });
