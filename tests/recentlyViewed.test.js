import assert from "node:assert/strict";
import test from "node:test";
import {
  MAX_RECENTLY_VIEWED,
  getRecentlyViewedProducts,
  recordView,
  sanitizeRecentlyViewed,
} from "../lib/recentlyViewed.js";
import { products } from "../lib/products.js";

const slugs = products.map((product) => product.slug);

test("recordView puts the newest view first", () => {
  assert.deepEqual(recordView([slugs[1], slugs[2]], slugs[0]), [slugs[0], slugs[1], slugs[2]]);
});

test("recordView moves a re-viewed product to the front without duplicating it", () => {
  assert.deepEqual(recordView([slugs[0], slugs[1], slugs[2]], slugs[2]), [slugs[2], slugs[0], slugs[1]]);
});

test("recordView caps the history and drops the oldest entries", () => {
  const full = slugs.slice(0, MAX_RECENTLY_VIEWED);
  const next = recordView(full, slugs[MAX_RECENTLY_VIEWED]);
  assert.equal(next.length, MAX_RECENTLY_VIEWED);
  assert.equal(next[0], slugs[MAX_RECENTLY_VIEWED]);
  assert.ok(!next.includes(full[full.length - 1]));
});

test("recordView ignores unknown slugs and corrupt history", () => {
  assert.deepEqual(recordView([slugs[0]], "not-a-product"), [slugs[0]]);
  assert.deepEqual(recordView("corrupt", slugs[0]), [slugs[0]]);
  assert.deepEqual(recordView(null, slugs[0]), [slugs[0]]);
});

test("sanitizeRecentlyViewed removes duplicates, junk and unknown slugs", () => {
  assert.deepEqual(
    sanitizeRecentlyViewed([slugs[0], slugs[0], 42, null, "gone", slugs[1]]),
    [slugs[0], slugs[1]],
  );
  assert.deepEqual(sanitizeRecentlyViewed(undefined), []);
});

test("getRecentlyViewedProducts excludes the current product and honours the limit", () => {
  const history = slugs.slice(0, 6);
  const result = getRecentlyViewedProducts(history, { exclude: slugs[0], limit: 3 });
  assert.deepEqual(result.map((product) => product.slug), slugs.slice(1, 4));
  assert.deepEqual(getRecentlyViewedProducts([], { exclude: slugs[0] }), []);
});
