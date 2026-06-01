"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import "./admin.css";

const navItems = [
  { label: "Dashboard", href: "/admin", icon: "📊" },
  { label: "Products", href: "/admin/products", icon: "👗" },
  { label: "Collections", href: "/admin/collections", icon: "🗂️" },
  { label: "Orders", href: "/admin/orders", icon: "📦" },
  { label: "Messages", href: "/admin/messages", icon: "✉️" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function checkAuth() {
    try {
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        const data = await res.json();
        if (data.user && data.user.role === "ADMIN") {
          setUser(data.user);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    checkAuth();
  }, []);

  async function handleLogin(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok && data.user) {
        if (data.user.role === "ADMIN") {
          setUser(data.user);
          window.dispatchEvent(new CustomEvent("steeka:auth_changed"));
        } else {
          setError("Access denied: Not an administrator");
        }
      } else {
        setError(data.error || "Invalid credentials");
      }
    } catch {
      setError("Failed to connect to authentication service");
    }
  }

  async function handleLogout() {
    setLoading(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      window.dispatchEvent(new CustomEvent("steeka:auth_changed"));
      router.push("/");
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="admin-gate">
        <div className="admin-gate__card">
          <p style={{ color: "#fff", fontFamily: "var(--font-body)" }}>Verifying administrator credentials…</p>
        </div>
      </div>
    );
  }

  if (!user || user.role !== "ADMIN") {
    return (
      <div className="admin-gate">
        <div className="admin-gate__card">
          <div className="admin-gate__logo">stee<span>k</span>a</div>
          <div className="admin-gate__title">Back Office Gate</div>
          <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <input
              type="email"
              placeholder="Admin Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoFocus
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#fff",
                padding: "10px",
                fontFamily: "var(--font-body)",
                fontSize: "14px",
                outline: "none"
              }}
            />
            <input
              type="password"
              placeholder="Admin Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#fff",
                padding: "10px",
                fontFamily: "var(--font-body)",
                fontSize: "14px",
                outline: "none"
              }}
            />
            <button type="submit" style={{ cursor: "pointer" }}>Enter →</button>
            {error && <p className="admin-gate__error">{error}</p>}
          </form>
          <div style={{ marginTop: "20px" }}>
            <Link href="/" style={{ color: "var(--gold)", textDecoration: "none", fontSize: "12px", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              ← Return to Storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-sidebar__logo">stee<span>k</span>a</div>
        <div className="admin-sidebar__label">Back Office</div>
        <nav className="admin-nav">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`admin-nav__item ${pathname === item.href ? "active" : ""}`}
            >
              <span className="admin-nav__icon">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="admin-sidebar__footer">
          <Link href="/" className="admin-nav__item">
            <span className="admin-nav__icon">🌐</span>
            View Store
          </Link>
          <button className="admin-nav__item admin-logout" onClick={handleLogout}>
            <span className="admin-nav__icon">🚪</span>
            Logout
          </button>
        </div>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}
