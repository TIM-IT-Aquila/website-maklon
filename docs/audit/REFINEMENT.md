# Audit lanjutan dari d4e7fdb

Arsip pengukuran 29 Desember 2026. Untuk kebijakan rilis terbaru, Docker kini membutuhkan mode eksplisit dan URL draf tidak lagi menampilkan judul. [Hasil pertama](RESULTS.md) tetap menjadi arsip. [Keputusan bisnis](DECISIONS.md) dan [panduan build](../../README.md) berlaku untuk branch ini.

## Bukti sebelum dan sesudah

| Pemeriksaan                                | d4e7fdb                                                                | Tahap kedua                                                                                          |
| ------------------------------------------ | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Registry                                   | 492 referensi mirror. Endpoint audit mirror memberi HTTP 404           | Registry resmi dalam `.npmrc`, nol rujukan mirror pada lockfile                                      |
| `bun audit --prod` pada npm resmi          | 100 advisory, 3 critical, 53 high, 38 moderate, 6 low                  | 0 dari 300 paket yang diperiksa                                                                      |
| Audit lengkap                              | 112 entri pada keluaran JSON                                           | 0 dari 372 paket yang diperiksa                                                                      |
| Tautan halaman tanpa slash penutup         | 577 di HTML termasuk shell berulang                                    | 0                                                                                                    |
| URL halaman                                | 23                                                                     | Semua tetap ada, ditambah dokumen 404                                                                |
| Sitemap produksi                           | 23                                                                     | 12, sesuai kebijakan editorial                                                                       |
| Open Graph                                 | 15 halaman utama berbagi satu foto 1199 × 799                          | 6 gambar tematik, JPEG 1200 × 630 diverifikasi dari file                                             |
| URL foto lama yang dipindahkan             | 55 tidak tersedia                                                      | 46 kembali tersedia. Lima foto portofolio dan empat dokumen tetap 404                                |
| Total ukuran dist                          | 6.522.169 byte                                                         | 8.550.087 byte                                                                                       |
| Katalog setelah refresh                    | Pilih Makeup dari URL Body Care, kembali ke Body Care                  | Makeup tetap aktif. Kembali dan maju memulihkan kategori                                             |
| Browser mengizinkan JS tetapi berkas gagal | Tombol dan jalur cadangan menu hilang, satu kategori dapat dibaca      | Tautan menu ke footer dan semua kelompok produk tersedia                                             |
| Form                                       | Empat kategori bernama dan pilihan lain, termasuk rentang di bawah MOQ | Delapan kategori dan pilihan lain, batas minimum, draf yang bisa disalin, tautan coba lagi dan email |

Hasil audit bergantung pada database advisory saat dijalankan. Baseline diukur dengan `bun audit --prod --registry=https://registry.npmjs.org`. Angka lengkap dihitung dari entri JSON semua paket. Tidak ada advisory yang disembunyikan.

## Rantai pasok dan deployment

Ketiga temuan critical melibatkan [pemrosesan gambar Astro](https://github.com/advisories/GHSA-26w7-cxv4-gfx2), [server pengembangan Vite](https://github.com/advisories/GHSA-p4f5-76q4-ffq7) dan [ekstraksi tar](https://github.com/advisories/GHSA-23hp-3jrh-7fpw). Lingkungan pengembangan dan CI memproses berkas dan dependensi. Nginx hanya menyajikan hasil statis. Tidak ada endpoint optimasi gambar atau proses Node di runtime. Audit Bun tidak memeriksa paket OS, image atau reverse proxy.

- Astro 7.5.4, Vite 8.4.6 dan Sharp 0.35.6 terkunci. Jalur lama menuju tar hilang. Node minimum 22.23.4. Instalasi frozen dan audit proyek menggunakan registry resmi tanpa mengubah konfigurasi akun.
- Pembaruan langsung masih menyisakan 10 advisory. Memaksa domutils 4 pada Cheerio merusak adapter selector dalam uji sederhana. Cheerio dikeluarkan dari tes. Gunakan HTMLRewriter bawaan Bun, pembacaan metadata Sharp dan DOM Chromium.
- Dua override terarah menetapkan css-select 7.0.0 dan css-what 8.1.0 untuk jalur SVGO termasuk astro-icon. Ini melewati rentang upstream. Saat memperbarui SVGO, coba lepas override, buat lockfile baru dan ulangi audit, build ikon lokal, Lucide dan MDI serta tes browser. Hapus override setelah rantai normal lulus.
- CI menggunakan SHA action dan hak baca. Image dasar Docker menggunakan digest. Perbarui pin secara berkala bersama tag, tinjau rilis upstream dan ulangi validasi. Tag runner dan Chrome sistem dapat berubah.
- Header keamanan berlaku pada HTML, aset, pengalihan dan 404. CSS serta JS berasal dari origin sendiri tanpa izin inline. Cache immutable hanya untuk nama ber-hash di `/_astro/`. Font di-cache tujuh hari, foto kompatibilitas satu jam, HTML perlu revalidasi. Redirect internal mempertahankan parameter. Domain non-www dan TLS perlu diuji di proxy target.

## SEO dan aset

- Semua URL lama tetap dapat dibuka. Delapan artikel rata-rata 42,5 kata pada isi utama. URL draf, daftar blog, portofolio dan CSR memakai halaman informasi singkat, tanpa publikasi isi dan tanpa indeks. Tidak ada anotasi BlogPosting untuk draf. Dalam salinan lokal terpisah, satu slug uji menghasilkan daftar blog, satu BlogPosting, dan 14 URL sitemap. Tidak ada slug aktif di branch.
- Staging merupakan default. Crawler boleh mengambil HTML untuk membaca [instruksi noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing). Tidak ada sitemap di staging. Proteksi akses staging berada di luar situs statis.
- Astro membatasi pembesaran gambar. Meminta dimensi 1200 × 630 pada sumber kecil menghasilkan file yang kadang lebih kecil. Pilih sumber yang cukup dari `socialImages`. Artikel yang fotonya kecil menggunakan gambar sosial cadangan.
- `scripts/legacy-assets.mjs` hanya menulis ulang daftar eksplisit 46 foto lama ke `dist/assets` pada build. Foto dioptimalkan dengan Sharp, lebar maksimal 640 piksel dan format asli. Ini menjaga URL lama untuk pemakaian web. File tidak identik dengan master. Pertambahan ukuran dist terutama berasal dari salinan kompatibilitas yang tidak dimuat halaman utama.
- WOFF2 Latin lokal dan lisensi ada di `public/fonts`. Sumber npm resmi adalah `@fontsource/arsenal@6.0.1`, `@fontsource-variable/karla@6.0.0` dan `@fontsource-variable/josefin-slab@6.0.0`. Pertahankan lisensi saat mengganti font. Google Maps hanya dibuka dari tautan resmi. Tidak ada permintaan font, iframe atau gambar pihak ketiga saat membuka halaman.
- Setelah peningkatan astro-icon, peringatan direktori kosong muncul pada build. Dua ilustrasi SVG lokal di `src/icons` menggantikan simbol gambar hilang untuk Spa dan Makeup. Build akhir memuat ketiga koleksi tanpa peringatan.

## Kunjungan seluler sintetis

[Pengujian](../../tests/mobile.mjs) memakai Chromium 153.0.8010.12, 390 × 844, DPR 2, CPU 4× lebih lambat, latensi 150 ms, unduh 1,6 Mbps dan unggah 0,75 Mbps pada Nginx lokal. Median tiga konteks baru per URL, tanpa scroll hingga network idle. Byte dihitung dari transferSize navigasi dan resource origin lokal. LCP dalam milidetik. Pergeseran tata letak dijumlahkan selama pemuatan awal tanpa input.

| Halaman | Byte lokal awal → akhir | Request lokal | Request eksternal diblokir |           LCP | Pergeseran |
| ------- | ----------------------: | ------------: | -------------------------: | ------------: | ---------: |
| Beranda |       184.232 → 185.970 |        9 → 10 |                      1 → 0 |     872 → 756 |  0 → 0,007 |
| Produk  |       164.340 → 161.558 |       11 → 12 |                      1 → 0 | 1.400 → 1.256 |  0 → 0,040 |
| Kontak  |         34.420 → 84.574 |         5 → 6 |                      2 → 0 |     564 → 548 |      0 → 0 |

Kedua versi memblokir layanan eksternal. Baseline tidak membayar biaya unduh font Google dan iframe Maps. Versi baru memuat sekitar 52 KB font lokal pada kunjungan pertama. Perpindahan teks saat font tiba dan perubahan tampilan katalog perlu dipantau. Ukuran gambar kartu dan kualitas WebP disesuaikan agar transfer tetap terkendali. Variasi tiga sampel dan lingkungan loopback tidak mendukung klaim kenaikan performa lapangan atau kelulusan Core Web Vitals.

## Pemeriksaan dan sisa risiko

- Format, pemeriksaan Astro pada 68 file tanpa error, warning atau hint. Masing-masing mode lulus 26 tes. Build dua image lokal, pemeriksaan konfigurasi Nginx, status healthy dan HTTP staging serta produksi lulus.
- Chromium memeriksa 23 halaman dan 404 pada 375 dan 1366 piksel. Tidak ditemukan pelanggaran otomatis axe-core pada tag WCAG 2.0 dan 2.1 A dan AA. Uji juga mencakup pemuatan modul berulang, keyboard, dialog, tautan kategori lama, navigasi riwayat, kegagalan JS, validasi dan dua simulasi pemblokiran WhatsApp.
- Batas bukti meliputi pengalaman pembaca layar, perangkat fisik, koneksi lapangan, WhatsApp asli, arah pin Maps, lisensi materi perusahaan, pemindaian image, redirect www di proxy dan hasil pengindeksan publik. Periksa pada staging terkontrol sebelum rilis. Tidak ada pesan, perubahan akses repository, penulisan ulang riwayat atau deployment produksi dalam pengujian ini.
