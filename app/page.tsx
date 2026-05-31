import Link from "next/link";
import prisma from "@/lib/prisma";
import ProductCard from "@/app/components/ProductCard";

export const dynamic = "force-dynamic";

const marqueeItems = [
  "Women's Fashion",
  "Men's Wear",
  "Fine Jewellery",
  "Luxury Perfume",
  "Designer Bags",
  "Cosmetics",
  "Steeka Editorial",
  "New Arrivals",
];

const categories = [
  {
    title: "Women's Fashion",
    count: "128 pieces",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Winter Wear",
    count: "64 pieces",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Eyewear",
    count: "22 pieces",
    image:
      "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Jewellery",
    count: "46 pieces",
    image:
      "https://images.unsplash.com/photo-1509872789202-8276f16d43c6?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Footwear",
    count: "39 pieces",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
  },
];

export default async function Home() {
  const newArrivals = await prisma.product.findMany({
    take: 4,
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      slug: true,
      description: true,
      category: true,
      badge: true,
      imageUrl: true,
      rating: true,
      priceCents: true,
      originalPriceCents: true,
      collectionId: true,
    },
  });
  const bestsellers = await prisma.product.findMany({
    take: 6,
    orderBy: { rating: "desc" },
    select: {
      id: true,
      name: true,
      slug: true,
      description: true,
      category: true,
      badge: true,
      imageUrl: true,
      rating: true,
      priceCents: true,
      originalPriceCents: true,
      collectionId: true,
    },
  });

  return (
    <>
      <section className="hero">
        <div className="hero-left">
          <div className="label hero-label reveal">Tunis, Tunisia</div>
          <h1 className="headline hero-title reveal">
            Designing <em>iconic</em> fashion futures.
          </h1>
          <p className="hero-copy reveal">
            Creative intelligence agency merging sharp analytical strategy with visionary design to craft the future of
            iconic fashion brands.
          </p>
          <div className="hero-cta reveal">
            <Link href="/contact" className="btn primary">
              Begin a Brief
            </Link>
            <Link href="/collections" className="btn outline">
              Explore Collections
            </Link>
          </div>
        </div>
        <div className="hero-right">
          <img
            src="https://images.unsplash.com/photo-1558618666-1ed45748f7ea?auto=format&fit=crop&w=1600&q=80"
            alt="steeka fashion hero"
          />
          <div className="hero-year">2026</div>
        </div>
      </section>

      <div className="marquee">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={`${item}-${index}`}>{item} ✦</span>
          ))}
        </div>
      </div>

      <section className="section section--ivory reveal">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="label gold">Categories</div>
              <h2 className="headline">The steeka <em>atelier</em> index</h2>
            </div>
            <Link href="/collections">All categories →</Link>
          </div>
          <div className="categories-grid">
            {categories.map((category, index) => (
              <Link
                className={`category-card ${index === 0 ? "category-card--large" : ""}`}
                href="/collections"
                key={category.title}
              >
                <img src={category.image} alt={category.title} />
                <div className="category-content">
                  <h3>{category.title}</h3>
                  <p>{category.count}</p>
                  <span>Explore →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream reveal">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="label gold">New Arrivals</div>
              <h2 className="headline">Fresh <em>intelligence</em> drops</h2>
            </div>
          </div>
        </div>
        <div className="products-grid">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="editorial reveal">
        <div className="editorial-image">
          <img
            src="https://images.unsplash.com/photo-1469334031218-5f4d27f2e1f1?auto=format&fit=crop&w=1400&q=80"
            alt="Editorial"
          />
        </div>
        <div className="editorial-content">
          <div className="label gold">Feature Editorial</div>
          <h2 className="headline">Summer Editorial <em>2026</em></h2>
          <p>Starting at $29.99. Crafted in-house for fashion houses with ambition.</p>
          <Link href="/collections" className="btn primary">
            Discover the Story
          </Link>
        </div>
      </section>

      <section className="section section--ivory reveal">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="label gold">Bestsellers</div>
              <h2 className="headline">The steeka <em>signal</em> list</h2>
            </div>
          </div>
          <div className="bestsellers-grid">
            <aside className="filter-panel">
              <div className="filter-group">
                <div className="filter-title">
                  Clothing <span>+</span>
                </div>
                <div className="filter-list">
                  <div>
                    Coats <span className="filter-pill">12</span>
                  </div>
                  <div>
                    Dresses <span className="filter-pill">24</span>
                  </div>
                  <div>
                    Tailoring <span className="filter-pill">18</span>
                  </div>
                </div>
              </div>
              <div className="filter-group">
                <div className="filter-title">
                  Footwear <span>+</span>
                </div>
                <div className="filter-list">
                  <div>
                    Heels <span className="filter-pill">9</span>
                  </div>
                  <div>
                    Boots <span className="filter-pill">11</span>
                  </div>
                </div>
              </div>
              <div className="filter-group">
                <div className="filter-title">
                  Jewellery <span>+</span>
                </div>
                <div className="filter-list">
                  <div>
                    Gold <span className="filter-pill">8</span>
                  </div>
                  <div>
                    Stones <span className="filter-pill">14</span>
                  </div>
                </div>
              </div>
              <div className="filter-group">
                <div className="filter-title">
                  Cosmetics <span>+</span>
                </div>
                <div className="filter-list">
                  <div>
                    Skin <span className="filter-pill">10</span>
                  </div>
                  <div>
                    Fragrance <span className="filter-pill">6</span>
                  </div>
                </div>
              </div>
            </aside>

            <div className="products-grid products-grid--three">
              {bestsellers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section newsletter reveal">
        <div className="container newsletter-inner">
          <div>
            <div className="label gold">Newsletter</div>
            <h2 className="headline">Intelligence in your <em>inbox</em></h2>
            <p className="muted">Strategy insights, fashion foresight, and editorial drops from steeka.</p>
          </div>
          <form className="newsletter-form">
            <input type="email" placeholder="Email address" required />
            <button className="btn primary" type="submit">
              Subscribe →
            </button>
            <div className="newsletter-note">We respect your privacy. Unsubscribe anytime.</div>
          </form>
        </div>
      </section>
    </>
  );
}
