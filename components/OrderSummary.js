import { formatSEK } from "@/lib/products";
import { FREE_SHIPPING_THRESHOLD, getFreeShippingProgress } from "@/lib/cart";

export default function OrderSummary({ totals, promoCode }) {
  const { subtotal, discount, shipping, total, vatIncluded } = totals;
  const progress = getFreeShippingProgress(totals.discountedSubtotal);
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
      {totals.discountedSubtotal > 0 && (
        <div className="free-shipping-progress">
          <p className={progress.unlocked ? "success" : "hint"} aria-live="polite">
            {progress.unlocked
              ? "Free shipping unlocked."
              : `Add ${formatSEK(progress.remaining)} more for free shipping (free over ${formatSEK(FREE_SHIPPING_THRESHOLD)}).`}
          </p>
          <div
            className="free-shipping-bar"
            role="progressbar"
            aria-label="Progress toward free shipping"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress.percent}
            aria-valuetext={
              progress.unlocked
                ? "Free shipping unlocked"
                : `${progress.percent}% of the way to free shipping, ${formatSEK(progress.remaining)} remaining`
            }
          >
            <span style={{ width: `${progress.percent}%` }} />
          </div>
        </div>
      )}
      <p className="hint">All prices include 25% Swedish VAT.</p>
    </section>
  );
}
