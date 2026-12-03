"use client";

import { useSearchParams } from "next/navigation";
import type { ComponentProps } from "react";
import Homepage from "./Homepage";
import { CATEGORY_FILTERS, type FilterValue } from "./brand-assets";

type Props = Omit<ComponentProps<typeof Homepage>, "initialCategory">;

// Reads ?category= in the browser instead of on the server. That lets the home
// page be prerendered once and served as a static file, rather than rendered on
// every request (which is what used up the Vercel Hobby CPU allowance).
// The page wraps this in <Suspense> with a plain <Homepage> fallback, so the
// prerendered HTML still contains the full nugget list for crawlers.
export default function HomepageFromUrl(props: Props) {
  const raw = useSearchParams().get("category");
  const initialCategory =
    raw && (CATEGORY_FILTERS as readonly string[]).includes(raw) ? (raw as FilterValue) : undefined;

  return <Homepage {...props} initialCategory={initialCategory} />;
}
