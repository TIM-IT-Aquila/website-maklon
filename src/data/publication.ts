// Only a deliberate production build can be indexed.
export const production = process.env.SITE_ENV === "production";
export const publishedSlugs: readonly string[] = [];

export function isPublicPage(path: string) {
  if (["/csr/", "/portofolio/", "/404.html", "/404/"].includes(path)) return false;
  if (path === "/blog/") return publishedSlugs.length > 0;
  if (path.startsWith("/blog/")) return publishedSlugs.some((slug) => path === `/blog/${slug}/`);
  return true;
}
