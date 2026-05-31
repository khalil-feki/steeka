import Link from "next/link";
import IonIcon from "@/app/components/IonIcon";

export default function MobileNav() {
  return (
    <nav className="mobile-nav" aria-label="Mobile navigation">
      <ul>
        <li>
          <Link href="/collections">
            <IonIcon name="menu-outline" />
            <span>Menu</span>
          </Link>
        </li>
        <li>
          <Link href="/collections">
            <IonIcon name="search-outline" />
            <span>Search</span>
          </Link>
        </li>
        <li>
          <Link href="/">
            <IonIcon name="home-outline" />
            <span>Home</span>
          </Link>
        </li>
        <li>
          <Link href="/wishlist">
            <IonIcon name="heart-outline" />
            <span>Wishlist</span>
          </Link>
        </li>
        <li>
          <Link href="/cart">
            <IonIcon name="bag-handle-outline" />
            <span>Bag</span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
