# Bogeng® Portfolio — React + Vite (+ Supabase opsional) di Vercel

Web profil pribadi **Lukmanul Hakim (Bogeng)**: animasi teks, SFX ketikan keyboard,
album foto (dengan deskripsi & tanggal), dan ruang proyek yang bisa dibuka langsung
(file HTML, folder statis, atau web lain seperti Vercel).

---

## Struktur shadcn / Tailwind / TypeScript

- Komponen UI pihak ketiga (21st.dev / shadcn) ada di **`src/components/ui/`** (folder default shadcn, supaya `npx shadcn add ...` dan import `@/components/ui/...` langsung jalan):
  - `glass-folder-cards.tsx`: folder kaca, dipakai untuk **Karya** & **Album**
  - `product-rail-gallery.tsx`: rak gantungan (terpasang & siap dipakai, saat ini tidak ditampilkan di beranda)
- Tailwind v4 lewat `@tailwindcss/vite`, **tanpa preflight**. Lihat `src/styles/index.css`: gaya web ada di layer `base`, utilitas Tailwind di `utilities`, token shadcn (`bg-background`, `text-foreground`, dst.) dipetakan ke warna tema.
- TypeScript: file `.tsx` didukung (Vite + `tsconfig.json`), alias `@/` → `src/`. `components.json` siap untuk shadcn CLI.

## 0. Yang paling sering diubah

| Mau ubah | Di mana |
|---|---|
| **Album & foto** (tambah, caption, tanggal, sampul) | `src/data/seed.json` → bagian `albums` dan `photos`; file gambarnya di `public/media/album/`. |
| Bio, headline, layanan, pengalaman, angka, **ID card magang** (`internship`) | `src/data/site.js` |
| Proyek (deskripsi, alur, tim, dosen) | `src/data/seed.json` → bagian `projects`. Field `flow` berisi langkah alur singkat yang tampil di kartu proyek. |
| CV | taruh `public/cv.pdf`, isi `cv: '/cv.pdf'` di `site.js` → tombol "Unduh CV" muncul |
| Animasi | Selalu jalan walau OS menyetel "kurangi animasi". Untuk mematikan: `localStorage.setItem('reduce-motion','1')` |
| Warna tema | `:root` (gelap: maroon-cream) & `:root[data-theme='light']` (terang: biru Ocean Blue Serenity + kuning bunga matahari) di `src/styles/global.css` |

## 1. Jalankan di komputer

```bash
npm install
npm run dev          # buka http://localhost:5173
```

Tanpa mengisi `.env` pun web sudah jalan di **Mode Lokal**.

## 2. Isi yang sudah termasuk

| Bagian | Lokasi |
|---|---|
| 15 proyek: AspriPay, MyAspri Mitra, Toko Alkes, ILG Driver, MyAspri Customer, Siaga Bencana, Bogeng Coffee Shop (PFL), Bogeng Coffee CRM, EcoPack AI, Coffee Shop Insights (+ .pbix), Rencana Proyek Coffee Shop, FreshWrap, EyeOn, Lapak UMKM, Toko Buku Putri Jaya. Tim & dosen: field `team` dan `mentor` di seed.json | `public/cases/<nama>/index.html` |
| Agenda & kegiatan (halaman `/kegiatan`, menu "Kegiatan"): PKM, turnamen, sertifikat, demo, magang, organisasi, kepanitiaan | `src/data/site.js` → `activities` |
| Album (dipisah per konteks): PKM, e-sport, demo Siaga Bencana, presentasi EyeOn, lab EcoPack AI, sertifikat | `src/data/seed.json` (albums/photos) + `public/media/album/` |
| Font bersama untuk case study baru | `public/cases/_shared/` |
| Profil, kontak (email, WA, LinkedIn, IG), teks bio | `src/data/site.js` |
| Thumbnail proyek & foto profil | `public/media/` |

## 3. Fitur

**Animasi teks:** typewriter dengan kursor berkedip (hero, terminal, deskripsi album) ·
huruf naik dari balik masker (judul) · teks *scramble/decode* saat muncul & di-hover (nav, daftar proyek, kontak) ·
ketebalan huruf mengikuti kursor (variable font, "Ayo ngobrol") · kata peran berganti seperti papan slot ·
paragraf yang menyala per kata saat scroll · marquee outline yang arahnya ikut arah scroll.

**SFX ketikan:** default memakai bunyi tuts asli dari video referensi #2. Ada juga 3 preset sintesis
(Thock, Clicky, Typewriter) di tombol ▾ sebelah ikon suara. Bunyi ikut saat teks mengetik sendiri, saat pengunjung mengetik
di mana saja (tutsnya muncul di pojok kiri bawah), dan saat mengisi form.
**Mau persis seperti video referensi?** Lihat `public/sfx/README.txt`. Taruh potongan bunyi tuts
dari audio aslinya, isi `sfx.samples` di `src/data/site.js`.

**Fitur ala reels:** preloader 000→100 langsung masuk (suara aktif otomatis, `M` mute, `F` layar penuh) ·
kursor kustom dengan label ("Buka", "Lihat") · tombol magnetik · smooth scroll (Lenis) ·
preview gambar mengikuti kursor di daftar karya · kartu proyek miring 3D + kilau ·
transisi halaman (tirai) · progress bar scroll · grain film · jam WIB live ·
tema gelap/terang (`T`) · suara on/off (`M`) · menu mobile layar penuh · lightbox album (keyboard & swipe).

**Proyek** (`/proyek`): filter tag + pencarian. Klik → dibuka di penampil (`/proyek/<slug>`) dengan
mode Desktop / Tablet / Mobile, muat ulang, layar penuh, buka di tab baru, dan pindah ke proyek sebelum/berikutnya.

**Album** (`/album`): kartu bertumpuk, isi album bergaya masonry, tiap foto punya caption + tanggal.

**Admin** (`/admin`): tambah/edit/hapus proyek, album, foto (multi-upload, drag & drop, otomatis dikompres ke WebP),
baca pesan kontak, dan **ekspor cadangan ZIP**.

## 3b. Dari video referensi (folder Refrensi)

| Video | Diterapkan sebagai | File |
|---|---|---|
| #1 "Want this?" (expression After Effects) | Huruf memantul per karakter dengan rumus yang sama persis: `amp 70, freq 2.5, decay 6, delay 0.06`, `bounce = e^(-decay·t)·cos(freq·2π·t)`. Dipakai di nama hero, judul halaman & section | `src/components/BounceText.jsx` |
| #2 Search bar mengetik + SFX | Bar pencarian ala browser yang mengetik sendiri, chip ikon (Figma/React/…) menyelip di kalimat, pill "Searching…", lalu kartu proyek muncul melenting. **Bunyi tutsnya dipotong langsung dari audio video ini** (`public/sfx/key-1…9.wav`, `enter.wav`) | `src/components/SearchShowcase.jsx`, `src/lib/sound.js` |
| #3 Samana Studios (manga hitam-merah) | Transisi halaman: tirai garis arsir vertikal hitam/merah dengan panjang acak + whoosh | `src/components/PageWrap.jsx` |
| #4 Kumpulan web award | Panel melengkung 3D yang bisa di-drag (album di beranda) · gambar meledak keluar saat scroll (halaman Album) · stiker/cakram skill yang bisa dilempar (Kontak) | `CurveCarousel.jsx`, `ScatterField.jsx`, `DragStickers.jsx` |
| #5 Tipografi Y2K katakana | Label stiker bertumpuk ルクマヌル・ハキム / bogeng / kode leet yang glitch berkala + rangka grid, crosshair, tanda sudut di hero | `src/components/Y2KLabels.jsx` |

## 4. Tiga cara menambah proyek

1. **File HTML tunggal** → Admin → Proyek → jenis *File HTML* → unggah `.html`.
   Cocok untuk HTML mandiri (gambar di-embed/URL penuh).
2. **Folder (HTML + gambar + font)**, seperti case study yang sudah ada → salin foldernya ke
   `public/cases/nama-proyek/`, lalu tambahkan ke `src/data/seed.json` (atau Admin → jenis *Folder di public/*,
   path `/cases/nama-proyek/index.html`). Ini cara **paling awet** (ikut ter-deploy, tanpa database).
3. **Web lain (Vercel, Netlify, dll)** → Admin → jenis *Link web* → tempel URL.
   Catatan: beberapa situs menolak ditampilkan di bingkai. Tombol ↗ tetap membuka di tab baru.

## 5. Penyimpanan: Supabase gratis + cadangan lokal

Web ini sengaja dibuat **tidak bergantung penuh** pada Supabase:

| Mode | Kapan | Data disimpan di |
|---|---|---|
| **Mode Lokal** | `.env` kosong | `seed.json` + `public/` (ter-deploy). Yang ditambah lewat Admin tersimpan di **browser kamu saja** (IndexedDB). |
| **Supabase** | `.env` diisi | Database + Storage Supabase, **digabung** dengan `seed.json`. |

Pengaman untuk paket gratis Supabase (500 MB DB, 1 GB storage, di-pause setelah 7 hari tidak aktif):
- **Cron harian** `api/keepalive.js` (sudah diatur di `vercel.json`) mengirim ping ke Supabase supaya project tidak di-pause.
- Kalau Supabase mati/di-pause, web **tetap tampil** dari `seed.json` + cache terakhir. Form kontak otomatis beralih ke WhatsApp.
- **Admin → Cadangan → Unduh cadangan ZIP**: semua proyek, album, dan foto (termasuk file di Supabase) dijadikan
  `src/data/seed.json` + `public/media/uploads/`. Ekstrak ke folder proyek, lalu commit & deploy.
  Setelah itu data permanen di Vercel, tanpa database.
- Foto dikompres otomatis (maks 2000px WebP) supaya kuota awet.

> Alur yang disarankan: tambah konten lewat Admin → ekspor ZIP sebulan sekali → commit.

## 6. Setup Supabase (opsional)

1. Buat project di supabase.com (gratis).
2. SQL Editor → tempel isi `supabase/schema.sql` → **Run** (membuat tabel, keamanan RLS, dan bucket `media`).
3. Authentication → matikan *Allow new users to sign up* → Users → **Add user** (email + password untukmu).
4. Project Settings → API → salin **Project URL** dan **anon public key**.
5. Salin `.env.example` jadi `.env` lalu isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`.

## 7. Deploy ke Vercel

1. Push folder ini ke GitHub → vercel.com → **Add New Project** → pilih repo (framework otomatis: Vite).
2. Settings → Environment Variables → isi variabel dari `.env` (kalau pakai Supabase) dan ganti `VITE_ADMIN_PIN`.
3. Deploy. `vercel.json` sudah mengatur routing SPA, cache media, dan cron keepalive.

## 8. Mengubah konten cepat

- Nama, bio, peran, kontak, teks marquee → `src/data/site.js`
- Proyek & album bawaan → `src/data/seed.json`
- Warna & font → bagian `:root` di `src/styles/global.css`

## Isi beranda (urut)

Loading aset → tombol **Mulai** (klik ini yang menyalakan audio) → intro ±10 detik penuh SFX (setiap web dibuka/di-refresh; lewati dengan Enter, atau buka `/?nointro`) → Hero (nama gelembung, foto polaroid 3D, tombol **Hubungi aku**) →
pita teks bersilang → 01 Tentang + angka → 02 Layanan (daftar editorial) → 03 Pengalaman (linimasa) → 05 Karya (search bar + folder kaca) →
04 Pengalaman magang (ID card bertali, bisa ditarik/diayun/dibalik) → Arsip Visual (gambar terbang ke arah kamera)  → 07 Album (folder kaca) → 08 Kontak → footer CTA.

## Tema: dua konsep

- **Gelap = profesional** (default saat pertama buka): editorial & kalem. Garis kontur tipis yang menyingkir dari kursor, sorotan lampu, grid kolom; layanan berupa grid rapi; toolkit monokrom; potret berbingkai bersih.
- **Terang = taman bermain**: colorful & chill. Langit, awan, bunga matahari, lebah, kartu kipas berwarna, tombol membal.


- **Gelap**: maroon + cream (default), debu cahaya mengambang. **Terang**: langit biru (palet Ocean Blue Serenity), awan, bunga matahari bergoyang, dan lebah yang mengikuti kursor; klik = hujan kelopak. Ganti dengan tombol ◐ atau `T`, transisinya cipratan tinta.
- Warna diatur di `:root` dan `:root[data-theme='light']` di `src/styles/global.css`.

## Interaktif tambahan

Latar hidup ber-opacity rendah sesuai tema (lihat di atas) ·
huruf judul melompat saat di-hover · **Tes kriuk di sini** (ketik apa saja → huruf memantul + bunyi tuts, hitung karakter/WPM/kombo).

## Pintasan keyboard

`M` suara on/off · `F` layar penuh · `T` ganti tema · `←` `→` `Esc` di lightbox ·
ketik huruf apa saja untuk mendengar SFX.


## Catatan versi ini
- **Tanpa database.** Supabase, halaman Admin, dan halaman Cerita sudah dihapus. Semua data ada di
  `src/data/seed.json` dan `src/data/site.js`, semua gambar dan halaman studi kasus ada di `public/`,
  jadi semuanya ikut ter-deploy dan bisa dilihat siapa pun setelah di-publish.
- Form kontak membuka WhatsApp atau email pengunjung, jadi tidak butuh server.
- Deploy ke Vercel: import repo, framework Vite, tanpa Environment Variables apa pun.
- Bagian lama di README ini yang menyebut Supabase, `/admin`, atau `/cerita` sudah tidak berlaku.
