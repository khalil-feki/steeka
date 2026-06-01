"use client";

import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/format";

type Order = {
  id: number;
  user: { name: string | null; email: string; phoneNumber?: string | null };
  totalCents: number;
  phoneNumber?: string | null;
  status: string;
  createdAt: string;
  items: { product: { name: string }; quantity: number; priceCents: number }[];
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/orders")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setOrders(data);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <div className="admin-page-title">Client Orders</div>
          <div className="admin-page-sub">Track and manage purchase history</div>
        </div>
      </div>

      {loading ? (
        <p>Loading orders…</p>
      ) : orders.length === 0 ? (
        <div className="admin-empty">
          <p>No orders found.</p>
        </div>
      ) : (
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Date</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
                <th>Items</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div>{order.user.name || "N/A"}</div>
                    <div className="muted" style={{ textTransform: "lowercase", fontSize: "10px" }}>{order.user.email}</div>
                    <div style={{ fontSize: "10px", color: "var(--gold)" }}>{order.phoneNumber || order.user.phoneNumber || "No phone"}</div>
                  </td>
                  <td><strong>{formatPrice(order.totalCents)}</strong></td>
                  <td>
                    <span className={`admin-badge admin-badge--${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>
                    <ul style={{ listStyle: "none", fontSize: "12px" }}>
                      {order.items.map((item, i) => (
                        <li key={i}>
                          {item.quantity}x {item.product.name}
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
