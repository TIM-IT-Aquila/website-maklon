import { mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import sharp from "sharp";

// Explicit compatibility list. Never publish newly added artwork or private documents by glob.
const paths = [
  "desain legalitas.jpg",
  "hero-home/areapengemasan.jpg",
  "hero-home/factoryproduction.jpg",
  "hero-home/gudangbahanbaku.jpg",
  "hero-home/lab.jpg",
  "hero-home/laboratium.jpg",
  "hero-home/labreserch.jpg",
  "hero-home/legaldokument.jpg",
  "hero-home/liniproduksi.jpg",
  "hero-home/ruangqc.jpg",
  "hero-home/ruangsampling.jpg",
  "hero-home/skincareproduction.jpg",
  "kategori/babycare.png",
  "kategori/bodycare.png",
  "kategori/haircare.png",
  "kategori/skincare.png",
  "konsultasi konsep.jpg",
  "produk/Bath-Collection.jpg",
  "produk/Feminine-Care.jpg",
  "produk/Fragrance-Collection.jpg",
  "produk/Oral-Care-Collection.jpg",
  "produk/Wellness.jpg",
  "produk/body cleanser.jpg",
  "produk/body lation.png",
  "produk/body scrub.jpg",
  "produk/body-care-baby.jpg",
  "produk/body-gel.jpg",
  "produk/body-mask.jpg",
  "produk/bodycare-baby.jpg",
  "produk/cleansing.jpg",
  "produk/cleansingbaby.jpg",
  "produk/deodorant.jpg",
  "produk/face-care-baby.jpg",
  "produk/facial wash.png",
  "produk/hair-care-baby.jpg",
  "produk/hair-solution.jpg",
  "produk/hair-treatment.jpg",
  "produk/moisturizer.png",
  "produk/personal-care.jpg",
  "produk/protection-baby.jpg",
  "produk/serum.png",
  "produk/shampoo.jpg",
  "produk/special-treatment.jpg",
  "produk/sunscreen.png",
  "produk/toner.png",
  "reset formulasi.jpg",
];
for (const path of paths) {
  const output = "dist/assets/" + path;
  await mkdir(dirname(output), { recursive: true });
  await sharp("src/assets/" + path)
    .resize({ width: 640, withoutEnlargement: true })
    .toFormat(path.endsWith(".png") ? "png" : "jpeg", { palette: true, quality: 76 })
    .toFile(output);
}
