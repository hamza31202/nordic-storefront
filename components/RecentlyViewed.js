"use client";

import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";
import {
  getRecentlyViewedProducts,
  recordView,
  sanitizeRecentlyViewed,
} from "@/lib/recentlyViewed";

const STORAGE_KEY = "nordic-storefront-recently-viewed-v1";

function readHistory() {
  try {
    return sanitizeRecentlyViewed(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]"));
  } catch {
    return []; // Corrupt storage should never break the shop.
  }
}

/**
 * Records the current product view in localStorage and shows the products
 * viewed before it (most recent first). Renders nothing on a first visit,
 * so the statically generated page is unchanged for new shoppers.
 */
export default function RecentlyViewed({ currentSlug }) {
  const [previous, setPrevious] = useState([]);

  useEffect(() => {
    const history = readHistory();
    setPrevious(getRecentlyViewedProducts(history, { exclude: currentSlug }));
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(recordView(history, currentSlug)));
    } catch {
      // Storage may be unavailable; the section still works for this visit.
    }
  }, [currentSlug]);

  function clearHistory() {
    setPrevious([]);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(recordView([], currentSlug)));
    } catch {
      // Nothing else to do if storage is unavailable.
    }
  }

  if (previous.length === 0) return null;

  return (
    <section aria-labelledby="recently-viewed-heading" className="section">
      <Reveal>
        <div className="section-head row">
          <div>
            <p className="eyebrow">Pick up where you left off</p>
            <h2 id="recently-viewed-heading">Recently viewed</h2>
          </div>
          <button type="button" className="button" onClick={clearHistory}>
            Clear history
          </button>
        </div>
      </Reveal>
      <div className="product-grid">
        {previous.map((item, index) => (
          <Reveal key={item.slug} delay={index * 70}>
            <ProductCard product={item} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
