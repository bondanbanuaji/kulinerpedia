import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const terakhir = new Date();

  return [
    { url: `${base}/`, lastModified: terakhir, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/login`, lastModified: terakhir, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/register`, lastModified: terakhir, changeFrequency: "monthly", priority: 0.5 },
  ];
}
