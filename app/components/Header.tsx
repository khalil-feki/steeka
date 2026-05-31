"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import IonIcon from "@/app/components/IonIcon";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "/collections" },
  { label: "Product Detail", href: "/products/silk-evening-dress" },
  { label: "Cart", href: "/cart" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Account", href: "/account" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="top-bar">
        <div className="container top-bar__inner">
          <div className="top-bar__socials">
            <a href="#" aria-label="Instagram">
              <IonIcon name="logo-instagram" />
            </a>
            <a href="#" aria-label="Facebook">
              <IonIcon name="logo-facebook" />
            </a>
            <a href="#" aria-label="Twitter">
              <IonIcon name="logo-twitter" />
            </a>
            <a href="#" aria-label="LinkedIn">
              <IonIcon name="logo-linkedin" />
            </a>
          </div>
          <div className="top-bar__message">Free shipping over $55</div>
          <div className="top-bar__selectors">
            <select name="currency" aria-label="Currency">
              <option>USD</option>
              <option>EUR</option>
              <option>TND</option>
            </select>
            <select name="language" aria-label="Language">
              <option>English</option>
              <option>Francais</option>
              <option>العربية</option>
            </select>
          </div>
        </div>
      </div>

      <header className={`site-header ${isScrolled ? "scrolled" : ""}`}>
        <div className="container header-inner">
          <Link className="logo" href="/">
            <div className="logo__mark">
              stee<span className="logo__accent">k</span>a
            </div>
            <span className="logo__tagline">Creative Intelligence Agency</span>
          </Link>

          <nav className="nav">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="nav__link">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <button
              className="action-btn"
              onClick={() => setIsSearchOpen((open) => !open)}
              aria-label="Toggle search"
            >
              <IonIcon name="search-outline" />
            </button>
            <Link className="action-btn" href="/account" aria-label="Account">
              <IonIcon name="person-outline" />
            </Link>
            <Link className="action-btn" href="/wishlist" aria-label="Wishlist">
              <IonIcon name="heart-outline" />
              <span className="badge">2</span>
            </Link>
            <Link className="action-btn" href="/cart" aria-label="Cart">
              <IonIcon name="bag-handle-outline" />
              <span className="badge">3</span>
            </Link>
          </div>
        </div>
      </header>

      <div className={`search-bar ${isSearchOpen ? "open" : ""}`}>
        <div className="search-inner">
          <input type="text" placeholder="Search steeka intelligence..." />
          <button className="search-close" onClick={() => setIsSearchOpen(false)}>
            <IonIcon name="close-outline" />
          </button>
        </div>
      </div>
    </>
  );
}
