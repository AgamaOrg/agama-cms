---
phase: 01-blog-feature
plan: 03
subsystem: ui
tags: [react, nextjs, typescript, blog, filtering]

# Dependency graph
requires:
  - phase: 01-01
    provides: Extended BlogPost interface with slug/content, BatchMail post
  - phase: 01-02
    provides: Dynamic [slug] route, BlogPostPage component, typography plugin
provides:
  - Functional category filter chips on the blog listing page
  - Conditional navigation links from BlogCard to article pages
  - Client-side filter state management in Blogs.tsx
affects: []

# Tech tracking
tech-stack:
  added: []
  patterns:
    - Conditional Link/span pattern for posts with/without slugs
    - Lifted state pattern: parent manages filter state, passes down via props
    - useMemo for deriving category list from posts data

key-files:
  created: []
  modified:
    - sections/Blogs/components/BlogCard.tsx
    - sections/Blogs/components/PostList.tsx
    - sections/Blogs/components/Hero.tsx
    - sections/Blogs/Blogs.tsx

key-decisions:
  - "BlogCard uses conditional rendering: Link for published posts (with slug), dimmed span for drafts (null slug)"
  - "PostList accepts activeCategory prop and filters posts before rendering — keeps index relative to filtered set for correct featured card styling"
  - "Blogs.tsx becomes a Client Component (useState) — acceptable thin orchestration layer over mixed client/server children"
  - "Categories derived from posts data via useMemo to stay DRY vs hardcoded array"

requirements-completed:
  - UPDATE_BLOGCARD_LINKS
  - MAKE_FILTER_CHIPS_FUNCTIONAL

# Metrics
duration: 2 min
completed: 2026-07-17
---

# Phase 1: Blog Feature Plan 3 Summary

**Conditional BlogCard navigation to /blogs/[slug] with functional category filter chips powered by lifted state in Blogs.tsx**

## Performance

- **Duration:** 2 min
- **Started:** 2026-07-17T13:44:40Z
- **Completed:** 2026-07-17T13:46:43Z
- **Tasks:** 2
- **Files modified:** 4

## Accomplishments

- BlogCard renders `<Link>` to `/blogs/[slug]` for published posts, dimmed non-interactive `<span>` for drafts
- PostList accepts `activeCategory` prop and filters displayed posts before rendering
- BlogHero accepts `activeCategory`, `onCategoryChange`, and `categories` props — chips are functional with click handlers and `aria-pressed` accessibility
- Blogs.tsx manages `activeCategory` state with `useState`, derives categories from data with `useMemo`, passes props down to children

## Task Commits

Each task was committed atomically:

1. **Task 1: Update BlogCard to link to /blogs/[slug] and update PostList to filter by activeCategory** - `5195bd4` (feat)
2. **Task 2: Make filter chips functional — lift state to Blogs.tsx, wire BlogHero + PostList** - `df2c448` (feat)

**Plan metadata:** `7e24b7c` (docs: complete Plan 03)

## Files Created/Modified

- `sections/Blogs/components/BlogCard.tsx` - Added Link import, replaced href="#" with conditional Link/span based on post.slug
- `sections/Blogs/components/PostList.tsx` - Accepts activeCategory prop, filters posts with filteredPosts derivation
- `sections/Blogs/components/Hero.tsx` - Accepts activeCategory, onCategoryChange, categories props; chips use onClick and aria-pressed
- `sections/Blogs/Blogs.tsx` - Added "use client", useState, useMemo; manages activeCategory state; passes props to BlogHero and PostList

## Decisions Made

- **Conditional Link/span pattern:** BlogCard uses `<Link>` when `post.slug` is truthy (linking to `/blogs/${post.slug}`) and a dimmed `<span>` with `opacity: 0.4` and `cursor: default` when falsy — no navigation, visually indicates draft status
- **PostList filter index:** Filtered posts use their index within `filteredPosts` (not original array) so the first visible post always gets featured card styling
- **Blogs.tsx as Client Component:** The thin orchestration layer uses "use client" for `useState`/`useMemo` — Navbar and Footer are server components rendered inside the client tree, which Next.js handles correctly
- **Categories from data:** Derived via `new Set(posts.map(p => p.category))` with `useMemo` instead of hardcoded arrays — automatically stays in sync as posts are added/removed

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered

None

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness

Blog listing page is fully interactive: users can filter by category and navigate to individual articles. Ready for any further blog enhancements or the next phase of development.

## Self-Check: PASSED

- ✅ All 4 modified files exist on disk
- ✅ Commit 5195bd4 (Task 1) found in git log
- ✅ Commit df2c448 (Task 2) found in git log
- ✅ `npm run build` compiled successfully with no errors

---

*Phase: 01-blog-feature*
*Completed: 2026-07-17*
