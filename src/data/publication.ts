export const production = process.env.SITE_ENV === "production";
export const publishedSlugs: readonly string[] = [];

// New routes stay out of search and social previews until approved.
const publicPaths = new Set([
  "/",
  "/company/",
  "/services/",
  "/products/",
  "/outsourcing-flow/",
  "/oem-odm/",
  "/research-development/",
  "/paten-brand/",
  "/halal/",
  "/certification/",
  "/contact/",
  "/faq/",
  ...(publishedSlugs.length ? ["/blog/"] : []),
  ...publishedSlugs.map((slug) => `/blog/${slug}/`),
]);

export function isPublicPage(path: string) {
  return publicPaths.has(path);
}
