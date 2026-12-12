import assert from "node:assert/strict";
import test from "node:test";
import { categories, filterProducts, formatSEK, getProductBySlug, products } from "../lib/products.js";
import { generateOrderNumber, validateCheckout } from "../lib/checkout.js";

test("catalogue has 12 unique products with valid fields", () => {
  assert.equal(products.length, 12);
  assert.equal(new Set(products.map((p) => p.slug)).size, 12);
  for (const product of products) {
    assert.ok(product.price > 0, product.slug);
    assert.ok(product.rating >= 0 && product.rating <= 5, product.slug);
    assert.ok(categories.includes(product.category), product.slug);
  }
});

test("filter by category and search", () => {
  const kitchen = filterProducts(products, { category: "Kitchen" });
  assert.ok(kitchen.length > 0 && kitchen.every((p) => p.category === "Kitchen"));

  const wool = filterProducts(products, { search: "wool" });
  assert.ok(wool.some((p) => p.slug === "fjall-wool-throw"));

  assert.equal(filterProducts(products, { search: "zzzz" }).length, 0);
  assert.equal(filterProducts(products, {}).length, 12);
});

test("sorting by price, rating and name does not mutate input", () => {
  const originalOrder = products.map((p) => p.slug);
  const byPrice = filterProducts(products, { sort: "price-asc" });
  assert.ok(byPrice[0].price <= byPrice.at(-1).price);
  const byPriceDesc = filterProducts(products, { sort: "price-desc" });
  assert.ok(byPriceDesc[0].price >= byPriceDesc.at(-1).price);
  const byRating = filterProducts(products, { sort: "rating" });
  assert.ok(byRating[0].rating >= byRating.at(-1).rating);
  const byName = filterProducts(products, { sort: "name" });
  assert.equal(byName[0].name, [...products].sort((a, b) => a.name.localeCompare(b.name, "sv"))[0].name);
  assert.deepEqual(products.map((p) => p.slug), originalOrder);
});

test("getProductBySlug and SEK formatting", () => {
  assert.equal(getProductBySlug("fjall-wool-throw").name, "Fjäll Wool Throw");
  assert.equal(getProductBySlug("nope"), null);
  assert.match(formatSEK(1299), /1\s?299/);
  assert.match(formatSEK(1299), /kr|SEK/);
});

test("checkout validation accepts Swedish details", () => {
  const errors = validateCheckout({
    name: "Anna Andersson",
    email: "anna@example.se",
    address: "Drottninggatan 12",
    postalCode: "111 51",
    city: "Stockholm",
  });
  assert.deepEqual(errors, {});
  // Postal code without space is also valid in Sweden.
  assert.deepEqual(
    validateCheckout({
      name: "Anna Andersson",
      email: "anna@example.se",
      address: "Drottninggatan 12",
      postalCode: "11151",
      city: "Stockholm",
    }),
    {},
  );
});

test("checkout validation flags bad email and postal code", () => {
  const errors = validateCheckout({
    name: "",
    email: "not-an-email",
    address: "",
    postalCode: "1234",
    city: "",
  });
  assert.ok(errors.name && errors.email && errors.address && errors.postalCode && errors.city);
});

test("order numbers have the NS- prefix and six digits", () => {
  assert.match(generateOrderNumber(() => 0), /^NS-\d{6}$/);
  assert.match(generateOrderNumber(() => 0.999999), /^NS-\d{6}$/);
});
