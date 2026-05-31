import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section section--ivory">
      <div className="container page-hero">
        <div className="label gold">Not Found</div>
        <h1 className="headline">This page is <em>missing</em></h1>
        <p className="muted">The page you are looking for does not exist.</p>
        <Link href="/" className="btn primary">
          Return Home
        </Link>
      </div>
    </section>
  );
}
