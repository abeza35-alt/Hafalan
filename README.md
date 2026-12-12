# AL-QURAN PLAY

Aplikasi belajar Al-Qur'an dan doa harian untuk anak, dengan tampilan 3D cartoon.
Versi **2.0.0** · Dibuat oleh **AGUNG SURYA PERMADI**

Aplikasi berupa web statis (HTML/CSS/JS). Tidak ada server. Bisa dipasang sebagai aplikasi di HP Android (Chrome: ⋮ → Pasang aplikasi) dan dibuka di komputer.

## Struktur folder

```
alquran-play-redesign/
├── index.html                 # halaman utama (markup + logika aplikasi)
├── assets/
│   ├── css/style.css          # seluruh tema 3D (mobile-first)
│   ├── hero.jpg               # banner Rayyan, Nur, Aisyah di depan masjid
│   └── art/
│       ├── rayyan.png, aisyah.png, nur.png   # potongan karakter dari hero.jpg
│       ├── icons/*.svg        # ikon menu 3D (dock & dashboard)
│       ├── badge-*.svg        # medali bintang
│       ├── hills.svg, cloud.svg, geo.svg     # latar bukit, awan, ornamen
├── manifest.webmanifest       # pengaturan aplikasi (PWA)
├── icon.svg, icon-192.png, icon-512.png, icon-maskable-512.png
├── sw.js                      # service worker (cache kulit aplikasi, v4)
└── index.BACKUP-asli.html     # salinan lama, tidak dipakai
```

## Yang berubah di v2.0.0

- **Tema 3D cartoon**: tombol timbul, kartu clay berbayang, dock navigasi ber-ikon 3D, peta 30 juz berupa pulau 3D, medali dan sertifikat baru.
- **Karakter**: Rayyan, Aisyah, dan Nur diambil dari banner `hero.jpg` yang sudah berupa render 3D.
- **Beranda**: banner 3D, bubble Nur, dan **Menu Utama** 6 kartu: Belajar Al-Qur'an, Membaca & Menghafal, Murojaah, Doa Harian, Permainan, Profil & Progres.
- **Doa Harian** (baru): halaman daftar 9 doa harian dengan teks Arab, latin, dan arti. Tombolnya ada di dock dan di Menu Utama.
- **Nama aplikasi**: AL-QURAN PLAY. Pembuat tercantum di menu Atur.
- **Pilihan avatar** untuk profil baru: Rayyan, Aisyah, Nur. Profil lama yang memakai avatar hewan tetap tampil.
- **PWA diperbaiki**: `sw.js` sebelumnya meminta file manifest dan ikon yang tidak ada di paket, sehingga service worker gagal dipasang. Sekarang semua file tersedia dan terdaftar di cache.

## Fitur terbaru (poin 1–3)

- **Peta 30 juz** bergaya petualangan 3D: banner masjid, 30 medali berwarna, jalur zig-zag, status Mulai / Dipelajari / Selesai.
- **Jalur Juz Amma**: mulai dari Juz 30 dan unduh offline. Unduhan menyimpan audio tiap ayat di cache `aqp-audio-v1`, dan service worker menyajikannya saat offline.
- **Dengar doa**: tombol Dengar Arab dan Dengar arti memakai suara bawaan HP (text-to-speech). Untuk Arab, pasang suara Arab di pengaturan Text-to-Speech.
- **Reaksi karakter**: Nur bersorak saat jawaban benar, Rayyan menyemangati saat salah, Aisyah bertepuk saat juz selesai, dan Nur di halaman bintang. Sertifikat menampilkan Rayyan dan Aisyah.
- **Service worker** naik ke cache `aqp-shell-v5`. Pengguna yang sudah memasang aplikasi akan mendapat versi baru setelah memuat ulang.

Uji unduhan Juz 30 di HP sungguhan setelah upload, karena sandbox pengembangan tidak bisa mengakses API Quran.com.

## Yang dipertahankan

- Seluruh fungsi JavaScript (profil, peta juz, surah, permainan, murojaah, bintang, sertifikat, orang tua, sumber data, admin, akun/cloud, privasi, pengaturan, offline, rekaman setoran, tajwid, tafsir).
- Navigasi dan semua tombol. Data pengguna tetap di perangkat (localStorage + IndexedDB).
- Sumber data: Quran.com API v4 dan Al Quran Cloud, dengan validasi Verified/Needs Review.

## Cara upload ke GitHub dan publikasi

1. Buat repository baru (misalnya `alquran-play`), lalu upload **isi** folder `alquran-play-redesign/` ke root repository.
2. Buka **Settings → Pages → Build and deployment**, pilih *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. Setelah beberapa menit, aplikasi tersedia di `https://<username>.github.io/<nama-repo>/`.

Catatan: service worker, PIN, dan rekaman suara hanya berjalan di HTTPS atau localhost. GitHub Pages sudah memakai HTTPS.

## Catatan sebelum rilis publik

- **Teks doa**: teks Arab dan latin doa di halaman Doa Harian ditulis sebagai materi awal. Periksa ulang oleh ustaz/guru sebelum dipakai anak-anak.
- **Lisensi konten**: teks dan audio Qur'an mengikuti ketentuan Quran.com dan Al Quran Cloud. Untuk produksi, daftar akses ke LPMQ Kemenag dan gunakan audio berlisensi (lihat halaman Sumber di aplikasi).
- **Kebijakan privasi**: halaman Privasi adalah contoh dasar. Tinjau dengan ahli hukum, termasuk UU PDP Indonesia.
- **Ilustrasi**: karakter utama memakai render 3D dari `hero.jpg`. Ikon, medali, dan latar adalah SVG bergaya 3D. Untuk ilustrasi karakter dan lingkungan yang lebih banyak dengan kualitas film animasi, perlu aset render 3D tambahan.

## Pembaruan terbaru (poin 3)

- **Menu segera hadir**: menu Admin dan Akun disembunyikan dari navigasi bawah. Menu Atur tetap menjelaskan bahwa dashboard admin dan sinkronisasi cloud akan hadir nanti.
- **Stiker koleksi**: setiap surah yang selesai memberi satu stiker. Stiker baru memunculkan pop-up animasi di layar.
- **Kemajuan di profil**: bar progres per juz dan grid koleksi stiker (x/114).
- **Unduhan offline per juz**: setiap juz memiliki tombol unduh di halaman Jalur atau halaman juz. Aplikasi memeriksa ruang penyimpanan sebelum mengunduh. Juz 30 tersedia sebagai contoh; pola yang sama dipakai untuk juz lain.
- **Folder pose**: `assets/art/poses/` berisi pose karakter. Lihat `docs/brief-karakter-3d.md` untuk brief render baru.

Catatan pengujian: unduhan audio dari server Quran dan pemutaran offline di HP asli belum diuji dari lingkungan pengembangan. Lakukan uji di perangkat Android sebelum rilis.
