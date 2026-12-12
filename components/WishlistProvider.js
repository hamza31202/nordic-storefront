"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { getWishlistProducts, sanitizeWishlist, toggleWishlist } from "@/lib/wishlist";

const WishlistContext = createContext(null);
const STORAGE_KEY = "nordic-storefront-wishlist-v1";

export function WishlistProvider({ children }) {
  const [slugs, setSlugs] = useState([]);
  const hydrated = useRef(false);

  useEffect(() => {
    try {
      setSlugs(sanitizeWishlist(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]")));
    } catch {
      // Corrupt storage should never break the shop.
    }
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(slugs));
    } catch {
      // Storage may be unavailable; wishlist still works in memory.
    }
  }, [slugs]);

  const value = useMemo(
    () => ({
      slugs,
      products: getWishlistProducts(slugs),
      count: slugs.length,
      isWishlisted: (slug) => slugs.includes(slug),
      toggle: (slug) => setSlugs((current) => toggleWishlist(current, slug)),
      remove: (slug) => setSlugs((current) => current.filter((item) => item !== slug)),
      clear: () => setSlugs([]),
    }),
    [slugs],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used within WishlistProvider");
  return context;
}
