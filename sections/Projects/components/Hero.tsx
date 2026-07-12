"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function ProjectsHero() {
  const [ref, isRevealed] = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`relative overflow-hidden bg-[#fcf9f8] px-4 pb-10 pt-1 sm:px-6 lg:px-[30px] lg:pb-14 lg:pt-2 scroll-reveal${isRevealed ? " revealed" : ""}`}
      aria-labelledby="projects-hero-title"
    >
      {/* Ambient blobs — consistent with site hero */}
      <div
        className="pointer-events-none absolute -top-16 right-0 h-[360px] w-[360px] rounded-full bg-[color:var(--accent-orange)]/8 blur-[80px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-10 h-[260px] w-[260px] rounded-full bg-[color:var(--accent-blue)]/7 blur-[60px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 right-1/4 h-[200px] w-[200px] rounded-full bg-[color:var(--accent-green)]/5 blur-[50px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1180px]">
        {/* ── Top eyebrow ── */}
        <div className="sr-child sr-child--1">
          <p className="inline-flex shrink-0 items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.38em] text-[color:var(--accent-orange)]">
            <span
              className="h-px w-5 bg-[color:var(--accent-orange)]/50"
              aria-hidden="true"
            />
            Selected work
          </p>
        </div>

        {/* ── Giant headline ── */}
        <div className="sr-child sr-child--2">
          <h1
            id="projects-hero-title"
            className="mt-3 text-[clamp(4.6rem,13.5vw,11rem)] font-black leading-[0.84] tracking-[-0.075em] text-[color:var(--foreground)]"
          >
            Projects.
          </h1>
        </div>

        {/* ── Bottom row: description ── */}
        <div className="mt-7 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between sr-child sr-child--3">
          <p className="max-w-[44ch] font-[family-name:var(--font-public-sans)] text-[16px] leading-[1.6] text-[#555555]">
            A curated archive of websites, internal systems, and interface
            work — arranged to feel like a deliberate portfolio rather than
            a generic gallery.
          </p>
        </div>
      </div>
    </section>
  );
}
