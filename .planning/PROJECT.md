# Agama CMS

## Vision
A modern marketing site and portfolio for Agama — a creative studio showcasing photography, design, and storytelling work.

## Stack
- Next.js 16 (App Router)
- Tailwind CSS v4
- TypeScript
- Geist fonts

## Structure
- `app/` — Next.js App Router pages
- `sections/` — Page sections (Hero, Blogs, About, Contact, etc.)
- `components/ui/` — Shared UI components (Navbar)
- `components/common/` — Shared common components (Footer, SmoothScroll, RefreshHome)
- `hooks/` — Custom hooks (useScrollReveal)

## Current State
Landing page with Hero, Services, FeaturedProject, ContactGreet, and Footer sections. Blog listing page exists at `/blogs` with dummy placeholder posts. No individual blog post pages yet.

## Key Patterns
- Server Components by default, `"use client"` only where needed (Navbar, scroll-reveal hooks)
- Tailwind CSS with brand colors as CSS custom properties
- Sections export default components consumed by `app/page.tsx` or route pages
- Path alias `@/*` configured
