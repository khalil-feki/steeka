import Link from "next/link";

export default function CartPage() {
  return (
    <section className="section section--ivory">
      <div className="container page-hero">
        <div className="label gold">Cart</div>
        <h1 className="headline">Your <em>selection</em></h1>
        <p className="muted">Review your curated items and continue to checkout.</p>
      </div>
      <div className="container">
        <div className="collection-card">
          <p className="muted">Your cart is currently empty.</p>
          <Link href="/collections" className="btn primary">
            Explore Collections
          </Link>
        </div>
      </div>
    </section>
  );
}
