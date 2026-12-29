# Sistem komponen Aquila Magna

Gunakan [pedoman kode](CODE_STYLE.md) saat mengubah kontrak. Di desain, satu komponen utama mewakili satu file Astro. Instance adalah pemakaian di halaman. Varian terbatas memakai props bertipe union. Slot membawa isi atau penekanan teks. Token visual berasal dari `src/styles/global.css`.

## Shell halaman

`src/layouts/MainLayout.astro` menerima `title`, `description`, `article` opsional serta `socialImage` dan `showGlobalCta`. Halaman mengisi slot utama dengan landmark `main#konten`. Artikel menyertakan tanggal, penulis, gambar dan `imageAlt`. Hanya path publik di `publication.ts` menerima metadata sosial dan JSON-LD.

| Komponen di `src/components` | Kontrak                                                                                                                                                    |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `navigation/Navbar`          | Satu menu responsif dari `navItems`. Grup menggunakan `details`. Tombol seluler mengendalikan `#mobile-menu` dan mengumumkan statusnya.                    |
| `layout/Footer`              | Mengambil grup menu, tautan pelengkap, logo, Instagram dan CTA dari sumber yang sama. Menjadi tujuan menu cadangan saat JavaScript mati atau gagal dimuat. |
| `layout/FloatingWA`          | Menempatkan `WAButton` berlabel pada sudut halaman.                                                                                                        |
| `sections/CTASection`        | Ajakan konsultasi global yang dapat disembunyikan melalui layout.                                                                                          |

## UI, kartu dan bagian halaman

| Komponen                     | Kontrak                                                                                                                                              |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ui/Container`               | `as`, `maxWidth` dan `class` mengatur wadah dan padding.                                                                                             |
| `ui/Icon`                    | `name` memakai Lucide secara default atau prefiks `mdi:`. Ikon dekoratif disembunyikan dari pembaca layar. Beri nama pada kontrol induk.             |
| `ui/SectionHeader`           | `as` memilih H1 atau H2. Gunakan `label`, `title` atau slot `title`, `align` dan `tone` sesuai kebutuhan.                                            |
| `ui/PageHero`                | `image` bertipe ImageMetadata, `alt`, `titleMain` dan `titleAccent`. Menghasilkan H1. Slot `description` dan slot utama dapat memuat uraian dan CTA. |
| `ui/WAButton`                | Selalu berupa tautan. `text` dan `message` memiliki default. `variant` memilih primary, white atau floating. `size` mengatur tombol berteks.         |
| `ui/FAQItem`                 | `question`, `answer` dan `index`. Gunakan `open` untuk keadaan awal dan `name` jika beberapa disclosure saling menutup.                              |
| `ui/ModalShell`              | `dialog` native dengan backdrop. Pemanggil memasok `aria-labelledby`, judul terkait dan tombol tutup. `boxClass` mengatur kotak.                     |
| `ui/ConsultationDialog`      | Satu instance per halaman Halal atau R&D di dalam `data-consult-details`. Pemicu memasok judul, deskripsi dan tautan WhatsApp.                       |
| `cards/ServiceCard`          | Menerima satu `service`. Halaman memilih dan mengulang koleksi.                                                                                      |
| `sections/FacilityGallery`   | Menampilkan `facilityGalleryItems` yang sama di beranda dan profil perusahaan.                                                                       |
| `sections/ProcessTimeline`   | Menerima `steps` dan tingkat `heading` sesuai posisi di hierarki beranda atau alur maklon.                                                           |
| `sections/PublicationNotice` | Halaman informasi ringkas untuk URL yang belum memiliki konten yang disetujui. Ikuti kebijakan indeks di `publication.ts`.                           |

## Interaksi dan perubahan

- Gunakan `details` untuk FAQ dan pilihan ODM. Gunakan tombol untuk mengubah slide, kategori aktif, atau membuka dialog.
- Fokus keyboard harus terlihat. Escape menutup grup sebelum menu seluler dan mengembalikan fokus ke pemicu. Panel kategori menggunakan ID yang dirujuk oleh `aria-controls`.
- Untuk tampilan unik, pertahankan markup di halaman. Tambahkan komponen atau variant saat ada konsumen yang jelas. Uji perubahan melalui [prosedur validasi](README.md#validasi).
