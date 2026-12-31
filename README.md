# Nordic Storefront

A polished **Next.js e-commerce storefront** for a fictional Swedish design and home-goods brand — wool throws, oak furniture, stoneware and warm light, priced in **SEK including 25% VAT**.

> **Honest demo note:** Nordic Storefront is a portfolio project. The brand, products and reviews are fictional sample data, and checkout is a demo — no real orders, payments or shipments are processed.

**▶ Live demo:** [nordic-storefront.netlify.app](https://nordic-storefront.netlify.app) — try promo code `NORDIC10`

## Features

A full multi-page storefront — every page has 6–8 rich sections (hero/page header, category
showcase, featured products, brand story, benefits, testimonials, FAQ, newsletter, CTA):

- **Home** (`/`) — hero with 3D depth art, shop-by-category cards, bestsellers, brand story with
  stats, benefits, testimonials, gallery strip and newsletter signup with validation
- **Shop** (`/shop`, supports `?category=Kitchen`) — full catalogue with search, category chips +
  select, sorting, live results count, empty state, plus category/benefits/testimonials/FAQ/newsletter sections
- **Product pages** (`/products/[slug]`) — statically generated with per-page SEO metadata/Open
  Graph, breadcrumbs, quantity selector, wishlist button, materials/delivery/returns/care accordions,
  sample reviews, related products, a recently-viewed rail (localStorage history, most recent
  first, clear-history control), benefits, story, FAQ and newsletter sections
- **Cart** (`/cart`) — React Context + `useReducer` state, persisted to `localStorage`, quantity
  +/−, remove, subtotal, included-VAT portion, shipping (free over 999 kr, otherwise 79 kr), promo
  validation (`NORDIC10` = 10% off), delivery/trust/recommended/FAQ/newsletter sections
- **Checkout** (`/checkout`) — step indicator, client-side validation with inline errors and focus
  management (including Swedish postal codes `123 45`), order summary, empty-cart state, confirmation
  with generated order number, plus delivery/payment-trust/help/FAQ/newsletter sections
- **About** (`/about`) — brand story, stats, values, craftsmanship steps, atelier/team, testimonials, FAQ and CTA
- **Contact** (`/contact`) — validated contact form, atelier info, help cards, benefits, FAQ accordion, testimonials and newsletter
- **Wishlist** (`/wishlist`) — heart toggle on every product, `localStorage` persistence, move-to-cart,
  recommended products, categories, benefits, FAQ and newsletter sections
- **Shared chrome** — announcement bar, sticky header with nav (Home/Shop/About/Contact), search,
  wishlist and cart counts, accessible mobile hamburger menu, rich footer with shop/help/company
  columns and newsletter
- **Motion** — scroll-reveal animations (IntersectionObserver) and subtle 3D tilt + glare on product
  cards, reduced-motion safe, content visible without JavaScript
- **API route** — `GET /api/products` with category/search/sort query filtering
- **Accessibility** — skip link, semantic landmarks, labelled controls and forms with inline errors,
  `aria-live` counts, visible focus styles, fully responsive with no horizontal overflow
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
  layout.js              Root layout, metadata (OG/Twitter/theme-color), skip link, cart provider
  icon.svg               Brand SVG favicon
  manifest.js            Generated /manifest.webmanifest (installable PWA metadata)
  page.js                Home page (8 sections)
  shop/                  Full catalogue page (?category= support)
  about/                 Brand story, values, craft, atelier
  contact/               Contact form, atelier info, FAQ
  wishlist/              Saved products, move to cart
  globals.css            All styling (responsive, reduced-motion aware)
  loading.js             Loading state
  not-found.js           404 page
  products/[slug]/       Statically generated product detail pages
  cart/                  Cart page
  checkout/              Checkout page
  api/products/          JSON API route
components/
  CartProvider.js        Context + useReducer cart, localStorage sync
  WishlistProvider.js    Wishlist context, localStorage sync
  sections.js            Reusable page sections (benefits, FAQ, testimonials…)
  Reveal.js              Scroll-reveal animation wrapper
  NewsletterForm.js      Validated newsletter signup
  ContactForm.js         Validated contact form
  WishlistView.js        Wishlist list with move-to-cart
  RecentlyViewed.js      Records product views, shows history rail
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
  wishlist.js            Pure wishlist toggle/sanitize helpers
  recentlyViewed.js      Pure recently-viewed history helpers (cap, dedupe)
  forms.js               Newsletter + contact validation
  content.js             Categories, testimonials, FAQs, reviews, gallery
  site.js                SEO helpers: sitemap, robots, Product/Breadcrumb JSON-LD
tests/
  cart.test.js           Cart math, reducer, promo and shipping tests
  products.test.js       Filtering, sorting, formatting, validation tests
  storefront.test.js     Wishlist, forms and content-data tests
  seo.test.js            Sitemap/robots + structured-data coverage tests
  recentlyViewed.test.js Recently-viewed history ordering/cap tests
```

## What this demonstrates

- **State management without libraries** — pure, testable `useReducer` cart and wishlist state with Context, hydrated from and persisted to `localStorage` (with corrupt-storage guards)
- **Real e-commerce money logic** — VAT-inclusive pricing, promo discounts, free-shipping thresholds, all in pure functions shared by UI and tests
- **Form validation UX** — inline errors, `aria-invalid`/`aria-describedby`, focus moved to the first invalid field, Swedish postal-code format
- **SSG + SEO** — `generateStaticParams` product pages with per-page metadata, generated `/sitemap.xml` (static pages + every product), `/robots.txt` (API and personal cart/checkout/wishlist pages excluded), canonical URLs, Open Graph/Twitter cards, SVG favicon + web app manifest with brand theme colour, and schema.org Product + BreadcrumbList JSON-LD on every product page (SEK price incl. VAT, aggregate rating), server/client component split
- **Accessibility and performance** — semantic HTML, live regions, keyboard-friendly controls, no external images or fonts

## Roadmap

- Add screenshots to this README
- Real product photography with `next/image`
- Server-side cart and payment provider integration (e.g. Stripe/Klarna) for a production version
- Swedish/English language toggle

## Author

**Muhammad Hamza Khan** — Full-Stack Developer (Frontend-Focused), React.js / Next.js / WordPress

- GitHub: [github.com/hamza31202](https://github.com/hamza31202)
- LinkedIn: [linkedin.com/in/hamza-khan-fullstack-developer](https://www.linkedin.com/in/hamza-khan-fullstack-developer/)
