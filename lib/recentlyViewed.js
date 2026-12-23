import { getProductBySlug } from "./products.js";

/**
 * Pure recently-viewed helpers: the history is an array of unique product
 * slugs, most recently viewed first, capped at MAX_RECENTLY_VIEWED entries.
 */
export const MAX_RECENTLY_VIEWED = 8;

export function sanitizeRecentlyViewed(slugs, limit = MAX_RECENTLY_VIEWED) {
  if (!Array.isArray(slugs)) return [];
  const clean = [...new Set(slugs.filter((slug) => typeof slug === "string" && getProductBySlug(slug)))];
  return clean.slice(0, Math.max(0, limit));
}

/** Record a product view: moves the slug to the front, drops the oldest past the cap. */
export function recordView(slugs, slug, limit = MAX_RECENTLY_VIEWED) {
  if (!getProductBySlug(slug)) return sanitizeRecentlyViewed(slugs, limit);
  const rest = sanitizeRecentlyViewed(slugs, limit).filter((item) => item !== slug);
  return [slug, ...rest].slice(0, Math.max(0, limit));
}

/** Resolve history slugs to products, optionally excluding the one being viewed. */
export function getRecentlyViewedProducts(slugs, { exclude = null, limit = 4 } = {}) {
  return sanitizeRecentlyViewed(slugs)
    .filter((slug) => slug !== exclude)
    .slice(0, Math.max(0, limit))
    .map((slug) => getProductBySlug(slug));
}
