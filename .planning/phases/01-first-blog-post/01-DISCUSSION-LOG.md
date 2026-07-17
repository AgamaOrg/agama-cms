# Phase 1: First Blog Post - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-07-17
**Phase:** 1-First Blog Post
**Areas discussed:** Route & slug pattern, Post data model, Category strategy, Article page layout

---

## Route & Slug Pattern

| Option | Description | Selected |
|--------|-------------|----------|
| `/blogs/batchmail-story` (slug-based) | Clean URL, SEO-friendly | ✓ |
| `/blogs/1` (ID-based) | Simple numeric ID | |
| `/blogs/post/batchmail-story` (nested) | More grouping, longer URLs | |

**User's choice:** Slug-based
**Notes:** User then chose shortened key slug (`from-chaos-to-batchmail`) over full title or single keyword.

| Option | Description | Selected |
|--------|-------------|----------|
| Full title slugified | `/blogs/from-chaos-to-batchmail-how-we-built-...` | |
| Shortened key slug | `/blogs/from-chaos-to-batchmail` | ✓ |
| Single keyword | `/blogs/batchmail` | |

**User's choice:** Shortened key slug

| Option | Description | Selected |
|--------|-------------|----------|
| `app/blogs/[slug]/page.tsx` | Standard Next.js dynamic route | ✓ |
| `app/blogs/page.tsx` with search params | Less clean, not idiomatic | |

**User's choice:** `app/blogs/[slug]/page.tsx`

---

## Post Data Model

| Option | Description | Selected |
|--------|-------------|----------|
| Extend BlogPost + inline content | Add content/slug fields to postsData.ts | ✓ |
| Separate MD files | Store as separate .md files | |
| Hybrid: inline metadata + external content | Metadata in postsData.ts, content imported | |

**User's choice:** Extend BlogPost + inline content

| Option | Description | Selected |
|--------|-------------|----------|
| HTML string | Stored as HTML, render with dangerouslySetInnerHTML | |
| Plain text with line breaks | Simple but no formatting | |
| Use lightweight Markdown renderer | Store as Markdown, render with react-markdown or similar | ✓ |

**User's choice:** Markdown renderer

| Option | Description | Selected |
|--------|-------------|----------|
| First / featured position | Prominent as the first real article | ✓ |
| Chronological position | Based on event timeframe | |

**User's choice:** First / featured position

---

## Category Strategy

| Option | Description | Selected |
|--------|-------------|----------|
| Add "Engineering" category | New category for dev/tech content | ✓ |
| Use more general category | "Insights" or "Process" — fits existing ones | |
| Make categories freeform | Post-defined rather than pre-defined | |

**User's choice:** Add "Engineering" category

| Option | Description | Selected |
|--------|-------------|----------|
| Blue/teal tones | Technical/engineering feel | ✓ |
| Orange/amber tones | Matches brand accent | |
| Purple/violet tones | Distinct from existing categories | |

**User's choice:** Blue/teal tones

---

## Article Page Layout

| Option | Description | Selected |
|--------|-------------|----------|
| Full Navbar + Footer | Same layout as listing page | ✓ |
| Minimal — back link + content | Focused reading experience | |

**User's choice:** Full Navbar + Footer

| Option | Description | Selected |
|--------|-------------|----------|
| Reuse card gradient as hero background | Visual continuity from card to page | ✓ |
| Clean text-based header | Simple, content-focused | |
| Gradient + dots + metadata bar | Decorative hero with extra elements | |

**User's choice:** Reuse card gradient as hero background

| Option | Description | Selected |
|--------|-------------|----------|
| Centered prose layout | Max-width ~720px, comfortable reading | ✓ |
| Full-width with large margins | Modern magazine feel | |
| Two-column with sidebar | Expandable but more complex | |

**User's choice:** Centered prose layout

---

## Deferred Ideas

None — discussion stayed within phase scope.
