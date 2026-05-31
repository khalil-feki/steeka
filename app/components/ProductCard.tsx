"use client";

import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";
import IonIcon from "@/app/components/IonIcon";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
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
          <button aria-label="Add to wishlist">
            <IonIcon name="heart-outline" />
          </button>
          <button aria-label="Quick view">
            <IonIcon name="eye-outline" />
          </button>
        </div>
        <Link className="add-to-cart" href="/cart">
          Add to Cart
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
