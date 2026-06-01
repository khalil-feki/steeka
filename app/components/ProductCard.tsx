"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";
import IonIcon from "@/app/components/IonIcon";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();

  function handleWishlist(event: React.MouseEvent) {
    event.preventDefault();
    // Retrieve current wishlist from localStorage and add product if not already present
    const raw = localStorage.getItem("steeka_wishlist") ?? "[]";
    const wishlist: number[] = JSON.parse(raw);
    if (!wishlist.includes(product.id)) {
      wishlist.push(product.id);
      localStorage.setItem("steeka_wishlist", JSON.stringify(wishlist));
    }
    // Dispatch a custom event so the Toast can react
    window.dispatchEvent(
      new CustomEvent("steeka:wishlist", { detail: { name: product.name } })
    );
  }

  function handleQuickView(event: React.MouseEvent) {
    event.preventDefault();
    router.push(`/products/${product.slug}`);
  }

  return (
    <article className="product-card">
      <div className="product-media">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="product-image"
        />
        {product.badge && <span className={`product-badge ${product.badge === "Sale" ? "sale" : ""}`}>{product.badge}</span>}
        <div className="product-actions">
          <button aria-label="Add to wishlist" onClick={handleWishlist} title="Save to wishlist">
            <IonIcon name="heart-outline" />
          </button>
          <button aria-label="Quick view" onClick={handleQuickView} title="Quick view">
            <IonIcon name="eye-outline" />
          </button>
        </div>
        <Link className="add-to-cart" href={`/products/${product.slug}`}>
          View Product
        </Link>
      </div>
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <h4>{product.name}</h4>
        <div className="rating">★★★★★</div>
        <div className="price">
          {product.originalPriceCents ? <del>{formatPrice(product.originalPriceCents)}</del> : null}
          {formatPrice(product.priceCents)}
        </div>
        <Link className="product-link" href={`/products/${product.slug}`}>
          View details
        </Link>
      </div>
    </article>
  );
}
