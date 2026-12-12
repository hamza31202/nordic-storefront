"use client";

import { useEffect, useMemo, useState } from "react";
import { categories, filterProducts, products } from "@/lib/products";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

export default function ShopExplorer({ initialCategory = "All", heading = "Shop the collection" }) {
  const validInitial = categories.includes(initialCategory) ? initialCategory : "All";
  const [category, setCategory] = useState(validInitial);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");

  useEffect(() => setCategory(validInitial), [validInitial]);

  const visible = useMemo(
    () => filterProducts(products, { category, search, sort }),
    [category, search, sort],
  );

  function reset() {
    setCategory("All");
    setSearch("");
    setSort("featured");
  }

  return (
    <section aria-labelledby="shop-heading">
      <div className="shop-toolbar">
        <h2 id="shop-heading">{heading}</h2>
        <div className="controls">
          <label>
            Search
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Wool, lamp, oak…"
            />
          </label>
          <label>
            Category
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label>
            Sort by
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="rating">Highest rated</option>
              <option value="name">Name A–Ö</option>
            </select>
          </label>
        </div>
      </div>

      <div className="category-chips" role="group" aria-label="Filter by category">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            className={`chip${category === item ? " active" : ""}`}
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <p className="results-count" aria-live="polite">
        {visible.length} {visible.length === 1 ? "product" : "products"}
        {category !== "All" ? ` in ${category}` : ""}
        {search.trim() ? ` matching “${search.trim()}”` : ""}
      </p>

      {visible.length === 0 ? (
        <div className="empty-state">
          <p className="empty-icon" aria-hidden="true">⌕</p>
          <h3>Nothing matches that search</h3>
          <p>Try a different word or browse the full collection.</p>
          <button type="button" className="button" onClick={reset}>
            Clear filters
          </button>
        </div>
      ) : (
        <div className="product-grid">
          {visible.map((product, index) => (
            <Reveal key={product.slug} delay={(index % 4) * 70}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
