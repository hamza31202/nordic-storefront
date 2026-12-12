"use client";

import Link from "next/link";
import { useState } from "react";
import { formatSEK } from "@/lib/products";
import { useCart } from "./CartProvider";
import ProductVisual from "./ProductVisual";
import { useWishlist } from "./WishlistProvider";

export default function WishlistView() {
  const { products, remove, clear } = useWishlist();
  const { add } = useCart();
  const [moved, setMoved] = useState(null);

  if (products.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-icon" aria-hidden="true">♡</p>
        <h2>Your wishlist is empty</h2>
        <p>Tap the heart on any product to save it here for later.</p>
        <Link className="button primary" href="/shop">
          Browse the shop
        </Link>
      </div>
    );
  }

  function moveToCart(product) {
    add(product.slug);
    remove(product.slug);
    setMoved(product.name);
  }

  return (
    <>
      <p className="results-count" aria-live="polite">
        {products.length} saved {products.length === 1 ? "item" : "items"}
        {moved ? ` · ${moved} moved to your cart` : ""}
      </p>
      <ul className="cart-items">
        {products.map((product) => (
          <li key={product.slug} className="cart-item">
            <ProductVisual product={product} />
            <div className="cart-item-body">
              <h3>
                <Link href={`/products/${product.slug}`}>{product.name}</Link>
              </h3>
              <p className="hint">
                {product.category} · ★ {product.rating.toFixed(1)} ({product.reviews} reviews)
              </p>
              <div className="cart-item-controls">
                <button type="button" className="button small primary" onClick={() => moveToCart(product)}>
                  Move to cart
                </button>
                <button type="button" className="button ghost small" onClick={() => remove(product.slug)}>
                  Remove
                </button>
              </div>
            </div>
            <p className="line-total">{formatSEK(product.price)}</p>
          </li>
        ))}
      </ul>
      <p className="wishlist-actions">
        <Link className="button" href="/cart">View cart</Link>{" "}
        <button type="button" className="link-button" onClick={clear}>
          Clear wishlist
        </button>
      </p>
    </>
  );
}
