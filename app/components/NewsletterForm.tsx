"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!email) return;
    // In production: POST to newsletter API
    setStatus("success");
    setEmail("");
    setTimeout(() => setStatus("idle"), 5000);
  }

  if (status === "success") {
    return (
      <div className="newsletter-form">
        <p style={{ color: "var(--gold)", fontSize: "12px", letterSpacing: "0.2em", textTransform: "uppercase" }}>
          ✦ You&apos;re on the list. Intelligence incoming.
        </p>
      </div>
    );
  }

  return (
    <form className="newsletter-form" onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Email address"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button className="btn primary" type="submit">
        Subscribe →
      </button>
      <div className="newsletter-note">We respect your privacy. Unsubscribe anytime.</div>
    </form>
  );
}
