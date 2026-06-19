import type { MetadataRoute } from "next";
import { siteConfig } from "../lib/siteConfig";
import { getAllPosts } from "../sanity/fetch";

const BASE = siteConfig.siteUrl;

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
  ];

  // CMS-driven routes. Wrapped so the static routes still emit if Sanity is down.
  let nuggetRoutes: MetadataRoute.Sitemap = [];
  try {
    const posts = await getAllPosts();
    nuggetRoutes = posts.map((p) => {
      const published = p.publishedAt ? new Date(p.publishedAt) : null;
      const lastModified =
        published && !Number.isNaN(published.getTime()) ? published : now;
      return {
        url: `${BASE}/nuggets/${p.slug}`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.8,
      };
    });
  } catch (err) {
    console.warn("[sitemap] CMS fetch failed, emitting static routes only:", err);
  }

  // Dedupe by URL.
  const seen = new Set<string>();
  return [...staticRoutes, ...nuggetRoutes].filter((entry) => {
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}
