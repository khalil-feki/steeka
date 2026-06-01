"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type ContactMessage = {
  id: number;
  brand: string;
  contact?: string | null;
  email: string;
  phoneNumber?: string | null;
  overview: string;
  createdAt: string;
};

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/messages")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setMessages(data);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <div className="admin-page-title">Contact Messages</div>
          <div className="admin-page-sub">Review client inquiries and briefs</div>
        </div>
      </div>

      {loading ? (
        <p>Loading messages…</p>
      ) : messages.length === 0 ? (
        <div className="admin-empty">
          <p>No messages found.</p>
        </div>
      ) : (
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Brand / Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Contact</th>
                <th>Overview</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((msg) => (
                <tr key={msg.id}>
                  <td>{new Date(msg.createdAt).toLocaleDateString()}</td>
                  <td><strong>{msg.brand}</strong></td>
                  <td>{msg.email}</td>
                  <td>{msg.phoneNumber || "-"}</td>
                  <td>{msg.contact || "-"}</td>
                  <td style={{ maxWidth: "300px", whiteSpace: "normal" }}>{msg.overview}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
