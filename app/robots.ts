import type { MetadataRoute } from "next";

// Keeps the Sanity Studio admin surface out of search results and points
// crawlers at the sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/studio" },
    sitemap: "https://matchgenes.in/sitemap.xml",
  };
}
