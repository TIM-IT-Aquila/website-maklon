import { siteConfig } from "../data/site";

export function absoluteUrl(path: string) {
  return new URL(path, siteConfig.siteUrl).href;
}

export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.siteUrl,
  logo: absoluteUrl(siteConfig.logo),
  description: siteConfig.description,
};

export function jsonLd(value: object) {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}
