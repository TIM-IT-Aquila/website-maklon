import { publishedSlugs } from "./publication";
type NavItem =
  | { label: string; href: string; children?: never; id?: never }
  | {
      id: "company" | "services";
      label: string;
      href?: never;
      children: { label: string; href: string; description: string; icon: string }[];
    };

export const serviceLinks = [
  {
    label: "OEM / ODM",
    href: "/oem-odm/",
    description: "Pilihan formula dan kemasan untuk merek Anda",
    icon: "mdi:factory",
  },
  {
    label: "R&D",
    href: "/research-development/",
    description: "Bahan dan kebutuhan uji formula",
    icon: "mdi:flask",
  },
  {
    label: "Merek & Dokumen",
    href: "/paten-brand/",
    description: "Konsultasi merek dan notifikasi BPOM",
    icon: "mdi:file-certificate",
  },
  {
    label: "Halal",
    href: "/halal/",
    description: "Persiapan sertifikasi halal produk",
    icon: "mdi:check-circle",
  },
];

export const navItems: NavItem[] = [
  { label: "Beranda", href: "/" },
  {
    id: "company",
    label: "Tentang Kami",
    children: [
      {
        label: "Perusahaan",
        href: "/company/",
        description: "Profil & visi misi perusahaan",
        icon: "mdi:office-building",
      },
      {
        label: "Sertifikasi",
        href: "/certification/",
        description: "Sertifikasi & legalitas produk",
        icon: "mdi:check-decagram",
      },
      {
        label: "Alur Maklon",
        href: "/outsourcing-flow/",
        description: "Tahapan proses maklon",
        icon: "mdi:sign-direction",
      },
    ],
  },
  {
    id: "services",
    label: "Layanan",
    children: serviceLinks,
  },
  { label: "Produk", href: "/products/" },
  { label: "Kontak", href: "/contact/" },
];

export const footerLinks = [
  { label: "Layanan", href: "/services/" },
  ...(publishedSlugs.length ? [{ label: "Blog", href: "/blog/" }] : []),
  { label: "FAQ", href: "/faq/" },
];
