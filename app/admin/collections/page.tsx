"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Collection = {
  id: number;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  _count: { products: number };
};

export default function AdminCollectionsPage() {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [alert, setAlert] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/admin/collections");
    setCollections(await res.json());
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function handleDelete(id: number) {
    if (!confirm("Delete this collection? Products will be unlinked.")) return;
    setDeleteId(id);
    const res = await fetch(`/api/admin/collections/${id}`, { method: "DELETE" });
    if (res.ok) {
      setAlert({ type: "success", msg: "Collection deleted." });
      await load();
    } else {
      setAlert({ type: "error", msg: "Failed to delete. Remove linked products first." });
    }
    setDeleteId(null);
    setTimeout(() => setAlert(null), 4000);
  }

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <div className="admin-page-title">Collections</div>
          <div className="admin-page-sub">{collections.length} curated drops</div>
        </div>
        <Link href="/admin/collections/new" className="admin-btn admin-btn--primary">
          ＋ New Collection
        </Link>
      </div>

      {alert && (
        <div className={`admin-alert admin-alert--${alert.type}`} style={{ marginBottom: "20px" }}>
          {alert.msg}
        </div>
      )}

      <div className="admin-table-wrap">
        {loading ? (
          <div style={{ padding: "40px", textAlign: "center", color: "#5a5a5a" }}>Loading…</div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Slug</th>
                <th>Products</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {collections.map((col) => (
                <tr key={col.id}>
                  <td>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={col.imageUrl} alt={col.name} className="admin-table__img" />
                  </td>
                  <td style={{ color: "#f5f0e8" }}>{col.name}</td>
                  <td style={{ color: "#5a5a5a", fontFamily: "monospace" }}>{col.slug}</td>
                  <td>
                    <span className="admin-badge admin-badge--gold">{col._count.products}</span>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <Link href={`/admin/collections/${col.id}/edit`} className="admin-btn admin-btn--outline admin-btn--sm">
                        Edit
                      </Link>
                      <button
                        className="admin-btn admin-btn--danger admin-btn--sm"
                        onClick={() => handleDelete(col.id)}
                        disabled={deleteId === col.id}
                      >
                        {deleteId === col.id ? "…" : "Delete"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
