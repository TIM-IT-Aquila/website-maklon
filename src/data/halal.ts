import { legalDocuments } from "./images";
export const halalHero = {
  image: legalDocuments,
  alt: "Dokumen legalitas dan sertifikasi halal produk skincare",
};

export const halalBadges = ["BPJPH", "SJPH", "SIHALAL"] as const;

export const halalGuarantees = [
  {
    icon: "lucide:leaf",
    title: "Pemeriksaan Bahan Baku",
    desc: "Dokumen pendukung bahan aktif dan bahan penolong.",
    detail:
      "Diskusikan asal bahan aktif, pewangi, dan bahan penolong serta dokumen halal dari pemasok.",
  },
  {
    icon: "lucide:factory",
    title: "Proses Produksi",
    desc: "Konsultasi terkait SJPH dan pencegahan kontaminasi silang.",
    detail:
      "Tanyakan prosedur sanitasi, penyimpanan dan pencegahan kontaminasi silang di fasilitas produksi.",
  },
  {
    icon: "lucide:scroll-text",
    title: "Pengajuan Sertifikasi",
    desc: "Pendampingan pengajuan dokumen sertifikasi halal produk.",
    detail:
      "Tim kami dapat membantu membahas persiapan dokumen formula, SJPH, serta pengajuan melalui SIHALAL.",
  },
] as const;

export const halalFaqs = [
  {
    q: "Apakah produk skincare wajib bersertifikat halal?",
    a: "Konfirmasikan ketentuan yang berlaku untuk kategori produk dan waktu edar Anda kepada BPJPH.",
  },
  {
    q: "Berapa lama proses sertifikasi halal?",
    a: "Waktu proses bergantung pada kesiapan dokumen dan jadwal audit. Tanyakan estimasi terbaru saat konsultasi.",
  },
  {
    q: "Apakah tim Anda mendampingi dari awal hingga sertifikat terbit?",
    a: "Diskusikan lingkup pendampingan, mulai dari penyiapan berkas hingga tindak lanjut pengajuan.",
  },
  {
    q: "Apa saja yang diaudit dalam sertifikasi halal?",
    a: "Audit meliputi bahan baku, proses produksi, peralatan, penyimpanan, transportasi, dan Sistem Jaminan Produk Halal (SJPH) di fasilitas produksi.",
  },
];

export const halalWaMessage =
  "Halo, saya ingin konsultasi produk skincare halal — dari bahan baku, proses produksi, hingga pengurusan sertifikat halal.";
