"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import ImageUpload from "@/app/components/ImageUpload";

type Collection = { id: number; name: string };

type Product = {
  id: number;
  name: string;
  slug: string;
  description: string;
  category: string;
  badge?: string | null;
  imageUrl: string;
  rating: number;
  priceCents: number;
  originalPriceCents?: number | null;
  collectionId?: number | null;
};

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    async function load() {
      const { id } = await params;
      const [productRes, collectionsRes] = await Promise.all([
        fetch(`/api/admin/products/${id}`),
        fetch("/api/admin/collections"),
      ]);
      const productData = await productRes.json();
      setProduct(productData);
      setImageUrl(productData.imageUrl);
      setCollections(await collectionsRes.json());
    }
    load();
  }, [params]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!product) return;
    setStatus("saving");
    const form = event.currentTarget;
    const get = (name: string) => (form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement).value;

    const name = get("name");
    const rawSlug = get("slug");
    const sanitizedSlug = (rawSlug || name)
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "")
      .replace(/--+/g, "-")
      .replace(/^-+/, "")
      .replace(/-+$/, "");

    const payload = {
      name: name,
      slug: sanitizedSlug,
      description: get("description"),
      category: get("category"),
      badge: get("badge") || null,
      imageUrl: imageUrl,
      rating: Number(get("rating")) || 5,
      priceCents: Math.round(Number(get("price")) * 1000),
      originalPriceCents: get("originalPrice") ? Math.round(Number(get("originalPrice")) * 1000) : null,
      collectionId: get("collectionId") ? Number(get("collectionId")) : null,
    };

    const res = await fetch(`/api/admin/products/${product.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      router.push("/admin/products");
    } else {
      const data = await res.json();
      setErrorMsg(data.error ?? "Failed to update product.");
      setStatus("error");
    }
  }

  if (!product) {
    return <div style={{ color: "#5a5a5a", padding: "40px" }}>Loading…</div>;
  }

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <div className="admin-page-title">Edit Product</div>
          <div className="admin-page-sub">{product.name}</div>
        </div>
        <Link href="/admin/products" className="admin-btn admin-btn--outline">← Back</Link>
      </div>

      <form className="admin-form" onSubmit={handleSubmit}>
        <div className="admin-form__row">
          <div className="admin-form__group">
            <label className="admin-form__label">Product Name *</label>
            <input name="name" className="admin-form__input" required defaultValue={product.name} />
          </div>
          <div className="admin-form__group">
            <label className="admin-form__label">Slug *</label>
            <input name="slug" className="admin-form__input" required defaultValue={product.slug} />
          </div>
        </div>

        <div className="admin-form__group">
          <label className="admin-form__label">Description *</label>
          <textarea name="description" className="admin-form__textarea" required defaultValue={product.description} />
        </div>

        <div className="admin-form__row">
          <div className="admin-form__group">
            <label className="admin-form__label">Category *</label>
            <input name="category" className="admin-form__input" required defaultValue={product.category} />
          </div>
          <div className="admin-form__group">
            <label className="admin-form__label">Badge</label>
            <select name="badge" className="admin-form__select" defaultValue={product.badge ?? ""}>
              <option value="">None</option>
              <option value="New">New</option>
              <option value="Sale">Sale</option>
            </select>
          </div>
        </div>

        <div className="admin-form__group">
          <label className="admin-form__label">Product Image *</label>
          <ImageUpload onUpload={setImageUrl} defaultValue={product.imageUrl} />
        </div>

        <div className="admin-form__row">
          <div className="admin-form__group">
            <label className="admin-form__label">Price (TND) *</label>
            <input name="price" className="admin-form__input" required type="number" step="0.001" min="0" defaultValue={(product.priceCents / 1000).toFixed(3)} />
          </div>
          <div className="admin-form__group">
            <label className="admin-form__label">Original Price (TND)</label>
            <input name="originalPrice" className="admin-form__input" type="number" step="0.001" min="0" defaultValue={product.originalPriceCents ? (product.originalPriceCents / 1000).toFixed(3) : ""} />
          </div>
        </div>

        <div className="admin-form__row">
          <div className="admin-form__group">
            <label className="admin-form__label">Rating (1–5)</label>
            <input name="rating" className="admin-form__input" type="number" min="1" max="5" defaultValue={product.rating} />
          </div>
          <div className="admin-form__group">
            <label className="admin-form__label">Collection</label>
            <select name="collectionId" className="admin-form__select" defaultValue={product.collectionId ?? ""}>
              <option value="">None</option>
              {collections.map((col) => (
                <option key={col.id} value={col.id}>{col.name}</option>
              ))}
            </select>
          </div>
        </div>

        {status === "error" && <p className="admin-form__error">{errorMsg}</p>}

        <div className="admin-form__actions">
          <button type="submit" className="admin-btn admin-btn--primary" disabled={status === "saving"}>
            {status === "saving" ? "Saving…" : "Save Changes"}
          </button>
          <Link href="/admin/products" className="admin-btn admin-btn--outline">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
