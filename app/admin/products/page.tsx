"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatPrice } from "@/lib/format";

type Product = {
  id: number;
  name: string;
  slug: string;
  category: string;
  badge?: string | null;
  imageUrl: string;
  priceCents: number;
  collection?: { name: string } | null;
  user?: { name: string | null; email: string; phoneNumber?: string | null } | null;
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [alert, setAlert] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/admin/products");
    setProducts(await res.json());
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function handleDelete(id: number) {
    if (!confirm("Delete this product? This cannot be undone.")) return;
    setDeleteId(id);
    const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      setAlert({ type: "success", msg: "Product deleted." });
      await load();
    } else {
      setAlert({ type: "error", msg: "Failed to delete product." });
    }
    setDeleteId(null);
    setTimeout(() => setAlert(null), 4000);
  }

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <div className="admin-page-title">Products</div>
          <div className="admin-page-sub">{products.length} items in catalogue</div>
        </div>
        <Link href="/admin/products/new" className="admin-btn admin-btn--primary">
          ＋ New Product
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
                <th>Category</th>
                <th>Added By</th>
                <th>Collection</th>
                <th>Badge</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={product.imageUrl} alt={product.name} className="admin-table__img" />
                  </td>
                  <td style={{ color: "#f5f0e8" }}>{product.name}</td>
                  <td>{product.category}</td>
                  <td>
                    {product.user ? (
                      <div>
                        <div>{product.user.name || "User"}</div>
                        <div className="muted" style={{ fontSize: "10px", textTransform: "lowercase" }}>{product.user.email}</div>
                        <div style={{ fontSize: "10px", color: "var(--gold)" }}>{product.user.phoneNumber || ""}</div>
                      </div>
                    ) : (
                      <span className="admin-badge admin-badge--gold">ADMIN</span>
                    )}
                  </td>
                  <td>{product.collection?.name ?? <span style={{ color: "#3a3a3a" }}>—</span>}</td>
                  <td>
                    {product.badge ? (
                      <span className={`admin-badge admin-badge--${product.badge === "Sale" ? "dark" : "gold"}`}>
                        {product.badge}
                      </span>
                    ) : "—"}
                  </td>
                  <td>{formatPrice(product.priceCents)}</td>
                  <td>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <Link href={`/admin/products/${product.id}/edit`} className="admin-btn admin-btn--outline admin-btn--sm">
                        Edit
                      </Link>
                      <button
                        className="admin-btn admin-btn--danger admin-btn--sm"
                        onClick={() => handleDelete(product.id)}
                        disabled={deleteId === product.id}
                      >
                        {deleteId === product.id ? "…" : "Delete"}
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
