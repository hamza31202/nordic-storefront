"use client";

import Link from "next/link";
import { useState } from "react";
import { generateOrderNumber, validateCheckout } from "@/lib/checkout";
import { formatSEK } from "@/lib/products";
import { useCart } from "./CartProvider";
import OrderSummary from "./OrderSummary";

const fields = [
  { name: "name", label: "Full name", autoComplete: "name", placeholder: "Anna Andersson" },
  { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "anna@example.se" },
  { name: "address", label: "Street address", autoComplete: "street-address", placeholder: "Drottninggatan 12" },
  { name: "postalCode", label: "Postal code", autoComplete: "postal-code", placeholder: "111 51", inputMode: "numeric" },
  { name: "city", label: "City", autoComplete: "address-level2", placeholder: "Stockholm" },
];

export default function CheckoutForm() {
  const { lineItems, totals, promoCode, clear } = useCart();
  const [values, setValues] = useState({ name: "", email: "", address: "", postalCode: "", city: "" });
  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState(null);

  if (confirmation) {
    return (
      <div className="empty-state confirmation" role="status">
        <p className="confirmation-icon" aria-hidden="true">✓</p>
        <h2>Tack för din beställning!</h2>
        <p>
          Order <strong>{confirmation.orderNumber}</strong> is confirmed for{" "}
          <strong>{confirmation.name}</strong> — total {formatSEK(confirmation.total)}.
        </p>
        <p className="hint">
          This is a demo checkout: no payment was taken and nothing will be shipped. A real store
          would email the receipt to {confirmation.email}.
        </p>
        <Link className="button primary" href="/shop">
          Back to the shop
        </Link>
      </div>
    );
  }

  if (lineItems.length === 0) {
    return (
      <div className="empty-state">
        <h2>Your cart is empty</h2>
        <p>Add a product first, then come back to checkout.</p>
        <Link className="button primary" href="/shop">
          Browse products
        </Link>
      </div>
    );
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateCheckout(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstField = fields.find((field) => nextErrors[field.name]);
      document.getElementById(`checkout-${firstField.name}`)?.focus();
      return;
    }
    setConfirmation({
      orderNumber: generateOrderNumber(),
      name: values.name.trim(),
      email: values.email.trim(),
      total: totals.total,
    });
    clear();
  }

  return (
    <div className="cart-layout">
      <form className="checkout-form" onSubmit={handleSubmit} noValidate>
        <h2>Delivery details</h2>
        {fields.map((field) => (
          <div className="form-field" key={field.name}>
            <label htmlFor={`checkout-${field.name}`}>{field.label}</label>
            <input
              id={`checkout-${field.name}`}
              name={field.name}
              type={field.type ?? "text"}
              autoComplete={field.autoComplete}
              inputMode={field.inputMode}
              placeholder={field.placeholder}
              value={values[field.name]}
              aria-invalid={Boolean(errors[field.name])}
              aria-describedby={errors[field.name] ? `error-${field.name}` : undefined}
              onChange={(event) => {
                setValues((current) => ({ ...current, [field.name]: event.target.value }));
                setErrors((current) => ({ ...current, [field.name]: undefined }));
              }}
            />
            {errors[field.name] && (
              <p className="error" id={`error-${field.name}`}>
                {errors[field.name]}
              </p>
            )}
          </div>
        ))}
        <button type="submit" className="button primary wide">
          Place demo order · {formatSEK(totals.total)}
        </button>
        <p className="hint">Demo only — no real payment is processed.</p>
      </form>

      <div>
        <section className="summary" aria-labelledby="checkout-items-heading">
          <h2 id="checkout-items-heading">Your items</h2>
          <ul className="checkout-items">
            {lineItems.map(({ product, quantity, lineTotal }) => (
              <li key={product.slug}>
                <span>
                  {product.name} <span className="hint">× {quantity}</span>
                </span>
                <span>{formatSEK(lineTotal)}</span>
              </li>
            ))}
          </ul>
        </section>
        <OrderSummary totals={totals} promoCode={promoCode} />
      </div>
    </div>
  );
}
