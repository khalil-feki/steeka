import Link from "next/link";

export default function WishlistPage() {
  return (
    <section className="section section--ivory">
      <div className="container page-hero">
        <div className="label gold">Wishlist</div>
        <h1 className="headline">Saved <em>intentions</em></h1>
        <p className="muted">Keep track of the pieces you want to brief next.</p>
      </div>
      <div className="container">
        <div className="collection-card">
          <p className="muted">You have no items in your wishlist.</p>
          <Link href="/collections" className="btn primary">
            Browse Drops
          </Link>
        </div>
      </div>
    </section>
  );
}
