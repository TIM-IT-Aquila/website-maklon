import { siteConfig } from "../data/site";

export function absoluteUrl(path: string) {
  return new URL(path, siteConfig.siteUrl).href;
}

export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  email: siteConfig.email,
  telephone: "+" + siteConfig.whatsappNumber,
  sameAs: [siteConfig.instagram],
  location: {
    "@type": "Place",
    name: "Pabrik " + siteConfig.name,
    address: siteConfig.address,
    hasMap: siteConfig.mapsUrl,
  },
  url: siteConfig.siteUrl,
  logo: absoluteUrl(siteConfig.logo),
  description: siteConfig.description,
};

export function jsonLd(value: object) {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}
