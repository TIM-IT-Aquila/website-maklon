import bathCollection from "../assets/produk/Bath-Collection.jpg";
import feminineCare from "../assets/produk/Feminine-Care.jpg";
import fragranceCollection from "../assets/produk/Fragrance-Collection.jpg";
import oralCareCollection from "../assets/produk/Oral-Care-Collection.jpg";
import wellness from "../assets/produk/Wellness.jpg";
import bodyCleanser from "../assets/produk/body cleanser.jpg";
import bodyLotion from "../assets/produk/body lation.png";
import bodyScrub from "../assets/produk/body scrub.jpg";
import bodyCareBaby from "../assets/produk/body-care-baby.jpg";
import bodyGel from "../assets/produk/body-gel.jpg";
import bodyMask from "../assets/produk/body-mask.jpg";
import cleansing from "../assets/produk/cleansing.jpg";
import cleansingbaby from "../assets/produk/cleansingbaby.jpg";
import deodorant from "../assets/produk/deodorant.jpg";
import faceCareBaby from "../assets/produk/face-care-baby.jpg";
import facialWash from "../assets/produk/facial wash.png";
import hairCareBaby from "../assets/produk/hair-care-baby.jpg";
import hairSolution from "../assets/produk/hair-solution.jpg";
import hairTreatment from "../assets/produk/hair-treatment.jpg";
import moisturizer from "../assets/produk/moisturizer.png";
import personalCare from "../assets/produk/personal-care.jpg";
import protectionBaby from "../assets/produk/protection-baby.jpg";
import serum from "../assets/produk/serum.png";
import shampoo from "../assets/produk/shampoo.jpg";
import specialTreatment from "../assets/produk/special-treatment.jpg";
import sunscreen from "../assets/produk/sunscreen.png";
import toner from "../assets/produk/toner.png";
type ProductSubgroup = {
  title: string;
  items: string[];
};

type ProductGroup = {
  title: string;
  items: string[];
  subgroups?: ProductSubgroup[];
} & ({ image: ImageMetadata; icon?: never } | { icon: string; image?: never });

export const productCategories: { id: string; title: string; groups: ProductGroup[] }[] = [
  {
    id: "skincare",
    title: "Skincare",
    groups: [
      {
        title: "Facial Cleanser",
        image: facialWash,
        items: [
          "Brightening Face Wash",
          "Acne Face Wash",
          "Anti-Aging Face Wash",
          "Sensitive Face Wash",
          "Daily Face Wash",
        ],
      },
      {
        title: "Cleansing",
        image: cleansing,
        items: ["Cleansing Oil", "Cleansing Balm", "Micellar Water", "Bi-Phase Makeup Remover"],
      },
      {
        title: "Toner",
        image: toner,
        items: [
          "Brightening Toner",
          "Acne Toner",
          "Anti-Aging Toner",
          "Sensitive Toner",
          "Exfoliating Toner",
        ],
      },
      {
        title: "Serum",
        image: serum,
        items: [
          "Acne Serum",
          "Anti-Aging Serum",
          "Sensitive Serum",
          "Exfoliating Serum",
          "Eye Serum",
        ],
      },
      {
        title: "Moisturizer",
        image: moisturizer,
        items: [
          "Brightening Moisturizer",
          "Acne Moisturizer",
          "Anti-Aging Moisturizer",
          "Sensitive Moisturizer",
        ],
      },
      {
        title: "Day Care",
        image: sunscreen,
        items: ["Day Cream with Sunscreen (All Skin Types)"],
      },
      {
        title: "Special Treatment",
        image: specialTreatment,
        items: ["Nail Vitamin"],
      },
    ],
  },
  {
    id: "body-care",
    title: "Body Care",
    groups: [
      {
        title: "Body Cleanser",
        image: bodyCleanser,
        items: ["Body Wash"],
        subgroups: [
          {
            title: "Head to Toe Wash",
            items: ["Brightening", "Acne Care", "Acne Marks Care", "Anti-Aging", "Sensitive"],
          },
        ],
      },
      {
        title: "Body Moisturizer",
        image: bodyLotion,
        items: [],
        subgroups: [
          { title: "Body Serum", items: ["Brightening", "Acne", "Anti-Aging", "Daily Care"] },
        ],
      },
      {
        title: "Body Gel",
        image: bodyGel,
        items: ["Brightening", "Anti-Aging", "Daily Care"],
      },
      {
        title: "Body Treatment",
        image: bodyScrub,
        items: [
          "Body Oil",
          "Body Scrub (Cream)",
          "Body Scrub (Powder)",
          "Stretch Mark Cream",
          "Breast Cream",
          "Slimming Cream",
        ],
      },
      {
        title: "Deodorant",
        image: deodorant,
        items: [
          "Deo Mist",
          "Deo Spray (Alcohol)",
          "Deo Spray (Alcohol-Free)",
          "Deo Stick",
          "Deo Cream",
        ],
      },
      {
        title: "Body Mask",
        image: bodyMask,
        items: ["Cream Mask", "Powder Mask"],
      },
      {
        title: "Bath Collection",
        image: bathCollection,
        items: ["Bath Salt", "Bath Bomb"],
      },
      {
        title: "Feminine Care",
        image: feminineCare,
        items: ["Feminine Hygiene Wash", "Feminine Spray"],
      },
    ],
  },
  {
    id: "hair-care",
    title: "Hair Care",
    groups: [
      {
        title: "Hair Cleansing",
        image: shampoo,
        items: ["Daily Shampoo", "Specialty Shampoo"],
      },
      {
        title: "Hair Treatment",
        image: hairTreatment,
        items: [
          "Hair Serum",
          "Hair Tonic (Alcohol)",
          "Hair Tonic (Alcohol-Free)",
          "Hair Mask / Creambath",
          "Hair Gel",
          "Hair Mist",
          "Dry Shampoo",
          "Pomade",
          "Hair Vitamin",
        ],
      },
      {
        title: "Hair Solution",
        image: hairSolution,
        items: [
          "Anti-Frizz Care",
          "Hair Growth Care",
          "Anti-Dandruff Care",
          "Oily Scalp Care",
          "Anti-Aging Hair Care",
        ],
      },
    ],
  },
  {
    id: "oral-care",
    title: "Oral Care Collection",
    groups: [
      {
        title: "Perawatan Gigi dan Mulut",
        image: oralCareCollection,
        items: ["Toothpaste (Odol)", "Mouthwash", "Mouth Spray"],
      },
    ],
  },
  {
    id: "baby-kids-care",
    title: "Baby & Kids Care",
    groups: [
      {
        title: "Cleansing",
        image: cleansingbaby,
        items: ["Head to Toe Wash", "Baby Shampoo", "Baby Body Wash", "Baby Face Wash"],
      },
      {
        title: "Face Care",
        image: faceCareBaby,
        items: [
          "Baby Face Cream",
          "Baby Face Lotion",
          "Baby Face Serum",
          "Baby Day Cream",
          "Baby Sunscreen",
        ],
      },
      {
        title: "Body Care",
        image: bodyCareBaby,
        items: [
          "Baby Body Lotion",
          "Multipurpose Cream",
          "Baby Massage Oil",
          "Baby Massage Cream",
          "Diaper Rash Cream",
        ],
      },
      {
        title: "Hair Care",
        image: hairCareBaby,
        items: ["Baby Hair Tonic (Alcohol)", "Baby Hair Tonic (Alcohol-Free)", "Baby Hair Gel"],
      },
      {
        title: "Wellness",
        image: wellness,
        items: [
          "Baby Telon Oil",
          "Telon Balm",
          "Telon Cream",
          "Calming Rub (Balm)",
          "Calming Rub (Cream)",
          "Bapil Roll-On",
          "Bapil Balm",
        ],
      },
      {
        title: "Protection",
        image: protectionBaby,
        items: ["Mosquito Repellent Spray", "Mosquito Repellent Cream"],
      },
      {
        title: "Personal Care",
        image: personalCare,
        items: [
          "Baby Cologne",
          "Baby Deodorant Spray (Alcohol)",
          "Baby Deodorant Spray (Alcohol-Free)",
        ],
      },
    ],
  },
  {
    id: "fragrance",
    title: "Fragrance Collection",
    groups: [
      {
        title: "Parfum dan Wewangian",
        image: fragranceCollection,
        items: [
          "Cologne",
          "Body Mist",
          "Eau de Toilette (EDT)",
          "Eau de Parfum (EDP)",
          "Extrait de Parfum",
        ],
      },
    ],
  },
  {
    id: "spa-wellness",
    title: "Spa & Wellness",
    groups: [
      { title: "Perawatan Spa", icon: "local:spa", items: ["Massage Oil", "Massage Cream"] },
    ],
  },
  {
    id: "makeup",
    title: "Makeup",
    groups: [
      {
        title: "Makeup",
        icon: "local:makeup",
        items: ["Makeup Primer", "Setting Spray", "Loose Powder (Bedak Tabur)"],
        subgroups: [{ title: "Lip Makeup", items: ["Lip Oil", "Lip Gloss"] }],
      },
    ],
  },
];

export const featuredProducts = [
  {
    name: "Facial Wash",
    category: "Skincare",
    desc: "Pembersih wajah dengan formula sesuai jenis kulit.",
    image: facialWash,
  },
  {
    name: "Toner",
    category: "Skincare",
    desc: "Penyegar wajah untuk menyeimbangkan pH kulit.",
    image: toner,
  },
  {
    name: "Serum",
    category: "Skincare",
    desc: "Konsentrat aktif untuk perawatan kulit intensif.",
    image: serum,
  },
  {
    name: "Moisturizer",
    category: "Skincare",
    desc: "Pelembap wajah untuk hidrasi dan perlindungan.",
    image: moisturizer,
  },
  {
    name: "Sunscreen",
    category: "Skincare",
    desc: "Tabir surya untuk perlindungan harian.",
    image: sunscreen,
  },
  {
    name: "Body Lotion",
    category: "Body Care",
    desc: "Lotion pelembap untuk seluruh tubuh.",
    image: bodyLotion,
  },
  {
    name: "Body Scrub",
    category: "Body Care",
    desc: "Eksfoliator untuk kulit halus dan bersinar.",
    image: bodyScrub,
  },
  {
    name: "Shampoo",
    category: "Hair Care",
    desc: "Sampo untuk berbagai jenis rambut.",
    image: shampoo,
  },
];
