import { formatSEK } from "@/lib/products";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/cart";

export default function OrderSummary({ totals, promoCode }) {
  const { subtotal, discount, shipping, total, vatIncluded } = totals;
  const awayFromFreeShipping = FREE_SHIPPING_THRESHOLD - totals.discountedSubtotal;
  return (
    <section className="summary" aria-labelledby="summary-heading">
      <h2 id="summary-heading">Order summary</h2>
      <dl>
        <div>
          <dt>Subtotal</dt>
          <dd>{formatSEK(subtotal)}</dd>
        </div>
        {discount > 0 && (
          <div className="discount-row">
            <dt>Promo {promoCode} (−10%)</dt>
            <dd>−{formatSEK(discount)}</dd>
          </div>
        )}
        <div>
          <dt>Shipping</dt>
          <dd>{shipping === 0 ? "Free" : formatSEK(shipping)}</dd>
        </div>
        <div className="total-row">
          <dt>Total</dt>
          <dd>{formatSEK(total)}</dd>
        </div>
        <div className="vat-row">
          <dt>of which VAT (25%)</dt>
          <dd>{formatSEK(vatIncluded)}</dd>
        </div>
      </dl>
      {shipping > 0 && awayFromFreeShipping > 0 && (
        <p className="hint">
          Add {formatSEK(awayFromFreeShipping)} more for free shipping (free over{" "}
          {formatSEK(FREE_SHIPPING_THRESHOLD)}).
        </p>
      )}
      <p className="hint">All prices include 25% Swedish VAT.</p>
    </section>
  );
}
