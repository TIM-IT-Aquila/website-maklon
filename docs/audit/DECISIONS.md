# Keputusan arsitektur dan konten

## Identitas sementara

Magna menjadi nama tampilan sementara karena konsisten di site.ts, logo, panduan, navbar dan mayoritas judul. URL lama di site.ts dipertahankan agar indeks tetap stabil. Seluruh data identitas berada di src/data/site.ts. Astro membaca siteUrl langsung, sitemap dan robots mengikuti origin yang sama. Nama container otomatis dari Compose agar deployment berbeda tidak berbenturan. Tidak ada kesimpulan bahwa Magna dan Aquila adalah entitas yang sama.

## Wajib dikonfirmasi sebelum rilis

Seluruh baris di bawah berstatus **PENDING**. Git menunjukkan copy lama, bukan bukti legal. Minta penanggung jawab mencatat rujukan bukti yang diizinkan, ruang lingkup, tanggal verifikasi, masa berlaku jika ada dan persetujuan pada perubahan berikutnya. Jangan commit dokumen pribadi atau mengaktifkan kembali klaim dari arsip tanpa verifikasi.

| Pemilik | Sumber awal dan hal yang harus diverifikasi | Keputusan sementara |
| --- | --- | --- |
| Pemilik usaha | site.ts, OEM/ODM. Magna, CV Magna, Aquila Magna, Magna Manufacture, hubungan dengan Aquila, domain tollmanufacturing.id, hak logo dan akun magna.naturalmanufacturer | Gunakan nama tampilan dan domain lama. Simpan kandidat legalName tanpa menerbitkannya dalam schema. |
| Operasional | site.ts dan contact.ts. Nomor WhatsApp, alamat Plumbon termasuk RT/RW, jam kerja dan akhir pekan, kepemilikan pabrik, pin Aquila New Factory | Pertahankan kontak lama sebagai data sementara, gunakan alamat untuk pencarian Maps. Jangan arahkan ke entitas lain atau klaim kepemilikan. |
| Manajemen | company.ts, home.ts, index, research-development.ts. 500+ vs 200+ formula, 200+ partner vs puluhan, 10+ tahun, 50+ ahli vs 15+ R&D, 300+ produk, perbandingan kompetitor | Ganti statistik dan perbandingan tanpa sumber dengan cakupan layanan dan ajakan konsultasi. |
| Penjualan | layanan-page.ts, faqs.ts, oem-odm-page.ts, halal.ts, research-development.ts, process.ts. MOQ 500 dan 1.000 pcs, sampel 2–4 minggu, produksi 2–4 vs 4–8 minggu, formulasi 4–8 minggu, halal 2–4 bulan, revisi dan konsultasi gratis | Arahkan estimasi ke tim, pisahkan rentang minat form dari komitmen produksi. |
| Legal dan mutu | certifications.ts, paten-brand-legal.ts, halal.ts, layanan-page.ts, research-development.ts, services.ts, process.ts dan blog.ts. Pemegang dan masa berlaku dokumen, BPOM/NA, HAKI/DJKI, MUI/BPJPH/SJPH, CPKB, ISO, GMP, 150+ merek, 200+ produk, 100+ sertifikat, jaminan 100%, apoteker, pengujian dan klaim produk bayi | Gunakan topik konsultasi, hindari janji terbit dan kepastian status. Tinjau ulang artikel, standar, hasil tes dan hak publikasi bukti. |
| Marketing | portofolio.ts (Glow Labs, Bumi Natural, Pure Baby, Hair Lust, Segar Alami, Clear Skin Lab), brandPartners.ts, csr.ts, blog.ts, products.ts, company.ts | Tampilkan contoh konsep, bukan testimoni atau bukti kemitraan. Perlu izin merek dan foto, bukti klaim produk, kegiatan CSR, lisensi Unsplash dan foto lokal, atribusi, tanggal dan isi artikel. |

## Struktur target

Pertahankan pages untuk route, layouts untuk shell, components/ui untuk primitive dan pola native, cards dan sections untuk komposisi, data untuk konfigurasi dan konten bertipe, lib untuk fungsi murni, scripts untuk perilaku per root dan styles untuk tema. Pisahkan navigasi dan shell, bagikan satu bootstrap kecil per dokumen statis. Modul khusus halaman dimuat dari halaman terkait. Tidak ada lapisan config, CMS, router client atau subfolder helper kosong. Lihat inventaris awal untuk mengambil ulang data yang dipensiunkan dari Git pada 1596a46.
