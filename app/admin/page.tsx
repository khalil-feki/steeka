"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Stats = {
  totalProducts: number;
  totalCollections: number;
  categories: number;
};

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    async function loadStats() {
      const [productsRes, collectionsRes] = await Promise.all([
        fetch("/api/admin/products"),
        fetch("/api/admin/collections"),
      ]);
      const products = await productsRes.json();
      const collections = await collectionsRes.json();
      const categories = new Set(products.map((p: { category: string }) => p.category)).size;
      setStats({ totalProducts: products.length, totalCollections: collections.length, categories });
    }
    loadStats();
  }, []);

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <div className="admin-page-title">Dashboard</div>
          <div className="admin-page-sub">Overview of your steeka catalogue</div>
        </div>
      </div>

      <div className="admin-stats">
        <div className="admin-stat-card">
          <div className="admin-stat-card__value">{stats?.totalProducts ?? "—"}</div>
          <div className="admin-stat-card__label">Total Products</div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-card__value">{stats?.totalCollections ?? "—"}</div>
          <div className="admin-stat-card__label">Collections</div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-card__value">{stats?.categories ?? "—"}</div>
          <div className="admin-stat-card__label">Categories</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        <div className="admin-table-wrap" style={{ padding: "24px" }}>
          <div className="admin-page-sub" style={{ marginBottom: "16px" }}>Quick actions</div>
          <div style={{ display: "grid", gap: "12px" }}>
            <Link href="/admin/products/new" className="admin-btn admin-btn--primary">
              ＋ Add New Product
            </Link>
            <Link href="/admin/collections/new" className="admin-btn admin-btn--outline">
              ＋ Add New Collection
            </Link>
            <Link href="/admin/products" className="admin-btn admin-btn--outline">
              📋 Manage Products
            </Link>
            <Link href="/admin/collections" className="admin-btn admin-btn--outline">
              🗂️ Manage Collections
            </Link>
          </div>
        </div>
        <div className="admin-table-wrap" style={{ padding: "24px" }}>
          <div className="admin-page-sub" style={{ marginBottom: "16px" }}>System info</div>
          <div style={{ display: "grid", gap: "10px", fontSize: "12px", color: "#7a7a7a" }}>
            <div>🟢 Dev server running</div>
            <div>🗄️ MySQL via Docker</div>
            <div>⚡ Next.js 16 + Turbopack</div>
            <div>🔧 Prisma ORM connected</div>
          </div>
        </div>
      </div>
    </div>
  );
}
