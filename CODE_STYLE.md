# Pedoman implementasi

Lihat [AGENTS.md](AGENTS.md) untuk batasan proyek, [README.md](README.md) untuk peta direktori dan [kontrak komponen](COMPONENT_SYSTEM.md) untuk UI.

## Kepemilikan konten

- Simpan identitas dan kontak di `src/data/site.ts`, menu di `nav.ts` dan gambar bersama di `images.ts`. Data yang hanya dimiliki satu domain berada di modul domain beserta tipenya. Ikuti [alur verifikasi bisnis](docs/audit/DECISIONS.md) sebelum menerbitkan klaim.
- Gunakan URL internal halaman dengan garis miring penutup. Gunakan `createWhatsappLink` dengan nomor tujuan dari konfigurasi dan teks mentah. Helper memeriksa tujuan lalu melakukan encoding satu kali. Jangan menyimpan input pengunjung ke URL halaman, log, atau penyimpanan lokal.
- Susun judul dan deskripsi spesifik di route. `MainLayout` menambahkan merek. Canonical dan metadata sosial hanya muncul untuk path yang disetujui di `publication.ts`. Serialisasi data terstruktur dengan `jsonLd`. Hindari menambahkan URL produksi langsung di template.
- Jaga TypeScript strict. Hapus ekspor tanpa konsumen, hindari data contoh yang tampil sebagai fakta, dan batasi dependensi pada kebutuhan nyata.

## Tampilan

- Gunakan komponen Astro yang ada. Biarkan markup unik di route. Ekstrak bagian berulang yang memiliki struktur dan fungsi stabil. Render koleksi dengan `.map()` dan variasi class dengan `class:list`.
- Sediakan `<main id="konten" tabindex="-1">` dan satu H1. Susun subjudul sesuai hierarki. Pakai kontrol HTML native dengan nama, label, dan fokus yang jelas. Tautan eksternal menggunakan `target="_blank"` serta `rel="noopener noreferrer"`.
- Impor foto lokal dari `src/assets`, gunakan `Image` dari `astro:assets` dengan ukuran responsif. Prioritaskan gambar utama yang langsung terlihat. Muat gambar di bawah lipatan dengan lazy loading. Tetapkan dimensi pada `img` biasa. Gunakan alt deskriptif atau `alt="" aria-hidden="true"` untuk dekorasi.
- Gunakan Tailwind dan DaisyUI. Tema global memakai primary `#659287`, secondary `#835f11`, putih dan `ink` untuk kontras. Arsenal untuk judul, Karla untuk isi, Josefin Slab untuk aksen. Letakkan CSS khusus halaman di route tersebut.

## Interaksi

- Modul Astro berjalan sekali per dokumen statis. `src/scripts/bootstrap.ts` menginisialisasi navigasi dan reveal. Muat perilaku khusus melalui script yang diproses Astro di halaman atau komponen pemilik.
- Cari root `data-*` saat inisialisasi. Berikan root secara eksplisit ke fungsi `init…` di `src/scripts/behaviors`. Batasi selector ke root. Batasi event global untuk kebutuhan seperti klik di luar navigasi atau perubahan breakpoint.
- Utamakan `details`, `summary`, `dialog` dan validasi HTML. Gunakan `textContent` untuk teks dinamis. Hindari handler string, script executable inline, dan pemasangan listener kedua melalui event lifecycle lain.
- Pertahankan akses ke isi utama dan tautan WhatsApp saat JavaScript mati atau bundle gagal dimuat. Pasang penanda inisialisasi pada root setelah listener siap. Gunakan `observeReveal` untuk animasi opsional dan hormati prefers-reduced-motion.

## Validasi

Jalankan `bun run format:check`, `bun run check`, `bun run build`, kemudian `bun run test`. Perbarui tes jika ada kontrak baru. Ulangi build dan tes dengan `SITE_ENV=production` untuk menguji sitemap dan indeks. Untuk perubahan antarmuka atau deployment, jalankan [tes Docker dan Chromium](README.md#uji-image-docker). Periksa juga tampilan, fokus keyboard, dialog dan ukuran layar yang terdampak.
