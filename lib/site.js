/**
 * Site-wide SEO helpers: canonical origin, the public static routes, and
 * builders for the sitemap.xml / robots.txt metadata routes.
 *
 * Kept framework-free (like lib/products.js) so the same logic is reused
 * by app/sitemap.js, app/robots.js and the unit tests with no dependencies.
 */

import { products } from "./products.js";

export const SITE_URL = "https://nordic-storefront.netlify.app";

/** Public pages that should be indexed, with crawl priority hints. */
export const STATIC_ROUTES = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/shop", changeFrequency: "weekly", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
];

/**
 * Sitemap entries for every static page plus one entry per product
 * detail page, so new products are picked up automatically.
 * Cart, checkout and wishlist are personal (localStorage) pages and are
 * intentionally excluded.
 */
export function buildSitemapEntries(catalogue = products) {
  const staticEntries = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path === "/" ? "" : route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const productEntries = catalogue.map((product) => ({
    url: `${SITE_URL}/products/${product.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticEntries, ...productEntries];
}

/**
 * robots.txt rules: allow all crawlers (including AI search bots) on the
 * public storefront, keep them out of the JSON API and the personal
 * cart / checkout / wishlist pages, and point them at the sitemap.
 */
export function buildRobots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/cart", "/checkout", "/wishlist"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
