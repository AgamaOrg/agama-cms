# Phase 1: Blog Feature - Research

**Researched:** 2026-07-17
**Domain:** Next.js 16 App Router dynamic routes, markdown rendering, typography, client-side filtering
**Confidence:** HIGH

## Summary

This phase adds slug-based dynamic blog post pages to the existing Next.js 16 marketing site. The work spans four areas: (1) extending the `BlogPost` data model with `slug` and `content` fields, (2) rendering markdown content via `marked` with prose typography, (3) creating a dynamic route at `app/blogs/[slug]/page.tsx` with async params, and (4) making the existing category filter chips functional via lifted state.

The existing section-based architecture (section component per route, server components by default, client markers only where needed) is well-established and should be followed for the post page. The key technical requirements are the async `params` API in Next.js 16 (params is a Promise that must be awaited) and using `@tailwindcss/typography` v4 plugin for prose styling of rendered markdown.

**Primary recommendation:** Use `marked.parse()` in a server component with `dangerouslySetInnerHTML` inside a `prose`-classed container, wired to an async page component that awaits `params` and matches slug against `postsData`.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- D-01: Add `slug` (string) and `content` (markdown string) fields to `BlogPost` interface in `postsData.ts`
- D-02: Manual slug strategy — slug is explicitly defined per post (`from-chaos-to-batchmail` for the BatchMail article)
- D-03: Content stored inline in `postsData.ts` as a raw markdown string field
- D-04: Markdown rendered via `marked` library (lightweight, zero-config)
- D-05: Rendered HTML placed inside a prose/article container for typography
- D-06: Dynamic route at `app/blogs/[slug]/page.tsx` reads slug param and matches against `postsData`
- D-07: Full branded layout — same structure as blog listing (Navbar, Footer) with article content in between
- D-08: Category filter chips in `BlogHero` are functional — clicking filters the `PostList` by category
- D-09: `BlogCard` "Read article" links point to `/blogs/[slug]` instead of `#`
- D-10: Category: Engineering (new category added to both data and filter chips)
- D-11: Date: Jul 17, 2026
- D-12: Author: Jhered Miguel Republica
- D-13: Card colors: Purple/indigo gradient (matching existing "Process"/"Tools" card style)
- D-14: Initials: JMR

### the agent's Discretion
- Gradient hex values, dot colors, and label colors for the new Engineering category
- Post page prose/typography styling details
- Transition/animation behavior for functional filters

### Deferred Ideas (OUT OF SCOPE)
- None — discussion stayed within phase scope
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| D-01/D-02/D-03 | Content model: slug + content fields inline | Standard TypeScript interface extension; no migration needed since no existing DB |
| D-04 | Markdown with `marked` | `marked` v18.0.6 via `marked.parse()`. No dependencies. Server-safe. |
| D-05 | Prose typography container | `@tailwindcss/typography` v0.5.20 via `@plugin` directive in CSS. Use `prose` class. |
| D-06 | Dynamic route | `app/blogs/[slug]/page.tsx` with `params: Promise<{ slug: string }>` — must `await` |
| D-07 | Full layout with Navbar + Footer | Reuse existing `Navbar`/`Footer` imports in `BlogPost.tsx` section wrapper |
| D-08/D-09 | Functional filters + links | Lift `useState` to `Blogs.tsx`, pass as props. Update `BlogCard` href. |
| D-10/D-13/D-14 | Engineering post data | Add `"Engineering"` category, purple/indigo gradient (matching Process/Tools), initials "JMR" |
</phase_requirements>

## Project Constraints (from AGENTS.md)

- **No `--turbopack` flag** — Next.js 16 uses Turbopack by default
- **All Request APIs are async** — `params` (and `searchParams`, `cookies`, etc.) are Promises; must be `await`ed
- **No `next lint`** — use `npx eslint` directly
- **Tailwind v4 CSS-first config** — no `tailwind.config.js`; all config via `@plugin` in CSS
- **Server components by default** — only leaf-level interactive components use `"use client"`
- **Read `node_modules/next/dist/docs/`** before writing Next.js code

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Dynamic route matching | Frontend Server (SSR) | — | Page component receives `params` from App Router |
| Markdown-to-HTML conversion | Frontend Server (SSR) | — | Server component does `marked.parse()` during render |
| Content data storage | Build-time / Static | — | Inline in `postsData.ts`, no database needed |
| Prose typography styling | Browser / Client | — | CSS class applied, browser renders styles |
| Category filter state | Browser / Client | — | `useState` in client component for interactive filtering |
| Post page shell layout | Frontend Server (SSR) | — | Section component reuses Navbar + Footer Server Components |

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| `marked` | 18.0.6 | Markdown to HTML conversion | Chosen by user (D-04); zero dependencies, ~12M weekly downloads, server-safe [VERIFIED: npm registry] |
| `@tailwindcss/typography` | 0.5.20 | Prose/article typography styling | Official Tailwind plugin; provides `prose` class for clean Medium-like article formatting [VERIFIED: npm registry] |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| `dompurify` | 3.4.12 | XSS sanitization of rendered HTML | Recommended by `marked` docs for user-generated content; can skip since content is developer-authored [VERIFIED: npm registry] |

### Installation
```bash
npm install marked@^18
npm install -D @tailwindcss/typography@^0.5
```

### Version verification
- `marked` v18.0.6 — published to npm registry, 12M+ weekly downloads, 36k+ GitHub stars [VERIFIED: npm view marked]
- `@tailwindcss/typography` v0.5.20 — published to npm registry, official Tailwind Labs plugin [VERIFIED: npm view @tailwindcss/typography]
- `dompurify` v3.4.12 — published to npm registry, only needed if content can contain user input [VERIFIED: npm view dompurify]

## Package Legitimacy Audit

| Package | Registry | Age | Downloads | Source Repo | slopcheck | Disposition |
|---------|----------|-----|-----------|-------------|-----------|-------------|
| `marked` | npm | 14+ years | ~12M/week | github.com/markedjs/marked | — | Approved [VERIFIED] |
| `@tailwindcss/typography` | npm | 4+ years | ~1M/week | github.com/tailwindlabs/tailwindcss-typography | — | Approved [VERIFIED] |

**Packages removed due to slopcheck [SLOP] verdict:** none
**Packages flagged as suspicious [SUS]:** none

*Note: `dompurify` is not listed because the user chose `marked` for its zero-config lightweight nature, and all content is developer-authored inline in `postsData.ts`. The XSS risk is negligible. If the planner considers it necessary for defense-in-depth, `dompurify` v3.4.12 is well-established.*

## Architecture Patterns

### System Architecture Diagram

```
User Request
     │
     ▼
app/blogs/[slug]/page.tsx (Server Component)
     │
     ├── params: Promise<{ slug: string }>  ← Next.js 16 injects
     │   └── await params → { slug }
     │
     ├── Match slug against posts[]
     │   └── find() by slug field
     │
     └── Render BlogPost section
         │
         ├── Navbar (Server Component, reused)
         ├── Article hero (title, author, date, category)
         ├── Prose container
         │   └── dangerouslySetInnerHTML={__html: marked.parse(post.content)}
         └── Footer (Server Component, reused)

Blog Listing (app/blogs/page.tsx) → Blogs section
     │
     ├── BlogHero ← receives { activeCategory, setActiveCategory }
     │   └── Filter chips call setActiveCategory on click
     │
     └── PostList ← receives { activeCategory, posts }
         └── filters posts by activeCategory, renders BlogCard[]
             └── BlogCard ← href now points to /blogs/{slug}
```

### Recommended Project Structure
```
sections/Blogs/
├── Blogs.tsx              # Loads Navbar → BlogHero → PostList → Footer (modified)
├── BlogPost.tsx           # NEW: Post page section (Navbar → Article → Footer)
└── components/
    ├── postsData.ts       # Extended with slug + content fields
    ├── BlogCard.tsx       # Updated: href="/blogs/{slug}"
    ├── Hero.tsx           # Updated: receives activeCategory + setActiveCategory props
    └── PostList.tsx       # Updated: receives activeCategory prop, filters posts

app/blogs/
├── page.tsx               # Unchanged (imports Blogs)
└── [slug]/
    └── page.tsx           # NEW: dynamic route, imports BlogPost section
```

### Pattern 1: Async Dynamic Route with Server Component
**What:** Next.js 16 requires `params` to be a `Promise` and awaited inside an async page component. The page finds the matching post by slug, then renders the post content. `generateStaticParams` tells Next.js which slugs exist at build time.

**When to use:** Every dynamic route in the project must follow this pattern.

**Source:** [Next.js docs - generateStaticParams](https://nextjs.org/docs/app/api-reference/functions/generate-static-params) [VERIFIED: nextjs.org]

```typescript
// app/blogs/[slug]/page.tsx
import { posts } from "@/sections/Blogs/components/postsData";
import { notFound } from "next/navigation";
import BlogPost from "@/sections/Blogs/BlogPost";

export function generateStaticParams() {
  return posts
    .filter((post) => post.slug)
    .map((post) => ({ slug: post.slug! }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) notFound();

  return <BlogPost post={post} />;
}
```

### Pattern 2: Lifted State for Category Filtering
**What:** The `Blogs.tsx` shell component owns the `activeCategory` state via `useState`, passing it down to both `BlogHero` (to highlight active chip) and `PostList` (to filter displayed posts). This avoids prop drilling through the section boundary.

**When to use:** Any time two sibling components need to share state — especially when one triggers a state change and the other consumes it. This avoids introducing a state management library for a single piece of shared state.

```typescript
// sections/Blogs/Blogs.tsx
"use client";  // Only needed at the state-owning level

import { useState } from "react";
// ... imports

export default function Blogs() {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <main>
      <Navbar />
      <BlogHero activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      <PostList activeCategory={activeCategory} />
      <Footer />
    </main>
  );
}
```

### Pattern 3: Markdown Rendering with Prose Styling
**What:** In a server component, use `marked.parse()` to convert the markdown content string to HTML, then inject it safely via `dangerouslySetInnerHTML` inside a `<div className="prose">` container. The `@tailwindcss/typography` plugin provides the prose styling.

**When to use:** Any page that renders markdown content authored by the development team. For user-generated content, add DOMPurify sanitization.

**Source:** [marked API docs](https://marked.js.org/using_advanced) [VERIFIED: marked.js.org]

```typescript
import { marked } from "marked";

// In the server component:
const htmlContent = marked.parse(post.content);

// In JSX:
<article className="prose prose-lg max-w-none">
  <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
</article>
```

### Anti-Patterns to Avoid
- **Synchronous params access:** `params.slug` instead of `(await params).slug` — will cause build errors in Next.js 15+ with cache components
- **Filter state in individual components:** Each chip manages its own active state independently — leads to out-of-sync UI
- **DOMPurify for developer-authored content:** Adds a dependency for no threat — content inline in code is as safe as the code itself

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Markdown parsing | Custom regex/finite-state parser | `marked.parse()` | Edge cases (nested emphasis, code fences, HTML in markdown) are notoriously tricky; `marked` is battle-tested across 14 years |
| Article typography | Custom CSS for every HTML tag | `@tailwindcss/typography` prose class | Hand-rolled typography systems miss edge cases (nested lists, blockquote padding, code font sizing); the prose class has pre-optimized spacing for 20+ HTML elements |
| State management for filter | Redux/Zustand/Context | Lifted `useState` | Single piece of shared state between two sibling components — any library beyond `useState` is overengineering |

**Key insight:** Both `marked` and `@tailwindcss/typography` solve deceptively complex problems with zero-config defaults. The minute you try to hand-roll markdown parsing or article CSS, you discover edge cases that took the library authors years to resolve.

## Common Pitfalls

### Pitfall 1: Synchronous params Access in Next.js 16
**What goes wrong:** Writing `params.slug` directly without awaiting. The build will error with "Cannot access Request information synchronously" or the code will receive a Promise object instead of the resolved value.

**Why it happens:** Next.js 15+ made `params` and `searchParams` Promises. Next.js 16 enforces this strictly, especially with cache components.

**How to avoid:** Always type params as `Promise<{ slug: string }>` and use `const { slug } = await params` in async page/layout functions.

**Warning signs:** Build errors mentioning "sync-dynamic-apis" or "params should be awaited".

### Pitfall 2: marked.parse() Return Type Mismatch
**What goes wrong:** `marked.parse()` by default returns a string representation synchronously. If `async: true` is set via `marked.use()`, it returns a Promise. Code that doesn't account for this will break.

**Why it happens:** The `async` option enables async walk tokens but changes the return type.

**How to avoid:** Use the default sync behavior (`marked.parse(string)`) unless async walk tokens are specifically needed. For this phase, sync is correct.

### Pitfall 3: Tailwind v4 @plugin Not at Top Level
**What goes wrong:** The `@plugin "@tailwindcss/typography"` directive is ignored or causes errors if placed inside a `@layer` or after certain CSS rules.

**Why it happens:** In Tailwind v4, `@plugin` directives must follow the `@import "tailwindcss"` statement at the top level of the CSS file.

**How to avoid:** Place `@plugin "@tailwindcss/typography"` immediately after the existing `@import` statements in `globals.css`.

**Correct order:**
```css
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";
@plugin "@tailwindcss/typography";
```

### Pitfall 4: Filter State Lost on Navigation
**What goes wrong:** Clicking a blog card navigates to the post page; pressing "Back" resets the filter to "All".

**Why it happens:** State is stored in React component memory, which is cleared on navigation.

**How to avoid:** This is acceptable behavior for a simple marketing site. If preservation is desired later, use URL search params (e.g., `/blogs?category=Engineering`). Not needed for this phase — documented as known behavior.

## Code Examples

### Example 1: Dynamic Route Page (app/blogs/[slug]/page.tsx)
**Source:** [Next.js docs - generateStaticParams](https://nextjs.org/docs/app/api-reference/functions/generate-static-params) [VERIFIED: nextjs.org]

```typescript
import { posts } from "@/sections/Blogs/components/postsData";
import { notFound } from "next/navigation";
import BlogPost from "@/sections/Blogs/BlogPost";

export function generateStaticParams() {
  return posts
    .filter((post): post is typeof post & { slug: string } => Boolean(post.slug))
    .map((post) => ({ slug: post.slug }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return <BlogPost post={post} />;
}

export const dynamicParams = false; // 404 for unknown slugs
```

### Example 2: Markdown Rendering in BlogPost Section
**Source:** [marked API](https://marked.js.org/using_advanced) [VERIFIED: marked.js.org]

```typescript
// sections/Blogs/BlogPost.tsx
import { marked } from "marked";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/common/Footer";
import type { BlogPost } from "./components/postsData";

export default function BlogPost({ post }: { post: BlogPost }) {
  const htmlContent = marked.parse(post.content || "");

  return (
    <main className="bg-[#fcf9f8] text-[color:var(--foreground)]">
      <div className="mx-auto max-w-[1180px] px-4 pb-4 pt-4 sm:px-6 lg:px-[30px] lg:pt-6">
        <Navbar />
      </div>
      <article className="mx-auto max-w-3xl px-4 pb-24 sm:px-6 lg:px-[30px]">
        {/* Article header */}
        <header className="mb-12">
          <span
            className="inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-white"
            style={{ background: post.labelColor }}
          >
            {post.category}
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            {post.title}
          </h1>
          <div className="mt-4 flex items-center gap-3 text-sm text-gray-500">
            <span>{post.author}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.date}>{post.date}</time>
          </div>
        </header>

        {/* Rendered markdown content */}
        <div
          className="prose prose-lg max-w-none prose-headings:font-bold prose-a:text-[--accent-orange]"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
      </article>
      <Footer />
    </main>
  );
}
```

### Example 3: Category Filter Chips with Active State
**Source:** Patterns observed in existing `components/ui/Navbar.tsx` (useState for interactive state)

```typescript
// sections/Blogs/components/Hero.tsx (updated)
"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

// Categories include the new "Engineering"
const CATEGORIES = ["All", "Photography", "Design", "Branding", "Process", "Insights", "Engineering"];

export default function BlogHero({
  activeCategory,
  onCategoryChange,
}: {
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
}) {
  const [ref, isRevealed] = useScrollReveal<HTMLElement>();

  return (
    <section ...>
      <div className="blog-hero-categories sr-child sr-child--4" role="group" aria-label="Filter by category">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`blog-hero-chip${cat === activeCategory ? " blog-hero-chip--active" : ""}`}
            onClick={() => onCategoryChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </section>
  );
}
```

### Example 4: PostList with Filter Support
**Source:** Patterns from existing `PostList.tsx`

```typescript
// sections/Blogs/components/PostList.tsx (updated)
"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import BlogCard from "./BlogCard";
import { posts as allPosts } from "./postsData";

export default function PostList({ activeCategory }: { activeCategory: string }) {
  const [sectionRef, isRevealed] = useScrollReveal<HTMLElement>();

  const filteredPosts =
    activeCategory === "All" ? allPosts : allPosts.filter((p) => p.category === activeCategory);

  return (
    <section ref={sectionRef} ...>
      <div className="blog-grid">
        {filteredPosts.map((post, i) => (
          <div key={post.title} ...>
            <BlogCard post={post} index={i} />
          </div>
        ))}
      </div>
    </section>
  );
}
```

### Example 5: BlogCard with Correct Link
**Source:** Existing `BlogCard.tsx` — update href only

```typescript
// In BlogCard.tsx — replace href="#" with:
<a href={`/blogs/${post.slug}`} className="blog-card-read">
  Read article
  {/* ... */}
</a>
```

### Example 6: Tailwind v4 Prose Configuration
**Source:** [Tailwind Typography v4 docs](https://github.com/tailwindlabs/tailwindcss-typography) [VERIFIED: GitHub]

```css
/* app/globals.css — add this after existing @import statements */
@plugin "@tailwindcss/typography";

/* Optional: customize prose colors to match brand */
@theme {
  --tw-prose-body: #555555;
  --tw-prose-headings: #24262a;
  --tw-prose-links: #f5a341;
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `marked()` default export | `marked.parse()` named export | v5.0.0 (2023) | Must use named import: `import { marked } from "marked"` |
| `marked` with `sanitize: true` option | DOMPurify on output | v8.0.0 (2023) | Sanitize option was removed; must sanitize separately |
| Tailwind v3 `tailwind.config.js` with `require()` | Tailwind v4 `@plugin` in CSS | v4 (2025) | No JS config file; plugins loaded via CSS `@plugin` |
| Next.js 14 synchronous `params` | Next.js 15+ Promise-based `params` | v15 (2024) | Must `await params` in page/layout components |
| `next lint` command | `npx eslint` directly | Next.js 16 (2025) | `next build` no longer runs lint automatically |

**Deprecated/outdated:**
- `maked()` default export (v5-): use `marked.parse()` instead
- `marked` sanitize option: removed in v8, use external sanitizer if needed
- Tailwind v3 `tailwind.config.js` format: use CSS-first config in v4
- Next.js Pages Router dynamic routes: use App Router `[slug]/page.tsx` pattern

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | `marked.parse()` is synchronous by default | Code Examples | If async option is set elsewhere, would need `await` — but we control the import |
| A2 | Content in `postsData.ts` is first-party, no XSS risk | Package Legitimacy Audit | If user-generated content is later added to the data source, HTML injection is possible |
| A3 | `@tailwindcss/typography` v0.5.20 is compatible with Tailwind v4 | Standard Stack | The `@plugin` syntax was added in v0.5+; if compatibility issues arise, can use `tw-prose` community package instead |

## Open Questions

1. **`marked` sanitize for defense-in-depth?**
   - What we know: Content is developer-authored (inline in .ts file), XSS risk is effectively zero
   - What's unclear: Whether the team has a policy of always sanitizing rendered HTML regardless of source
   - Recommendation: Skip DOMPurify for now; it adds a dependency with no threat. If policy requires, it's a trivial addition: `DOMPurify.sanitize(marked.parse(content))`

2. **Prose customization depth?**
   - What we know: The default `prose` class provides Medium-like typography out of the box
   - What's unclear: Whether custom heading fonts, brand link colors, or specific spacing overrides are desired
   - Recommendation: Start with `prose prose-lg max-w-none` and `prose-a:text-[--accent-orange]` for link color; let design feedback drive further customization

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Next.js 16 runtime | ✓ | (via project) | — |
| npm | Package installation | ✓ | (via project) | — |
| `marked` | Markdown rendering | Will install | 18.0.6 | — |
| `@tailwindcss/typography` | Prose styling | Will install | 0.5.20 | Use `tw-prose` community pkg |

**Missing dependencies with no fallback:** none
**Missing dependencies with fallback:** none — both packages install via npm with no external service dependencies.

## Validation Architecture

> **Note:** No test framework is configured for this project (confirmed in AGENTS.md: "No test framework configured"). The Validation Architecture section is omitted because `nyquist_validation` is gated on test infrastructure that does not exist.

## Security Domain

> **Note:** `security_enforcement` is not explicitly configured. This is a static marketing site with no user input, forms, auth, or database. The only security consideration is the markdown rendering pipeline, which uses developer-authored content only.

**Content security risk assessment:** LOW. All markdown content is authored inline in `postsData.ts` by the development team. No user-generated content is rendered. The `marked` library's [official docs](https://marked.js.org/) warn about XSS when processing untrusted strings, but this does not apply to first-party content.

## Sources

### Primary (HIGH confidence)
- [marked API docs](https://marked.js.org/using_advanced) — `parse()` function, removed options, DOMPurify recommendation
- [Next.js docs - generateStaticParams](https://nextjs.org/docs/app/api-reference/functions/generate-static-params) — async params pattern with `Promise<{ slug }>`
- [Next.js docs - Dynamic APIs async warning](https://nextjs.org/docs/messages/sync-dynamic-apis) — confirms params must be awaited
- [Tailwind Typography v4 docs](https://github.com/tailwindlabs/tailwindcss-typography) — `@plugin` syntax, prose class usage
- [npm registry](https://www.npmjs.com/package/marked) — marked v18.0.6 confirmed
- [npm registry](https://www.npmjs.com/package/@tailwindcss/typography) — typography plugin v0.5.20 confirmed

### Secondary (MEDIUM confidence)
- [Tailwind v4 plugin guide](https://llmbestpractices.com/frontend/tailwind-plugins) — confirms `@plugin "@tailwindcss/typography"` syntax and `@theme` customization
- [Stack Overflow: Typography v4 setup](https://stackoverflow.com/questions/79626704/) — confirms `@plugin '@tailwindcss/typography'` in globals.css

### Tertiary (LOW confidence)
- None — all critical claims are verified against authoritative sources

## Metadata

**Confidence breakdown:**
- Standard stack: **HIGH** — both `marked` and `@tailwindcss/typography` confirmed via npm registry and official docs
- Architecture: **HIGH** — Next.js 16 dynamic route patterns verified against official docs; filter state lifting is standard React pattern observed in existing codebase
- Pitfalls: **HIGH** — async params requirement is documented in AGENTS.md and verified against nextjs.org; `marked` sync return type confirmed in official API docs

**Research date:** 2026-07-17
**Valid until:** 2026-08-17 (ecosystem is stable; these patterns will not change rapidly)
