/**
 * Site-wide SEO helpers: canonical origin, the public static routes, and
 * builders for the sitemap.xml / robots.txt metadata routes and the
 * schema.org structured data (JSON-LD) embedded on product pages.
 *
 * Kept framework-free (like lib/products.js) so the same logic is reused
 * by app/sitemap.js, app/robots.js and the unit tests with no dependencies.
 */

import { products } from "./products.js";

export const SITE_URL = "https://nordic-storefront.netlify.app";

/** Brand colours from app/globals.css, reused for theme-color + manifest. */
export const THEME_COLOR = "#1f5c4d";
export const BACKGROUND_COLOR = "#f7f4ee";

/**
 * Web app manifest (app/manifest.js) so the storefront can be installed /
 * added to a home screen with the brand name, colours and SVG icon.
 */
export function buildManifest() {
  return {
    name: "Nordic Storefront — Swedish design for everyday rituals",
    short_name: "Nordic Storefront",
    description:
      "A Next.js e-commerce demo for a fictional Swedish home-goods brand: wool, oak, stoneware and light, priced in SEK including VAT.",
    start_url: "/",
    display: "standalone",
    background_color: BACKGROUND_COLOR,
    theme_color: THEME_COLOR,
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}

/** Public pages that should be indexed, with crawl priority hints. */
export const STATIC_ROUTES = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/shop", changeFrequency: "weekly", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
];

/**
 * Sitemap entries for every static page plus one entry per product
 * detail page, so new products are picked up automatically.
 * Cart, checkout and wishlist are personal (localStorage) pages and are
 * intentionally excluded.
 */
export function buildSitemapEntries(catalogue = products) {
  const staticEntries = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path === "/" ? "" : route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const productEntries = catalogue.map((product) => ({
    url: `${SITE_URL}/products/${product.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticEntries, ...productEntries];
}

/**
 * robots.txt rules: allow all crawlers (including AI search bots) on the
 * public storefront, keep them out of the JSON API and the personal
 * cart / checkout / wishlist pages, and point them at the sitemap.
 */
export function buildRobots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/cart", "/checkout", "/wishlist"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

/**
 * schema.org Product structured data for a product detail page, so search
 * engines can show rich results (price in SEK incl. VAT, rating, stock).
 * Prices/ratings come straight from the catalogue — no separate copy to
 * drift out of sync.
 */
export function buildProductJsonLd(product) {
  const url = `${SITE_URL}/products/${product.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    category: product.category,
    material: product.materials,
    url,
    brand: { "@type": "Brand", name: "Nordic Storefront" },
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "SEK",
      price: product.price,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviews,
      bestRating: 5,
      worstRating: 1,
    },
  };
}

/**
 * schema.org BreadcrumbList matching the visible breadcrumb on product
 * pages: Home > Shop > Category > Product.
 */
export function buildBreadcrumbJsonLd(product) {
  const items = [
    { name: "Home", url: SITE_URL },
    { name: "Shop", url: `${SITE_URL}/shop` },
    {
      name: product.category,
      url: `${SITE_URL}/shop?category=${encodeURIComponent(product.category)}`,
    },
    { name: product.name, url: `${SITE_URL}/products/${product.slug}` },
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
