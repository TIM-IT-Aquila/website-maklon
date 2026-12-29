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
import portofolio1 from "../assets/portofolio/portofolio1.png";
import portofolio2 from "../assets/portofolio/portofolio2.png";
import portofolio3 from "../assets/portofolio/portofolio3.png";
import portofolio4 from "../assets/portofolio/portofolio4.jpg";
import resetFormulasi from "../assets/reset formulasi.jpg";
export const factoryImages = {
  laboratium: laboratorium,
  ruangqc: ruangQC,
  liniproduksi: liniProduksi,
  areapengemasan: areaPengemasan,
  ruangsampling: ruangSampling,
  gudangbahanbaku: gudangBahanBaku,
  labResearch: researchLab,
  productionLine: factoryProduction,
  lab,
};

export const blogImages = {
  skincareGuide: skincareCategory,
  maklonBenefit: factoryProduction,
  prosesMaklon: factoryImages.liniproduksi,
  sertifikasi: desainLegalitas,
  tipsMaklon: konsultasiKonsep,
  trenSkincare: skincareCategory,
  modalBisnis: resetFormulasi,
  edukasi: researchLab,
};

// --- PORTOFOLIO / BRAND (4:3) ---
export const portfolioImages = {
  skincareBrand: portofolio1,
  bodycareBrand: portofolio2,
  babycareBrand: portofolio3,
  haircareBrand: portofolio4,
};

export { factoryProduction, legalDocuments, researchLab, skincareCategory, skincareProduction };
