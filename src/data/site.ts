const name = "Aquila Magna";
const legalName = `CV ${name}`;
const moq = 1000;
export const minimumOrder = `${moq.toLocaleString("id-ID")} pcs`;

export const siteConfig = {
  name,
  legalName,
  siteUrl: "https://tollmanufacturing.id",
  locale: "id_ID",
  timeZone: "Asia/Jakarta",
  logo: "/assets/Logo-magna.svg",
  favicon: "/favicon.svg",
  defaultOgImage: "skincare",
  description: `Jasa maklon skincare dan kosmetik ${name} di Indramayu, mulai dari formulasi hingga pengemasan. Minimum pemesanan ${minimumOrder}.`,
  whatsappNumber: "6285314903325",
  whatsappDefaultMessage: "Halo, saya ingin konsultasi maklon produk skincare.",
  instagram: "https://www.instagram.com/magna.naturalmanufacturer/",
  email: "hello@tollmanufacturing.id",
  mapsUrl: "https://maps.app.goo.gl/zrA3J9JCvrfkYQqy5",
  address:
    "Jl. Jati Blok Pulo Seger RT 17 RW 007, Plumbon, Kec. Indramayu, Kabupaten Indramayu, Jawa Barat 45215",
  operationalHours: "Senin–Jumat, 08.00–16.00 WIB",
  factoryOwnership: legalName,
  moq,
} as const;
