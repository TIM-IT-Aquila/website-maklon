import { factoryImages } from "./images";

export const homeHeroSlides = [
  {
    image: factoryImages.laboratory,
    titleMain: "Rancang Formula",
    titleAccent: "untuk Merek Anda",
    description: "Diskusikan bahan aktif, tekstur, dan aroma yang Anda inginkan.",
  },
  {
    image: factoryImages.qualityControl,
    titleMain: "Produksi Skincare",
    titleAccent: "dari Konsep hingga Kemasan",
    description:
      "Tentukan spesifikasi produk dan kemasan, lalu bahas proses pemeriksaan mutu sebelum pengiriman.",
  },
  {
    image: factoryImages.productionLineArea,
    titleMain: "Pengemasan",
    titleAccent: "dan Pengiriman",
    description: "Rencanakan pengemasan dan pengiriman sesuai jumlah pesanan dan lokasi tujuan.",
  },
  {
    image: factoryImages.warehouse,
    titleMain: "Riset & Inovasi",
    titleAccent: "Pilihan Formula Skincare",
    description:
      "Bandingkan formula yang tersedia dengan pilihan pengembangan khusus untuk merek Anda.",
  },
] as const;
