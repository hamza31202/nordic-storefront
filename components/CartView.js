"use client";

import Link from "next/link";
import { useState } from "react";
import { isValidPromo } from "@/lib/cart";
import { formatSEK } from "@/lib/products";
import { useCart } from "./CartProvider";
import OrderSummary from "./OrderSummary";
import ProductVisual from "./ProductVisual";

export default function CartView() {
  const { lineItems, totals, promoCode, setQuantity, remove, applyPromo, removePromo } = useCart();
  const [promoInput, setPromoInput] = useState("");
  const [promoFeedback, setPromoFeedback] = useState(null);

  if (lineItems.length === 0) {
    return (
      <div className="empty-state">
        <h2>Your cart is empty</h2>
        <p>Browse the collection and add something cosy.</p>
        <Link className="button primary" href="/shop">
          Continue shopping
        </Link>
      </div>
    );
  }

  function handlePromo(event) {
    event.preventDefault();
    if (isValidPromo(promoInput)) {
      applyPromo(promoInput);
      setPromoFeedback({ ok: true, message: "Promo applied: 10% off your order." });
      setPromoInput("");
    } else {
      setPromoFeedback({ ok: false, message: "That code is not valid. Hint: try NORDIC10." });
    }
  }

  return (
    <div className="cart-layout">
      <section aria-labelledby="cart-items-heading">
        <h2 id="cart-items-heading" className="visually-hidden">
          Items in your cart
        </h2>
        <ul className="cart-items">
          {lineItems.map(({ product, quantity, lineTotal }) => (
            <li key={product.slug} className="cart-item">
              <ProductVisual product={product} />
              <div className="cart-item-body">
                <h3>
                  <Link href={`/products/${product.slug}`}>{product.name}</Link>
                </h3>
                <p className="hint">
                  {product.category} · {formatSEK(product.price)} each
                </p>
                <div className="cart-item-controls">
                  <span className="quantity-control">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${product.name}`}
                      onClick={() => setQuantity(product.slug, quantity - 1)}
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min="0"
                      max="99"
                      value={quantity}
                      aria-label={`Quantity of ${product.name}`}
                      onChange={(event) =>
                        setQuantity(product.slug, Number(event.target.value) || 0)
                      }
                    />
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${product.name}`}
                      onClick={() => setQuantity(product.slug, quantity + 1)}
                    >
                      +
                    </button>
                  </span>
                  <button
                    type="button"
                    className="button ghost small"
                    onClick={() => remove(product.slug)}
                  >
                    Remove
                  </button>
                </div>
              </div>
              <p className="line-total">{formatSEK(lineTotal)}</p>
            </li>
          ))}
        </ul>

        <form className="promo-form" onSubmit={handlePromo}>
          <label htmlFor="promo-code">Promo code</label>
          <div className="promo-row">
            <input
              id="promo-code"
              value={promoInput}
              onChange={(event) => setPromoInput(event.target.value)}
              placeholder="NORDIC10"
              autoComplete="off"
            />
            <button type="submit" className="button">
              Apply
            </button>
          </div>
          {promoCode && (
            <p className="success">
              {promoCode} is active.{" "}
              <button type="button" className="link-button" onClick={removePromo}>
                Remove code
              </button>
            </p>
          )}
          {promoFeedback && (
            <p className={promoFeedback.ok ? "success" : "error"} aria-live="polite">
              {promoFeedback.message}
            </p>
          )}
        </form>
      </section>

      <div>
        <OrderSummary totals={totals} promoCode={promoCode} />
        <Link className="button primary wide" href="/checkout">
          Go to checkout
        </Link>
        <p className="hint center">
          <Link href="/shop">Continue shopping</Link>
        </p>
      </div>
    </div>
  );
}
