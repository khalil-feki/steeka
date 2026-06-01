import Image from "next/image";
import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import { formatPrice } from "@/lib/format";
import Link from "next/link";
import AddToCartButton from "@/app/components/AddToCartButton";

export const revalidate = 3600; // Revalidate every hour

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug);

  const product = await prisma.product.findUnique({
    where: { slug },
    include: { collection: true },
  });

  if (!product) {
    notFound();
  }

  return (
    <section className="section section--ivory">
      <div className="container page-hero">
        <div className="label gold">Product Detail</div>
        <h1 className="headline">{product.name}</h1>
        <p className="muted">Curated for decisive fashion houses.</p>
      </div>
      <div className="container product-detail">
        <div className="product-detail__media">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            className="product-detail__image"
          />
        </div>
        <div className="product-detail__content">
          <div className="product-category">{product.category}</div>
          <p className="product-detail__description">{product.description}</p>
          <div className="price">
            {product.originalPriceCents ? <del>{formatPrice(product.originalPriceCents)}</del> : null}
            {formatPrice(product.priceCents)}
          </div>
          <div className="product-detail__meta">
            <span>Rating: {product.rating}/5</span>
            {product.collection ? <span>Collection: {product.collection.name}</span> : null}
          </div>
          <div className="product-detail__actions">
            <AddToCartButton
              productId={product.id}
              productName={product.name}
              productImage={product.imageUrl}
            />
            <Link href="/wishlist" className="btn outline">
              Save to Wishlist
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
