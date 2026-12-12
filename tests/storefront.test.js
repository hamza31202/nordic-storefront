import assert from "node:assert/strict";
import test from "node:test";
import { getWishlistProducts, sanitizeWishlist, toggleWishlist } from "../lib/wishlist.js";
import { validateContact, validateNewsletter } from "../lib/forms.js";
import { categoryMeta, faqs, reviewsForProduct, testimonials } from "../lib/content.js";
import { categories, products } from "../lib/products.js";

test("wishlist toggles, dedupes and drops unknown slugs", () => {
  let list = toggleWishlist([], "fjall-wool-throw");
  assert.deepEqual(list, ["fjall-wool-throw"]);
  list = toggleWishlist(list, "skog-pine-candle");
  assert.equal(list.length, 2);
  list = toggleWishlist(list, "fjall-wool-throw");
  assert.deepEqual(list, ["skog-pine-candle"]);
  assert.deepEqual(toggleWishlist(list, "not-a-product"), ["skog-pine-candle"]);
  assert.deepEqual(sanitizeWishlist(["skog-pine-candle", "skog-pine-candle", 42, null]), [
    "skog-pine-candle",
  ]);
  assert.deepEqual(sanitizeWishlist("nope"), []);
  assert.equal(getWishlistProducts(["skog-pine-candle"])[0].name, "Skog Pine Candle");
});

test("newsletter and contact validation", () => {
  assert.deepEqual(validateNewsletter("anna@example.se"), {});
  assert.ok(validateNewsletter("not-an-email").email);
  assert.deepEqual(
    validateContact({
      name: "Anna Andersson",
      email: "anna@example.se",
      subject: "Delivery question",
      message: "Hello, when will my order arrive?",
    }),
    {},
  );
  const errors = validateContact({ name: "", email: "x", subject: "", message: "hi" });
  assert.ok(errors.name && errors.email && errors.subject && errors.message);
});

test("content data covers every category and product reviews are stable", () => {
  for (const category of categories.filter((item) => item !== "All")) {
    assert.ok(categoryMeta.some((meta) => meta.name === category), category);
  }
  assert.ok(testimonials.length >= 3 && faqs.length >= 4);
  const first = reviewsForProduct(products[0]);
  assert.equal(first.length, 3);
  assert.deepEqual(first, reviewsForProduct(products[0]));
  assert.ok(first.every((review) => review.rating >= 1 && review.rating <= 5 && review.text));
});
