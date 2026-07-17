# Agama CMS — Development Roadmap

> Live at: [agama.ph](https://agama.ph)

---

## Phase 1: Blog Feature — Slug-based Dynamic Post Pages

**Goal:** Add slug-based dynamic blog post pages to the existing Next.js 16 landing page. Connect the existing BlogCard components to actual post pages via slug routes.

**Plans:** 3 plans in 2 waves

### Wave 1

- [x] `01-01-PLAN.md` — Data model & package installation (install `marked` + `@tailwindcss/typography`, extend BlogPost interface with slug/content, add BatchMail post, mark existing posts as drafts)

### Wave 2

- [x] `01-02-PLAN.md` — Dynamic route & article page component (create `app/blogs/[slug]/page.tsx` with Next.js 16 async params, create BlogPostPage section with prose typography, activate typography CSS plugin)
- [x] `01-03-PLAN.md` — BlogCard links & filter chips (update BlogCard to link to `/blogs/[slug]`, lift filter state to Blogs.tsx, make category chips functional)
