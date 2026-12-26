// ─────────────────────────────────────────────────────────────
//  SEMUA ISI WEB ADA DI SINI. Ubah teksnya, web otomatis ikut berubah.
//  Bagian bertanda ✎ masih contoh/kerangka. 
// ─────────────────────────────────────────────────────────────
export const site = {
  name: 'Lukmanul Hakim',
  nickname: 'Bogeng',
  handle: 'hakimwertu',
  photo: '/media/profile-2026.jpg',
  roles: ['UI/UX Designer', 'Frontend Developer', 'Desainer Ikon 3D'],
  katakana: 'ルクマヌル・ハキム',
  nicknameKana: 'ボゲン',
  location: 'Pekanbaru, Riau',
  intro: 'halo, saya Bogeng.',
  headline: 'Membuat informasi enak dilihat, bukan cuma dibaca.',
  bio:
    'Setiap desain punya cerita. Saya menghidupkannya lewat gaya sinematik, tipografi, dan animasi di web dan aplikasi, supaya asyik dijelajahi dan tidak boring :)',
  availability: 'Terbuka untuk proyek & kolaborasi',
  timezone: 'Asia/Jakarta',
  cv: '', // ✎ taruh file CV di public/cv.pdf lalu isi '/cv.pdf' → tombol "Unduh CV" muncul otomatis
  contacts: {
    email: 'hakimwertu@gmail.com',
    whatsapp: '6289515742694', // format internasional untuk wa.me
    whatsappDisplay: '0895-1574-2694',
    linkedin: 'https://www.linkedin.com/in/hakimwertu',
    instagram: 'https://www.instagram.com/hakimwertu',
  },

  // pita teks bersilang di bawah hero
  ribbons: [
    ['UI/UX Design', 'Frontend', 'Ikon 3D', 'Android (Kotlin)', 'React', 'Design System'],
    ['Redesain Aplikasi', 'Web Profil', 'Prototipe', 'Aplikasi Kasir', 'Power BI', 'Deep Learning', 'Firebase & Supabase'],
  ],

  // angka ringkas (diambil dari isi case study)
  // angka ringkas, dihitung dari SEMUA proyek (bukan satu proyek saja)
  stats: [
    { value: 17, suffix: '', label: 'proyek, dari tugas semester 2 sampai proyek nyata waktu magang' },
    { value: 2106, suffix: '', label: 'layar aplikasi yang saya rancang (AspriPay, MyAspri, ILG Driver, Toko Alkes, Sekolah MyAspri)' },
    { value: 446, suffix: '', label: 'ikon 3D custom untuk lima produk' },
    { value: 7, suffix: '', label: 'proyek nyata dari magang, untuk masyarakat dan staf perusahaan' },
  ],

  // "Apa yang bisa saya bantu?" → tiap layanan digantung di rak seperti pakaian (klik untuk detail)
  //   kind: tee | knit | hoodie | shirt | jacket | coat ; color = warna tema terang, dark = warna tema gelap
  services: [
    { t: 'Desain UI/UX Aplikasi', d: 'Punya ide aplikasi tapi bingung bentuknya? Kita susun alurnya bersama, lalu saya rapikan sampai layar final terang & gelap yang siap dikerjakan developer.', kind: 'shirt', color: '#48CAE4', dark: '#c9b38f', tag: '01', details: ['User flow', 'Wireframe', 'Layar final', 'Mode terang & gelap'] },
    { t: 'Redesain Total', d: 'Aplikasimu sudah jalan tapi tampilannya terasa ketinggalan zaman? Saya ganti wajahnya dengan alur yang tetap, jadi penggunamu tidak perlu belajar ulang.', kind: 'hoodie', color: '#e2563b', dark: '#7a2a36', tag: '02', details: ['Audit tampilan lama', 'Alur tetap sama', 'Komponen baru'] },
    { t: 'Ikon 3D Custom', d: 'Ikon biasa gampang dilupakan. Ikon 3D dengan satu gaya yang konsisten membuat produkmu punya karakter sendiri.', kind: 'tee', color: '#FFC300', dark: '#e8c48f', tag: '03', details: ['Dirancang khusus', 'Gaya konsisten', 'Siap pakai di aplikasi'] },
    { t: 'Web Profil & Landing Page', d: 'Web yang membuat orang betah scroll: ada animasi dan suaranya, tapi tetap ringan dan mudah diperbarui.', kind: 'jacket', color: '#0077B6', dark: '#2f3b52', tag: '04', details: ['React + Vite', 'Animasi & suara', 'Deploy ke Vercel'] },
    { t: 'Design System', d: 'Warna, huruf, dan komponen yang rapi, supaya tim tidak membuat ulang tombol yang sama terus-menerus.', kind: 'knit', color: '#90E0EF', dark: '#5b4a3f', tag: '05', details: ['Token warna & tipografi', 'Komponen', 'Dokumentasi'] },
    { t: 'Prototipe Interaktif', d: 'Sebelum keluar biaya untuk ngoding, uji dulu idenya lewat prototipe yang bisa diklik seperti aplikasi sungguhan.', kind: 'coat', color: '#023E8A', dark: '#3d1f27', tag: '06', details: ['Bisa diklik', 'Uji ide lebih cepat', 'Animasi transisi'] },
  ],

  // pengalaman / perjalanan kerja (dari proyek yang ada)
  // perjalanan: urut dari semester paling awal, terakhir magang (proyek nyata)
  experience: [
    { when: 'Semester 2', title: 'SMART-PJ · Toko Buku Putri Jaya', role: 'Projek gabungan MPB, RPL & BDD · CodeIgniter 4 · Kelompok 1', d: 'Proyek pertama saya dengan framework. Dimulai dari wawancara ke toko buku depan kampus, use case sampai ERD, lalu saya mengerjakan dashboard owner: rekap harian, akumulasi bulanan, dan logout.' },
    { when: 'Semester 3', title: 'UMKM Hub · Bina Desa', role: 'Halaman guest · Laravel · bersama Naufal Ferdiansyah', d: 'Banyak warga desa punya produk bagus tapi belum punya etalase online. Kami membuat marketplace kecil: daftar toko, katalog produk, sampai ulasan pembeli. Bagian saya halaman guest.' },
    { when: 'Semester 3', title: 'EyeOn', role: 'UI/UX · Kelompok 11', d: 'Prototipe aplikasi untuk melaporkan jalan rusak: cukup foto, tandai lokasi, kirim. Hasil uji kegunaannya SUS 83,75 (Excellent).' },
    { when: 'Semester 4', title: 'Siaga Bencana', role: 'Android developer · Kelompok 6', d: 'Kabar banjir di Pekanbaru sering hanya lewat grup chat dan terlambat. Aplikasi Android ini membuat warga bisa melapor dengan foto dan titik GPS. Bagian saya: peta, prosedur, kontak darurat, profil, dan Firebase.' },
    { when: 'Semester 4', title: 'Bogeng Coffee Shop', role: 'Frontend · proyek mandiri PFL', d: 'Aplikasi kasir kafe yang saya kerjakan sendiri dari nol sampai live di Vercel: pilih menu, cetak struk, kelola pesanan.' },
    { when: 'Semester 4', title: 'Bogeng Coffee CRM', role: 'CRM · individu', d: 'Aplikasi kasirnya saya kembangkan lagi: pelanggan setia naik level sendiri dari Reguler ke Loyal sampai VIP.' },
    { when: 'Semester 4', title: 'Coffee Shop Insights', role: 'Visualisasi data · individu', d: 'Data kafe yang berantakan saya rapikan menjadi satu dashboard Power BI, sehingga terlihat menu yang laris dan kapan kafe sepi.' },
    { when: 'Semester 4', title: 'Rencana Proyek Coffee Shop', role: 'Project manager · Kelompok 5', d: 'Sebelum dibangun, direncanakan dulu: jadwal 18 minggu, risiko, sampai hitungan untung-ruginya. Saya menjadi project manager-nya.' },
    { when: 'Semester 4', title: 'EcoPack AI', role: 'Data mining · Kelompok 3', d: 'Bisakah mesin membedakan botol, kaca, kaleng, dan karton hanya dari foto? Model kami tepat 80%. Saya memegang model dan dashboard-nya.' },
    { when: 'Semester 4', title: 'FreshWrap', role: 'Kewirausahaan · Kelompok 4', d: 'Ide bisnis paket bahan masak siap pakai untuk orang sibuk. Kami bertanya langsung ke calon pembeli dulu, baru menghitung modal dan kapan balik modal.' },
    { when: 'Magang · Agu – Des 2026', title: 'PT Indonesia Lestari Group', role: 'UI/UX designer · frontend web AspriPay', d: 'Magang empat bulan, dengan penugasan sementara satu bulan di PT Teknologi Asianta Group, perusahaan dalam grup yang sama. Di sini saya pertama kali mengerjakan proyek nyata: merancang alur dan desain aplikasi yang dipakai masyarakat dan staf perusahaan, serta membangun frontend web AspriPay. Pembimbing: Reynaldi Aznan (Kepala IT), manager: Budi Nuari Perdana, S.E.' },
    { when: 'Magang', title: 'AspriPay', role: 'UI/UX designer · frontend web', d: 'Dompet digital untuk bayar dan isi ulang. Saya merancang ulang seluruh tampilan aplikasinya, membuat 128 ikon 3D, membangun frontend web AspriPay, dan merancang tema Tahun Baru beranimasi.' },
    { when: 'Magang', title: 'MyAspri Customer', role: 'UI/UX designer · proyek nyata', d: 'Aplikasi untuk memesan jasa rumah tangga, dari cuci setrika sampai bodyguard. Saya merancang alur dan 502 layarnya, ditambah tema Natal dan Tahun Baru.' },
    { when: 'Magang', title: 'MyAspri Mitra', role: 'UI/UX designer · proyek nyata', d: 'Aplikasi kerja untuk mitra MyAspri: terima pesanan, kerjakan, sampai penghasilan cair. Saya merancang 524 layar terang & gelap, 94 ikon 3D, dan tema Tahun Baru beranimasi.' },
    { when: 'Magang', title: 'ILG Driver', role: 'UI/UX designer · proyek nyata', d: 'Aplikasi kerja harian driver penjemput limbah B3. Tampilannya saya rombak total dengan alur yang tetap, supaya driver tidak perlu belajar ulang.' },
    { when: 'Magang', title: 'Toko Alkes', role: 'UI/UX designer · proyek nyata', d: 'Toko alat kesehatan dengan tiga pintu: aplikasi, web e-commerce, dan back-office staf. Saya merancang alur baru dan desain semuanya, 567 layar dan kondisi, plus 118 ikon 3D.' },
    { when: 'Magang', title: 'Sistem Sekolah MyAspri', role: 'UI/UX designer · proyek nyata', d: 'Sistem sekolah digital SMK MyAspri dari PRD sampai prototipe: web sekolah, App Wali Murid, App Guru, Panel Administrasi, Panel Kesiswaan, Dashboard Kepala Sekolah, dan App Kios Absensi. Saya merancang 301 layar, 63 ikon & objek 3D, dan prototipe HTML-nya.' },
  ],

  // ID card magang (section lanyard di beranda)
  internship: {
    company: 'PT Indonesia Lestari Group',
    role: 'UI/UX Designer',
    card: '/media/idcard-asianta.webp',
    strap: 'PT TEKNOLOGI ASIANTA GROUP',
    text: 'Magang saya 4 bulan, 24 Agustus sampai 24 Desember 2026, di PT Indonesia Lestari Group. Pada 24 Oktober sampai 24 November saya ditugaskan sementara ke PT Teknologi Asianta Group, perusahaan dalam grup yang sama, lalu kembali ke ILG. Untuk pertama kalinya yang saya kerjakan bukan tugas kuliah. Peran utama saya UI/UX designer: merancang alur dan desain aplikasi yang dipakai masyarakat untuk bayar dan pesan jasa, serta dipakai staf perusahaan untuk kerja tiap hari, sampai sistem digital untuk sekolah. Untuk web AspriPay, saya juga membangun frontend-nya. Dibimbing Reynaldi Aznan (Kepala IT) dan diarahkan manager Budi Nuari Perdana, S.E.',
    points: ['AspriPay: redesain aplikasi, 128 ikon 3D, dan frontend web', 'MyAspri Mitra & Customer: lebih dari 1.000 layar', 'ILG Driver & Toko Alkes: aplikasi driver, toko online, dan back-office staf', 'Sistem Sekolah MyAspri: 7 produk, 301 layar, dan prototipe HTML', 'Desain grafis: paper bag (sudah dicetak), seragam mitra, flyer, sertifikat, dan kaos, kartu nomor, serta spanduk Touring 3 ILG'],
  },

  // "Toolkit" (tidak ditampilkan lagi di beranda, dipakai di tempat lain bila perlu)
  toolkit: [
    { t: 'Figma', c: '#a259ff' },
    { t: 'React', c: '#00B4D8' },
    { t: 'Blender', c: '#f5792a' },
    { t: 'HTML', c: '#e34c26' },
    { t: 'CSS', c: '#0077B6' },
    { t: 'JS', c: '#f7df1e', ink: '#1b1b1b' },
    { t: 'Vite', c: '#646cff' },
    { t: 'Vercel', c: '#111111' },
    { t: 'Supabase', c: '#3ecf8e', ink: '#0b2a1d' },
    { t: 'Ps', c: '#001e36', ink: '#31a8ff' },
    { t: 'Ai', c: '#330000', ink: '#ff9a00' },
    { t: 'VS Code', c: '#023E8A' },
    { t: 'Kotlin', c: '#7f52ff' },
    { t: 'Android Studio', c: '#3ddc84', ink: '#0b2a1d' },
    { t: 'Firebase', c: '#ffca28', ink: '#1b1b1b' },
    { t: 'Power BI', c: '#f2c811', ink: '#1b1b1b' },
    { t: 'Python', c: '#3776ab' },
    { t: 'Laravel', c: '#ff2d20' },
    { t: 'CI4', c: '#dd4814' },
  ],

  // ── AGENDA & KEGIATAN (halaman /kegiatan, tombol "Kegiatan" di menu) ──
  //   tag dipakai sebagai filter. album = id album di seed.json, project = slug proyek.
  // urut dari yang paling lama sampai magang
  activities: [
    {
      tag: 'Kepanitiaan', when: '2022', title: 'Panitia Public Speaking Contest 434', short: 'Public Speaking',
      role: 'Pondok Modern Al-Kautsar',
      d: 'Terlibat dalam penyelenggaraan kompetisi public speaking resmi tingkat pondok.', album: 'seed-album-pondok', photos: ['/media/album/pondok-pelantikan-1.webp', '/media/album/pondok-pelantikan-2.webp'],
    },
    {
      tag: 'Organisasi', when: '2022 – 2023', title: 'Pengurus Asrama Santri', short: 'Pengurus asrama',
      role: 'Pondok Modern Al-Kautsar',
      d: 'Bertanggung jawab atas pengelolaan dan ketertiban asrama santri sehari-hari.', album: 'seed-album-pondok', photos: ['/media/album/pondok-asrama.webp'],
    },
    {
      tag: 'Kepanitiaan', when: '2023', title: 'Panitia Panggung Gembira Angkatan 636 “Eternity”', short: 'Panggung Gembira',
      role: 'Pondok Modern Al-Kautsar',
      d: 'Ikut menyelenggarakan pentas seni resmi angkatan sebagai bagian dari kegiatan tahunan pondok.', album: 'seed-album-pondok', photos: ['/media/album/pondok-pg-panggung.webp', '/media/album/pondok-pg-kru.webp', '/media/album/pondok-pg-foto.webp'],
    },
    {
      tag: 'Organisasi', when: '2023 – 2024', title: 'Anggota Divisi Kesehatan OPPM', short: 'OPPM',
      role: 'Pondok Modern Al-Kautsar',
      d: 'Bagian dari Organisasi Pelajar Pondok Modern (OPPM) di divisi kesehatan: mengelola layanan kesehatan dan kebutuhan medis santri.', album: 'seed-album-pondok', photos: ['/media/album/pondok-angkatan.webp'],
    },
    {
      tag: 'Kegiatan', when: 'Kuliah', title: 'WSBP: mind map bisnis Kelompok 5', short: 'WSBP',
      role: 'Politeknik Caltex Riau · Kelompok 5',
      d: 'Bersama Kelompok 5 menyusun mind map tentang bisnis dari nol: tiga jalan mendapatkan income (skill, money, time), langkah membangun bisnis, sampai pilihan menjual jasa atau produk. Hasilnya dipresentasikan di depan peserta lain.',
      album: 'seed-album-kegiatan', photos: ['/media/album/wsbp-mindmap.webp'],
    },
    {
      tag: 'Proyek kuliah', when: 'Semester 3', title: 'Presentasi prototipe EyeOn', short: 'EyeOn',
      role: 'Desain Pengalaman Pengguna · Kelompok 11',
      d: 'Hari presentasi prototipe EyeOn di depan dosen dan teman sekelas. Dosen pengampu: Indah Lestari, S.ST., M.T.',
      people: ['Arini Zahira Putri', 'Arya Pangestu', 'Lukmanul Hakim'],
      project: 'eyeon', album: 'seed-album-kampus', photos: ['/media/album/eyeon-presentasi.webp'],
    },
    {
      tag: 'Proyek kuliah', when: 'Semester 3', title: 'Menyelesaikan UMKM Hub Bina Desa', short: 'UMKM Hub',
      role: 'Pemrograman Framework · bersama Naufal Ferdiansyah',
      d: 'Dokumentasi setelah UMKM Hub selesai: sisi guest yang saya kerjakan dan panel admin dari rekan tim berjalan di satu database. Dosen: Muhammad Mahrus Zain, S.S.T., M.T.I. · asisten lab Hidayatul Mukmin.',
      people: ['Lukmanul Hakim · halaman guest', 'Naufal Ferdiansyah · panel admin'],
      project: 'lapak-umkm', album: 'seed-album-kampus', photos: ['/media/album/umkm-dokumentasi.webp'],
    },
    {
      tag: 'PKM', when: '2026', title: 'PKM Enabling Skill: Panti Asuhan Rumah Bahagia Pelita Kasih', short: 'PKM panti asuhan',
      role: 'Anggota tim Askara (Cahaya/Semangat) · 2SI E',
      d: 'Bagaimana mengajari anak-anak menabung tanpa membuat mereka bosan? Kami mengajak mereka melukis celengan sendiri. Program “Melukis Impian, Merajut Masa Depan” ini dibimbing dosen Mufarridun.',
      people: ['Fhara Dilla Rizky', 'Muhammad Exel', 'Nabilla Suharman', 'Habib Syadira Akbar', 'Lukmanul Hakim', 'Gamaliel', 'Nur Afifah', 'Mhd Fauzan', 'Erika Ardella'],
      album: 'seed-album-kegiatan', photos: ['/media/album/pkm-3.webp', '/media/album/pkm-1.webp', '/media/album/pkm-2.webp', '/media/album/pkm-4.webp'],
    },
    {
      tag: 'Turnamen', when: '2026', title: 'Turnamen E-Sport HIMASISTIFO: Runner Up', short: 'E-sport',
      role: 'Tim kelas 2 SI E “SUPERSIE”',
      d: 'Satu kelas turun bersama di turnamen e-sport HIMASISTIFO Politeknik Caltex Riau dan pulang membawa gelar runner up.',
      album: 'seed-album-kegiatan', photos: ['/media/album/esport-sertifikat.webp', '/media/album/esport-poster.webp', '/media/album/esport-tim.webp', '/media/album/esport-kelas.webp'],
    },
    {
      tag: 'Proyek kuliah', when: 'Jul 2026', title: 'Proyek akhir Siaga Bencana', short: 'Siaga Bencana',
      role: 'Semester 4 · bersama Agnes Jesisca',
      d: 'Dua bulan ngoding berdua di Android Studio sampai aplikasinya berjalan di ponsel. Dosen: Shumaya Resty Ramadhani, S.S.T., M.Sc. · AIL/PLP: Irgi Yoga Pangestu, S.Tr.Kom.',
      people: ['Lukmanul Hakim', 'Agnes Jesisca'],
      album: 'seed-album-kampus', project: 'siaga-bencana', photos: ['/media/album/siaga-coding.webp', '/media/album/siaga-3.webp', '/media/album/siaga-1.webp', '/media/album/siaga-2.webp'],
    },
    {
      tag: 'Proyek kuliah', when: 'Semester 4', title: 'Proyek Data Mining EcoPack AI', short: 'Data Mining',
      role: 'Penambangan Data · Kelompok 3 · bersama Wahyu Parningotan',
      d: 'Melatih model CNN di lab kampus untuk memilah kemasan minuman dari foto, lalu menyiapkan dashboard untuk mencobanya. Dosen & PLP: Warnia Nengsih, S.Kom., M.Kom. · PLP: Tarisah Rahayu, S.Tr.Kom.',
      people: ['Lukmanul Hakim', 'Wahyu Parningotan'],
      project: 'ecopack-ai', album: 'seed-album-kampus', photos: ['/media/album/datmin-2.webp', '/media/album/datmin-1.webp'],
    },
    {
      tag: 'Sertifikat', when: '11 Jul 2026', title: 'Power BI for Beginners', short: 'Power BI',
      role: 'Simplilearn SkillUp · kode 10456407',
      d: 'Belajar Power BI dari nol lewat kursus online, lalu langsung saya pakai untuk membuat dashboard di proyek Visualisasi Data.',
      album: 'seed-album-sertifikat', project: 'coffee-insights', photos: ['/media/album/sertifikat-powerbi.webp'],
    },
    {
      tag: 'Magang', when: '24 Agu – 24 Des 2026', title: 'Magang di PT Indonesia Lestari Group', short: 'ILG',
      role: 'Tempat magang utama · Sungai Pinang',
      d: 'Magang penuh dari 24 Agustus sampai 24 Desember 2026, dengan satu bulan penugasan ke PT Teknologi Asianta Group di tengahnya. Merancang ILG Driver dan Toko Alkes, membangun frontend web AspriPay, serta membuat desain kaos, kartu nomor, dan spanduk Touring 3.',
      people: ['Reynaldi Aznan · pembimbing, Kepala IT', 'Budi Nuari Perdana, S.E. · manager'],
      project: 'aspripay', album: 'seed-album-magang', photos: ['/media/album/magang-ilg-tim.webp', '/media/album/magang-ilg-meeting.webp'],
    },
    {
      tag: 'Magang', when: '24 Okt – 24 Nov 2026', title: 'Penugasan sementara di PT Teknologi Asianta Group', short: 'TAG',
      role: 'Satu bulan, on-site di Tangerang · pimpinan yang sama',
      d: 'Ditugaskan sementara dari PT Indonesia Lestari Group, lalu kembali ke ILG sampai magang selesai. Proyek milik TAG yang saya kerjakan selama magang: AspriPay, MyAspri Mitra & Customer, Sistem Sekolah MyAspri, landing page OMA, serta poster dan sertifikat.',
      people: ['Reynaldi Aznan · pembimbing, Kepala IT', 'Budi Nuari Perdana, S.E. · manager'],
      project: 'myaspri-mitra', album: 'seed-album-magang', photos: ['/media/album/magang-potret.webp', '/media/album/magang-tag-kantor.webp', '/media/idcard-asianta.webp'],
    },
  ],



  // Suara ketikan. Lihat public/sfx/README.txt untuk memakai rekaman sendiri.
  // lagu latar asli. Ganti lagu: taruh MP3 di public/sfx lalu ubah nama filenya di sini.
  // Kalau pakai lagu lain, hapus baris `loop` supaya diputar utuh dari awal sampai akhir.
  music: {
    light: '/sfx/lagu-cerah.mp3',
    dark: '/sfx/lagu-gelap.mp3',
    loop: [0.12, 72], // [mulai, panjang] dalam detik: bagian yang diulang tanpa jeda
    volume: 0.24,
    autoplay: false, // lagu baru menyala saat tombolnya ditekan; true = menyala sendiri setelah intro
  },

  sfx: {
    // 'sample' = bunyi tuts asli yang dipotong dari video referensi (public/sfx/key-*.wav)
    defaultPreset: 'sample', // 'sample' | 'thock' | 'clicky' | 'typewriter'
    volume: 0.7,
    samples: ['/sfx/key-1.wav', '/sfx/key-2.wav', '/sfx/key-3.wav', '/sfx/key-4.wav', '/sfx/key-5.wav', '/sfx/key-6.wav', '/sfx/key-7.wav', '/sfx/key-8.wav', '/sfx/key-9.wav'],
    space: '',
    enter: '/sfx/enter.wav',
  },
};
