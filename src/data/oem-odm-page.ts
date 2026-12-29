import { skincareProduction } from "./images";
export const oemOdmHero = {
  image: skincareProduction,
  alt: "Produksi skincare OEM dan ODM",
};

export const odmServiceOptions = [
  {
    title: "White Label",
    icon: "lucide:package-check",
    description:
      "Luncurkan brand kosmetik Anda tanpa harus memulai dari nol. Pilih produk yang telah dikembangkan oleh tim R&D kami, kemudian sesuaikan dengan identitas merek dan desain kemasan Anda.",
    highlights: [
      "Produk siap diproduksi",
      "Waktu launching lebih cepat",
      "Formula telah melalui proses pengembangan",
      "Investasi awal lebih efisien",
    ],
  },
  {
    title: "Semi Custom",
    icon: "lucide:sliders-horizontal",
    description:
      "Kembangkan produk White Label dengan penyesuaian tertentu, seperti penambahan bahan aktif atau modifikasi formula sesuai kebutuhan brand. Pilihan ideal bagi brand yang ingin tampil lebih eksklusif tanpa harus mengembangkan formulasi dari awal.",
    highlights: [
      "Formula lebih personal",
      "Diferensiasi produk lebih kuat",
      "Pengembangan lebih efisien dibanding formulasi baru",
      "Didampingi oleh tim R&D",
    ],
  },
  {
    title: "Full Custom",
    icon: "lucide:flask-conical",
    description:
      "Bangun produk yang benar-benar unik mulai dari konsep hingga siap jual. Tim R&D kami akan mengembangkan produk berdasarkan kebutuhan, target pasar, dan identitas brand Anda. Layanan ini cocok bagi brand yang mengutamakan inovasi dan ingin memiliki produk eksklusif dengan nilai kompetitif.",
    highlights: [
      "Produk dikembangkan khusus",
      "Fleksibilitas tinggi dalam pemilihan bahan",
      "Karakter produk sesuai identitas brand",
      "Pendampingan dari ide hingga produksi massal",
    ],
  },
] as const;

export const materialConcepts = [
  {
    title: "Conventional",
    icon: "lucide:beaker",
    description:
      "Produk efektif dengan performa optimal untuk berbagai kebutuhan pasar, dengan fokus pada efektivitas, stabilitas, dan efisiensi produksi.",
  },
  {
    title: "Natural",
    icon: "lucide:leaf",
    description:
      "Produk berbasis bahan alami untuk konsep clean beauty, menggunakan bahan baku pilihan yang lebih lembut dan nyaman digunakan.",
  },
  {
    title: "Organic",
    icon: "lucide:sprout",
    description:
      "Produk premium dengan konsep natural dan organik, untuk brand yang ingin menghadirkan nilai premium dan konsep yang lebih berkelanjutan.",
  },
] as const;

export const oemOdmFaqs = [
  {
    q: "Apa itu jasa maklon kosmetik?",
    a: "Maklon kosmetik adalah layanan produksi kosmetik dengan merek (brand) milik Anda. Kami membantu mulai dari pengembangan produk, produksi, pengurusan legalitas, hingga produk siap dipasarkan.",
  },
  {
    q: "Apa perbedaan White Label, Semi Custom, dan Full Custom?",
    a: "White Label\nMenggunakan produk siap produksi yang dapat dipasarkan dengan merek Anda.\n\nSemi Custom\nMenambahkan beberapa bahan aktif pada produk White Label dengan penyesuaian tertentu agar lebih sesuai dengan kebutuhan brand.\n\nFull Custom\nMengembangkan produk baru secara eksklusif sesuai konsep dan target pasar Anda.",
  },
  {
    q: "Apakah saya bisa membawa formula sendiri?",
    a: "Ya. Kami dapat membantu proses evaluasi, scale-up, dan produksi sesuai standar manufaktur yang berlaku.",
  },
  {
    q: "Apakah tim Anda membantu pengurusan BPOM dan Halal?",
    a: "Ya. Layanan kami termasuk pendaftaran BPOM dan Halal sehingga produk Anda dapat dipasarkan secara legal sesuai ketentuan yang berlaku.",
  },
  {
    q: "Bagaimana cara memulai kerja sama?",
    a: "Prosesnya sangat mudah:\n\n1. Konsultasi kebutuhan produk.\n2. Menentukan konsep (White Label, Semi Custom, atau Full Custom).\n3. Pengembangan (revisi/ACC) dan persetujuan sampel.\n4. Pengurusan legalitas.\n5. Produksi massal.\n6. Produk siap dipasarkan.",
  },
  {
    q: "Apakah saya bisa membawa kemasan sendiri?",
    a: "Ya. Kemasan dapat disesuaikan dengan kebutuhan Anda.",
  },
] as const;

export const manufacturingOptions = [
  {
    label: "OEM",
    title: "Produk sesuai formula Anda.",
    points: [
      "Produksi berdasarkan formula atau konsep yang dimiliki pelanggan.",
      "Cocok untuk brand yang sudah memiliki formula sendiri.",
      "Fleksibilitas tinggi.",
    ],
  },
  {
    label: "ODM",
    title: "Produk siap untuk brand Anda.",
    points: [
      "Menyediakan konsep produk yang siap jual sehingga bisa cepat dipasarkan.",
      "Cocok bagi brand yang ingin memulai dengan lebih cepat menggunakan konsep produk yang tersedia.",
      "Proses lebih efisien dengan opsi modifikasi sesuai kebutuhan.",
    ],
  },
];
