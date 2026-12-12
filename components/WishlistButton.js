"use client";

import { useWishlist } from "./WishlistProvider";

export default function WishlistButton({ slug, name, variant = "icon" }) {
  const { isWishlisted, toggle } = useWishlist();
  const active = isWishlisted(slug);
  const label = active ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`;

  if (variant === "button") {
    return (
      <button
        type="button"
        className={`button wishlist-button${active ? " active" : ""}`}
        aria-pressed={active}
        aria-label={label}
        onClick={() => toggle(slug)}
      >
        <span aria-hidden="true">{active ? "♥" : "♡"}</span>{" "}
        {active ? "Saved to wishlist" : "Add to wishlist"}
      </button>
    );
  }

  return (
    <button
      type="button"
      className={`wishlist-heart${active ? " active" : ""}`}
      aria-pressed={active}
      aria-label={label}
      title={label}
      onClick={() => toggle(slug)}
    >
      <span aria-hidden="true">{active ? "♥" : "♡"}</span>
    </button>
  );
}
