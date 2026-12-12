# Nordic Storefront

A polished **Next.js e-commerce storefront** for a fictional Swedish design and home-goods brand — wool throws, oak furniture, stoneware and warm light, priced in **SEK including 25% VAT**.

> **Honest demo note:** Nordic Storefront is a portfolio project. The brand, products and reviews are fictional sample data, and checkout is a demo — no real orders, payments or shipments are processed.

**▶ Live demo:** [nordic-storefront.netlify.app](https://nordic-storefront.netlify.app) — try promo code `NORDIC10`

## Features

- **Shop page** — hero, 12-product grid with ratings and badges, category filter, search, sorting (price, rating, name), live results count and an empty state with reset
- **Product pages** (`/products/[slug]`) — statically generated with per-page SEO metadata/Open Graph, quantity selector, materials, dimensions, delivery and returns info, related products
- **Cart** (`/cart`) — React Context + `useReducer` state, persisted to `localStorage`, quantity +/−, remove, subtotal, included-VAT portion, shipping (free over 999 SEK, otherwise 79 SEK) and promo code validation (`NORDIC10` = 10% off)
- **Checkout** (`/checkout`) — client-side validation with inline errors and focus management, including Swedish postal codes (`123 45`), order summary, empty-cart state, and a confirmation screen with a generated order number that clears the cart
- **API route** — `GET /api/products` with category/search/sort query filtering
- **Accessibility** — skip link, semantic landmarks, labelled controls, `aria-live` cart count and results, visible focus styles, reduced-motion support
- **Zero image requests** — product visuals are generated inline SVG/CSS art

## Tech stack

- [Next.js](https://nextjs.org/) (App Router) + [React](https://react.dev/) — JavaScript
- Hand-written responsive CSS (no Tailwind, no UI library)
- React Context + `useReducer` for cart state, `localStorage` persistence
- Node's built-in test runner (`node:test`) — no extra test dependencies

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm test        # unit tests (cart math, filtering, validation)
npm run build   # production build
npm start       # serve the production build
```

No environment variables are required (see `.env.example`).

## API usage

```bash
curl "http://localhost:3000/api/products"
curl "http://localhost:3000/api/products?category=Kitchen"
curl "http://localhost:3000/api/products?search=wool&sort=price-asc"
```

Response: `{ "count": 3, "products": [ … ] }`

## Project structure

```text
app/
  layout.js              Root layout, metadata, skip link, cart provider
  page.js                Home / shop page
  globals.css            All styling (responsive, reduced-motion aware)
  loading.js             Loading state
  not-found.js           404 page
  products/[slug]/       Statically generated product detail pages
  cart/                  Cart page
  checkout/              Checkout page
  api/products/          JSON API route
components/
  CartProvider.js        Context + useReducer cart, localStorage sync
  Header.js / Footer.js  Site chrome with live cart count
  ShopExplorer.js        Search, filter and sort controls
  ProductCard.js         Product card with add-to-cart feedback
  ProductVisual.js       Generated SVG product art
  AddToCart.js           Quantity selector + add to cart
  CartView.js            Cart lines, promo form, summary
  CheckoutForm.js        Validated checkout + confirmation
  OrderSummary.js        Subtotal, discount, shipping, VAT, total
lib/
  products.js            Catalogue data + filter/sort/format helpers
  cart.js                Pure cart reducer + totals/VAT/shipping/promo logic
  checkout.js            Form validation + order-number generation
tests/
  cart.test.js           Cart math, reducer, promo and shipping tests
  products.test.js       Filtering, sorting, formatting, validation tests
```

## What this demonstrates

- **State management without libraries** — a pure, testable `useReducer` cart with Context, hydrated from and persisted to `localStorage` (with corrupt-storage guards)
- **Real e-commerce money logic** — VAT-inclusive pricing, promo discounts, free-shipping thresholds, all in pure functions shared by UI and tests
- **Form validation UX** — inline errors, `aria-invalid`/`aria-describedby`, focus moved to the first invalid field, Swedish postal-code format
- **SSG + SEO** — `generateStaticParams` product pages with per-page metadata, server/client component split
- **Accessibility and performance** — semantic HTML, live regions, keyboard-friendly controls, no external images or fonts

## Roadmap

- Add screenshots to this README
- Real product photography with `next/image`
- Server-side cart and payment provider integration (e.g. Stripe/Klarna) for a production version
- Swedish/English language toggle
- Wishlist and recently-viewed products

## Author

**Muhammad Hamza Khan** — Full-Stack Developer (Frontend-Focused), React.js / Next.js / WordPress

- GitHub: [github.com/hamza31202](https://github.com/hamza31202)
- LinkedIn: [linkedin.com/in/hamza-khan-fullstack-developer](https://www.linkedin.com/in/hamza-khan-fullstack-developer/)
