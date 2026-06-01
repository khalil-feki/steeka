"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import ImageUpload from "@/app/components/ImageUpload";

type Collection = { id: number; name: string };

export default function NewProductPage() {
  const router = useRouter();
  const [collections, setCollections] = useState<Collection[]>([]);
  const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    fetch("/api/admin/collections").then((r) => r.json()).then(setCollections);
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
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

    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      router.push("/admin/products");
    } else {
      const data = await res.json();
      setErrorMsg(data.error ?? "Failed to create product.");
      setStatus("error");
    }
  }

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <div className="admin-page-title">New Product</div>
          <div className="admin-page-sub">Add a product to the catalogue</div>
        </div>
        <Link href="/admin/products" className="admin-btn admin-btn--outline">← Back</Link>
      </div>

      <form className="admin-form" onSubmit={handleSubmit}>
        <div className="admin-form__row">
          <div className="admin-form__group">
            <label className="admin-form__label">Product Name *</label>
            <input name="name" className="admin-form__input" required placeholder="e.g. Silk Evening Dress" />
          </div>
          <div className="admin-form__group">
            <label className="admin-form__label">Slug *</label>
            <input name="slug" className="admin-form__input" required placeholder="e.g. silk-evening-dress" />
          </div>
        </div>

        <div className="admin-form__group">
          <label className="admin-form__label">Description *</label>
          <textarea name="description" className="admin-form__textarea" required placeholder="Short product description" />
        </div>

        <div className="admin-form__row">
          <div className="admin-form__group">
            <label className="admin-form__label">Category *</label>
            <input name="category" className="admin-form__input" required placeholder="e.g. Dresses" />
          </div>
          <div className="admin-form__group">
            <label className="admin-form__label">Badge</label>
            <select name="badge" className="admin-form__select">
              <option value="">None</option>
              <option value="New">New</option>
              <option value="Sale">Sale</option>
            </select>
          </div>
        </div>

        <div className="admin-form__group">
          <label className="admin-form__label">Product Image *</label>
          <ImageUpload onUpload={setImageUrl} />
          {!imageUrl && <p className="muted" style={{ fontSize: "11px", marginTop: "5px" }}>Please upload an image to continue</p>}
        </div>

        <div className="admin-form__row">
          <div className="admin-form__group">
            <label className="admin-form__label">Price (TND) *</label>
            <input name="price" className="admin-form__input" required type="number" step="0.001" min="0" placeholder="240.000" />
          </div>
          <div className="admin-form__group">
            <label className="admin-form__label">Original Price (TND)</label>
            <input name="originalPrice" className="admin-form__input" type="number" step="0.001" min="0" placeholder="Leave blank if no sale" />
          </div>
        </div>

        <div className="admin-form__row">
          <div className="admin-form__group">
            <label className="admin-form__label">Rating (1–5)</label>
            <input name="rating" className="admin-form__input" type="number" min="1" max="5" defaultValue="5" />
          </div>
          <div className="admin-form__group">
            <label className="admin-form__label">Collection</label>
            <select name="collectionId" className="admin-form__select">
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
            {status === "saving" ? "Saving…" : "Create Product"}
          </button>
          <Link href="/admin/products" className="admin-btn admin-btn--outline">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
