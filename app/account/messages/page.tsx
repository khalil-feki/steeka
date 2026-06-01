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

export default function UserMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/messages")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setMessages(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section className="section section--ivory">
        <div className="container page-hero">
          <div className="label gold">Account</div>
          <h1 className="headline">Loading <em>messages</em></h1>
        </div>
      </section>
    );
  }

  return (
    <section className="section section--ivory">
      <div className="container page-hero">
        <div className="label gold">Account</div>
        <h1 className="headline">Your <em>briefs</em></h1>
        <p className="muted">Review the project overviews you&apos;ve sent to our curators.</p>
        <Link href="/account" className="btn outline" style={{ marginTop: "20px" }}>
          Back to Profile
        </Link>
      </div>

      <div className="container">
        {messages.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <p className="muted">You haven&apos;t sent any briefs yet.</p>
            <Link href="/contact" className="btn primary" style={{ marginTop: "20px" }}>
              Start a Brief
            </Link>
          </div>
        ) : (
          <div style={{ display: "grid", gap: "20px" }}>
            {messages.map((msg) => (
              <div key={msg.id} className="collection-card" style={{ padding: "30px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", borderBottom: "1px solid rgba(0,0,0,0.05)", paddingBottom: "10px" }}>
                  <div>
                    <div className="label">Brief #{msg.id}</div>
                    <div style={{ fontSize: "14px", color: "var(--muted)" }}>{new Date(msg.createdAt).toLocaleDateString()}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div className="label gold">{msg.brand}</div>
                  </div>
                </div>
                <div style={{ fontSize: "15px", lineHeight: "1.6", color: "var(--text)" }}>
                  {msg.overview}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
