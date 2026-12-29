# Keputusan konten dan arsitektur Aquila Magna

Catatan ini menggantikan status sementara pada `d4e7fdb`. Lihat [pengukuran tahap kedua](REFINEMENT.md) dan [inventaris awal](INVENTORY.md). Versi lama tetap dapat dibaca dengan `git show d4e7fdb:docs/audit/DECISIONS.md`.

## Dikonfirmasi pemilik pada 29 Desember 2026

- Aquila Magna adalah satu nama merek. Badan usaha pemilik pabrik adalah CV Aquila Magna. Situs membahas pabrik di Indramayu. Kantor PT adalah entitas dan lokasi terpisah. Jangan memasukkan data kantor atau memakai pin Maps hasil tebakan.
- URL kanonis permanen memakai HTTPS tanpa www. Nomor WhatsApp, Instagram, alamat pabrik, jam operasional, zona Asia/Jakarta (WIB), email resmi dan tautan Google Maps sudah dikonfirmasi. Ubah data itu hanya melalui [site.ts](../../src/data/site.ts). Kontak, metadata, profil, footer dan tujuan CTA mengikuti sumber yang sama.
- Minimum pesanan 1.000 pcs. Form menolak angka lebih kecil dan menerima jumlah kosong bila calon mitra masih berdiskusi. Kategori dan model layanan tersedia. Katalog dan formulir menggunakan [productCategories](../../src/data/products.ts), termasuk kelompok Spa & Wellness dan Makeup. Empat kategori unggulan pada halaman layanan hanya pilihan ringkas.
- Warna dan tipografi dipertahankan. Teks nama lengkap menjadi penanda merek di navbar dan footer. Favicon memakai inisial untuk ruang persegi. Logo lama tetap tersedia di URL semula. Konfirmasi aset logo lengkap sebelum menggantinya pada Organization.

## Belum dikonfirmasi

| Pemilik konten          | Keputusan sementara                                                                                                                                                                                                                                                                                                                                                   |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Manajemen dan penjualan | Tahan angka kapasitas, jumlah mitra dan formula, harga, biaya revisi, durasi, jaminan hasil, penghematan dan perbandingan dengan kompetitor. Tawarkan konsultasi sesuai kebutuhan.                                                                                                                                                                                    |
| Legal dan mutu          | BPOM, halal, CPKB, merek dan pengujian tetap berupa topik persiapan. Jangan menampilkan status izin, nomor dokumen, pemegang, masa berlaku atau janji terbit. Bahas pembagian tanggung jawab tanpa menjanjikan tim desain, penyusunan dokumen, pelaksanaan uji atau pendaftaran. Verifikasi persyaratan dengan penanggung jawab sebelum menerbitkan panduan regulasi. |
| Marketing               | Sembunyikan kegiatan CSR, portofolio klien, testimoni, foto bermerek, dan klaim hasil produk. Periksa hak penggunaan, atribusi, persetujuan mitra serta kesesuaian foto dengan fasilitas sebenarnya.                                                                                                                                                                  |
| Editorial               | Delapan isi artikel dan tanggal lama tetap berupa draf. URL lama tetap 200 dengan pemberitahuan netral dan tautan katalog. Judul, isi, ringkasan dan tanggal draf tidak dirender. Slug lama tetap dapat terbaca dari URL dan sumber Git bersifat publik. Jangan menambahkan teks untuk mengejar panjang atau peringkat.                                               |

Empat pindai sertifikat dikeluarkan dari indeks Git pada branch ini. Folder lokal diabaikan Git dan Docker. **Salinan tetap dapat diakses melalui riwayat publik dan branch lain.** Jangan menaruh bukti baru di repository. Pemilik dokumen perlu menilai sensitivitas dan kebutuhan penanganan riwayat secara terpisah. Tidak ada perubahan riwayat atau hak akses.

## Cara menerbitkan kembali

1. Catat persetujuan penanggung jawab, referensi bukti yang boleh dibagikan, tanggal pemeriksaan dan masa berlaku bila relevan. Pertahankan dokumen asli di lokasi terkontrol.
2. Halaman baru memakai `MainLayout`. Hanya path yang disetujui di `publicPaths` memiliki canonical produksi, pratinjau sosial dan JSON-LD. Staging selalu noindex. Draf, CSR, portofolio dan 404 tidak punya metadata promosi. Perbarui daftar independen `approved` di `tests/site.test.mjs` sesuai keputusan editorial.
3. Untuk artikel, sunting [blog.ts](../../src/data/blog.ts) dan masukkan slug yang lolos tinjauan ke `publishedSlugs` di [publication.ts](../../src/data/publication.ts). Periksa penulis, tanggal, isi, izin foto, deskripsi gambar dan URL. Tambahkan path artikel serta indeks blog ke ekspektasi tes saat artikel pertama terbit. Daftar artikel, tautan footer, detail, BlogPosting dan sitemap mengikuti pilihan ini. Tanpa artikel terbit, indeks blog juga ditahan.
4. Untuk portofolio atau CSR, ganti `PublicationNotice` pada route terkait dengan konten yang disetujui. Tambahkan path ke `publicPaths`, pulihkan navigasi di `nav.ts` dan sesuaikan ekspektasi pengujian. Referensi lama tersedia di `git show d4e7fdb:src/pages/portofolio.astro` dan `git show d4e7fdb:src/pages/csr.astro`. Hindari pemulihan massal data dan gambar lama.
5. Jalankan [validasi dua mode](../../README.md#validasi). Periksa hasil HTML, pratinjau sosial, tujuan CTA dan isi sitemap. Rilis tetap terpisah dari CI.

## Batas arsitektur

Situs tetap statis. Konfigurasi dan konten berada di `src/data`. `services.ts` memiliki data layanan sekaligus hero. Modul OEM/ODM dan merek mengikuti nama route. Teks singkat untuk topik konsultasi berada pada pemanggil. `src/lib` menangani pembentukan URL dan encoding. Satu root interaksi menerima satu inisialisasi. Konten utama tersedia sebelum modul siap. Tidak ada router klien, CMS, pelacakan perilaku, pengiriman otomatis, atau pencatatan data pengunjung di server aplikasi.

Tombol WhatsApp membuka draf dan selalu menyediakan salinan manual karena hasil pembukaan tab tidak membuktikan keberhasilan pengiriman. Mengedit form membatalkan draf lama. Tautan WhatsApp membawa isi form ke layanan eksternal saat dibuka. Jangan gunakan data pribadi asli dalam tes.
