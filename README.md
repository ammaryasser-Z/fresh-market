# سوقنا | Souqna

Arabic, right-to-left online supermarket storefront built with Next.js App Router, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Checks

```bash
npm run lint
npm run build
```

## Storefront features

- Arabic RTL home page with weekly offers and ten grocery categories.
- Category pages with in-category search, offer filtering, and price/popularity sorting.
- Product details with per-piece and per-kilogram options where available.
- Cart, favorites, and checkout form with browser validation and local order confirmation.
- Responsive mobile navigation, loading placeholders, and empty states.

## Local demo data

Catalog data lives in `src/lib/products.ts`. The cart and favorites are stored in browser `localStorage` under `souqna-cart-v1` and `souqna-favorites-v1`.

Checkout is a front-end demonstration only: it does not submit an order, charge a card, or contact a delivery service. Product photography is loaded from Unsplash and requires an internet connection.
