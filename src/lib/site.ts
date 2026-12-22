/** URL publik untuk canonical, Open Graph, sitemap, dan robots. */
export function siteUrl(): string {
  const mentah = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!mentah) return "http://localhost:3000";
  return mentah.replace(/\/+$/, "");
}

export const GITHUB_URL = "https://github.com/bondanbanuaji/kulinerpedia";
