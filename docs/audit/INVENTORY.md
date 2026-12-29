# Inventaris awal pada `1596a46`

Lokasi, nomor baris, atribut dan ukuran pada commit awal. Sumber lengkap dapat dibaca dengan `git show 1596a46:src/data/company.ts` dan pola yang sama untuk file lain.

## Source dan titik interaksi

- `src/components/FloatingWA.astro` WAButton@6
- `src/components/Footer.astro` a@18, img@22, a@41, a@62, a@83, a@102, WAButton@113
- `src/components/Navbar.astro` a@31, img@32, a@45, a@69, a@110, WAButton@137, button@146, details@163, summary@164, a@170, a@200, script@279, global@280, global@295, global@304, event@307, event@313, event@318, global@318, event@324
- `src/components/cards/ServiceCard.astro` img@25
- `src/components/sections/CTASection.astro` WAButton@38, a@47
- `src/components/ui/Container.astro`
- `src/components/ui/FAQItem.astro` details@32, summary@44
- `src/components/ui/Icon.astro`
- `src/components/ui/ModalShell.astro` dialog@17, form@29, button@30
- `src/components/ui/PageHero.astro` img@21
- `src/components/ui/SectionHeader.astro`
- `src/components/ui/WAButton.astro` a@69, button@85, global@89
- `src/data/advantages.ts` advantages
- `src/data/blog.ts` BlogPost, blogPosts
- `src/data/brandPartners.ts` BrandPartner, brandPartners, brandPartnersRowTwo
- `src/data/certifications.ts` certifications
- `src/data/company.ts` companyMetrics, facilityGalleryItems, factoryScopeRooms, visionMission, coreValues, ourStory
- `src/data/contact.ts` ContactLocation, contactLocations
- `src/data/csr.ts` csrHero, csrItems
- `src/data/faqs.ts` faqs
- `src/data/halal.ts` halalHero, halalBadges, halalGuarantees, halalFaqs, halalWaMessage
- `src/data/home.ts` homeHeroSlides, homeComparisonRows
- `src/data/images.ts` heroImages, factoryImages, processImages, categoryImages, blogImages, portfolioImages, certificationImages, companyImages
- `src/data/layanan-page.ts` layananHero, businessHighlights, specializedServices, oneStopServices
- `src/data/nav.ts` NavDropdownItem, NavItem, navItems
- `src/data/oem-odm-page.ts` odmServiceOptions, materialConcepts, oemOdmFaqs
- `src/data/oem-odm.ts` oemOdmHero
- `src/data/paten-brand-legal.ts` patenBrandHero, legalPillars, bureaucracySteps, bureaucracyAffirmation, brandCheckWaMessage, uploadDocumentFields, vaultDocuments, badgeVariantClass, vaultStatusBadge, defaultActivePillarId
- `src/data/portofolio.ts` PortfolioItem, portfolioItems
- `src/data/process.ts` ProcessImageKey, ProcessStep, processSteps
- `src/data/products.ts` productCategories, featuredProducts
- `src/data/research-development.ts` rdHero, rdStats, rdCredentials, rdIngredientCategories, rdIngredientLibrary, rdTestingFlow, rdFacilities, rdLabFaqs
- `src/data/services.ts` services
- `src/data/site.ts` siteConfig
- `src/layouts/MainLayout.astro` script@77, FloatingWA@87, CTASection@89
- `src/lib/halal.ts` createHalalConsultMessage
- `src/lib/paten-brand-legal.ts` CertificationBadgeVariant, BureaucracyStepStatus, VaultDocumentStatus, LegalPillar, BureaucracyStep, UploadDocumentField, VaultDocument, MAX_UPLOAD_SIZE_MB, formatUploadSize, isFileWithinLimit
- `src/lib/rd-lab.ts` RdTestingStep, createRdConsultMessage
- `src/lib/whatsapp.ts` createWhatsappLink, ConsultationMessageFields, createConsultationMessage
- `src/pages/blog/[slug].astro` getStaticPaths, a@20, img@48
- `src/pages/blog.astro` a@28, img@33, a@55, a@64, script@81, global@84
- `src/pages/certification.astro` img@44, script@81, global@84
- `src/pages/company.astro` img@29, WAButton@58, img@77, img@256, script@305, global@308
- `src/pages/contact.astro` a@57, form@93, input@107, input@125, input@148, select@165, select@186, select@203, textarea@218, button@229, button@265, iframe@302, a@355, script@388, event@391, global@391, global@392, event@397, event@431, event@432, event@435, global@469, event@526
- `src/pages/csr.astro` img@37
- `src/pages/faq.astro` FAQItem@23
- `src/pages/halal.astro` button@63, FAQItem@97, ModalShell@112, form@123, button@124, a@132, script@148, global@156, event@182, event@195, global@195
- `src/pages/index.astro` WAButton@73, a@79, button@91, a@110, a@165, img@168, img@200, a@246, img@247, a@268, a@314, img@366, img@445, a@458, FAQItem@480, script@499, global@500, event@528, event@576, global@578, event@599
- `src/pages/oem-odm.astro` WAButton@34, a@40, details@105, summary@109, WAButton@133, WAButton@157, FAQItem@189
- `src/pages/outsourcing-flow.astro`
- `src/pages/paten-brand.astro` a@59
- `src/pages/portofolio.astro` img@34, button@54, WAButton@103, script@154, global@157, event@216, event@228, event@236
- `src/pages/products.astro` button@28, button@58, img@66, ModalShell@125, form@128, button@129, script@140, global@142, event@166, event@170, global@179, event@190, global@190
- `src/pages/research-development.astro` button@78, FAQItem@107, ModalShell@120, form@139, button@140, a@160, script@176, global@184, event@220, event@233, global@233
- `src/pages/services.astro` WAButton@39, a@87
- `src/scripts/reveal.ts` RevealOptions, observeReveal
- `src/styles/global.css`

## Halaman yang dihasilkan

Hitungan mencakup shell, dialog tertutup dan navigasi kedua ukuran layar. D berarti details, WA adalah tautan WhatsApp.

| Path                                    | H1  | img | tanpa dimensi | WA  | a   | button | D   | form | dialog |
| --------------------------------------- | --- | --- | ------------- | --- | --- | ------ | --- | ---- | ------ |
| `/blog/cara-urut-maklon-skincare/`      | 1   | 3   | 3             | 4   | 40  | 1      | 2   | 0    | 0      |
| `/blog/`                                | 0   | 10  | 10            | 3   | 62  | 1      | 2   | 0    | 0      |
| `/blog/keunggulan-jasa-maklon/`         | 1   | 3   | 3             | 4   | 40  | 1      | 2   | 0    | 0      |
| `/blog/modal-memulai-brand-skincare/`   | 1   | 3   | 3             | 4   | 40  | 1      | 2   | 0    | 0      |
| `/blog/panduan-memulai-brand-skincare/` | 1   | 3   | 3             | 4   | 40  | 1      | 2   | 0    | 0      |
| `/blog/pentingnya-sertifikasi-bpom/`    | 1   | 3   | 3             | 4   | 40  | 1      | 2   | 0    | 0      |
| `/blog/perbedaan-maklon-dan-brand-own/` | 1   | 3   | 3             | 4   | 40  | 1      | 2   | 0    | 0      |
| `/blog/tips-memilih-jasa-maklon/`       | 1   | 3   | 3             | 4   | 40  | 1      | 2   | 0    | 0      |
| `/blog/tren-skincare-2026/`             | 1   | 3   | 3             | 4   | 40  | 1      | 2   | 0    | 0      |
| `/certification/`                       | 0   | 6   | 6             | 4   | 39  | 1      | 2   | 0    | 0      |
| `/company/`                             | 1   | 10  | 10            | 5   | 40  | 1      | 2   | 0    | 0      |
| `/contact/`                             | 0   | 2   | 2             | 3   | 39  | 3      | 2   | 1    | 0      |
| `/csr/`                                 | 1   | 8   | 8             | 4   | 39  | 1      | 2   | 0    | 0      |
| `/faq/`                                 | 0   | 2   | 2             | 4   | 39  | 1      | 10  | 0    | 0      |
| `/halal/`                               | 1   | 3   | 3             | 5   | 40  | 6      | 6   | 2    | 1      |
| `/`                                     | 4   | 25  | 25            | 17  | 64  | 5      | 8   | 0    | 0      |
| `/oem-odm/`                             | 1   | 3   | 3             | 9   | 45  | 1      | 11  | 0    | 0      |
| `/outsourcing-flow/`                    | 0   | 2   | 2             | 4   | 39  | 1      | 2   | 0    | 0      |
| `/paten-brand/`                         | 1   | 3   | 3             | 7   | 42  | 1      | 2   | 0    | 0      |
| `/portofolio/`                          | 0   | 8   | 8             | 10  | 45  | 7      | 2   | 0    | 0      |
| `/products/`                            | 0   | 29  | 29            | 4   | 39  | 40     | 2   | 2    | 1      |
| `/research-development/`                | 1   | 3   | 3             | 5   | 40  | 7      | 6   | 2    | 1      |
| `/services/`                            | 1   | 7   | 7             | 5   | 44  | 1      | 2   | 0    | 0      |

## Tautan internal dan eksternal

`/`, `/blog`, `/blog/cara-urut-maklon-skincare`, `/blog/keunggulan-jasa-maklon`, `/blog/modal-memulai-brand-skincare`, `/blog/panduan-memulai-brand-skincare`, `/blog/pentingnya-sertifikasi-bpom`, `/blog/perbedaan-maklon-dan-brand-own`, `/blog/tips-memilih-jasa-maklon`, `/blog/tren-skincare-2026`, `/certification`, `/company`, `/contact`, `/halal`, `/oem-odm`, `/outsourcing-flow`, `/paten-brand`, `/products`, `/products?category=Baby%20%26%20Kids%20Care`, `/products?category=Body%20Care`, `/products?category=Fragrance%20Collection`, `/products?category=Hair%20Care`, `/products?category=Makeup`, `/products?category=Oral%20Care%20Collection`, `/products?category=Skincare`, `/products?category=Spa%20%26%20Wellness`, `/research-development`

Tujuan CTA `wa.me` memakai nomor site.ts. Variasi pesan berada di titik CTA di atas. Schema memakai `https://schema.org`. Namespace SVG bukan permintaan jaringan.

- `https://fonts.googleapis.com`
- `https://fonts.googleapis.com/css2?family=Arsenal:wght@400;700&family=Josefin+Slab:wght@300;400;600;700&family=Karla:wght@300;400;600;700;800&display=swap`
- `https://fonts.gstatic.com`
- `https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80`
- `https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=800&q=80`
- `https://images.unsplash.com/photo-1654078054613-a56cfcabdb84?auto=format&fit=crop&w=800&q=80`
- `https://images.unsplash.com/photo-1719825523711-eda3221c111c?auto=format&fit=crop&w=800&q=80`
- `https://images.unsplash.com/photo-1763315156830-07870b159121?auto=format&fit=crop&w=800&q=80`
- `https://tollmanufacturing.id/`
- `https://tollmanufacturing.id/blog/`
- `https://tollmanufacturing.id/blog/cara-urut-maklon-skincare/`
- `https://tollmanufacturing.id/blog/keunggulan-jasa-maklon/`
- `https://tollmanufacturing.id/blog/modal-memulai-brand-skincare/`
- `https://tollmanufacturing.id/blog/panduan-memulai-brand-skincare/`
- `https://tollmanufacturing.id/blog/pentingnya-sertifikasi-bpom/`
- `https://tollmanufacturing.id/blog/perbedaan-maklon-dan-brand-own/`
- `https://tollmanufacturing.id/blog/tips-memilih-jasa-maklon/`
- `https://tollmanufacturing.id/blog/tren-skincare-2026/`
- `https://tollmanufacturing.id/certification/`
- `https://tollmanufacturing.id/company/`
- `https://tollmanufacturing.id/contact/`
- `https://tollmanufacturing.id/csr/`
- `https://tollmanufacturing.id/faq/`
- `https://tollmanufacturing.id/halal/`
- `https://tollmanufacturing.id/oem-odm/`
- `https://tollmanufacturing.id/outsourcing-flow/`
- `https://tollmanufacturing.id/paten-brand/`
- `https://tollmanufacturing.id/portofolio/`
- `https://tollmanufacturing.id/products/`
- `https://tollmanufacturing.id/research-development/`
- `https://tollmanufacturing.id/services/`
- `https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7930.3221323914995!2d108.307375!3d-6.373197!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6eb9930bbc50e3%3A0x80b295fb0705270b!2sAquila%20New%20Factory!5e0!3m2!1sid!2sus!4v1783067287940!5m2!1sid!2sus`
- `https://www.google.com/maps/search/?api=1&query=Aquila+New+Factory+Indramayu`
- `https://www.instagram.com/magna.naturalmanufacturer/`

## Berkas public

Jumlah pemakaian dihitung pada HTML, termasuk CSS inline, tanpa menghitung akses langsung.

| Berkas                                           | Byte    | Pemakaian |
| ------------------------------------------------ | ------- | --------- |
| `public/assets/Logo-magna.svg`                   | 4849    | 46        |
| `public/assets/Logo.svg`                         | 4849    | 0         |
| `public/assets/desain legalitas.jpg`             | 18256   | 2         |
| `public/assets/hero-home/areapengemasan.jpg`     | 148329  | 2         |
| `public/assets/hero-home/factoryproduction.jpg`  | 95117   | 5         |
| `public/assets/hero-home/gudangbahanbaku.jpg`    | 97843   | 3         |
| `public/assets/hero-home/lab.jpg`                | 86526   | 1         |
| `public/assets/hero-home/laboratium.jpg`         | 99776   | 3         |
| `public/assets/hero-home/labreserch.jpg`         | 92398   | 4         |
| `public/assets/hero-home/legaldokument.jpg`      | 77743   | 2         |
| `public/assets/hero-home/liniproduksi.jpg`       | 52729   | 3         |
| `public/assets/hero-home/ruangqc.jpg`            | 85223   | 3         |
| `public/assets/hero-home/ruangsampling.jpg`      | 119280  | 2         |
| `public/assets/hero-home/skincarelab.jpg`        | 91197   | 2         |
| `public/assets/hero-home/skincareproduction.jpg` | 60667   | 1         |
| `public/assets/kategori/babycare.png`            | 1694094 | 2         |
| `public/assets/kategori/bodycare.png`            | 1662079 | 2         |
| `public/assets/kategori/haircare.png`            | 1665125 | 2         |
| `public/assets/kategori/skincare.png`            | 1667186 | 6         |
| `public/assets/konsultasi konsep.jpg`            | 41486   | 2         |
| `public/assets/placeholders/factory-default.svg` | 1689    | 0         |
| `public/assets/placeholders/hero-abstract.svg`   | 1510    | 0         |
| `public/assets/placeholders/hero-elegant.svg`    | 1463    | 0         |
| `public/assets/placeholders/hero-modern.svg`     | 1217    | 0         |
| `public/assets/placeholders/hero-premium.svg`    | 1175    | 0         |
| `public/assets/placeholders/lab-default.svg`     | 1017    | 0         |
| `public/assets/placeholders/product-default.svg` | 1223    | 0         |
| `public/assets/placeholders/product-hero.svg`    | 1260    | 0         |
| `public/assets/placeholders/product-square.svg`  | 1276    | 0         |
| `public/assets/portofolio/portofolio1.png`       | 2099201 | 2         |
| `public/assets/portofolio/portofolio2.png`       | 2135263 | 2         |
| `public/assets/portofolio/portofolio3.png`       | 922019  | 1         |
| `public/assets/portofolio/portofolio4.jpg`       | 130694  | 1         |
| `public/assets/portofolio/portofolio5.png`       | 1951747 | 0         |
| `public/assets/produk/Bath-Collection.jpg`       | 102034  | 1         |
| `public/assets/produk/Feminine-Care.jpg`         | 99853   | 1         |
| `public/assets/produk/Fragrance-Collection.jpg`  | 61291   | 1         |
| `public/assets/produk/Oral-Care-Collection.jpg`  | 101428  | 1         |
| `public/assets/produk/Wellness.jpg`              | 125484  | 1         |
| `public/assets/produk/body cleanser.jpg`         | 85310   | 1         |
| `public/assets/produk/body lation.png`           | 1816251 | 2         |
| `public/assets/produk/body scrub.jpg`            | 58122   | 2         |
| `public/assets/produk/body-care-baby.jpg`        | 80717   | 1         |
| `public/assets/produk/body-gel.jpg`              | 97789   | 1         |
| `public/assets/produk/body-mask.jpg`             | 89828   | 1         |
| `public/assets/produk/bodycare-baby.jpg`         | 83136   | 0         |
| `public/assets/produk/cleansing.jpg`             | 56091   | 1         |
| `public/assets/produk/cleansingbaby.jpg`         | 81353   | 1         |
| `public/assets/produk/deodorant.jpg`             | 84938   | 1         |
| `public/assets/produk/face-care-baby.jpg`        | 48344   | 1         |
| `public/assets/produk/facial wash.png`           | 1681247 | 2         |
| `public/assets/produk/hair-care-baby.jpg`        | 67462   | 1         |
| `public/assets/produk/hair-solution.jpg`         | 91616   | 1         |
| `public/assets/produk/hair-treatment.jpg`        | 88861   | 1         |
| `public/assets/produk/moisturizer.png`           | 1747359 | 2         |
| `public/assets/produk/personal-care.jpg`         | 121152  | 1         |
| `public/assets/produk/protection-baby.jpg`       | 51826   | 1         |
| `public/assets/produk/serum.png`                 | 1699091 | 2         |
| `public/assets/produk/shampoo.jpg`               | 55432   | 2         |
| `public/assets/produk/special-treatment.jpg`     | 110755  | 1         |
| `public/assets/produk/sunscreen.png`             | 1508699 | 2         |
| `public/assets/produk/toner.png`                 | 1504661 | 2         |
| `public/assets/reset formulasi.jpg`              | 90511   | 2         |
| `public/assets/sertifikat/BPOM.png`              | 323949  | 2         |
| `public/assets/sertifikat/CKPB-NEW.png`          | 272233  | 2         |
| `public/assets/sertifikat/HAKI.png`              | 682738  | 2         |
| `public/assets/sertifikat/HALALL.png`            | 249530  | 2         |
| `public/favicon.svg`                             | 4849    | 23        |
| `public/robots.txt`                              | 79      | 0         |

## Dependensi langsung

- dependencies `@astrojs/sitemap` ^3.7.3, lock 3.7.3
- dependencies `@iconify-json/lucide` ^1.2.117, lock 1.2.117
- dependencies `@iconify-json/mdi` ^1.2.3, lock 1.2.3
- dependencies `@tailwindcss/vite` ^4.3.2, lock 4.3.2
- dependencies `astro` ^7.0.9, lock 7.0.9
- dependencies `astro-icon` ^1.1.5, lock 1.1.5
- dependencies `daisyui` ^5.6.18, lock 5.6.18
- dependencies `tailwindcss` ^4.3.2, lock 4.3.2
- dependencies `vite-imagetools` ^10.0.1, lock 10.0.1
- devDependencies `@astrojs/check` ^0.9.9, lock 0.9.9
- devDependencies `prettier` ^3.9.5, lock 3.9.5
- devDependencies `typescript` ^6.0.3, lock 6.0.3
