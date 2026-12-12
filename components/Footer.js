import Link from "next/link";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <p className="brand"><span className="brand-mark" aria-hidden="true">◆</span> Nordic<em>Storefront</em></p>
          <p>
            Calm objects for everyday rituals — wool, oak, stoneware and warm light, designed in
            Sweden and priced in SEK including VAT.
          </p>
          <p className="hint">A portfolio demo for a fictional brand. No real orders or payments.</p>
        </div>

        <nav aria-label="Shop">
          <h2>Shop</h2>
          <ul>
            <li><Link href="/shop">All products</Link></li>
            <li><Link href="/shop?category=Textiles">Textiles</Link></li>
            <li><Link href="/shop?category=Kitchen">Kitchen</Link></li>
            <li><Link href="/shop?category=Furniture">Furniture</Link></li>
            <li><Link href="/shop?category=Lighting">Lighting</Link></li>
            <li><Link href="/wishlist">Wishlist</Link></li>
          </ul>
        </nav>

        <nav aria-label="Help">
          <h2>Help</h2>
          <ul>
            <li><Link href="/contact">Contact us</Link></li>
            <li><Link href="/contact#faq">Shipping &amp; returns</Link></li>
            <li><Link href="/contact#faq">Warranty</Link></li>
            <li><Link href="/cart">Your cart</Link></li>
            <li><Link href="/checkout">Checkout</Link></li>
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2>Company</h2>
          <ul>
            <li><Link href="/about">Our story</Link></li>
            <li><Link href="/about#craft">Craftsmanship</Link></li>
            <li><Link href="/about#atelier">The atelier</Link></li>
            <li><a href="https://github.com/hamza31202">Built by Muhammad Hamza Khan</a></li>
          </ul>
        </nav>

        <div className="footer-newsletter">
          <h2>Slow letters, monthly</h2>
          <p>New pieces, care guides and early access to small batches.</p>
          <NewsletterForm compact />
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Nordic Storefront (demo). Prices include 25% VAT.</p>
        <p>Free shipping over 999 kr · 30-day returns · Secure demo checkout</p>
      </div>
    </footer>
  );
}
