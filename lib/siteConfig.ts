// Canonical site identity. Reused by sitemap, robots, and the llms.txt routes
// so the production URL/name live in exactly one place.
export const siteConfig = {
  siteUrl: "https://matchgenes.in",
  siteName: "MatchGenes Nuggets",
  description:
    "Bite-sized genomic wellness wisdom from MatchGenes. Quick, science-grounded reads you can finish in 60 seconds. Every nugget downloadable as a PDF.",
} as const;
