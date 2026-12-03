import Link from "next/link";

// A branded 404 so a mistyped or retired URL does not land on Next.js's
// bare default page.
export default function NotFound() {
  return (
    <main style={wrap}>
      <div style={inner}>
        <p style={kicker}>404</p>
        <h1 style={heading}>We could not find that page.</h1>
        <p style={body}>
          The link may be out of date, or the page may have moved. Everything is
          still reachable from the homepage.
        </p>
        <Link href="/" style={btn}>
          Go to homepage
        </Link>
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
const btn: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: 44,
  padding: "0 22px",
  borderRadius: 999,
  border: "1px solid currentColor",
  fontSize: 15,
  fontWeight: 600,
  textDecoration: "none",
  color: "inherit",
};
