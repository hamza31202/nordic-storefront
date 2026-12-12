"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartProvider";
import WishlistButton from "./WishlistButton";

export default function AddToCart({ slug, name }) {
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    add(slug, quantity);
    setAdded(true);
  }

  return (
    <div className="add-to-cart">
      <label>
        Quantity
        <span className="quantity-control">
          <button
            type="button"
            aria-label={`Decrease quantity of ${name}`}
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
          >
            −
          </button>
          <input
            type="number"
            min="1"
            max="99"
            value={quantity}
            aria-label={`Quantity of ${name}`}
            onChange={(event) =>
              setQuantity(Math.min(99, Math.max(1, Number(event.target.value) || 1)))
            }
          />
          <button
            type="button"
            aria-label={`Increase quantity of ${name}`}
            onClick={() => setQuantity((value) => Math.min(99, value + 1))}
          >
            +
          </button>
        </span>
      </label>
      <div className="add-actions">
        <button type="button" className="button primary" onClick={handleAdd}>
          Add to cart
        </button>
        <WishlistButton slug={slug} name={name} variant="button" />
      </div>
      {added && (
        <p className="success" aria-live="polite">
          Added to cart. <Link href="/cart">View cart</Link> or{" "}
          <Link href="/checkout">go to checkout</Link>.
        </p>
      )}
    </div>
  );
}
