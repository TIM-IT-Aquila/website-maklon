import { siteConfig } from "./site";
import { blogImages } from "./images";

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  image: ImageMetadata;
  imageAlt: string;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "panduan-memulai-brand-skincare",
    title: "Memulai Brand Skincare untuk Pemula",
    excerpt:
      "Mulailah dari riset pasar, konsep merek, dan pilihan produk untuk calon pengguna Anda.",
    content:
      "Memulai brand skincare sendiri kini semakin mudah dengan adanya jasa maklon. Langkah pertama yang perlu dilakukan adalah riset pasar untuk memahami kebutuhan konsumen. Selanjutnya, tentukan konsep brand dan produk unggulan yang ingin dibuat. Dengan bantuan maklon, Anda bisa mewujudkan produk berkualitas tanpa perlu memiliki pabrik sendiri.",
    category: "Panduan Bisnis",
    author: `Tim ${siteConfig.name}`,
    date: "2026-06-20",
    image: blogImages.skincareGuide,
    imageAlt: "Botol, pot, dan tube produk perawatan wajah",
    tags: ["brand skincare", "pemula", "bisnis skincare", "tips"],
  },
  {
    slug: "keunggulan-jasa-maklon",
    title: "Keunggulan Menggunakan Jasa Maklon untuk Brand Skincare",
    excerpt:
      "Bagaimana jasa maklon membantu pemilik merek menyiapkan formula dan mengelola produksi?",
    content:
      "Jasa maklon menjadi solusi populer bagi pelaku bisnis skincare karena berbagai keunggulan. Mulai dari efisiensi biaya produksi, akses ke formulasi profesional, hingga kemudahan perizinan BPOM dan sertifikasi halal. Dengan maklon, brand owner bisa fokus pada pengembangan merek dan pemasaran tanpa repot urusan produksi.",
    category: "Layanan Maklon",
    author: `Tim ${siteConfig.name}`,
    date: "2026-06-15",
    image: blogImages.maklonBenefit,
    imageAlt: "Peneliti menggunakan mikroskop di laboratorium",
    tags: ["jasa maklon", "keunggulan", "skincare", "produksi"],
  },
  {
    slug: "cara-urut-maklon-skincare",
    title: "Cara dan Alur Maklon Skincare dari Awal hingga Akhir",
    excerpt:
      "Pahami alur lengkap proses maklon skincare mulai dari konsultasi, formulasi, sampling, produksi massal, hingga pengiriman.",
    content:
      "Proses maklon skincare dimulai dari konsultasi kebutuhan, dilanjutkan dengan pengembangan formula oleh tim R&D, pembuatan sample, uji stabilitas, produksi massal, quality control, hingga pengemasan dan pengiriman. Setiap tahap dilakukan dengan standar mutu tinggi untuk memastikan produk terbaik.",
    category: "Panduan Bisnis",
    author: `Tim ${siteConfig.name}`,
    date: "2026-06-10",
    image: blogImages.prosesMaklon,
    imageAlt: "Mesin pengisi kemasan pada lini produksi",
    tags: ["alur maklon", "skincare", "proses produksi", "panduan"],
  },
  {
    slug: "pentingnya-sertifikasi-bpom",
    title: "Notifikasi BPOM dan Sertifikasi Halal untuk Produk Skincare",
    excerpt: "Apa yang perlu Anda tanyakan saat mempersiapkan dokumen produk skincare?",
    content:
      "Periksa ketentuan BPOM untuk produk skincare yang akan Anda edarkan. Selain itu, sertifikasi Halal juga semakin penting mengingat mayoritas konsumen Indonesia adalah muslim. Konfirmasikan persyaratan dan dokumen yang berlaku pada instansi terkait.",
    category: "Regulasi",
    author: `Tim ${siteConfig.name}`,
    date: "2026-06-05",
    image: blogImages.sertifikasi,
    imageAlt: "Stempel dan pena di atas dokumen",
    tags: ["BPOM", "sertifikasi halal", "legalitas", "skincare"],
  },
  {
    slug: "tips-memilih-jasa-maklon",
    title: "Tips Memilih Jasa Maklon Skincare yang Tepat untuk Brand Anda",
    excerpt:
      "Tidak semua jasa maklon sama. Berikut tips memilih partner maklon yang sesuai dengan kebutuhan bisnis Anda.",
    content:
      "Memilih jasa maklon yang tepat sangat penting untuk kesuksesan brand Anda. Perhatikan faktor seperti track record, fasilitas produksi, portofolio produk, minimal order, layanan R&D, serta kecepatan respon. Pastikan juga partner maklon Anda memiliki sertifikasi CPKB, BPOM, dan Halal yang lengkap.",
    category: "Tips",
    author: `Tim ${siteConfig.name}`,
    date: "2026-05-28",
    image: blogImages.tipsMaklon,
    imageAlt: "Dua orang membahas dokumen saat konsultasi",
    tags: ["tips", "memilih maklon", "partner bisnis", "skincare"],
  },
  {
    slug: "tren-skincare-2026",
    title: "Tren Skincare 2026 yang Wajib Brand Owner Ketahui",
    excerpt:
      "Ikuti tren skincare terbaru di tahun 2026 agar brand Anda tetap relevan dan kompetitif di pasaran.",
    content:
      "Tahun 2026 membawa tren skincare baru seperti clean beauty, personalisasi produk, penggunaan bahan alami, hingga sustainable packaging. Brand owner perlu mengikuti tren ini untuk menciptakan produk yang sesuai dengan permintaan pasar. Maklon yang terpercaya dapat membantu mewujudkan inovasi produk sesuai tren terkini.",
    category: "Tren",
    author: `Tim ${siteConfig.name}`,
    date: "2026-05-20",
    image: blogImages.trenSkincare,
    imageAlt: "Botol, pot, dan tube produk perawatan wajah",
    tags: ["tren", "skincare 2026", "inovasi", "produk"],
  },
  {
    slug: "modal-memulai-brand-skincare",
    title: "Berapa Modal untuk Memulai Brand Skincare dengan Sistem Maklon?",
    excerpt:
      "Kenali komponen biaya yang perlu diperhitungkan sebelum meminta estimasi modal maklon skincare.",
    content:
      "Banyak yang mengira memulai brand skincare butuh modal besar. Nyatanya, dengan sistem maklon Anda bisa memulai dengan modal yang lebih terjangkau. Biaya utama meliputi formulasi dan sampling, produksi batch pertama, kemasan, perizinan BPOM dan Halal, serta biaya branding dan pemasaran. Mintalah rincian biaya sesuai kebutuhan produk dan jumlah pesanan.",
    category: "Panduan Bisnis",
    author: `Tim ${siteConfig.name}`,
    date: "2026-05-15",
    image: blogImages.modalBisnis,
    imageAlt: "Sampel bahan formulasi di meja laboratorium",
    tags: ["modal", "bisnis skincare", "biaya maklon", "startup"],
  },
  {
    slug: "perbedaan-maklon-dan-brand-own",
    title: "Perbedaan Maklon dan Brand Owner: Mana yang Cocok untuk Anda?",
    excerpt:
      "Pahami perbedaan konsep maklon dan brand owner agar Anda bisa menentukan model bisnis yang tepat.",
    content:
      "Maklon adalah perusahaan yang memproduksi produk atas nama brand lain, sedangkan brand owner adalah pihak yang memiliki merek dan memasarkan produk. Dalam kemitraan ini, brand owner fokus pada branding dan penjualan, sementara maklon menangani produksi. Model ini sangat cocok untuk pengusaha yang ingin fokus pada pengembangan merek tanpa repot urusan manufaktur.",
    category: "Edukasi",
    author: `Tim ${siteConfig.name}`,
    date: "2026-05-08",
    image: blogImages.edukasi,
    imageAlt: "Peralatan gelas di rak laboratorium",
    tags: ["maklon", "brand owner", "model bisnis", "edukasi"],
  },
];
