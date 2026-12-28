# Workspace Notes

- This is a Next.js App Router project using TypeScript, Tailwind CSS, and Arabic RTL UI.
- Keep catalog and category mock data in `src/lib/products.ts`; cart/favorites state is in `src/components/store-provider.tsx`.
- Preserve the local-only demo boundary: do not imply that checkout charges a payment method or sends an order to a backend.
- Run `npm run lint` and `npm run build` after behavior changes.
