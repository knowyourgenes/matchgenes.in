import type { Metadata } from "next";

import RevealObserver from "../components/RevealObserver";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://matchgenes.in"),
  title: "MatchGenes Nuggets · Byte-Sized Wisdom · MatchGenes.in",
  description:
    "Bite-sized genomic wellness wisdom from MatchGenes. Quick, science-grounded reads you can finish in 60 seconds. Every nugget downloadable as a PDF.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Exact font stack from matchgenes.html - Figtree static weights + Fraunces variable (opsz + wght axes) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500;600;700;800;900&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
