# Phase 1: First Blog Post - Context

**Gathered:** 2026-07-17
**Status:** Ready for planning

<domain>
## Phase Boundary

Publish the first real blog post ("From Chaos to BatchMail: How We Built Our Own Email Automation System for Arduino Day Philippines 2026") on the existing blog infrastructure. Create individual blog post page infrastructure and connect it from the existing `/blogs` listing page.

In scope:
- Add the BatchMail article as the first real post (featured position)
- Extend `BlogPost` data model to support full article content and slugs
- Create dynamic route `app/blogs/[slug]/page.tsx` for individual articles
- Add "Engineering" category with blue/teal visual style
- Build article page with Navbar, Footer, gradient hero header, and centered prose body
- Connect "Read article" links from blog listing cards to actual URLs

Out of scope:
- Comments, search, filtering, or other blog features beyond article display
- Multiple blog posts (this is the first real one)
- RSS feeds, social sharing, or SEO optimization

</domain>

<decisions>
## Implementation Decisions

### Route & Slug Pattern
- **D-01:** URL structure: `/blogs/{shortened-slug}` (slug-based)
- **D-02:** Slug for BatchMail article: `from-chaos-to-batchmail`
- **D-03:** Route file: `app/blogs/[slug]/page.tsx` (Next.js App Router dynamic route)

### Post Data Model
- **D-04:** Extend `BlogPost` interface with string `content` and string `slug` fields
- **D-05:** Store full article content inline in `postsData.ts` as Markdown
- **D-06:** Use a lightweight Markdown renderer (add dependency as needed — e.g., `react-markdown` or a simple parser)
- **D-07:** BatchMail article placed first in `posts` array (featured position)

### Category Strategy
- **D-08:** Add "Engineering" as a new category
- **D-09:** Visual style: blue/teal tones (gradient, dot color, label color)
- **D-10:** Add "Engineering" to the filter chips in `BlogHero.tsx`

### Article Page Layout
- **D-11:** Full Navbar and Footer (same as blog listing page)
- **D-12:** Hero header reuses the card's gradient style with title, author, date overlay
- **D-13:** Article body: centered prose layout (max-width container, comfortable line length)
- **D-14:** Include back-to-blog link for navigation

### Agent's Discretion
- Exact blue/teal color hex values for the Engineering category styling
- Markdown renderer library choice (react-markdown vs alternatives)
- Prose styling details (font sizes, line heights, spacing)
- Responsive breakpoints for article layout

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Codebase structure
- `sections/Blogs/components/postsData.ts` — Current BlogPost interface and dummy posts (must extend)
- `sections/Blogs/components/BlogCard.tsx` — Card component (link target must change from `#`)
- `sections/Blogs/components/PostList.tsx` — Post list component (consumes posts data)
- `sections/Blogs/components/Hero.tsx` — Blog hero with category filter chips (must add Engineering)
- `sections/Blogs/Blogs.tsx` — Blog listing page layout (reference for article page)
- `app/blogs/page.tsx` — Blog route page
- `app/globals.css` — Blog-specific CSS classes (`.blog-card-*`, `.blog-hero-*`, etc.)
- `app/layout.tsx` — Root layout with fonts
- `components/ui/Navbar.tsx` — Navbar component
- `components/common/Footer.tsx` — Footer component

### Patterns reference
- `app/page.tsx` — Landing page pattern (section composition)
- `sections/` — All section components follow the same export pattern

### Content
- Project README (this prompt) — Full BatchMail article content + author requirement

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- **BlogCard component** — Can be referenced for gradient/dot pattern reuse on article hero
- **Navbar component** — Import and reuse on article page
- **Footer component** — Import and reuse on article page
- **useScrollReveal hook** — Available for scroll animations if desired

### Established Patterns
- Server Components by default; "use client" only for interactivity (Navbar already client)
- Sections export default component, consumed by route page
- Custom CSS classes for blog (BEM-style) live in `globals.css`
- Text color uses `var(--foreground)`, background uses `#fcf9f8`

### Integration Points
- `app/blogs/` — New route `[slug]` directory alongside existing `page.tsx`
- `sections/Blogs/components/postsData.ts` — Extend interface, add real post
- `sections/Blogs/components/BlogCard.tsx` — Change `href="#"` to actual link
- `sections/Blogs/components/Hero.tsx` — Add "Engineering" to category chips

</code_context>

<specifics>
## Specific Ideas

- Author: Jhered Miguel Republica (required — exactly as specified)
- Article has paragraphs, headings, bold text, italics, and blockquotes that need Markdown support
- Article hero should visually match the card gradient style for continuity from listing to article page
- The article is a software engineering / development story, distinct from the site's photography/design focus

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 1-First Blog Post*
*Context gathered: 2026-07-17*
