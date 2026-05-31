"use client";

import { useMemo, useState } from "react";
import type { Collection, Product } from "@/lib/types";
import ProductCard from "@/app/components/ProductCard";

type CollectionsClientProps = {
  collections: Collection[];
  products: Product[];
};

export default function CollectionsClient({ collections, products }: CollectionsClientProps) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");

  const categories = useMemo(() => {
    return ["All", ...Array.from(new Set(products.map((product) => product.category)))];
  }, [products]);

  const filtered = useMemo(() => {
    let result = products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    );

    if (category !== "All") {
      result = result.filter((product) => product.category === category);
    }

    if (sort === "price-low") {
      result = [...result].sort((a, b) => a.priceCents - b.priceCents);
    }

    if (sort === "price-high") {
      result = [...result].sort((a, b) => b.priceCents - a.priceCents);
    }

    return result;
  }, [products, search, category, sort]);

  return (
    <div className="collections-layout">
      <aside className="collection-sidebar">
        <div className="collection-card reveal">
          <div className="label gold">Collections</div>
          <h2 className="headline">Curated <em>intelligence</em></h2>
          <p className="muted">
            Browse strategic drops crafted by the steeka creative intelligence studio.
          </p>
        </div>
        <div className="collection-card">
          <div className="collection-filter">
            <label htmlFor="collection-search">Search products</label>
            <input
              id="collection-search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name"
            />
          </div>
          <div className="collection-filter">
            <label htmlFor="collection-category">Category</label>
            <select
              id="collection-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {categories.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
          <div className="collection-filter">
            <label htmlFor="collection-sort">Sort</label>
            <select id="collection-sort" value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
        <div className="collection-card">
          {collections.map((collection) => (
            <div key={collection.slug} className="collection-summary">
              <h4>{collection.name}</h4>
              <p>{collection.description}</p>
            </div>
          ))}
        </div>
      </aside>

      <div className="collections-grid">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
