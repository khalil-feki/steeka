"use client";

import { useState, useEffect } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          if (data.user) setUser(data.user);
        }
      } catch (err) {
        console.error("Check auth failed:", err);
      }
    }
    checkAuth();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;
    const brandInput = form.elements.namedItem("brand") as HTMLInputElement;
    const contactInput = form.elements.namedItem("contact") as HTMLInputElement;
    const emailInput = form.elements.namedItem("email") as HTMLInputElement;
    const phoneInput = form.elements.namedItem("phoneNumber") as HTMLInputElement;
    const overviewInput = form.elements.namedItem("overview") as HTMLTextAreaElement;

    const data = {
      brand: brandInput.value,
      contact: contactInput.value,
      email: user?.email || emailInput?.value || "",
      phoneNumber: user?.phoneNumber || phoneInput?.value || "",
      overview: overviewInput.value,
    };
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="section section--ivory">
      <div className="container page-hero">
        <div className="label gold">Contact</div>
        <h1 className="headline">Begin a <em>brief</em></h1>
        <p className="muted">Tell us about your next launch, campaign, or editorial drop.</p>
      </div>
      <div className="container">
        {status === "success" ? (
          <div className="collection-card form-grid">
            <div className="label gold">Brief received</div>
            <h2 className="headline">Thank you. <em>We&apos;ll be in touch.</em></h2>
            <p className="muted">Our creative intelligence team will review your brief and respond within 48 hours.</p>
            <button className="btn outline" onClick={() => setStatus("idle")}>Send another brief</button>
          </div>
        ) : (
          <form className="collection-card form-grid" onSubmit={handleSubmit}>
            <div className="form-row">
              <input name="brand" type="text" placeholder="Brand name" required />
              <input name="contact" type="text" placeholder="Contact person" defaultValue={user?.name || ""} required />
            </div>
            <div className="form-row">
              {!user && <input name="email" type="email" placeholder="Email address" required />}
              {!user?.phoneNumber && <input name="phoneNumber" type="tel" placeholder="Phone number" required />}
            </div>
            <textarea name="overview" placeholder="Project overview" required></textarea>
            <button type="submit" className="btn primary" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send Brief"}
            </button>
            {status === "error" && (
              <p style={{ color: "#c0392b", fontSize: "12px", letterSpacing: "0.1em" }}>
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
