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
      "Mulai dengan formula yang tersedia, lalu pilih kemasan dan tampilan yang sesuai dengan merek Anda.",
    highlights: [
      "Pilihan formula yang tersedia",
      "Referensi kemasan",
      "Penyesuaian identitas merek",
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
      "Pilihan penyesuaian bahan aktif",
      "Diskusi karakter formula",
    ],
  },
  {
    title: "Full Custom",
    icon: "lucide:flask-conical",
    description:
      "Mulai dari kebutuhan calon pengguna. Tentukan tekstur, aroma, dan pengalaman pemakaian yang Anda inginkan sebagai dasar pengembangan formula.",
    highlights: [
      "Produk dikembangkan khusus",
      "Diskusi pilihan bahan",
      "Karakter produk sesuai identitas brand",
    ],
  },
] as const;

export const materialConcepts = [
  {
    title: "Conventional",
    icon: "lucide:beaker",
    description: "Pilih kombinasi bahan berdasarkan fungsi produk, tekstur, dan target pasar.",
  },
  {
    title: "Natural",
    icon: "lucide:leaf",
    description: "Bahas bahan alami yang ingin Anda tonjolkan dalam formula.",
  },
  {
    title: "Organic",
    icon: "lucide:sprout",
    description:
      "Diskusikan asal bahan dan dokumen pendukung sebelum menentukan klaim organik pada label.",
  },
] as const;

export const oemOdmFaqs = [
  {
    q: "Apa itu jasa maklon kosmetik?",
    a: "Maklon kosmetik adalah jasa pembuatan kosmetik untuk dipasarkan dengan merek Anda.",
  },
  {
    q: "Apa perbedaan White Label, Semi Custom, dan Full Custom?",
    a: "White Label menggunakan formula yang sudah tersedia. Semi Custom berangkat dari formula yang ada dengan penyesuaian tertentu. Full Custom dimulai dari konsep produk Anda.",
  },
  {
    q: "Apakah saya bisa membawa formula sendiri?",
    a: "Untuk OEM, sampaikan karakter formula dan kebutuhan produksi Anda. Diskusikan kelayakannya sebelum menyepakati spesifikasi akhir.",
  },
  {
    q: "Apakah tim Anda membantu pengurusan BPOM dan Halal?",
    a: "Sampaikan dokumen yang sudah tersedia. Tanyakan lingkup layanan dan pembagian tanggung jawab untuk setiap pengajuan.",
  },
  {
    q: "Bagaimana cara memulai kerja sama?",
    a: "Mulai dengan kategori produk, target pengguna, dan perkiraan jumlah pesanan. Tim kami akan membahas pilihan OEM atau ODM bersama Anda.",
  },
  {
    q: "Apakah saya bisa membawa kemasan sendiri?",
    a: "Kirimkan spesifikasi atau contoh kemasan saat konsultasi untuk membahas kesesuaiannya dengan formula dan proses pengisian.",
  },
] as const;

export const manufacturingOptions = [
  {
    label: "OEM",
    title: "Produk sesuai formula Anda.",
    points: [
      "Produksi berdasarkan formula atau konsep yang dimiliki pelanggan.",
      "Cocok untuk brand yang sudah memiliki formula sendiri.",
    ],
  },
  {
    label: "ODM",
    title: "Pengembangan dari konsep yang tersedia.",
    points: [
      "Pilih konsep produk yang sesuai dengan target pasar.",
      "Sesuaikan identitas merek dan desain kemasan.",
      "Diskusikan pilihan modifikasi formula.",
    ],
  },
];
