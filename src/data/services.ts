import { factoryProduction, babycare, bodycare, haircare, skincareCategory } from "./images";
export const servicesHero = { image: factoryProduction, alt: "Area produksi maklon skincare" };
export const services = [
  {
    title: "Maklon Skincare",
    desc: "Produksi berbagai produk perawatan kulit wajah dan tubuh dengan formula terkini.",
    examples: "Facial Wash, Toner, Serum, Moisturizer, Sunscreen",
    image: skincareCategory,
  },
  {
    title: "Maklon Bodycare",
    desc: "Solusi lengkap untuk lini perawatan tubuh dari lotion hingga scrub.",
    examples: "Body Lotion, Body Scrub, Body Wash, Hand Cream",
    image: bodycare,
  },
  {
    title: "Maklon Haircare",
    desc: "Produk perawatan rambut dengan pilihan formula sesuai kebutuhan.",
    examples: "Shampoo, Conditioner, Hair Mask, Hair Serum",
    image: haircare,
  },
  {
    title: "Maklon Baby Care",
    desc: "Pengembangan produk perawatan bayi sesuai kebutuhan merek Anda.",
    examples: "Baby Lotion, Baby Wash, Baby Oil, Baby Cream",
    image: babycare,
  },
];
