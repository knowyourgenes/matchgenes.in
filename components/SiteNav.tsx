"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav${scrolled ? " is-scrolled" : ""}`} id="nav">
      <Link href="/" className="nav__logo" aria-label="MatchGenes.life">
        <div className="nav__logo-mark">M</div>
        <div className="nav__logo-text">
          <span className="nav__logo-name">MatchGenes</span>
          <span className="nav__logo-tag">.life</span>
        </div>
      </Link>
      <div className="nav__right">
        <Link href="/#nuggets" className="nav__link">
          Nuggets
        </Link>
        <Link href="/?category=All+Nuggets" className="nav__link">
          Library
        </Link>
      </div>
    </nav>
  );
}
