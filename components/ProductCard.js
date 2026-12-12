"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { formatSEK } from "@/lib/products";
import { useCart } from "./CartProvider";
import ProductVisual from "./ProductVisual";
import WishlistButton from "./WishlistButton";

export default function ProductCard({ product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const cardRef = useRef(null);

  function handleAdd() {
    add(product.slug);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  function handleTilt(event) {
    const card = cardRef.current;
    if (!card || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--tilt-x", `${(-y * 6).toFixed(2)}deg`);
    card.style.setProperty("--tilt-y", `${(x * 8).toFixed(2)}deg`);
    card.style.setProperty("--glare-x", `${((x + 0.5) * 100).toFixed(1)}%`);
    card.style.setProperty("--glare-y", `${((y + 0.5) * 100).toFixed(1)}%`);
  }

  function resetTilt() {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
  }

  return (
    <article
      ref={cardRef}
      className="product-card tilt-card"
      onPointerMove={handleTilt}
      onPointerLeave={resetTilt}
    >
      <div className="product-media-wrap">
        <Link href={`/products/${product.slug}`} className="product-media" aria-label={`View ${product.name}`}>
          <ProductVisual product={product} />
          {product.badge && <span className="badge">{product.badge}</span>}
        </Link>
        <WishlistButton slug={product.slug} name={product.name} />
      </div>
      <div className="product-body">
        <p className="product-category">{product.category}</p>
        <h3>
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="rating" aria-label={`Rated ${product.rating} out of 5 from ${product.reviews} reviews`}>
          <span aria-hidden="true">★ {product.rating.toFixed(1)}</span>
          <span className="reviews"> ({product.reviews})</span>
        </p>
        <div className="product-row">
          <p className="price">{formatSEK(product.price)}</p>
          <button type="button" className="button small" onClick={handleAdd} aria-live="polite">
            {added ? "Added ✓" : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
