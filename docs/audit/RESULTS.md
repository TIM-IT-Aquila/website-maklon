# Arsip validasi tahap pertama

Kondisi pada `d4e7fdb`. Lihat [hasil tahap kedua](REFINEMENT.md) untuk keadaan terbaru.

Dibandingkan dengan `1596a46` pada 29 Desember 2026. Lihat [baseline](BASELINE.md), [inventaris lengkap](INVENTORY.md), [keputusan konten](DECISIONS.md) dan [prosedur reproduksi](../../README.md#validasi).

## Perbandingan hasil build

| Ukuran                               |         Awal |   Setelah perubahan |
| ------------------------------------ | -----------: | ------------------: |
| Halaman HTML                         |           23 | 23, semua path sama |
| Halaman dengan jumlah H1 selain satu |            8 |                   0 |
| Gambar tanpa salah satu dimensi      | 145 dari 145 |          0 dari 141 |
| Gambar dengan srcset                 |            0 |                  90 |
| Script inline selain JSON-LD         |           25 |                   0 |
| Tautan WhatsApp di seluruh HTML      |          121 |                 122 |
| Berkas di atas 1.000.000 byte        |           13 |                   0 |
| Ukuran gambar lokal dalam byte       |   28.539.446 |           5.601.462 |
| Ukuran seluruh dist dalam byte       |   29.833.459 |           6.522.169 |
| Jumlah berkas dist                   |          105 |                 234 |

Total berkas di `dist` menyusut 78,14% berdasarkan penjumlahan ukuran file sebelum kompresi HTTP. Angka ini mencakup seluruh halaman, perubahan konten, pemindahan gambar asli dan semua varian, termasuk 181 WebP. Browser memilih varian sesuai layar. Pengukuran tidak mencakup layanan eksternal, jumlah byte per kunjungan, CLS, LCP, peringkat pencarian atau waktu muat pengguna.

Untuk membandingkan dua build, simpan hasil masing-masing di direktori terpisah. Jalankan dari root setiap build pada sistem GNU.

```sh
find dist -type f -printf '%s\n' | awk '{total += $1} END {print NR, total}'
find dist -type f -name index.html -printf '%P\n' | sort
```

## Validasi yang lulus

- Bun 1.5.0 dengan lockfile beku. Prettier memeriksa file Astro. `astro check` memeriksa 68 file dengan 0 error, 0 warning dan 0 hint. Build menghasilkan 23 HTML, robots dan sitemap. Tidak muncul peringatan direktori ikon yang dilaporkan pada temuan 11.
- [Tes Bun](../../tests/site.test.mjs) lulus 26 dari 26. Tes memeriksa 15 halaman dasar dan delapan slug, canonical, sitemap, robots, judul, Open Graph, JSON-LD, aset, link, nama kontrol, label, ID, urutan heading serta encoding WhatsApp. Kandidat nama legal tidak ikut di HTML atau JS.
- `docker compose config --quiet`, build Docker bertahap, `nginx -t` dan pemeriksaan kesehatan container. [Tes HTTP](../../tests/nginx.mjs) mencakup 23 halaman, 23 aset unik dari beranda, sitemap, robots, header, cache, redirect dengan query dan respons 404 termasuk contoh URL pindai lama.
- [Chromium dan axe-core](../../tests/browser.mjs) tidak menemukan pelanggaran otomatis pada 23 halaman di lebar 375 dan 1366 piksel dengan tag WCAG 2.0 dan 2.1 A serta AA. Tidak ada overflow horizontal dokumen. Tes juga memeriksa keyboard, Escape, fokus, breakpoint, slide, FAQ, portofolio, kategori, dialog, validasi form dan satu draf WhatsApp dengan karakter khusus.
- Saat JavaScript dimatikan, tes seluler memeriksa menu cadangan, tautan langsung WhatsApp, form tersembunyi dan akses ke daftar produk. Dialog interaktif, perpindahan slide dan penyusunan draf dari form memerlukan JavaScript.

## Batas bukti

Tes browser berjalan lokal dengan reduced motion dan respons pengganti untuk permintaan eksternal. Tes tidak mengirim pesan, memeriksa kepemilikan akun, mengunduh sumber eksternal asli, atau mengesahkan kesesuaian WCAG secara menyeluruh. Pembaca layar, perangkat fisik, Safari, Firefox, proxy produksi, TLS, layanan peta, font, Instagram, foto CSR, dan pengindeksan mesin pencari belum diuji di lingkungan publik.

Workflow CI hanya memvalidasi perubahan. Sebelum rilis, selesaikan daftar konfirmasi pemilik usaha serta pemeriksaan URL gambar lama, kemudian ikuti [langkah deployment dan pemulihan](../../README.md#deployment-dan-pemulihan).
