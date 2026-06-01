import prisma from "@/lib/prisma";
import CollectionsClient from "@/app/components/CollectionsClient";

export const revalidate = 3600; // Revalidate every hour

export default async function CollectionsPage() {
  const collections = await prisma.collection.findMany({
    orderBy: { id: "asc" },
    select: {
      id: true,
      name: true,
      slug: true,
      description: true,
      imageUrl: true,
    },
  });
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      slug: true,
      description: true,
      category: true,
      badge: true,
      imageUrl: true,
      rating: true,
      priceCents: true,
      originalPriceCents: true,
      collectionId: true,
    },
  });

  return (
    <section className="section section--ivory">
      <div className="container page-hero">
        <div className="label gold">Collections</div>
        <h1 className="headline">Strategic <em>seasonal</em> drops</h1>
        <p className="muted">Browse curated stories and filter the inventory in real time.</p>
      </div>
      <div className="container">
        <CollectionsClient collections={collections} products={products} />
      </div>
    </section>
  );
}
