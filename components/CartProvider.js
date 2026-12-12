"use client";

import { createContext, useContext, useEffect, useMemo, useReducer, useRef } from "react";
import { cartReducer, getCartCount, getCartLineItems, initialCartState, totalsForCart } from "@/lib/cart";

const CartContext = createContext(null);
const STORAGE_KEY = "nordic-storefront-cart-v1";

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialCartState);
  const hydrated = useRef(false);

  // Load persisted cart once, then save on every change.
  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "null");
      if (saved) dispatch({ type: "hydrate", items: saved.items, promoCode: saved.promoCode });
    } catch {
      // Corrupt storage should never break the shop.
    }
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage may be unavailable (private mode); cart still works in memory.
    }
  }, [state]);

  const value = useMemo(
    () => ({
      items: state.items,
      promoCode: state.promoCode,
      lineItems: getCartLineItems(state.items),
      count: getCartCount(state.items),
      totals: totalsForCart(state.items, state.promoCode),
      add: (slug, quantity = 1) => dispatch({ type: "add", slug, quantity }),
      setQuantity: (slug, quantity) => dispatch({ type: "setQuantity", slug, quantity }),
      remove: (slug) => dispatch({ type: "remove", slug }),
      applyPromo: (code) => dispatch({ type: "applyPromo", code }),
      removePromo: () => dispatch({ type: "removePromo" }),
      clear: () => dispatch({ type: "clear" }),
    }),
    [state],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
