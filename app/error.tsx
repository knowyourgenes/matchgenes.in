"use client";

import Link from "next/link";
import { useEffect } from "react";

// Without this boundary, any thrown error (most often Sanity being
// unreachable or misconfigured) drops the visitor onto Next.js's unstyled
// default error screen with no branding and no way back.
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[app] unhandled error:", error);
  }, [error]);

  return (
    <main style={wrap}>
      <div style={inner}>
        <p style={kicker}>Something went wrong</p>
        <h1 style={heading}>We could not load this page.</h1>
        <p style={body}>
          This is usually temporary. Try again in a moment, or head back to the
          homepage.
        </p>
        <div style={row}>
          <button type="button" onClick={reset} style={btnPrimary}>
            Try again
          </button>
          <Link href="/" style={btnGhost}>
            Go to homepage
          </Link>
        </div>
        {error.digest ? <p style={digest}>Reference: {error.digest}</p> : null}
      </div>
    </main>
  );
}

const wrap: React.CSSProperties = {
  minHeight: "70vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "48px 24px",
};
const inner: React.CSSProperties = { maxWidth: 560, textAlign: "center" };
const kicker: React.CSSProperties = {
  textTransform: "uppercase",
  letterSpacing: "0.14em",
  fontSize: 12,
  opacity: 0.6,
  margin: "0 0 12px",
};
const heading: React.CSSProperties = {
  fontSize: "clamp(24px, 4vw, 34px)",
  lineHeight: 1.2,
  margin: "0 0 12px",
};
const body: React.CSSProperties = { fontSize: 16, lineHeight: 1.7, opacity: 0.8, margin: "0 0 24px" };
const row: React.CSSProperties = { display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" };
const btnBase: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: 44,
  padding: "0 22px",
  borderRadius: 999,
  fontSize: 15,
  fontWeight: 600,
  cursor: "pointer",
  textDecoration: "none",
};
const btnPrimary: React.CSSProperties = {
  ...btnBase,
  border: "1px solid currentColor",
  background: "currentColor",
  color: "#fff",
  mixBlendMode: "normal",
};
const btnGhost: React.CSSProperties = { ...btnBase, border: "1px solid currentColor", background: "transparent", color: "inherit" };
const digest: React.CSSProperties = { fontSize: 12, opacity: 0.5, marginTop: 20 };
