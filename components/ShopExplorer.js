"use client";

import { useMemo, useState } from "react";
import { categories, filterProducts, products } from "@/lib/products";
import ProductCard from "./ProductCard";

export default function ShopExplorer() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");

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
        <h2 id="shop-heading">Shop the collection</h2>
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

      <p className="results-count" aria-live="polite">
        {visible.length} {visible.length === 1 ? "product" : "products"}
        {category !== "All" ? ` in ${category}` : ""}
        {search.trim() ? ` matching “${search.trim()}”` : ""}
      </p>

      {visible.length === 0 ? (
        <div className="empty-state">
          <h3>Nothing matches that search</h3>
          <p>Try a different word or browse the full collection.</p>
          <button type="button" className="button" onClick={reset}>
            Clear filters
          </button>
        </div>
      ) : (
        <div className="product-grid">
          {visible.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
