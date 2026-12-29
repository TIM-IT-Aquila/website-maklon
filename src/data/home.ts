import { factoryImages } from "./images";

export const homeHeroSlides = [
  {
    image: factoryImages.laboratory,
    titleMain: "Laboratorium Modern",
    titleAccent: "untuk Formulasi Presisi",
    description: "Diskusikan bahan aktif, tekstur, dan aroma yang Anda inginkan bersama tim R&D.",
  },
  {
    image: factoryImages.qualityControl,
    titleMain: "Produksi Berkualitas",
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
      "Pilih formula yang tersedia atau kustomisasi sesuai kebutuhan dari konsultasi hingga produk siap jual.",
  },
] as const;
