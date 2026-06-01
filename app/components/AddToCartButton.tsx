"use client";

import { useState } from "react";
import IonIcon from "@/app/components/IonIcon";

type AddToCartButtonProps = {
  productId: number;
  productName: string;
  productImage: string;
};

export default function AddToCartButton({ productId, productName, productImage }: AddToCartButtonProps) {
  const [loading, setLoading] = useState(false);

  async function handleAddToCart() {
    setLoading(true);
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity: 1 }),
      });

      if (res.status === 401) {
        // Guest mode fallback: LocalStorage
        const rawCart = localStorage.getItem("steeka_cart") ?? "[]";
        let cart: { productId: number; quantity: number }[] = [];
        try {
          cart = JSON.parse(rawCart);
          if (!Array.isArray(cart)) cart = [];
        } catch {
          cart = [];
        }

        const existingItem = cart.find((item) => item.productId === productId);
        if (existingItem) {
          existingItem.quantity += 1;
        } else {
          cart.push({ productId, quantity: 1 });
        }

        localStorage.setItem("steeka_cart", JSON.stringify(cart));
      }

      // Dispatch custom events to update Cart badge and show Toast
      window.dispatchEvent(new CustomEvent("steeka:cart_updated"));
      window.dispatchEvent(
        new CustomEvent("steeka:cart", {
          detail: { name: productName, image: productImage },
        })
      );
    } catch (err) {
      console.error("Failed to add item to cart:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleAddToCart}
      disabled={loading}
      className="btn primary"
      style={{ display: "inline-flex", alignItems: "center", gap: "10px", border: "none", cursor: "pointer" }}
    >
      <IonIcon name="bag-handle-outline" />
      {loading ? "Adding to Cart…" : "Add to Cart"}
    </button>
  );
}
