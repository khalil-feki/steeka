"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";
import IonIcon from "@/app/components/IonIcon";

export default function WishlistClient() {
  const [wishlistItems, setWishlistItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadWishlist() {
    setLoading(true);
    try {
      const raw = localStorage.getItem("steeka_wishlist") ?? "[]";
      const ids: number[] = JSON.parse(raw);
      
      if (ids.length > 0) {
        const res = await fetch("/api/products");
        if (res.ok) {
          const allProducts: Product[] = await res.json();
          const items = allProducts.filter((p) => ids.includes(p.id));
          setWishlistItems(items);
        }
      }
    } catch (error) {
      console.error("Failed to load wishlist:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadWishlist();
  }, []);

  function removeFromWishlist(id: number) {
    const raw = localStorage.getItem("steeka_wishlist") ?? "[]";
    let ids: number[] = JSON.parse(raw);
    ids = ids.filter((itemId) => itemId !== id);
    localStorage.setItem("steeka_wishlist", JSON.stringify(ids));
    setWishlistItems((prev) => prev.filter((p) => p.id !== id));
    window.dispatchEvent(new CustomEvent("steeka:wishlist_updated"));
  }

  if (loading) {
    return (
      <section className="section section--ivory">
        <div className="container page-hero">
          <div className="label gold">Wishlist</div>
          <h1 className="headline">Loading <em>intentions</em></h1>
          <p className="muted">Retrieving your saved pieces...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="section section--ivory">
      <div className="container page-hero">
        <div className="label gold">Wishlist</div>
        <h1 className="headline">Saved <em>intentions</em></h1>
        <p className="muted">Keep track of the pieces you want to brief next.</p>
      </div>

      <div className="container">
        {wishlistItems.length === 0 ? (
          <div className="collection-card" style={{ textAlign: "center", padding: "60px 0" }}>
            <p className="muted">You have no items in your wishlist.</p>
            <Link href="/collections" className="btn primary" style={{ marginTop: "20px" }}>
              Browse Drops
            </Link>
          </div>
        ) : (
          <div className="wishlist-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "30px" }}>
            {wishlistItems.map((product) => (
              <div key={product.id} className="collection-card" style={{ padding: "0", overflow: "hidden" }}>
                <div style={{ position: "relative", aspectRatio: "3/4" }}>
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                  <button 
                    onClick={() => removeFromWishlist(product.id)}
                    style={{ 
                      position: "absolute", 
                      top: "15px", 
                      right: "15px", 
                      background: "white", 
                      border: "none", 
                      borderRadius: "50%", 
                      width: "32px", 
                      height: "32px", 
                      display: "flex", 
                      alignItems: "center", 
                      justifyContent: "center", 
                      cursor: "pointer",
                      boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
                    }}
                  >
                    <IonIcon name="close-outline" style={{ color: "#c0392b" }} />
                  </button>
                </div>
                <div style={{ padding: "20px" }}>
                  <div className="label gold" style={{ fontSize: "10px" }}>{product.category}</div>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "18px", margin: "5px 0" }}>{product.name}</h3>
                  <div className="price" style={{ marginBottom: "15px" }}>{formatPrice(product.priceCents)}</div>
                  <Link href={`/products/${product.slug}`} className="btn primary" style={{ width: "100%", display: "block", textAlign: "center", fontSize: "12px" }}>
                    View Product
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
