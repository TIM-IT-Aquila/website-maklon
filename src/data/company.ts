import { siteConfig } from "./site";
import { factoryImages } from "./images";

export const facilityGalleryItems = [
  {
    label: "Laboratorium R&D",
    image: factoryImages.laboratory,
    icon: "lucide:flask-conical",
    layout: "featured",
  },
  {
    label: "Ruang QC",
    image: factoryImages.qualityControl,
    icon: "lucide:microscope",
    layout: "square",
  },
  {
    label: "Lini Produksi",
    image: factoryImages.productionLineArea,
    icon: "lucide:factory",
    layout: "square",
  },
  {
    label: "Area Pengemasan",
    image: factoryImages.packaging,
    icon: "lucide:package",
    layout: "square",
  },
  {
    label: "Ruang Sampling",
    image: factoryImages.sampling,
    icon: "lucide:beaker",
    layout: "square",
  },
  {
    label: "Gudang Bahan Baku",
    image: factoryImages.warehouse,
    icon: "lucide:warehouse",
    layout: "wide",
  },
] as const;

export const visionMission = {
  vision:
    "Menjadi produsen kosmetik premium dengan berlandaskan prinsip keilmuan dan semangat membantu",
  missions: [
    "Melakukan R&D yang berkelanjutan",
    "Penggunaan bahan baku yang bertanggung jawab",
    "Mendukung penerapan CPKB dalam produksi",
    "Pembagian kesejahteraan yang berkeadilan di antara pemangku kepentingan",
  ],
};

export const coreValues = [
  {
    title: "Innovation",
    icon: "lucide:lightbulb",
    desc: "Terus berinovasi dalam formulasi dan teknologi produksi untuk menghadirkan produk terbaik.",
  },
  {
    title: "Integrity",
    icon: "lucide:shield-check",
    desc: "Menjunjung tinggi kejujuran dan transparansi dalam setiap proses dan komunikasi dengan partner.",
  },
  {
    title: "Quality",
    icon: "lucide:sparkles",
    desc: "Menjaga kualitas melalui pemeriksaan sesuai spesifikasi produk yang disepakati.",
  },
  {
    title: "Partnership",
    icon: "lucide:handshake",
    desc: "Kesuksesan brand partner adalah kesuksesan kami. Kami tumbuh dan berkembang bersama.",
  },
];

export const ourStory = [
  `${siteConfig.name} membantu pemilik merek mengembangkan produk skincare dan kosmetik, mulai dari konsep dan formulasi hingga produksi dan pengemasan.`,
  `Pabrik di Indramayu dimiliki oleh ${siteConfig.factoryOwnership}. Konsultasikan jenis produk, pilihan bahan, dan desain kemasan yang sesuai dengan kebutuhan merek Anda.`,
];
