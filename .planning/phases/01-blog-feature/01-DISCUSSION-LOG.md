# Phase 1: Blog Feature - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-07-17
**Phase:** 1-Blog Feature
**Areas discussed:** Content Format, Content Source, Slug Strategy, Markdown Engine, Post Layout, Content Location, Category, Date, Filter Chips, Card Colors

---

## Content Format

| Option | Description | Selected |
|--------|-------------|----------|
| Markdown | Store content as markdown, render to HTML | ✓ |
| React/TSX | Write article as React component | |
| Plain text with HTML | Store as HTML string, use dangerouslySetInnerHTML | |

**User's choice:** Markdown
**Notes:** Wants clean separation of content from code

## Content Source

| Option | Description | Selected |
|--------|-------------|----------|
| Data file | Add content to postsData.ts alongside slug | ✓ |
| Separate .mdx files | MDX files in content/ directory, needs package | |
| Separate .md files | Markdown files loaded at build time | |

**User's choice:** Data file
**Notes:** Consistent with existing pattern

## Slug Strategy

| Option | Description | Selected |
|--------|-------------|----------|
| Manual slug | Define slug explicitly in data | ✓ |
| Auto-generated from title | Derive from title with replace | |

**User's choice:** Manual slug
**Notes:** Predictable and controllable

## Markdown Engine

| Option | Description | Selected |
|--------|-------------|----------|
| marked library | Lightweight, zero-config | ✓ |
| Simple custom parser | Minimal function, no dependency | |

**User's choice:** marked library
**Notes:** Wants lightweight solution

## Post Layout

| Option | Description | Selected |
|--------|-------------|----------|
| Minimal article | Clean prose page, "Back to blogs" link | |
| Full branded layout | Navbar, Footer, consistent with listing | ✓ |

**User's choice:** Full branded layout
**Notes:** Consistent look across blog

## Content Location

| Option | Description | Selected |
|--------|-------------|----------|
| Inline in postsData.ts | Content field on BlogPost | ✓ |
| Separate .md file | Load dynamically from content/posts/ | |

**User's choice:** Inline in postsData.ts
**Notes:** Simpler for few posts

## Category

| Option | Description | Selected |
|--------|-------------|----------|
| Engineering (new) | New category for software/tech | ✓ |
| Process (existing) | Use existing Process category | |
| Insights (existing) | Use existing Insights category | |

**User's choice:** Engineering (new)
**Notes:** Fits the software development nature

## Date

| Option | Description | Selected |
|--------|-------------|----------|
| Current date | Jul 17, 2026 | ✓ |
| Custom date | User specifies exact date | |

**User's choice:** Current date (Jul 17, 2026)

## Filter Chips

| Option | Description | Selected |
|--------|-------------|----------|
| Functional | Click to filter posts by category | ✓ |
| Decorative only | Static display | |

**User's choice:** Functional
**Notes:** Better UX

## Card Colors

| Option | Description | Selected |
|--------|-------------|----------|
| Purple/indigo | Tech/engineering feel | ✓ |
| Orange/amber | Arduino/maker community | |
| Blue/cyan | Tech feel | |

**User's choice:** Purple/indigo tones

---

## Deferred Ideas

None
