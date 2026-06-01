"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Collection = {
  id: number;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
};

export default function EditCollectionPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [collection, setCollection] = useState<Collection | null>(null);
  const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    async function load() {
      const { id } = await params;
      const res = await fetch(`/api/admin/collections/${id}`);
      setCollection(await res.json());
    }
    load();
  }, [params]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!collection) return;
    setStatus("saving");
    const form = event.currentTarget;
    const get = (name: string) => (form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement).value;

    const payload = {
      name: get("name"),
      slug: get("slug"),
      description: get("description"),
      imageUrl: get("imageUrl"),
    };

    const res = await fetch(`/api/admin/collections/${collection.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      router.push("/admin/collections");
    } else {
      const data = await res.json();
      setErrorMsg(data.error ?? "Failed to update collection.");
      setStatus("error");
    }
  }

  if (!collection) {
    return <div style={{ color: "#5a5a5a", padding: "40px" }}>Loading…</div>;
  }

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <div className="admin-page-title">Edit Collection</div>
          <div className="admin-page-sub">{collection.name}</div>
        </div>
        <Link href="/admin/collections" className="admin-btn admin-btn--outline">← Back</Link>
      </div>

      <form className="admin-form" onSubmit={handleSubmit}>
        <div className="admin-form__row">
          <div className="admin-form__group">
            <label className="admin-form__label">Collection Name *</label>
            <input name="name" className="admin-form__input" required defaultValue={collection.name} />
          </div>
          <div className="admin-form__group">
            <label className="admin-form__label">Slug *</label>
            <input name="slug" className="admin-form__input" required defaultValue={collection.slug} />
          </div>
        </div>

        <div className="admin-form__group">
          <label className="admin-form__label">Description *</label>
          <textarea name="description" className="admin-form__textarea" required defaultValue={collection.description} />
        </div>

        <div className="admin-form__group">
          <label className="admin-form__label">Cover Image URL *</label>
          <input name="imageUrl" className="admin-form__input" required type="url" defaultValue={collection.imageUrl} />
        </div>

        {status === "error" && <p className="admin-form__error">{errorMsg}</p>}

        <div className="admin-form__actions">
          <button type="submit" className="admin-btn admin-btn--primary" disabled={status === "saving"}>
            {status === "saving" ? "Saving…" : "Save Changes"}
          </button>
          <Link href="/admin/collections" className="admin-btn admin-btn--outline">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
