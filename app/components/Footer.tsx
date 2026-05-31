import Link from "next/link";
import IonIcon from "@/app/components/IonIcon";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-logo">
            stee<span className="logo__accent">k</span>a
          </div>
          <p className="footer-description">
            Creative intelligence agency merging sharp analytical strategy with visionary design to craft the future of
            iconic fashion brands.
          </p>
          <div className="footer-socials">
            <a href="#" aria-label="Instagram">
            <IonIcon name="logo-instagram" />
            </a>
            <a href="#" aria-label="Facebook">
            <IonIcon name="logo-facebook" />
            </a>
            <a href="#" aria-label="Twitter">
            <IonIcon name="logo-twitter" />
            </a>
            <a href="#" aria-label="LinkedIn">
            <IonIcon name="logo-linkedin" />
            </a>
          </div>
        </div>
        <div className="footer-col">
          <h4>Collections</h4>
          <Link href="/collections">Resort 2026</Link>
          <Link href="/collections">Noir Atelier</Link>
          <Link href="/collections">Linen Stories</Link>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <Link href="/account">About steeka</Link>
          <Link href="/contact">Careers</Link>
          <Link href="/collections">Editorial</Link>
        </div>
        <div className="footer-col">
          <h4>Support</h4>
          <Link href="/contact">Contact</Link>
          <Link href="/contact">Shipping</Link>
          <Link href="/contact">Returns</Link>
        </div>
        <div className="footer-col footer-contact">
          <h4>Contact</h4>
          <p>
            <IonIcon name="location-outline" className="gold" />Tunis, Tunisia
          </p>
          <p>
            <IonIcon name="call-outline" className="gold" />+216 71 000 000
          </p>
          <p>
            <IonIcon name="mail-outline" className="gold" />hello@steeka.studio
          </p>
        </div>
      </div>
      <div className="container footer-bottom">
        <div>© 2026 steeka. Built for fashion intelligence.</div>
        <div className="footer-links">
          <Link href="/contact">Privacy</Link>
          <span>·</span>
          <Link href="/contact">Terms</Link>
          <span>·</span>
          <Link href="/contact">Careers</Link>
        </div>
      </div>
    </footer>
  );
}
