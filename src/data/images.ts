import babycare from "../assets/kategori/babycare.png";
import bodycare from "../assets/kategori/bodycare.png";
import haircare from "../assets/kategori/haircare.png";
import desainLegalitas from "../assets/desain legalitas.jpg";
import areaPengemasan from "../assets/hero-home/areapengemasan.jpg";
import factoryProduction from "../assets/hero-home/factoryproduction.jpg";
import gudangBahanBaku from "../assets/hero-home/gudangbahanbaku.jpg";
import lab from "../assets/hero-home/lab.jpg";
import laboratorium from "../assets/hero-home/laboratium.jpg";
import researchLab from "../assets/hero-home/labreserch.jpg";
import legalDocuments from "../assets/hero-home/legaldokument.jpg";
import liniProduksi from "../assets/hero-home/liniproduksi.jpg";
import ruangQC from "../assets/hero-home/ruangqc.jpg";
import ruangSampling from "../assets/hero-home/ruangsampling.jpg";
import skincareProduction from "../assets/hero-home/skincareproduction.jpg";
import skincareCategory from "../assets/kategori/skincare.png";
import konsultasiKonsep from "../assets/konsultasi konsep.jpg";
import resetFormulasi from "../assets/reset formulasi.jpg";
export const factoryImages = {
  laboratory: laboratorium,
  qualityControl: ruangQC,
  productionLineArea: liniProduksi,
  packaging: areaPengemasan,
  sampling: ruangSampling,
  warehouse: gudangBahanBaku,
  labResearch: researchLab,
  productionLine: factoryProduction,
  lab,
};

export const blogImages = {
  skincareGuide: skincareCategory,
  maklonBenefit: factoryProduction,
  prosesMaklon: factoryImages.productionLineArea,
  sertifikasi: desainLegalitas,
  tipsMaklon: konsultasiKonsep,
  trenSkincare: skincareCategory,
  modalBisnis: resetFormulasi,
  edukasi: researchLab,
};

export { factoryProduction, legalDocuments, researchLab, skincareCategory, skincareProduction };

// All social sources can be cropped to 1200 x 630 without enlarging.
export const socialImages = {
  skincare: { image: skincareCategory, alt: "Botol, pot, dan tube produk perawatan wajah" },
  bodycare: { image: bodycare, alt: "Botol pompa, pot krim, dan tube perawatan tubuh" },
  haircare: { image: haircare, alt: "Rangkaian sampo dan perawatan rambut dalam botol dan pot" },
  babycare: { image: babycare, alt: "Botol dan pot produk perawatan bayi dengan tutup putih" },
  formulation: { image: resetFormulasi, alt: "Sampel bahan formulasi di meja laboratorium" },
  packaging: { image: factoryImages.packaging, alt: "Deretan botol di area pengemasan" },
};
export { babycare, bodycare, haircare };
