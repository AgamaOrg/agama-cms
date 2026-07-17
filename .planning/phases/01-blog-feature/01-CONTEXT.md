# Phase 1: Blog Feature - Context

**Gathered:** 2026-07-17
**Status:** Ready for planning

<domain>
## Phase Boundary

Add slug-based dynamic blog post pages to the existing blog listing. Connect the existing `BlogCard` components to actual post pages via slug routes. The first post is the "From Chaos to BatchMail" article by Jhered Miguel Republica.
</domain>

<decisions>
## Implementation Decisions

### Content Model
- **D-01:** Add `slug` (string) and `content` (markdown string) fields to `BlogPost` interface in `postsData.ts`
- **D-02:** Manual slug strategy — slug is explicitly defined per post (`from-chaos-to-batchmail` for the BatchMail article)
- **D-03:** Content stored inline in `postsData.ts` as a raw markdown string field

### Rendering
- **D-04:** Markdown rendered via `marked` library (lightweight, zero-config)
- **D-05:** Rendered HTML placed inside a prose/article container for typography

### Routing
- **D-06:** Dynamic route at `app/blogs/[slug]/page.tsx` reads slug param and matches against `postsData`

### Post Page Layout
- **D-07:** Full branded layout — same structure as blog listing (Navbar, Footer) with article content in between

### Blog Listing Updates
- **D-08:** Category filter chips in `BlogHero` are functional — clicking filters the `PostList` by category
- **D-09:** `BlogCard` "Read article" links point to `/blogs/[slug]` instead of `#`

### BatchMail Post Specifics
- **D-10:** Category: Engineering (new category added to both data and filter chips)
- **D-11:** Date: Jul 17, 2026
- **D-12:** Author: Jhered Miguel Republica
- **D-13:** Card colors: Purple/indigo gradient (matching existing "Process"/"Tools" card style)
- **D-14:** Initials: JMR

### the agent's Discretion
- Gradient hex values, dot colors, and label colors for the new Engineering category
- Post page prose/typography styling details
- Transition/animation behavior for functional filters
</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Existing Blog Code
- `sections/Blogs/components/postsData.ts` — BlogPost interface and post data (must extend)
- `sections/Blogs/components/BlogCard.tsx` — Card component (must update href)
- `sections/Blogs/components/PostList.tsx` — Post listing (must add filter support)
- `sections/Blogs/components/Hero.tsx` — Blog hero with category chips (must make functional)
- `sections/Blogs/Blogs.tsx` — Page shell (reference for post page layout)
- `app/blogs/page.tsx` — Listing route
- `app/blogs/[slug]/page.tsx` — Dynamic route (to be created)
- `app/globals.css` — Blog CSS classes (lines 1997-2383)

### No external specs
All requirements captured in decisions above.
</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `sections/Blogs/components/BlogCard.tsx` — Card component with featured/default variants, gradient visuals, avatar, metadata
- `sections/Blogs/components/Hero.tsx` — Blog hero with scroll-reveal and category chip buttons
- `sections/Blogs/components/PostList.tsx` — Grid layout with scroll-reveal animation

### Established Patterns
- Section-based architecture: each route uses a section component in `sections/`
- Server components by default; `"use client"` only when interactivity needed (useScrollReveal, filtering)
- `bg-[#fcf9f8]` background, Geist + Public_Sans fonts, consistent spacing

### Integration Points
- `app/blogs/page.tsx` imports from `sections/Blogs/Blogs.tsx`
- New `app/blogs/[slug]/page.tsx` should follow same pattern (section component)
- `postsData.ts` needs slug + content fields added to all existing posts (with empty/null content)
</code_context>

<specifics>
## Specific Ideas

- The BatchMail article is a long-form development story with markdown sections (headings, paragraphs, bold, italic, blockquotes)
- Post page should feel like reading a Medium article — clean, focused on content
</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope
</deferred>

---

*Phase: 1-Blog Feature*
*Context gathered: 2026-07-17*
