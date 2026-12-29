# Aquila Magna — Website Maklon Skincare

Situs profil perusahaan dengan katalog, informasi layanan dan konsultasi melalui WhatsApp. Astro menghasilkan HTML statis ke `dist/`. Nginx menyajikan hasil build. Formulir hanya menyiapkan draf di WhatsApp, tanpa penyimpanan server.

Situs ini membahas pabrik CV Aquila Magna di Indramayu. Identitas, kontak, zona waktu, dan minimum pemesanan berasal dari [siteConfig](src/data/site.ts). Lihat [keputusan publikasi](docs/audit/DECISIONS.md) serta [pengukuran dan batas validasi](docs/audit/REFINEMENT.md).

## Menjalankan proyek

Gunakan Bun 1.5.0 dan Node.js sesuai `package.json` (minimal 22.23.4, CI dan Docker menggunakan 24.22.3).

```sh
bun install --frozen-lockfile
bun run dev
```

## Validasi

```sh
bun audit
bun audit --prod
bun run format:check
bun run check
bun run build
bun run test
SITE_ENV=production bun run build
SITE_ENV=production bun run test
```

Registry npm resmi ditetapkan di `.npmrc`. Gunakan lockfile beku di CI dan Docker. Periksa hasil audit kembali saat memperbarui dependensi. Ikuti [catatan kompatibilitas](docs/audit/REFINEMENT.md) sebelum menghapus override.

Build lokal melalui Bun tanpa variabel memakai mode staging. Docker dan Compose mewajibkan pilihan eksplisit. Setiap HTML menyertakan `noindex`, tanpa sitemap. Hanya nilai persis `SITE_ENV=production` saat **build** yang mengaktifkan indeks untuk halaman yang siap. Gunakan mode sama untuk tes. Menjalankan build produksi secara lokal hanya menghasilkan file. Jangan memakai image tersebut di staging publik. Lindungi staging privat di reverse proxy.

Prettier mencakup file Astro. Jalankan `bun run format` untuk merapikan kode. Tes Bun memeriksa hasil build terbaru, termasuk URL, metadata, aset, gambar sosial dan pesan WhatsApp. `bun run preview` menyajikan hasil statis tanpa konfigurasi Nginx.

## Halaman publik

| URL                          | Isi                                                 |
| ---------------------------- | --------------------------------------------------- |
| `/`                          | Beranda                                             |
| `/company/`                  | Profil dan fasilitas                                |
| `/services/`                 | Kategori dan layanan maklon                         |
| `/products/`                 | Katalog dan filter `?category=`                     |
| `/outsourcing-flow/`         | Urutan proses maklon                                |
| `/oem-odm/`                  | Pilihan OEM dan ODM                                 |
| `/research-development/`     | Riset dan pengujian                                 |
| `/paten-brand/`              | Konsultasi merek dan dokumen                        |
| `/halal/`                    | Persiapan sertifikasi halal                         |
| `/certification/`            | Topik konsultasi legalitas                          |
| `/portofolio/`               | Ditahan, arahkan ke katalog                         |
| `/contact/`                  | Alamat pabrik, tautan Maps dan formulir             |
| `/csr/`                      | Ditahan, arahkan ke konsultasi                      |
| `/faq/`                      | Pertanyaan umum                                     |
| `/blog/` dan `/blog/[slug]/` | Daftar dan delapan draf [artikel](src/data/blog.ts) |

URL kanonis halaman menggunakan garis miring di akhir. Daftar semua URL awal tersedia di [inventaris](docs/audit/INVENTORY.md). Tes mengunci seluruh slug lama. Sitemap produksi mengikuti [kebijakan publikasi](src/data/publication.ts). `/robots.txt` tersedia pada kedua mode. Nginx menyajikan halaman kesalahan dengan status 404. Gunakan URL katalog seperti `/products/?category=body-care`. URL lama yang menggunakan judul kategori tetap dibaca.

## Arsitektur

| Direktori                     | Tanggung jawab                                                     |
| ----------------------------- | ------------------------------------------------------------------ |
| `src/pages` dan `src/layouts` | Route, konten unik, komposisi dan metadata global                  |
| `src/components`              | Navigasi, footer, UI, kartu dan bagian halaman berulang            |
| `src/data`                    | Konfigurasi situs, menu, gambar bersama dan data per domain        |
| `src/assets` dan `public`     | Sumber gambar untuk Astro serta file yang harus memiliki URL tetap |
| `src/lib`                     | URL absolut, JSON-LD dan pembuatan pesan WhatsApp                  |
| `src/scripts`                 | Inisialisasi per dokumen dan perilaku per komponen                 |
| `src/styles`                  | Tailwind v4, DaisyUI, tema dan aksesibilitas global                |

Lihat [panduan kode](CODE_STYLE.md), [kontrak komponen](COMPONENT_SYSTEM.md) dan [instruksi agen](AGENTS.md).

## Uji image Docker

Jalankan dari direktori proyek setelah validasi Bun dengan hasil produksi masih di `dist/`. Untuk menguji staging, ganti nilai `production` pada perintah di bawah dengan `staging`. Perintah berikut memakai Chrome lokal dan port 8080. Bila Chrome belum tersedia, jalankan `bunx playwright-core install chromium --only-shell` dan hilangkan penetapan `CHROME_BIN` agar Playwright menggunakan instalasinya sendiri.

```sh
SITE_ENV=production docker compose config --quiet
docker build --build-arg SITE_ENV=production -t website-maklon:local .
docker run --rm -d --name maklon-test -p 127.0.0.1:8080:80 website-maklon:local
docker exec maklon-test nginx -t
node tests/nginx.mjs http://127.0.0.1:8080 production
CHROME_BIN="$(command -v google-chrome)" node tests/browser.mjs http://127.0.0.1:8080
CHROME_BIN="$(command -v google-chrome)" node tests/mobile.mjs http://127.0.0.1:8080
docker inspect --format '{{.State.Health.Status}}' maklon-test
docker stop maklon-test
```

Tes browser memakai loopback, memblokir permintaan eksternal dan menangkap draf WhatsApp. [GitHub Actions](.github/workflows/validate.yml) menjalankan validasi saat push dan pull request. Workflow tidak melakukan deployment. Pengukuran seluler dijalankan manual agar variasi beban runner tidak menentukan kelulusan CI.

## Coolify sebelum merge ke main

Webhook pada `main` dapat langsung memulai rilis. Selesaikan persiapan ini sebelum squash merge.

1. Pada aplikasi Website Maklon, pertahankan Dockerfile, branch `main` dan port internal 80. Di Environment Variables produksi tambahkan `SITE_ENV=production` dengan **Available during build**. Pilih **Build only** bila tersedia. Variabel runtime saja tidak mengubah HTML statis.
2. Pastikan nilainya diteruskan sebagai Docker build argument biasa, bukan hanya sebagai secret mount. Dockerfile sudah mendeklarasikan `ARG SITE_ENV`. Periksa [cakupan variabel](https://github.com/coollabsio/coolify-docs/blob/main/content/docs/applications/configuration/environment-variables.mdx) dan [pengaturan build](https://github.com/coollabsio/coolify-docs/blob/main/content/docs/applications/configuration/advanced.mdx). Jangan memasukkan kredensial ke build args.
3. Untuk aplikasi staging atau preview PR, setel `SITE_ENV=staging` secara terpisah saat build. Pastikan preview tidak mewarisi nilai produksi. Nilai kosong atau salah menggagalkan build. Nilai valid yang tertukar tidak bisa dideteksi dari dalam image. Periksa target dan variabel sebelum memicu webhook.
4. Simpan identitas image sehat terakhir, SHA, konfigurasi dan akses rollback. Pastikan image masih tersedia. Uji kedua mode di CI. Jika memakai pemeriksaan HTTP tambahan, gunakan GET `/` pada port 80 dengan respons 200. Status healthy menguji HTTP, bukan kebijakan indeks.

## Deployment dan pemulihan

1. Pastikan hostname pada reverse proxy cocok dengan `siteConfig.siteUrl`. Alihkan HTTP dan www secara permanen ke HTTPS non-www di proxy dengan path dan query utuh. Jangan mengandalkan canonical untuk mengalihkan permintaan.
2. Simpan referensi image dan commit rilis sebelumnya. Uji image kandidat di lingkungan terpisah menggunakan langkah di atas. Periksa tautan masuk ke foto lama yang kini diproses Astro.
3. Untuk deployment Compose terpisah gunakan `SITE_ENV=staging docker compose up --build -d` untuk staging. Untuk produksi yang telah disetujui gunakan `SITE_ENV=production docker compose up --build -d`. Compose memberi nama container secara otomatis. Hubungkan reverse proxy ke `web:80` di jaringan Docker yang sama. Compose tidak membuka port host. Terminasi TLS dan kebijakan HSTS dikelola di proxy HTTPS.
4. Periksa status `healthy`, halaman, pengalihan URL dengan query, sitemap, respons 404, header keamanan dan tampilan aset melalui proxy. Uji tautan Maps, font, kebijakan indeks dan tujuan CTA sebelum mengirim pesan apa pun.
5. Di produksi, pastikan HTML `/` tidak memuat noindex, canonical mengarah ke HTTPS non-www, robots menunjuk sitemap dan seluruh URL di sitemap sesuai daftar persetujuan (12 saat ini). Staging harus noindex dan kedua XML sitemap merespons 404. Pada kedua mode periksa `/blog/tren-skincare-2026/` untuk pemberitahuan netral dan noindex.
6. Bila build gagal, periksa log dan pastikan image sehat sebelumnya masih melayani trafik. Jika rilis baru bermasalah, pulihkan image sehat melalui rollback Coolify atau alihkan proxy ke image tersebut. Untuk memperbaiki salah mode, ubah argumen lalu build ulang. Restart saja tidak cukup. Pulihkan pasangan HTML dan aset dari build yang sama. Ulangi pemeriksaan melalui proxy.

Baca [audit awal](docs/audit/BASELINE.md), [keputusan migrasi](docs/audit/DECISIONS.md) dan [hasil tahap kedua](docs/audit/REFINEMENT.md).
