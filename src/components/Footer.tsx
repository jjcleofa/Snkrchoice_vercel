import Link from "next/link";
import { brands, brandSlug } from "@/lib/products";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="footer-statement">
          Real pairs, <span>in stock</span> on Curaçao.
        </p>
        <div className="footer-cols">
          <div>
            <h2>Shop</h2>
            <Link href="/shop">All sneakers</Link>
            {brands.map((b) => (
              <Link key={b} href={`/shop?brand=${brandSlug(b)}`}>
                {b}
              </Link>
            ))}
          </div>
          <div>
            <h2>Help</h2>
            <Link href="/info#delivery">Delivery</Link>
            <Link href="/info#payment">Payment</Link>
            <Link href="/info#returns">Returns</Link>
            <Link href="/info#sizes">Sizing</Link>
          </div>
          <div>
            <h2>Contact</h2>
            {/* Replace with the real order email before launch */}
            <a href="mailto:orders@snkrchoice.example">orders@snkrchoice.example</a>
            <span>Curaçao</span>
          </div>
          <div>
            <h2>Payment</h2>
            <span>Secure checkout by Mollie</span>
            <span>Prices in XCG</span>
          </div>
        </div>
        <div className="footer-legal">
          <span>© {new Date().getFullYear()} Snkrchoice</span>
          <Link href="/info#terms">Terms</Link>
          <Link href="/info#privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
