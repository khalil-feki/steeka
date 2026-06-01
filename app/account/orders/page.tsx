"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatPrice } from "@/lib/format";

type OrderItem = {
  id: number;
  product: {
    name: string;
    imageUrl: string;
  };
  quantity: number;
  priceCents: number;
};

type Order = {
  id: number;
  totalCents: number;
  status: string;
  createdAt: string;
  items: OrderItem[];
};

export default function UserOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/orders")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setOrders(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section className="section section--ivory">
        <div className="container page-hero">
          <div className="label gold">Account</div>
          <h1 className="headline">Loading <em>history</em></h1>
        </div>
      </section>
    );
  }

  return (
    <section className="section section--ivory">
      <div className="container page-hero">
        <div className="label gold">Account</div>
        <h1 className="headline">Your <em>purchase history</em></h1>
        <p className="muted">Review your past curated acquisitions.</p>
        <Link href="/account" className="btn outline" style={{ marginTop: "20px" }}>
          Back to Profile
        </Link>
      </div>

      <div className="container">
        {orders.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <p className="muted">You haven't placed any orders yet.</p>
            <Link href="/collections" className="btn primary" style={{ marginTop: "20px" }}>
              Start Shopping
            </Link>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
            {orders.map((order) => (
              <div key={order.id} className="collection-card" style={{ padding: "30px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px", borderBottom: "1px solid rgba(0,0,0,0.05)", paddingBottom: "15px" }}>
                  <div>
                    <div className="label">Order #{order.id}</div>
                    <div style={{ fontSize: "14px", color: "var(--muted)" }}>{new Date(order.createdAt).toLocaleDateString()}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div className="label gold">{order.status}</div>
                    <div style={{ fontSize: "18px", fontWeight: "600" }}>{formatPrice(order.totalCents)}</div>
                  </div>
                </div>

                <div style={{ display: "grid", gap: "15px" }}>
                  {order.items.map((item) => (
                    <div key={item.id} style={{ display: "flex", gap: "15px", alignItems: "center" }}>
                      <img src={item.product.imageUrl} alt={item.product.name} style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "4px" }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: "500" }}>{item.product.name}</div>
                        <div className="muted" style={{ fontSize: "12px" }}>Quantity: {item.quantity}</div>
                      </div>
                      <div style={{ fontWeight: "500" }}>{formatPrice(item.priceCents * item.quantity)}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
