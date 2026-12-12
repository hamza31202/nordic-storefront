"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export default function Header() {
  const { count } = useCart();
  return (
    <header className="site-header">
      <Link className="brand" href="/">
        <span aria-hidden="true">◆</span> Nordic Storefront
      </Link>
      <nav aria-label="Main">
        <Link href="/">Shop</Link>
        <Link href="/checkout">Checkout</Link>
        <Link href="/cart" className="cart-link">
          Cart{" "}
          <span className="cart-count" aria-live="polite" aria-label={`${count} items in cart`}>
            {count}
          </span>
        </Link>
      </nav>
    </header>
  );
}
