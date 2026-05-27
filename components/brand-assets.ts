export const CATEGORY_FILTERS = [
  "All Nuggets",
  "Nutrition",
  "Fitness",
  "Sleep",
  "Stress",
  "Aging",
  "Heart",
  "Microbiome",
] as const;

export type FilterValue = (typeof CATEGORY_FILTERS)[number];

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 64);
}

export function formatPublishedDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

export function deriveInitials(name: string | undefined): string {
  if (!name) return "·";
  const parts = name
    .replace(/^(Dr|Mr|Mrs|Ms)\.?\s+/i, "")
    .split(/\s+/)
    .filter(Boolean);
  if (!parts.length) return "·";
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return ((parts[0]?.[0] ?? "") + (parts[parts.length - 1]?.[0] ?? "")).toUpperCase();
}

/** Maps a variant number (1-9) to a card style class. */
export function nuggetVariantClass(variant: number): string {
  const v = (((variant - 1) % 3) + 3) % 3; // 0 = cream, 1 = dark, 2 = peach
  if (v === 1) return "nugget--dark";
  if (v === 2) return "nugget--peach";
  return ""; // cream is default
}
