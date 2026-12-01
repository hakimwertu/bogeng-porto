SFX KETIKAN — CARA PAKAI SUARA SENDIRI (biar persis sama dengan video referensi)
================================================================================
SUDAH TERPASANG: key-1..9.wav + enter.wav = bunyi tuts asli yang dipotong dari video referensi #2
(preset "Referensi (asli)", default).
Selain itu ada 3 preset sintesis yang bisa dipilih pengunjung lewat tombol suara di navbar:
  - "Thock"      : keyboard mekanik creamy (default)
  - "Clicky"     : switch biru, renyah
  - "Typewriter" : mesin ketik + bunyi "ting" di akhir baris

Mau pakai suara asli dari video TikTok?
  1. Potong 3–6 bunyi tuts tunggal (masing-masing 60–150 ms) dari audionya,
     simpan sebagai MP3/WAV/OGG ke folder ini, mis:
       public/sfx/key-1.mp3, key-2.mp3, key-3.mp3
     (opsional) public/sfx/space.mp3, public/sfx/enter.mp3
  2. Buka src/data/site.js → bagian `sfx.samples`, isi daftar file tadi.
  3. Preset "Sampel" otomatis muncul & jadi default. Setiap ketukan dipilih acak
     + pitch sedikit diacak supaya terdengar natural.
