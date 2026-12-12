"use client";

import { CartProvider } from "./CartProvider";
import { WishlistProvider } from "./WishlistProvider";

export default function CartProviderWrapper({ children }) {
  return (
    <CartProvider>
      <WishlistProvider>{children}</WishlistProvider>
    </CartProvider>
  );
}
