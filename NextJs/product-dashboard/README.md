# Product Inventory Dashboard

Next.js App Router practice project for the Advanced Web Technology lab series.

## Lab 01 — Components and Routing

- TypeScript, ESLint, Tailwind CSS, `src/` folder, App Router and the `@/*` alias.
- `src/types/product.ts` — `Product` type (`type`, not `interface`) with the backend field names.
- `src/data/products.ts` — mock array of 8 products in 5 categories (one inactive, one with no description).
- `src/custom_components/ProductCard.tsx` — card that receives one `product` prop and is styled with a CSS Module.
- `src/custom_components/Navbar.tsx` — Client Component that highlights the current link with `usePathname`.
- `src/app/page.tsx` — Home page with totals calculated from the array (total, active, total stock).
- `src/app/products/page.tsx` — grid of `ProductCard`s.
- `src/app/products/[id]/page.tsx` — dynamic route that awaits `params` and shows all fields; unknown ids call `notFound()`.
- `src/app/about/page.tsx`, `src/app/help/page.tsx` — static pages.
- `src/app/not-found.tsx` — custom 404 page (test with `/products/999`).
- `src/app/globals.css` — CSS variables used by the card and page styles.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.
