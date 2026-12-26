import { getProductBySlug } from "./products.js";

export const VAT_RATE = 0.25; // Swedish VAT, included in all prices
export const FREE_SHIPPING_THRESHOLD = 999; // SEK, after discount
export const SHIPPING_FEE = 79; // SEK
export const PROMO_CODES = { NORDIC10: 0.1 };

export const initialCartState = { items: [], promoCode: null };

/** Pure reducer: items are { slug, quantity }. */
export function cartReducer(state, action) {
  switch (action.type) {
    case "hydrate":
      return {
        items: Array.isArray(action.items) ? action.items.filter(isValidItem) : [],
        promoCode: isValidPromo(action.promoCode) ? action.promoCode : null,
      };
    case "add": {
      const quantity = clampQuantity(action.quantity ?? 1);
      const existing = state.items.find((item) => item.slug === action.slug);
      const items = existing
        ? state.items.map((item) =>
            item.slug === action.slug
              ? { ...item, quantity: clampQuantity(item.quantity + quantity) }
              : item,
          )
        : [...state.items, { slug: action.slug, quantity }];
      return { ...state, items };
    }
    case "setQuantity": {
      const quantity = Math.floor(action.quantity);
      if (!Number.isFinite(quantity) || quantity <= 0) {
        return { ...state, items: state.items.filter((item) => item.slug !== action.slug) };
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.slug === action.slug ? { ...item, quantity: clampQuantity(quantity) } : item,
        ),
      };
    }
    case "remove":
      return { ...state, items: state.items.filter((item) => item.slug !== action.slug) };
    case "applyPromo":
      return isValidPromo(action.code)
        ? { ...state, promoCode: normalizePromo(action.code) }
        : state;
    case "removePromo":
      return { ...state, promoCode: null };
    case "clear":
      return initialCartState;
    default:
      return state;
  }
}

function isValidItem(item) {
  return (
    item &&
    typeof item.slug === "string" &&
    getProductBySlug(item.slug) !== null &&
    Number.isFinite(item.quantity) &&
    item.quantity > 0
  );
}

function clampQuantity(quantity) {
  return Math.min(99, Math.max(1, Math.floor(quantity) || 1));
}

export function normalizePromo(code) {
  return typeof code === "string" ? code.trim().toUpperCase() : "";
}

export function isValidPromo(code) {
  return Object.hasOwn(PROMO_CODES, normalizePromo(code));
}

/** Join cart items with catalogue data; unknown slugs are dropped. */
export function getCartLineItems(items) {
  return items
    .map((item) => {
      const product = getProductBySlug(item.slug);
      return product ? { product, quantity: item.quantity, lineTotal: product.price * item.quantity } : null;
    })
    .filter(Boolean);
}

export function getCartCount(items) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

/**
 * Totals for line items [{ price, quantity }]. Prices include 25% VAT.
 * Promo discount applies to goods; free shipping from 999 SEK after discount.
 */
export function calculateTotals(lineItems, promoCode = null) {
  const subtotal = lineItems.reduce((sum, line) => sum + line.price * line.quantity, 0);
  const discountRate = isValidPromo(promoCode) ? PROMO_CODES[normalizePromo(promoCode)] : 0;
  const discount = Math.round(subtotal * discountRate);
  const discountedSubtotal = subtotal - discount;
  const shipping =
    discountedSubtotal === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = discountedSubtotal + shipping;
  // VAT portion already included in the total: total - total / 1.25
  const vatIncluded = Math.round(total - total / (1 + VAT_RATE));
  return { subtotal, discount, discountedSubtotal, shipping, total, vatIncluded };
}

/**
 * Progress toward free shipping for a discounted subtotal (SEK).
 * Returns remaining amount, 0-100 percent (clamped, whole number) and
 * whether the threshold is unlocked. Non-finite/negative input counts as 0.
 */
export function getFreeShippingProgress(discountedSubtotal) {
  const amount = Number.isFinite(discountedSubtotal) ? Math.max(0, discountedSubtotal) : 0;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - amount);
  const percent = Math.min(100, Math.round((amount / FREE_SHIPPING_THRESHOLD) * 100));
  return { threshold: FREE_SHIPPING_THRESHOLD, remaining, percent, unlocked: remaining === 0 };
}

export function totalsForCart(items, promoCode = null) {
  const lines = getCartLineItems(items).map(({ product, quantity }) => ({
    price: product.price,
    quantity,
  }));
  return calculateTotals(lines, promoCode);
}
