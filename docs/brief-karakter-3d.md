# Brief Render Karakter 3D — AL-QURAN PLAY

Tujuan: menambah pose baru untuk karakter Rayyan, Aisyah, dan Nur, dengan gaya yang sama dengan `assets/hero.jpg` (3D Pixar-style, cerah, ramah anak).

## Karakter
- **Rayyan**: anak laki-laki, kopiah hitam, koko putih, membawa Al-Qur'an hijau, tas punggung biru.
- **Aisyah**: anak perempuan, jilbab merah muda, ekspresi ceria.
- **Nur**: bintang emas berwajah ramah (maskot).

## File pose yang dibutuhkan
Simpan dengan nama file persis seperti di bawah, ke folder `assets/art/poses/`. Aplikasi sudah memakai nama ini; file sementara saat ini hanya salinan render dasar.

| Nama file | Pose | Dipakai di |
|---|---|---|
| `nur-cheer.png` | Nur bersorak, bintang berkilau | Umpan balik jawaban benar, halaman Bintang |
| `rayyan-encourage.png` | Rayyan memberi semangat, tangan terangkat | Umpan balik jawaban salah |
| `rayyan-point.png` | Rayyan menunjuk ke arah layar | Juz belum dimulai |
| `aisyah-clap.png` | Aisyah bertepuk tangan | Juz selesai |

Pose tambahan yang direncanakan (belum dipakai kode, tambahkan jika sudah dirender):
- `aisyah-read.png`: Aisyah membaca Al-Qur'an
- `rayyan-read.png`: Rayyan membaca Al-Qur'an
- `nur-think.png`: Nur berpikir (untuk game)

## Spesifikasi teknis
- Format PNG, latar **transparan**
- Ukuran 512 x 512 px (karakter berada di tengah, ruang kosong sekitar 10%)
- Resolusi 2x disarankan (1024 x 1024) jika ingin tajam di layar retina
- Gaya, pencahayaan, dan palet warna mengikuti `assets/hero.jpg`
- Ukuran file per gambar sebaiknya di bawah 150 KB (kompres dengan pngquant/TinyPNG)

## Cara memasang
1. Ganti file di `assets/art/poses/` dengan nama yang sama.
2. Naikkan versi cache di `sw.js` (`aqp-shell-v6` menjadi `aqp-shell-v7`) agar perangkat mengambil file baru.
3. Muat ulang aplikasi dan periksa tampilan di HP.

## Catatan
- Wajah tetap ramah dan tidak menyeramkan; hindari ekspresi marah.
- Jika karakter ditampilkan dengan pakaian, pastikan jilbab dan kopiah tetap sesuai budaya Muslim Indonesia.
