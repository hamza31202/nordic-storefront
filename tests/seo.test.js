import assert from "node:assert/strict";
import test from "node:test";

import { products } from "../lib/products.js";
import { SITE_URL, STATIC_ROUTES, buildRobots, buildSitemapEntries } from "../lib/site.js";

test("sitemap includes every static route exactly once", () => {
  const urls = buildSitemapEntries().map((entry) => entry.url);
  for (const route of STATIC_ROUTES) {
    const expected = `${SITE_URL}${route.path === "/" ? "" : route.path}`;
    assert.equal(urls.filter((url) => url === expected).length, 1, expected);
  }
});

test("sitemap includes one entry per product detail page", () => {
  const urls = buildSitemapEntries().map((entry) => entry.url);
  for (const product of products) {
    assert.ok(urls.includes(`${SITE_URL}/products/${product.slug}`), product.slug);
  }
  assert.equal(urls.length, STATIC_ROUTES.length + products.length);
});

test("sitemap entries are absolute URLs with valid crawl hints", () => {
  for (const entry of buildSitemapEntries()) {
    assert.ok(entry.url.startsWith(`${SITE_URL}/`) || entry.url === SITE_URL, entry.url);
    assert.ok(entry.priority > 0 && entry.priority <= 1, entry.url);
    assert.ok(["weekly", "monthly"].includes(entry.changeFrequency), entry.url);
  }
});

test("sitemap excludes personal cart, checkout and wishlist pages", () => {
  const urls = buildSitemapEntries().map((entry) => entry.url);
  for (const path of ["/cart", "/checkout", "/wishlist"]) {
    assert.ok(!urls.includes(`${SITE_URL}${path}`), path);
  }
});

test("robots allows public crawling and blocks API and personal pages", () => {
  const robots = buildRobots();
  assert.equal(robots.rules.userAgent, "*");
  assert.equal(robots.rules.allow, "/");
  assert.deepEqual(robots.rules.disallow, ["/api/", "/cart", "/checkout", "/wishlist"]);
});

test("robots points crawlers at the sitemap", () => {
  assert.equal(buildRobots().sitemap, `${SITE_URL}/sitemap.xml`);
});
