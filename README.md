# Magna — Website Maklon Skincare

Situs profil perusahaan dengan katalog, informasi layanan dan konsultasi melalui WhatsApp. Astro menghasilkan HTML statis ke `dist/`. Nginx menyajikan hasil build. Formulir hanya menyiapkan draf di WhatsApp, tanpa penyimpanan server.

**Identitas sementara.** Pakai [siteConfig](src/data/site.ts) untuk nama tampilan, URL publik, logo, metadata dan kontak. Sebelum rilis, verifikasi identitas, cakupan layanan, izin foto dan data kontak pada [daftar keputusan bisnis](docs/audit/DECISIONS.md).

## Menjalankan proyek

Gunakan Bun 1.5.0 dan Node.js sesuai `package.json` (minimal 22.12.0, CI dan Docker menggunakan 24.22.3).

```sh
bun install --frozen-lockfile
bun run dev
```

## Validasi

```sh
bun run format:check
bun run check
bun run build
bun run test
```

Prettier mencakup file Astro. Jalankan `bun run format` untuk merapikan kode. Tes Bun memeriksa hasil build terbaru, termasuk URL, metadata, aset, struktur HTML, ID dan pesan WhatsApp. `bun run preview` menyajikan hasil statis tanpa konfigurasi Nginx.

## Halaman publik

| URL                        | Isi                                                         |
| -------------------------- | ----------------------------------------------------------- |
| `/`                        | Beranda                                                     |
| `/company`                 | Profil dan fasilitas                                        |
| `/services`                | Kategori dan layanan maklon                                 |
| `/products`                | Katalog dan filter `?category=`                             |
| `/outsourcing-flow`        | Urutan proses maklon                                        |
| `/oem-odm`                 | Pilihan OEM dan ODM                                         |
| `/research-development`    | Riset dan pengujian                                         |
| `/paten-brand`             | Pendampingan merek dan dokumen                              |
| `/halal`                   | Persiapan sertifikasi halal                                 |
| `/certification`           | Topik konsultasi legalitas                                  |
| `/portofolio`              | Contoh konsep produk                                        |
| `/contact`                 | Kontak, peta dan formulir                                   |
| `/csr`                     | Tanggung jawab sosial dan lingkungan                        |
| `/faq`                     | Pertanyaan umum                                             |
| `/blog` dan `/blog/[slug]` | Daftar dan delapan artikel dari [blog.ts](src/data/blog.ts) |

URL kanonis halaman menggunakan garis miring di akhir. Daftar semua URL awal tersedia di [inventaris](docs/audit/INVENTORY.md). Tes mengunci seluruh slug lama. Sitemap dan `/robots.txt` dibuat saat build.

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

Jalankan dari direktori proyek setelah validasi Bun. Perintah berikut memakai Chrome lokal dan port 8080. Bila Chrome belum tersedia, jalankan `bunx playwright-core install chromium --only-shell` dan hilangkan penetapan `CHROME_BIN` agar Playwright menggunakan instalasinya sendiri.

```sh
docker compose config --quiet
docker build -t website-maklon:local .
docker run --rm -d --name maklon-test -p 127.0.0.1:8080:80 website-maklon:local
docker exec maklon-test nginx -t
node tests/nginx.mjs http://127.0.0.1:8080
CHROME_BIN="$(command -v google-chrome)" node tests/browser.mjs http://127.0.0.1:8080
docker inspect --format '{{.State.Health.Status}}' maklon-test
docker stop maklon-test
```

Tes browser memakai loopback, merespons permintaan eksternal dengan data kosong dan menangkap draf WhatsApp. [GitHub Actions](.github/workflows/validate.yml) menjalankan validasi saat push dan pull request. Workflow tidak melakukan deployment.

## Deployment dan pemulihan

1. Pastikan hostname pada reverse proxy cocok dengan `siteConfig.siteUrl`. Jika berubah, perbarui konfigurasi situs, build ulang lalu validasi canonical, Open Graph, robots, dan sitemap.
2. Simpan referensi image dan commit rilis sebelumnya. Uji image kandidat di lingkungan terpisah menggunakan langkah di atas. Periksa tautan masuk ke foto lama yang kini diproses Astro.
3. Untuk rilis yang telah disetujui, jalankan `docker compose up --build -d`. Compose memberi nama container secara otomatis. Hubungkan reverse proxy ke `web:80` di jaringan Docker yang sama. Compose tidak membuka port host. Terminasi TLS dan kebijakan HSTS dikelola di proxy HTTPS.
4. Periksa status `healthy`, halaman, pengalihan URL dengan query, sitemap, respons 404, header keamanan dan tampilan aset melalui proxy. Uji peta, font, foto CSR dan tujuan CTA sebelum mengirim pesan apa pun.
5. Jika pemeriksaan gagal, alihkan proxy kembali ke image rilis sebelumnya. Pulihkan pasangan HTML dan aset dari build yang sama. Ulangi pemeriksaan melalui proxy.

Baca [audit awal](docs/audit/BASELINE.md), [keputusan migrasi](docs/audit/DECISIONS.md) dan [hasil validasi](docs/audit/RESULTS.md).
