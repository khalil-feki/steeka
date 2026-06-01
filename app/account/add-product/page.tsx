"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import ImageUpload from "@/app/components/ImageUpload";

type Collection = { id: number; name: string };

export default function ClientAddProductPage() {
  const router = useRouter();
  const [collections, setCollections] = useState<Collection[]>([]);
  const [status, setStatus] = useState<"idle" | "saving" | "error" | "success">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    async function checkAuth() {
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        const data = await res.json();
        if (data.user?.role === "ADMIN") {
          router.push("/admin/products/new");
        }
      }
    }
    checkAuth();
    fetch("/api/collections").then((r) => r.json()).then(setCollections);
  }, [router]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!imageUrl) {
      setErrorMsg("Please upload an image.");
      setStatus("error");
      return;
    }
    
    setStatus("saving");
    const form = event.currentTarget;
    const get = (name: string) => (form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement).value;

    const name = get("name");
    const rawSlug = get("slug");
    const sanitizedSlug = (rawSlug || name)
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-") // Replace spaces with -
      .replace(/[^\w-]+/g, "") // Remove all non-word chars
      .replace(/--+/g, "-") // Replace multiple - with single -
      .replace(/^-+/, "") // Trim - from start of text
      .replace(/-+$/, ""); // Trim - from end of text

    const payload = {
      name: name,
      slug: sanitizedSlug,
      description: get("description"),
      category: get("category"),
      imageUrl: imageUrl,
      priceCents: Math.round(Number(get("price")) * 1000),
      collectionId: get("collectionId") ? Number(get("collectionId")) : null,
    };

    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      setStatus("success");
      setTimeout(() => router.push("/account"), 2000);
    } else {
      const data = await res.json();
      setErrorMsg(data.error ?? "Failed to add product.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <section className="section section--ivory">
        <div className="container page-hero" style={{ textAlign: "center" }}>
          <div className="label gold">Success</div>
          <h1 className="headline">Product <em>submitted</em></h1>
          <p className="muted">Your product has been added and is pending review by our curators.</p>
          <Link href="/account" className="btn primary" style={{ marginTop: "30px" }}>Back to Account</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section section--ivory">
      <div className="container page-hero">
        <div className="label gold">Curator Space</div>
        <h1 className="headline">Add your <em>creation</em></h1>
        <p className="muted">Submit a new product to the Steeka intelligence catalog.</p>
      </div>

      <div className="container">
        <form className="admin-form" onSubmit={handleSubmit} style={{ maxWidth: "800px", margin: "0 auto", background: "white", padding: "40px", borderRadius: "8px", boxShadow: "0 10px 30px rgba(0,0,0,0.05)" }}>
          <div className="admin-form__row">
            <div className="admin-form__group">
              <label className="admin-form__label">Product Name *</label>
              <input name="name" className="admin-form__input" required placeholder="e.g. Handmade Leather Tote" style={{ border: "1px solid #ddd", padding: "12px" }} />
            </div>
            <div className="admin-form__group">
              <label className="admin-form__label">Category *</label>
              <input name="category" className="admin-form__input" required placeholder="e.g. Accessories" style={{ border: "1px solid #ddd", padding: "12px" }} />
            </div>
          </div>

          <div className="admin-form__group">
            <label className="admin-form__label">Description *</label>
            <textarea name="description" className="admin-form__textarea" required placeholder="Describe your product's unique value..." style={{ border: "1px solid #ddd", padding: "12px", minHeight: "120px" }} />
          </div>

          <div className="admin-form__group">
            <label className="admin-form__label">Product Image *</label>
            <ImageUpload onUpload={setImageUrl} />
          </div>

          <div className="admin-form__row">
            <div className="admin-form__group">
              <label className="admin-form__label">Price (TND) *</label>
              <input name="price" className="admin-form__input" required type="number" step="0.001" min="0" placeholder="0.000" style={{ border: "1px solid #ddd", padding: "12px" }} />
            </div>
            <div className="admin-form__group">
              <label className="admin-form__label">Collection</label>
              <select name="collectionId" className="admin-form__select" style={{ border: "1px solid #ddd", padding: "12px" }}>
                <option value="">None</option>
                {collections.map((col) => (
                  <option key={col.id} value={col.id}>{col.name}</option>
                ))}
              </select>
            </div>
          </div>

          {status === "error" && <p className="admin-form__error" style={{ color: "#c0392b", marginTop: "10px" }}>{errorMsg}</p>}

          <div className="admin-form__actions" style={{ marginTop: "30px", display: "flex", gap: "15px" }}>
            <button type="submit" className="btn primary" disabled={status === "saving"}>
              {status === "saving" ? "Submitting…" : "Submit Product"}
            </button>
            <Link href="/account" className="btn outline">Cancel</Link>
          </div>
        </form>
      </div>
    </section>
  );
}
