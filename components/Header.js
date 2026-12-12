"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";
import { useWishlist } from "./WishlistProvider";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const { count } = useCart();
  const { count: wishlistCount } = useWishlist();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <p className="announcement">
        Free shipping over 999 kr · 30-day returns · Try <strong>NORDIC10</strong> for 10% off
      </p>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Nordic Storefront home">
          <span className="brand-mark" aria-hidden="true">◆</span>
          <span>Nordic<em>Storefront</em></span>
        </Link>

        <button
          type="button"
          className="menu-button"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
        </button>

        <nav id="main-nav" aria-label="Main" className={menuOpen ? "main-nav open" : "main-nav"}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={pathname === link.href ? "active" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link href="/shop" className="icon-link" aria-label="Search the shop">
            <span aria-hidden="true">⌕</span>
            <span className="icon-label">Search</span>
          </Link>
          <Link href="/wishlist" className="icon-link" aria-label={`Wishlist, ${wishlistCount} saved items`}>
            <span aria-hidden="true">♡</span>
            <span className="icon-label">Wishlist</span>
            <span className="cart-count" aria-live="polite">{wishlistCount}</span>
          </Link>
          <Link href="/cart" className="icon-link" aria-label={`Cart, ${count} items`}>
            <span aria-hidden="true">🛒</span>
            <span className="icon-label">Cart</span>
            <span className="cart-count" aria-live="polite">{count}</span>
          </Link>
        </div>
      </header>
    </>
  );
}
