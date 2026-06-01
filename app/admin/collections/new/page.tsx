"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewCollectionPage() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("saving");
    const form = event.currentTarget;
    const get = (name: string) => (form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement).value;

    const payload = {
      name: get("name"),
      slug: get("slug"),
      description: get("description"),
      imageUrl: get("imageUrl"),
    };

    const res = await fetch("/api/admin/collections", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      router.push("/admin/collections");
    } else {
      const data = await res.json();
      setErrorMsg(data.error ?? "Failed to create collection.");
      setStatus("error");
    }
  }

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <div className="admin-page-title">New Collection</div>
          <div className="admin-page-sub">Create a seasonal drop</div>
        </div>
        <Link href="/admin/collections" className="admin-btn admin-btn--outline">← Back</Link>
      </div>

      <form className="admin-form" onSubmit={handleSubmit}>
        <div className="admin-form__row">
          <div className="admin-form__group">
            <label className="admin-form__label">Collection Name *</label>
            <input name="name" className="admin-form__input" required placeholder="e.g. Resort 2027" />
          </div>
          <div className="admin-form__group">
            <label className="admin-form__label">Slug *</label>
            <input name="slug" className="admin-form__input" required placeholder="e.g. resort-2027" />
          </div>
        </div>

        <div className="admin-form__group">
          <label className="admin-form__label">Description *</label>
          <textarea name="description" className="admin-form__textarea" required placeholder="Short editorial description" />
        </div>

        <div className="admin-form__group">
          <label className="admin-form__label">Cover Image URL *</label>
          <input name="imageUrl" className="admin-form__input" required type="url" placeholder="https://images.unsplash.com/..." />
        </div>

        {status === "error" && <p className="admin-form__error">{errorMsg}</p>}

        <div className="admin-form__actions">
          <button type="submit" className="admin-btn admin-btn--primary" disabled={status === "saving"}>
            {status === "saving" ? "Saving…" : "Create Collection"}
          </button>
          <Link href="/admin/collections" className="admin-btn admin-btn--outline">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
