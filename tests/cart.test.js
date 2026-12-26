import assert from "node:assert/strict";
import test from "node:test";
import {
  calculateTotals,
  cartReducer,
  getCartCount,
  getFreeShippingProgress,
  initialCartState,
  isValidPromo,
  totalsForCart,
} from "../lib/cart.js";

test("totals: subtotal, shipping under threshold, VAT portion", () => {
  const totals = calculateTotals([{ price: 249, quantity: 2 }]);
  assert.equal(totals.subtotal, 498);
  assert.equal(totals.discount, 0);
  assert.equal(totals.shipping, 79);
  assert.equal(totals.total, 577);
  // 25% VAT included => VAT is 20% of the gross total (rounded).
  assert.equal(totals.vatIncluded, Math.round(577 - 577 / 1.25));
});

test("free shipping at and above 999 SEK, charged below", () => {
  assert.equal(calculateTotals([{ price: 999, quantity: 1 }]).shipping, 0);
  assert.equal(calculateTotals([{ price: 1000, quantity: 1 }]).shipping, 0);
  assert.equal(calculateTotals([{ price: 998, quantity: 1 }]).shipping, 79);
});

test("empty cart has no shipping and zero total", () => {
  assert.deepEqual(calculateTotals([]), {
    subtotal: 0,
    discount: 0,
    discountedSubtotal: 0,
    shipping: 0,
    total: 0,
    vatIncluded: 0,
  });
});

test("promo NORDIC10 gives 10% off goods and can affect free shipping", () => {
  const totals = calculateTotals([{ price: 1000, quantity: 1 }], "NORDIC10");
  assert.equal(totals.discount, 100);
  assert.equal(totals.discountedSubtotal, 900);
  assert.equal(totals.shipping, 79); // drops below the free-shipping threshold
  assert.equal(totals.total, 979);
});

test("promo codes are case-insensitive and invalid codes are ignored", () => {
  assert.equal(isValidPromo(" nordic10 "), true);
  assert.equal(isValidPromo("SAVE50"), false);
  assert.equal(calculateTotals([{ price: 500, quantity: 1 }], "SAVE50").discount, 0);
});

test("reducer: add merges quantities, setQuantity 0 removes, clear resets", () => {
  let state = cartReducer(initialCartState, { type: "add", slug: "fjall-wool-throw" });
  state = cartReducer(state, { type: "add", slug: "fjall-wool-throw", quantity: 2 });
  assert.deepEqual(state.items, [{ slug: "fjall-wool-throw", quantity: 3 }]);
  assert.equal(getCartCount(state.items), 3);

  state = cartReducer(state, { type: "setQuantity", slug: "fjall-wool-throw", quantity: 1 });
  assert.deepEqual(state.items, [{ slug: "fjall-wool-throw", quantity: 1 }]);

  state = cartReducer(state, { type: "setQuantity", slug: "fjall-wool-throw", quantity: 0 });
  assert.deepEqual(state.items, []);

  state = cartReducer(state, { type: "add", slug: "skog-pine-candle" });
  state = cartReducer(state, { type: "applyPromo", code: "nordic10" });
  assert.equal(state.promoCode, "NORDIC10");
  state = cartReducer(state, { type: "clear" });
  assert.deepEqual(state, initialCartState);
});

test("reducer: hydrate drops unknown slugs and invalid promos", () => {
  const state = cartReducer(initialCartState, {
    type: "hydrate",
    items: [
      { slug: "skog-pine-candle", quantity: 2 },
      { slug: "does-not-exist", quantity: 1 },
      { slug: "sten-ceramic-vase", quantity: 0 },
    ],
    promoCode: "NOPE",
  });
  assert.deepEqual(state.items, [{ slug: "skog-pine-candle", quantity: 2 }]);
  assert.equal(state.promoCode, null);
});

test("totalsForCart resolves catalogue prices", () => {
  const totals = totalsForCart([{ slug: "skargard-stoneware-mug", quantity: 4 }]);
  assert.equal(totals.subtotal, 996);
  assert.equal(totals.shipping, 79);
  assert.equal(totals.total, 1075);
});

test("free-shipping progress: remaining, percent and unlocked state", () => {
  assert.deepEqual(getFreeShippingProgress(0), {
    threshold: 999,
    remaining: 999,
    percent: 0,
    unlocked: false,
  });
  assert.deepEqual(getFreeShippingProgress(500), {
    threshold: 999,
    remaining: 499,
    percent: 50,
    unlocked: false,
  });
  assert.deepEqual(getFreeShippingProgress(999), {
    threshold: 999,
    remaining: 0,
    percent: 100,
    unlocked: true,
  });
  // Above the threshold the bar stays full instead of overflowing.
  assert.deepEqual(getFreeShippingProgress(2500), {
    threshold: 999,
    remaining: 0,
    percent: 100,
    unlocked: true,
  });
});

test("free-shipping progress: invalid input counts as an empty cart", () => {
  for (const bad of [-50, Number.NaN, Number.POSITIVE_INFINITY, undefined, "500"]) {
    assert.equal(getFreeShippingProgress(bad).percent, 0);
    assert.equal(getFreeShippingProgress(bad).unlocked, false);
  }
});
