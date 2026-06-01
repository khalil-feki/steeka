"use client";

import { useEffect, useState } from "react";
import IonIcon from "@/app/components/IonIcon";

export default function Toast() {
  const [visible, setVisible] = useState(false);
  const [title, setTitle] = useState("");
  const [label, setLabel] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    let hideTimer: NodeJS.Timeout;

    const showToast = (lbl: string, ttl: string, img: string) => {
      setLabel(lbl);
      setTitle(ttl);
      setImage(img);
      setVisible(true);

      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = setTimeout(() => setVisible(false), 5000);
    };

    const handleWishlist = (e: any) => {
      showToast(
        "Saved to Wishlist",
        e.detail.name || "Item saved",
        e.detail.image || "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=200&q=80"
      );
    };

    const handleCart = (e: any) => {
      showToast(
        "Added to Selection",
        e.detail.name || "Added to Cart",
        e.detail.image || "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=200&q=80"
      );
    };

    window.addEventListener("steeka:wishlist" as any, handleWishlist);
    window.addEventListener("steeka:cart" as any, handleCart);

    // Initial luxury aesthetic toast
    const initialTimer = setTimeout(() => {
      if (!visible) {
        showToast(
          "Just purchased",
          "Rose Gold Earrings",
          "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=200&q=80"
        );
      }
    }, 8000);

    return () => {
      window.removeEventListener("steeka:wishlist" as any, handleWishlist);
      window.removeEventListener("steeka:cart" as any, handleCart);
      clearTimeout(initialTimer);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, [visible]);

  return (
    <div className={`notification-toast ${visible ? "show" : ""}`} style={{ zIndex: 1000 }}>
      <button className="toast-close" onClick={() => setVisible(false)}>
        <IonIcon name="close-outline" />
      </button>
      {image && <img src={image} alt={title} />}
      <div>
        <div className="toast-label">{label}</div>
        <div className="toast-title">{title}</div>
        <div className="toast-meta">Just now</div>
      </div>
    </div>
  );
}
