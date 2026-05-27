"use client";

import Link from "next/link";
import { type CSSProperties, type MouseEvent, useState } from "react";

import { formatPublishedDate, nuggetVariantClass } from "./brand-assets";
import { downloadNuggetBySlug } from "./pdfDownload";
import { urlFor } from "../sanity/image";
import type { PostListItem } from "../sanity/types";

type Props = {
  post: PostListItem;
  delaySec?: number;
  featured?: boolean;
};

type CssVars = CSSProperties & { [k: `--${string}`]: string | number };

export default function NuggetCard({ post, delaySec = 0, featured = false }: Props) {
  const variantClass = nuggetVariantClass(post.variant ?? 1);
  const hasImage = !!post.coverImage?.asset?._ref;
  const [busy, setBusy] = useState(false);

  const onDownload = async (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (busy) return;
    setBusy(true);
    try {
      await downloadNuggetBySlug(post.slug);
    } finally {
      setBusy(false);
    }
  };

  return (
    <article
      className={`nugget reveal ${variantClass}${featured ? " nugget--featured" : ""}`}
      style={{ "--rd": `${delaySec}s` } as CssVars}
    >
      <Link href={`/nuggets/${post.slug}`} className="nugget__card">
        <div className="nugget__brand">
          <div className="nugget__brand-mark">M</div>
          <div className="nugget__brand-text">
            <span className="nugget__brand-name">MatchGenes</span>
            <span className="nugget__brand-tagline">Life Decoded</span>
          </div>
        </div>

        <p className="nugget__copy">{post.excerpt || post.title}</p>

        {hasImage ? (
          <div className="nugget__illu" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={urlFor(post.coverImage!).width(480).height(320).fit("crop").url()}
              alt={post.coverImage?.alt || post.title}
              style={{ width: "100%", height: "auto", borderRadius: "var(--r-sm)" }}
            />
          </div>
        ) : null}

        <div className="nugget__meta">
          <span>{post.category}</span>
          <span className="nugget__meta-dot" />
          <span>{post.readTime} min</span>
          <span className="nugget__meta-dot" />
          <span>{formatPublishedDate(post.publishedAt)}</span>
        </div>
      </Link>

      <div className="nugget__actions">
        <a
          href={`/nuggets/${post.slug}?download=1`}
          className="btn btn--primary"
          onClick={onDownload}
          aria-busy={busy}
          aria-disabled={busy}
        >
          {busy ? "Preparing PDF…" : "Download PDF"}
          <svg
            className="ico"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              d="M12 3v12m0 0l-5-5m5 5l5-5M5 21h14"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
        <Link href={`/nuggets/${post.slug}`} className="btn btn--ghost">
          Read Now
        </Link>
      </div>
    </article>
  );
}
