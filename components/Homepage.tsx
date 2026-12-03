"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

import { CATEGORY_FILTERS, type FilterValue } from "./brand-assets";
import NuggetCard from "./NuggetCard";
import type { Post, PostListItem } from "../sanity/types";

type CssVars = CSSProperties & { [k: `--${string}`]: string | number };

type Props = {
  posts: PostListItem[];
  featuredPost: Post | null;
  initialCategory?: FilterValue;
};

const PAGE_SIZE = 9;
const PAGE_INCREMENT = 10;

export default function Homepage({ posts, featuredPost, initialCategory = "All Nuggets" }: Props) {
  const [activeChip, setActiveChip] = useState<FilterValue>(initialCategory);
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const headRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const trimmedQuery = query.trim();
  const isFiltered = activeChip !== "All Nuggets" || trimmedQuery.length > 0;

  // When searching/filtering, fold the featured post into the regular pool.
  const searchPool = useMemo<PostListItem[]>(() => {
    if (isFiltered && featuredPost) return [featuredPost, ...posts];
    return posts;
  }, [isFiltered, featuredPost, posts]);

  const filteredPosts = useMemo(() => {
    const q = trimmedQuery.toLowerCase();
    return searchPool.filter((p) => {
      const catMatch = activeChip === "All Nuggets" || p.category === activeChip;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [p.title, p.excerpt, p.category, p.author?.name]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchPool, activeChip, trimmedQuery]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [activeChip, query]);

  const displayedPosts = filteredPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPosts.length;
  const headingText = trimmedQuery ? `Results for “${trimmedQuery}”` : "Latest Nuggets";

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <h1 className="hero__title reveal" style={{ "--rd": ".1s" } as CssVars}>
            MatchGenes <span>Nuggets</span>
          </h1>
          <p className="hero__sub reveal" style={{ "--rd": ".2s" } as CssVars}>
            Byte-Sized Wisdom.
          </p>
          <div className="hero__rule reveal" style={{ "--rd": ".3s" } as CssVars}></div>
          <p className="hero__lead reveal" style={{ "--rd": ".4s" } as CssVars}>
            Quick, science-grounded reads on how your genes shape your everyday wellness. Save one
            for your commute, share another at dinner. Every nugget is downloadable as a PDF.
          </p>
        </div>
      </section>

      {/* FILTERS + SEARCH */}
      <div className="filters" id="nuggets">
        <div className="container">
          <div className="filters__wrap reveal">
            {CATEGORY_FILTERS.map((label) => (
              <button
                key={label}
                type="button"
                className={`chip${activeChip === label ? " is-active" : ""}`}
                onClick={() => setActiveChip(label)}
              >
                {label}
              </button>
            ))}
            <div className="filters__search">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search nuggets..."
                aria-label="Search nuggets"
              />
              {query ? (
                <button
                  type="button"
                  className="filters__clear"
                  aria-label="Clear search"
                  onClick={() => {
                    setQuery("");
                    searchInputRef.current?.focus();
                  }}
                >
                  ×
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {/* NUGGETS GRID */}
      <section className="nuggets">
        <div className="container">
          <div ref={headRef} className="nuggets__head reveal">
            <h2 className="nuggets__title">{headingText}</h2>
            <div className="nuggets__count">
              {trimmedQuery
                ? `${filteredPosts.length} match${filteredPosts.length === 1 ? "" : "es"}`
                : `Showing ${Math.min(displayedPosts.length, filteredPosts.length)} of ${filteredPosts.length}`}
              {isFiltered ? (
                <button
                  type="button"
                  className="nuggets__reset"
                  onClick={() => {
                    setActiveChip("All Nuggets");
                    setQuery("");
                  }}
                >
                  Reset
                </button>
              ) : null}
            </div>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="nuggets__empty reveal">
              <div className="nuggets__empty-h">
                {posts.length === 0
                  ? "No nuggets yet."
                  : trimmedQuery
                    ? `No nuggets match “${trimmedQuery}”.`
                    : "No nuggets match your filters."}
              </div>
              {/* This empty state is public. It previously named the CMS and
                  linked to /studio, pointing visitors at the admin login. */}
              <p>
                {posts.length === 0
                  ? "New nuggets are on the way. Check back shortly."
                  : "Try a different category, clear your search, or browse all."}
              </p>
              {posts.length === 0 ? null : (
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => {
                    setActiveChip("All Nuggets");
                    setQuery("");
                  }}
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <div className="nuggets__grid">
              {!isFiltered && featuredPost ? (
                <NuggetCard post={featuredPost} delaySec={0} featured />
              ) : null}
              {displayedPosts.map((post, i) => (
                <NuggetCard key={post._id} post={post} delaySec={(i % 3) * 0.06} />
              ))}
            </div>
          )}

          {hasMore ? (
            <div className="nuggets__more">
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() =>
                  setVisibleCount((c) => Math.min(c + PAGE_INCREMENT, filteredPosts.length))
                }
              >
                Load more nuggets
                <svg
                  className="ico"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
