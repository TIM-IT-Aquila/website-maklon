// Identitas sementara dan status konfirmasi setiap klaim di docs/audit/DECISIONS.md.
export const siteConfig = {
  name: "Magna",
  legalName: "CV Magna", // Belum dikonfirmasi, jangan terbitkan dalam schema.
  siteUrl: "https://tollmanufacturing.id",
  locale: "id_ID",
  logo: "/assets/Logo-magna.svg",
  defaultOgImage: "/assets/hero-home/skincarelab.jpg",
  description:
    "Konsultasikan maklon skincare dan kosmetik, mulai dari konsep dan formulasi hingga pengemasan dan produksi.",
  whatsappNumber: "6285314903325",
  whatsappDefaultMessage: "Halo, saya ingin konsultasi maklon produk skincare.",
  instagram: "https://www.instagram.com/magna.naturalmanufacturer/",
  address:
    "Jl. Jati Blok Pulo Seger RT 17 RW 007, Plumbon, Kec. Indramayu, Kabupaten Indramayu, Jawa Barat 45215",
  operationalHours: "Senin - Jumat, 08:00 - 16:00",
  factoryOwnership: null, // Menunggu bukti kepemilikan.
} as const;
