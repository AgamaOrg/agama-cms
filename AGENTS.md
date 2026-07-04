# agama-cms

Simple Next.js 16 marketing site (single landing page). No database, API routes, or test framework yet.

## Commands

```bash
npm run dev     # next dev (Turbopack is default in 16, no --turbopack flag)
npm run build   # next build
npm start       # next start
npm run lint    # eslint (next lint was removed in 16)
```

No typecheck script exists. No test framework configured.

## Next.js 16 breaking changes (vs LLM training data)

- **All Request APIs are async**: `params`, `searchParams`, `cookies()`, `headers()`, `draftMode()` — must be `await`ed. Synchronous access removed.
- **`middleware` → `proxy`**: rename file to `proxy.ts` and export `proxy` instead of `middleware`.
- **`next lint` removed**: use `npx eslint` directly. `next build` no longer runs lint.
- **`next/image`**: local images with query strings need `images.localPatterns.search` config; `minimumCacheTTL` default is now 4h; `images.domains` deprecated → use `images.remotePatterns`.
- **`revalidateTag`** now requires a second argument (`cacheLife` profile name).
- **`cacheLife`/`cacheTag`** stable — no `unstable_` prefix needed.
- **Parallel routes** require explicit `default.js` file or build fails.
- **ESLint Flat Config** only (`.mjs` format). No `.eslintrc` support.
- **`next dev`** outputs to `.next/dev` (separate from build output).
- **`next/legacy/image`**, `serverRuntimeConfig`/`publicRuntimeConfig`, AMP support — all removed.
- **React 19.2**: View Transitions, `useEffectEvent`, `Activity` available.
- **Read `node_modules/next/dist/docs/`** before writing any Next.js code.

## Structure

```
app/layout.tsx      — Root layout (Geist fonts, `@/*` path alias)
app/page.tsx        — Landing page: Hero → Testimony → ContactGreet → Footer
app/globals.css      — Tailwind v4 + custom CSS classes (BEM-like, brand colors as CSS vars)
components/section/  — Page sections (Hero, Navbar, Testimony, Contact_greet, Footer)
components/ui/       — Button.tsx (empty placeholder)
```

- Tailwind CSS v4 via `@tailwindcss/postcss`. Uses `@import "tailwindcss"` (v4 syntax).
- `"use client"` only in `Navbar.tsx` (uses `useState`). All other sections are Server Components.
- Brand: `agama-photos/` in `public/`, Philippine map silhouette hero background.
- Fonts: Geist (global, layout), KoHo/Koh_Santepheap (Navbar only).
