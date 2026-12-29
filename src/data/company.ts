import { factoryImages } from "./images";

export const facilityGalleryItems = [
  {
    label: "Laboratorium R&D",
    image: factoryImages.laboratium,
    icon: "lucide:flask-conical",
    layout: "featured",
  },
  {
    label: "Ruang QC",
    image: factoryImages.ruangqc,
    icon: "lucide:microscope",
    layout: "square",
  },
  {
    label: "Lini Produksi",
    image: factoryImages.liniproduksi,
    icon: "lucide:factory",
    layout: "square",
  },
  {
    label: "Area Pengemasan",
    image: factoryImages.areapengemasan,
    icon: "lucide:package",
    layout: "square",
  },
  {
    label: "Ruang Sampling",
    image: factoryImages.ruangsampling,
    icon: "lucide:beaker",
    layout: "square",
  },
  {
    label: "Gudang Bahan Baku",
    image: factoryImages.gudangbahanbaku,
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
    desc: "Setiap produk melalui quality control ketat — tidak ada kompromi terhadap kualitas.",
  },
  {
    title: "Partnership",
    icon: "lucide:handshake",
    desc: "Kesuksesan brand partner adalah kesuksesan kami. Kami tumbuh dan berkembang bersama.",
  },
];

export const ourStory = [
  "Kami hadir untuk membantu para pemilik brand yang ingin membuat produk skincare tanpa harus memiliki pabrik sendiri. Dengan layanan maklon profesional, setiap ide produk dapat diwujudkan dari konsep hingga siap jual.",
  "Berawal dari keprihatinan melihat banyak brand lokal kesulitan menemukan partner produksi yang tepat, kami membangun sistem maklon yang transparan, terpercaya, dan berkualitas.",
  "Dari konsultasi awal hingga produk sampai di tangan customer, kami dampingi setiap langkahnya. Tim R&D, produksi, dan legalitas kami siap mendukung Anda.",
];
