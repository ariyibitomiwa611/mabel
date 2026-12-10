# mabel — Storefront

Tailored clinical wear, cut to order in Lagos.

## Stack

- React 19 + TypeScript
- Vite 8 + Tailwind CSS v4
- Framer Motion (`<MotionConfig reducedMotion="user">`)
- Lucide Icons

## Local Development

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start local Vite dev server (`http://localhost:3001`)
- `npm run typecheck` — Run TypeScript compiler check (`tsc --noEmit`)
- `npm run build` — Build production bundle to `dist/`
- `npm run preview` — Preview production build locally

## Routes

- `/` — Editorial Homepage
- `/#women` · `/#men` — Shop Catalogue (Women & Men split with Sort & Filter)
- `/#line/sana` · `/#line/vena` · `/#line/mora` — House Line Campaigns
- `/#set/<id>` — Product Detail Page (independent sizing, hem lengths & custom embroidery)
- `/#brand-book` — Interactive Mabel Brand Book
