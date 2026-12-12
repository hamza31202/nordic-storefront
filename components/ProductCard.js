"use client";

import Link from "next/link";
import { useState } from "react";
import { formatSEK } from "@/lib/products";
import { useCart } from "./CartProvider";
import ProductVisual from "./ProductVisual";

export default function ProductCard({ product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    add(product.slug);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  return (
    <article className="product-card">
      <Link href={`/products/${product.slug}`} className="product-media">
        <ProductVisual product={product} />
        {product.badge && <span className="badge">{product.badge}</span>}
      </Link>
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
