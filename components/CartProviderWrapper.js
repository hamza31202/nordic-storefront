"use client";

import { CartProvider } from "./CartProvider";

export default function CartProviderWrapper({ children }) {
  return <CartProvider>{children}</CartProvider>;
}
