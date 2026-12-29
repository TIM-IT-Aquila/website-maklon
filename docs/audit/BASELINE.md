# Audit sebelum perubahan

Basis `1596a46`, HEAD GitHub dan main lokal sama saat diperiksa. Working tree bersih. [Inventaris](INVENTORY.md) mencatat 57 file source, export, lokasi interaksi, dependensi, seluruh URL halaman, tautan, host dan aset. [Keputusan](DECISIONS.md) memuat daftar konfirmasi bisnis dan pengganti konten.

## Peta aliran

16 template route di pages termasuk getStaticPaths dari blog.ts (8 slug), 23 HTML statis. MainLayout menyusun head, Navbar, FloatingWA, slot, CTASection (kecuali contact dan blog), Footer. UI terdiri dari Container, Icon, SectionHeader, PageHero, FAQItem, ModalShell dan WAButton. ServiceCard milik katalog layanan. Tidak ada TestimonialSection di HEAD. 22 modul data memasok isi, empat lib memasok tipe atau pesan dan satu script bersama mengelola reveal. CSS global memuat Tailwind, DaisyUI dan font. Integrasi sitemap dan astro-icon aktif. Nginx menyajikan dist dari tahap build Bun.

Penelusuran dilakukan atas seluruh source, konfigurasi, 468 entri packages di bun.lock, output hasil frozen install, parser HTML, direktori public, Docker build, nginx -t dan respons HTTP lokal. Link eksternal dicatat sebagai tujuan, tanpa mengirim data ke penyedia. Jumlah pemakaian di inventaris mencakup duplikasi navbar desktop/mobile dan markup tersembunyi.

## Prioritas dan bukti

**P0** Tidak ditemukan kegagalan build atau transaksi aktif yang memerlukan penghentian layanan. Audit ini tidak menentukan validitas izin usaha atau kepemilikan situs.

**P1**

- Temuan 1, 10, 15. site.ts, astro.config.mjs dan robots.txt menyalin domain. OEM/ODM menyebut Aquila Magna dan Magna Manufacture. contact.ts memetakan Aquila New Factory, menyalin jam dan memakai versi pendek alamat. Klaim legal, produksi dan formula saling bertentangan. Nomor WA literal hanya di site.ts.
- Temuan 5 dan 6. Navbar.astro memakai anchor tanpa href dengan role button serta dropdown-hover. Pemicu seluler tidak melaporkan panel/status. Perubahan breakpoint dapat meninggalkan scroll terkunci. Portofolio bergantung pada hover dan klik div. Ketiga dialog tanpa nama programatis. Contact mengacu ke location-tab-office yang tidak ada. Tujuh field punya label, tetapi validasi hanya memeriksa kosong dan form tanpa JS berpotensi memasukkan data pribadi ke query URL.
- Temuan 14. Docker build awal dan nginx -t lolos. Pada GET / dan /assets/Logo-magna.svg ketiga header keamanan tingkat server hilang, sedangkan /robots.txt memilikinya. add_header di location mengganti pewarisan. Cache-Control ganda dan immutable setahun pada URL tanpa hash. /company mengarahkan ke HTTP absolut.

**P2**

- Temuan 2 dan 4. Beranda 691 baris, contact 529, Navbar 327. Script langsung, DOMContentLoaded dan astro:page-load bercampur tanpa ClientRouter. Produk punya guard, Halal dan R&D memasang ulang listener jika event dipicu lagi. Selector document mencari root. Beranda memakai interval, observer sendiri dan selector touch-card tanpa markup. Galeri fasilitas duplikat di company dan index. Beberapa kartu mulai transparan meski JS mati.
- Temuan 3, 12, 13. Tidak ada tes atau workflow. Prettier melewatkan 29 file Astro dan gagal pada nav.ts serta research-development.ts. Astro check mencatat tiga hint (siteConfig di company, waLink dan displayWa di contact), tanpa error atau warning. Build berhasil. Lockfile menyebut nasty-nadir dan rentang lama meski versi resolved cocok.
- Temuan 7. WAButton memiliki onclick berupa string, tetapi tidak ada pengguna asButton. HTML awal memuat 121 tautan WA dan tidak ada button tanpa teks atau label. Satu form konsultasi dan enam form method=dialog. Dropdown desktop dua grup, details seluler dua grup, FAQ dan layanan ODM native. Tidak ada form upload aktif.
- Temuan 8 dan 9. 69 file public termasuk robots, total 28.539.525 byte, 13 PNG di atas 1 MB. Tidak ada import yang memakai transformasi vite-imagetools. Seluruh 145 img tanpa width/height, sebagian memiliki pembungkus berukuran tetap. Risiko CLS, bukan pengukuran CLS. Tidak ada alt kosong, tetapi company menyebut foto lab sebagai logo. Tiga SVG logo identik. Tidak ada referensi internal aktif yang hilang. PDF tidak tersedia dan cabang CTA sudah nonaktif.
- H1 beranda ada empat. Blog, sertifikasi, kontak, FAQ, alur, portofolio, produk tidak memiliki H1. Footer melompat ke H4. Canonical sudah selaras dengan sitemap awal. Halaman artikel masih bertipe website. Metadata halal rusak encoding. Beberapa halaman tidak tertaut dari navigasi.

**P3**

- Temuan 11. Folder src/icons memang tidak ada. Warning tidak muncul pada check, build lokal atau Docker. Lucide dan MDI digunakan. README menyebut folder yang tidak ada.
- Export dan fitur mati mencakup placeholder brandPartners, factoryScopeRooms, processImages, pustaka bahan dan fasilitas R&D, status birokrasi, vault, dokumen dan helper unggah. README belum mencantumkan CSR. CLAUDE.md berupa symlink ke teks instruksi, bukan file valid.

## Urutan kerja dan risiko migrasi

1. Satu sumber identitas dan URL, pertahankan seluruh slug. Uji kesamaan sitemap, canonical, robots dan metadata pada output.
2. Pisahkan interaksi dari halaman, satukan galeri dan data, perbaiki landmark, disclosure, dialog, formulir serta fallback. Uji keyboard, navigasi sentuh, query kategori, teks WA dan halaman tanpa JS.
3. Proses gambar saat build, pertahankan sumber di Git. Periksa ukuran, URL dan kualitas tampilan. URL gambar yang berubah berisiko memutus hotlink.
4. Jalankan format termasuk Astro, typecheck, tes hasil build dan Docker. Uji cache, redirect dan CSP pada HTML, aset dan error karena konfigurasi yang terlalu ketat dapat memblokir interaksi atau tampilan.
5. Perbarui kontrak, catat hasil nyata dan batas verifikasi. Rilis produksi menunggu validasi pemilik konten.
