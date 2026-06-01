"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type User = {
  id: number;
  email: string;
  name: string | null;
  phoneNumber: string | null;
  role: string;
  createdAt: string;
};

export default function AccountClient() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isRegister, setIsRegister] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  
  // Form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const [status, setStatus] = useState<"idle" | "loading" | "error" | "success">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          if (data.user) {
            setUser(data.user);
            setName(data.user.name || "");
            setPhoneNumber(data.user.phoneNumber || "");
            setEmail(data.user.email || "");
          }
        }
      } catch (err) {
        console.error("Check auth failed:", err);
      } finally {
        setLoading(false);
      }
    }
    checkAuth();
  }, []);

  async function syncLocalCart() {
    try {
      const rawCart = localStorage.getItem("steeka_cart");
      if (!rawCart) return;

      const items = JSON.parse(rawCart);
      if (Array.isArray(items) && items.length > 0) {
        await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ items }),
        });
        localStorage.removeItem("steeka_cart");
        window.dispatchEvent(new CustomEvent("steeka:cart_updated"));
      }
    } catch (error) {
      console.error("Failed to sync guest cart:", error);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const endpoint = isRegister ? "/api/auth/register" : "/api/auth/login";
    const payload = isRegister ? { email, password, name, phoneNumber } : { email, password };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(data.error || "Authentication failed. Please verify your details.");
        return;
      }

      if (data.user) {
        setUser(data.user);
        setName(data.user.name || "");
        setPhoneNumber(data.user.phoneNumber || "");
        setEmail(data.user.email || "");
      }
      setStatus("success");
      await syncLocalCart();
      window.dispatchEvent(new CustomEvent("steeka:auth_changed"));

      if (data.user.role === "ADMIN") {
        router.push("/admin");
      } else {
        router.push("/");
      }
    } catch (err) {
      console.error("Auth request error:", err);
      setStatus("error");
      setErrorMessage("Network error. Please try again later.");
    }
  }

  async function handleUpdateProfile(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/auth/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phoneNumber, email }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(data.error || "Failed to update profile.");
        return;
      }

      setUser(data.user);
      setIsEditing(false);
      setStatus("success");
      setTimeout(() => setStatus("idle"), 2000);
    } catch (err) {
      console.error("Profile update error:", err);
      setStatus("error");
      setErrorMessage("Network error. Please try again later.");
    }
  }

  async function handleLogout() {
    setLoading(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      window.dispatchEvent(new CustomEvent("steeka:auth_changed"));
      window.dispatchEvent(new CustomEvent("steeka:cart_updated"));
      router.push("/");
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <section className="section section--ivory">
        <div className="container page-hero" style={{ textAlign: "center", padding: "100px 0" }}>
          <p className="muted">Retrieving credentials…</p>
        </div>
      </section>
    );
  }

  if (user) {
    return (
      <section className="section section--ivory">
        <div className="container page-hero">
          <div className="label gold">Client Portal</div>
          <h1 className="headline">Welcome back, <em>{user.name || "Client"}</em></h1>
          <p className="muted">Access your personalized tools and brand settings.</p>
        </div>
        <div className="container">
          <div className="collection-card" style={{ maxWidth: "600px", margin: "0 auto", padding: "40px" }}>
            <div style={{ marginBottom: "30px", borderBottom: "1px solid rgba(0,0,0,0.05)", paddingBottom: "20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "28px" }}>Profile Overview</h3>
                <button 
                  onClick={() => setIsEditing(!isEditing)} 
                  className="btn outline" 
                  style={{ padding: "8px 16px", fontSize: "12px" }}
                >
                  {isEditing ? "Cancel" : "Edit Profile"}
                </button>
              </div>

              {isEditing ? (
                <form className="form-grid" onSubmit={handleUpdateProfile}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                    <div>
                      <label className="muted" style={{ display: "block", marginBottom: "5px" }}>Full Name</label>
                      <input 
                        type="text" 
                        value={name} 
                        onChange={(e) => setName(e.target.value)} 
                        placeholder="Your full name"
                        style={{ width: "100%", padding: "10px", background: "var(--input-bg)", border: "1px solid var(--border-color)", color: "var(--text)" }}
                      />
                    </div>
                    <div>
                      <label className="muted" style={{ display: "block", marginBottom: "5px" }}>Email Address</label>
                      <input 
                        type="email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        placeholder="Email address"
                        style={{ width: "100%", padding: "10px", background: "var(--input-bg)", border: "1px solid var(--border-color)", color: "var(--text)" }}
                      />
                    </div>
                    <div>
                      <label className="muted" style={{ display: "block", marginBottom: "5px" }}>Phone Number</label>
                      <input 
                        type="tel" 
                        value={phoneNumber} 
                        onChange={(e) => setPhoneNumber(e.target.value)} 
                        placeholder="Phone number"
                        style={{ width: "100%", padding: "10px", background: "var(--input-bg)", border: "1px solid var(--border-color)", color: "var(--text)" }}
                      />
                    </div>
                    <button type="submit" className="btn primary" disabled={status === "loading"} style={{ marginTop: "10px" }}>
                      {status === "loading" ? "Saving..." : "Save Changes"}
                    </button>
                    {status === "error" && <p style={{ color: "#c0392b", fontSize: "12px" }}>{errorMessage}</p>}
                    {status === "success" && <p style={{ color: "#2ecc71", fontSize: "12px" }}>Profile updated successfully!</p>}
                  </div>
                </form>
              ) : (
                <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: "10px 20px", fontSize: "14px", lineHeight: "1.6" }}>
                  <span className="muted">Email:</span>
                  <strong>{user.email}</strong>
                  
                  <span className="muted">Phone:</span>
                  <strong>{user.phoneNumber || "—"}</strong>
                  
                  <span className="muted">Account Type:</span>
                  <strong style={{ color: user.role === "ADMIN" ? "var(--gold)" : "inherit" }}>
                    {user.role}
                  </strong>
                  
                  <span className="muted">Registered:</span>
                  <span>{new Date(user.createdAt).toLocaleDateString()}</span>
                </div>
              )}
            </div>

            <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
              {user.role === "ADMIN" && (
                <Link href="/admin" className="btn primary">
                  Go to Admin Panel
                </Link>
              )}
              <Link href="/account/orders" className="btn primary">
                Purchase History
              </Link>
              <Link href="/account/messages" className="btn primary">
                My Briefs
              </Link>
              {user.role !== "ADMIN" && (
                <Link href="/account/add-product" className="btn primary">
                  Add New Product
                </Link>
              )}
              <Link href="/cart" className="btn outline">
                My Shopping Cart
              </Link>
              <button onClick={handleLogout} className="btn outline" style={{ border: "1px solid #c0392b", color: "#c0392b" }}>
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section section--ivory">
      <div className="container page-hero">
        <div className="label gold">Authentication</div>
        <h1 className="headline">
          {isRegister ? "Join the " : "Access the "} 
          <em>steeka circle</em>
        </h1>
        <p className="muted">
          {isRegister 
            ? "Create an account to track your briefs and acquisitions." 
            : "Sign in to manage your professional fashion profile."}
        </p>
      </div>

      <div className="container">
        <form className="collection-card form-grid" onSubmit={handleSubmit} style={{ maxWidth: "500px", margin: "0 auto" }}>
          {isRegister && (
            <React.Fragment>
              <input
                name="name"
                type="text"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <input
                name="phoneNumber"
                type="tel"
                placeholder="Phone number"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                required
              />
            </React.Fragment>
          )}
          <input
            name="email"
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="btn primary" disabled={status === "loading"}>
            {status === "loading" ? "Processing…" : isRegister ? "Sign Up" : "Sign In"}
          </button>

          {status === "error" && (
            <p style={{ color: "#c0392b", fontSize: "12px", letterSpacing: "0.1em", marginTop: "10px" }}>
              {errorMessage}
            </p>
          )}
        </form>

        <div style={{ textAlign: "center", marginTop: "30px" }}>
          <button 
            onClick={() => setIsRegister(!isRegister)}
            className="muted"
            style={{ border: "none", background: "none", cursor: "pointer", textDecoration: "underline" }}
          >
            {isRegister ? "Already have an account? Sign In" : "Don't have an account? Sign Up"}
          </button>
        </div>
      </div>
    </section>
  );
}
