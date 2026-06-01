"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import IonIcon from "@/app/components/IonIcon";
import { useTheme } from "next-themes";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "/collections" },
  { label: "Product Detail", href: "/products/silk-evening-dress" },
  { label: "Cart", href: "/cart" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Account", href: "/account" },
  { label: "Contact", href: "/contact" },
];

export default function Header({ initialUser }: { initialUser?: any }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [user, setUser] = useState<any>(initialUser || null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  async function updateCartCount() {
    try {
      // Optimistically use the existing user if available
      let currentUser = user;
      
      if (!currentUser) {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          currentUser = data.user;
          if (currentUser) setUser(currentUser);
        }
      }

      if (currentUser) {
        const cartRes = await fetch("/api/cart");
        if (cartRes.ok) {
          const cartData = await cartRes.json();
          const count = cartData.cartItems.reduce((acc: number, item: any) => acc + item.quantity, 0);
          setCartCount(count);
          return;
        }
      }
      
      setUser(null);
      const rawCart = localStorage.getItem("steeka_cart");
      if (rawCart) {
        const cart = JSON.parse(rawCart);
        if (Array.isArray(cart)) {
          const count = cart.reduce((acc: number, item: any) => acc + item.quantity, 0);
          setCartCount(count);
          return;
        }
      }
      setCartCount(0);
    } catch (e) {
      console.error(e);
      setCartCount(0);
    }
  }

  function updateWishlistCount() {
    try {
      const raw = localStorage.getItem("steeka_wishlist");
      if (raw) {
        const list = JSON.parse(raw);
        if (Array.isArray(list)) {
          setWishlistCount(list.length);
          return;
        }
      }
      setWishlistCount(0);
    } catch {
      setWishlistCount(0);
    }
  }

  useEffect(() => {
    updateCartCount();
    updateWishlistCount();

    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);

    const handleCartUpdate = () => updateCartCount();
    const handleWishlistUpdate = () => updateWishlistCount();
    const handleAuthUpdate = () => updateCartCount();

    window.addEventListener("steeka:cart_updated", handleCartUpdate);
    window.addEventListener("steeka:cart", handleCartUpdate);
    window.addEventListener("steeka:wishlist", handleWishlistUpdate);
    window.addEventListener("steeka:auth_changed", handleAuthUpdate);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("steeka:cart_updated", handleCartUpdate);
      window.removeEventListener("steeka:cart", handleCartUpdate);
      window.removeEventListener("steeka:wishlist", handleWishlistUpdate);
      window.removeEventListener("steeka:auth_changed", handleAuthUpdate);
    };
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
          <div className="top-bar__message">Livraison gratuite à partir de 150 TND</div>
          <div className="top-bar__selectors">
            <select name="currency" aria-label="Currency" defaultValue="TND">
              <option>TND</option>
            </select>
            <select name="language" aria-label="Language">
              <option>Francais</option>
              <option>English</option>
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
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              {mounted && <IonIcon name={theme === "light" ? "moon-outline" : "sunny-outline"} />}
            </button>
            <button
              className="action-btn"
              onClick={() => setIsSearchOpen((open) => !open)}
              aria-label="Toggle search"
            >
              <IonIcon name="search-outline" />
            </button>
            <Link className="action-btn" href="/account" aria-label="Account" title={user ? `Logged in as ${user.name || user.email}` : "Account"} style={{ position: "relative" }}>
              <IonIcon name={user ? "person" : "person-outline"} />
              {user && (
                <span style={{
                  position: "absolute",
                  bottom: "-2px",
                  right: "-2px",
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  backgroundColor: user.role === "ADMIN" ? "var(--gold)" : "#2ecc71"
                }} />
              )}
            </Link>
            <Link className="action-btn" href="/wishlist" aria-label="Wishlist">
              <IonIcon name="heart-outline" />
              {wishlistCount > 0 && <span className="badge">{wishlistCount}</span>}
            </Link>
            <Link className="action-btn" href="/cart" aria-label="Cart">
              <IonIcon name="bag-handle-outline" />
              {cartCount > 0 && <span className="badge">{cartCount}</span>}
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
