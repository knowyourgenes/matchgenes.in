"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

import { downloadCurrentArticleAsPdf } from "./pdfDownload";

type Props = { slug: string };

export default function PostDownloadButton({ slug }: Props) {
  const [busy, setBusy] = useState(false);
  const params = useSearchParams();
  const triggeredAutoRef = useRef(false);

  const onClick = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await downloadCurrentArticleAsPdf(slug);
    } finally {
      setBusy(false);
    }
  };

  // Auto-trigger when the page is loaded with ?download=1 (e.g. from the
  // homepage nugget "Download PDF" button).
  useEffect(() => {
    if (triggeredAutoRef.current) return;
    if (params?.get("download") !== "1") return;
    triggeredAutoRef.current = true;
    const timer = window.setTimeout(() => {
      void (async () => {
        setBusy(true);
        try {
          await downloadCurrentArticleAsPdf(slug);
        } finally {
          setBusy(false);
          // Clean the query string so reloading the page doesn't re-trigger.
          const url = new URL(window.location.href);
          url.searchParams.delete("download");
          window.history.replaceState(null, "", url.toString());
        }
      })();
    }, 600); // small delay so images/fonts are likely settled
    return () => window.clearTimeout(timer);
  }, [params, slug]);

  return (
    <button
      type="button"
      className="post__download"
      onClick={onClick}
      disabled={busy}
      aria-busy={busy}
    >
      {busy ? "Preparing PDF…" : "Download as PDF"}
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 3v12m0 0l-5-5m5 5l5-5M5 21h14" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
