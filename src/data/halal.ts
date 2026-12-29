import { legalDocuments } from "./images";
export const halalHero = {
  image: legalDocuments,
  alt: "Ilustrasi peralatan laboratorium kosmetik",
};

export const halalTopics = [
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
    desc: "Dokumen dan pihak yang mengajukan permohonan.",
    detail:
      "Tanyakan dokumen formula dan SJPH yang perlu disiapkan sebelum pengajuan melalui SIHALAL.",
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
    q: "Siapa yang mengajukan permohonan?",
    a: "Sepakati siapa yang menyiapkan berkas, mengajukan permohonan, dan menindaklanjuti hasilnya.",
  },
  {
    q: "Apa saja yang diaudit dalam sertifikasi halal?",
    a: "Tanyakan persyaratan audit bahan, fasilitas, penyimpanan, dan proses produksi kepada lembaga terkait.",
  },
];

export const halalWaMessage =
  "Halo, saya ingin konsultasi produk skincare halal — dari bahan baku, proses produksi, hingga dokumen pengajuan.";
