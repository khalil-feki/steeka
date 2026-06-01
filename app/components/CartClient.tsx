"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/format";
import IonIcon from "@/app/components/IonIcon";

type Product = {
  id: number;
  name: string;
  slug: string;
  category: string;
  imageUrl: string;
  priceCents: number;
};

type CartItemState = {
  productId: number;
  quantity: number;
  product: Product;
};

export default function CartClient() {
  const [cartItems, setCartItems] = useState<CartItemState[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [checkoutStatus, setCheckoutStatus] = useState<"idle" | "processing" | "success">("idle");

  async function loadCart() {
    setLoading(true);
    try {
      const authRes = await fetch("/api/auth/me");
      if (!authRes.ok) {
        setIsLoggedIn(false);
        setCartItems([]);
        return;
      }
      const authData = await authRes.json();
      
      if (authData.user) {
        setIsLoggedIn(true);
        const cartRes = await fetch("/api/cart");
        if (cartRes.ok) {
          const cartData = await cartRes.json();
          setCartItems(cartData.cartItems);
        }
      } else {
        setIsLoggedIn(false);
        const rawCart = localStorage.getItem("steeka_cart");
        if (rawCart) {
          const localCart = JSON.parse(rawCart);
          if (Array.isArray(localCart) && localCart.length > 0) {
            const productsRes = await fetch("/api/products");
            if (productsRes.ok) {
              const allProducts: Product[] = await productsRes.json();
              const items: CartItemState[] = localCart
                .map((item: any) => {
                  const product = allProducts.find((p) => p.id === Number(item.productId));
                  if (!product) return null;
                  return {
                    productId: product.id,
                    quantity: Number(item.quantity),
                    product,
                  };
                })
                .filter(Boolean) as CartItemState[];
              setCartItems(items);
            }
          } else {
            setCartItems([]);
          }
        } else {
          setCartItems([]);
        }
      }
    } catch (error) {
      console.error("Failed to load cart:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCart();
  }, []);

  async function updateQuantity(productId: number, newQty: number) {
    if (newQty < 1) return;
    setCartItems((prev) =>
      prev.map((item) => (item.productId === productId ? { ...item, quantity: newQty } : item))
    );

    try {
      if (isLoggedIn) {
        await fetch("/api/cart", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId, quantity: newQty }),
        });
      } else {
        const rawCart = localStorage.getItem("steeka_cart") ?? "[]";
        let localCart = JSON.parse(rawCart);
        if (Array.isArray(localCart)) {
          const item = localCart.find((i: any) => Number(i.productId) === productId);
          if (item) {
            item.quantity = newQty;
            localStorage.setItem("steeka_cart", JSON.stringify(localCart));
          }
        }
      }
      window.dispatchEvent(new CustomEvent("steeka:cart_updated"));
    } catch (error) {
      console.error("Failed to update quantity:", error);
      loadCart();
    }
  }

  async function removeItem(productId: number) {
    setCartItems((prev) => prev.filter((item) => item.productId !== productId));
    try {
      if (isLoggedIn) {
        await fetch(`/api/cart?productId=${productId}`, {
          method: "DELETE",
        });
      } else {
        const rawCart = localStorage.getItem("steeka_cart") ?? "[]";
        let localCart = JSON.parse(rawCart);
        if (Array.isArray(localCart)) {
          localCart = localCart.filter((i: any) => Number(i.productId) !== productId);
          localStorage.setItem("steeka_cart", JSON.stringify(localCart));
        }
      }
      window.dispatchEvent(new CustomEvent("steeka:cart_updated"));
    } catch (error) {
      console.error("Failed to remove item:", error);
      loadCart();
    }
  }

  async function handleCheckout() {
    if (cartItems.length === 0) return;
    setCheckoutStatus("processing");
    try {
      if (isLoggedIn) {
        const res = await fetch("/api/orders", {
          method: "POST",
        });
        if (!res.ok) throw new Error("Order creation failed");
      } else {
        localStorage.removeItem("steeka_cart");
      }
      setCartItems([]);
      window.dispatchEvent(new CustomEvent("steeka:cart_updated"));
      setCheckoutStatus("success");
    } catch (error) {
      console.error("Checkout failed:", error);
      setCheckoutStatus("idle");
      alert("Checkout failed. Please try again.");
    }
  }

  const subtotalCents = cartItems.reduce((acc, item) => acc + item.product.priceCents * item.quantity, 0);

  if (loading) {
    return (
      <section className="section section--ivory">
        <div className="container page-hero">
          <div className="label gold">Cart</div>
          <h1 className="headline">Loading <em>selection</em></h1>
          <p className="muted">Retrieving your curated items...</p>
        </div>
      </section>
    );
  }

  if (checkoutStatus === "success") {
    return (
      <section className="section section--ivory">
        <div className="container page-hero" style={{ textAlign: "center", padding: "80px 0" }}>
          <div className="label gold" style={{ fontSize: "16px", marginBottom: "20px" }}>✔ Order Placed</div>
          <h1 className="headline">Curated order <em>received</em></h1>
          <p className="muted" style={{ maxWidth: "500px", margin: "15px auto 40px auto", lineHeight: "1.6" }}>
            Thank you for your selection. A Steeka personal branding representative will contact you shortly to coordinate sizing, styling configurations, and hand delivery details.
          </p>
          <Link href="/collections" className="btn primary">
            Continue Exploring
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section section--ivory">
      <div className="container page-hero">
        <div className="label gold">Cart</div>
        <h1 className="headline">Your <em>curated selection</em></h1>
        <p className="muted">Review your items before finalizing your strategic brief.</p>
      </div>

      <div className="container">
        {cartItems.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <p className="muted">Your cart is currently empty.</p>
            <Link href="/collections" className="btn primary" style={{ marginTop: "20px" }}>
              Explore Collections
            </Link>
          </div>
        ) : (
          <div className="cart-layout" style={{ display: "grid", gridTemplateColumns: "1fr 350px", gap: "60px" }}>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.productId} className="cart-item">
                  <div className="cart-item__media">
                    <Image
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      width={120}
                      height={160}
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div className="cart-item__info">
                    <div className="label gold" style={{ fontSize: "10px" }}>{item.product.category}</div>
                    <h3 style={{ fontFamily: "var(--font-display)", fontSize: "20px", margin: "5px 0" }}>
                      {item.product.name}
                    </h3>
                    <div className="cart-item__price">{formatPrice(item.product.priceCents)}</div>
                    <div className="cart-item__actions" style={{ marginTop: "15px", display: "flex", alignItems: "center", gap: "20px" }}>
                      <div className="quantity-selector" style={{ display: "flex", alignItems: "center", border: "1px solid rgba(0,0,0,0.1)", borderRadius: "4px" }}>
                        <button 
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          style={{ padding: "5px 12px", border: "none", background: "none", cursor: "pointer" }}
                        >
                          -
                        </button>
                        <span style={{ padding: "0 10px", minWidth: "30px", textAlign: "center", fontSize: "14px" }}>
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          style={{ padding: "5px 12px", border: "none", background: "none", cursor: "pointer" }}
                        >
                          +
                        </button>
                      </div>
                      <button 
                        onClick={() => removeItem(item.productId)}
                        className="muted"
                        style={{ background: "none", border: "none", cursor: "pointer", textDecoration: "underline", fontSize: "11px" }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="cart-item__total" style={{ textAlign: "right", fontWeight: "600" }}>
                    {formatPrice(item.product.priceCents * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="collection-card" style={{ padding: "30px", position: "sticky", top: "120px" }}>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "24px", marginBottom: "20px" }}>Summary</h3>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", fontSize: "14px" }}>
                  <span className="muted">Subtotal</span>
                  <span>{formatPrice(subtotalCents)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", fontSize: "14px" }}>
                  <span className="muted">Shipping</span>
                  <span className="gold">Complimentary</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", margin: "20px 0", paddingTop: "20px", borderTop: "1px solid rgba(0,0,0,0.1)", fontWeight: "600" }}>
                  <span>Total</span>
                  <span style={{ fontSize: "20px" }}>{formatPrice(subtotalCents)}</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="btn primary" 
                  style={{ width: "100%", marginTop: "10px" }}
                  disabled={checkoutStatus === "processing"}
                >
                  {checkoutStatus === "processing" ? "Processing..." : "Finalize Selection"}
                </button>
                <p className="muted" style={{ fontSize: "10px", marginTop: "15px", textAlign: "center", lineHeight: "1.4" }}>
                  Taxes and final delivery details will be confirmed during your personal branding consultation.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
