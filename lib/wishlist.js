import { getProductBySlug } from "./products.js";

/** Pure wishlist helpers: a wishlist is an array of unique product slugs. */
export function toggleWishlist(slugs, slug) {
  if (!getProductBySlug(slug)) return sanitizeWishlist(slugs);
  const clean = sanitizeWishlist(slugs);
  return clean.includes(slug) ? clean.filter((item) => item !== slug) : [...clean, slug];
}

export function sanitizeWishlist(slugs) {
  if (!Array.isArray(slugs)) return [];
  return [...new Set(slugs.filter((slug) => typeof slug === "string" && getProductBySlug(slug)))];
}

export function getWishlistProducts(slugs) {
  return sanitizeWishlist(slugs).map((slug) => getProductBySlug(slug));
}
