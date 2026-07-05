"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface FeaturedProject {
  id: number;
  title: string;
  category: string;
  description: string;
  year: string;
  tags: string[];
  src: string;
  /** "hero" = large left card, "stack" = smaller right stacked card */
  size: "hero" | "stack";
}

const featured: FeaturedProject[] = [
  {
    id: 1,
    title: "Verde Client Portal",
    category: "Website",
    description:
      "A full-service client portal for Verde, enabling seamless project tracking, file sharing, and team collaboration in one clean interface.",
    year: "2026",
    tags: ["Next.js", "UI Design", "System"],
    src: "/featured/verde.png",
    size: "hero",
  },
  {
    id: 2,
    title: "Agama CMS",
    category: "System",
    description:
      "Content management platform built for the Agama team — fast, opinionated, and designed to get out of the way.",
    year: "2026",
    tags: ["CMS", "Dashboard"],
    src: "/featured/verde.png",
    size: "stack",
  },
  {
    id: 3,
    title: "Launch Microsite",
    category: "Website",
    description:
      "High-conversion campaign landing page designed to launch in days, not weeks.",
    year: "2025",
    tags: ["Marketing", "Web"],
    src: "/featured/verde.png",
    size: "stack",
  },
];

export default function ProjectsFeatured() {
  const [ref, isRevealed] = useScrollReveal<HTMLElement>();

  const hero = featured.find((f) => f.size === "hero")!;
  const stacked = featured.filter((f) => f.size === "stack");

  return (
    <section
      ref={ref}
      className={`projects-featured-shell scroll-reveal${isRevealed ? " revealed" : ""}`}
      aria-labelledby="featured-projects-heading"
    >
      <div className="projects-featured-inner">
        {/* ── Section header ── */}
        <div className="projects-featured-header sr-child sr-child--1">
          <p className="projects-featured-eyebrow">
            <span className="projects-featured-eyebrow-line" aria-hidden="true" />
            Featured work
          </p>
          <h2 id="featured-projects-heading" className="projects-featured-title">
            Spotlight.
          </h2>
        </div>

        {/* ── Editorial card grid ── */}
        <div className="projects-featured-grid sr-child sr-child--2" role="list">
          {/* Hero card — large left */}
          <article
            className="projects-featured-card projects-featured-card--hero"
            role="listitem"
            aria-label={hero.title}
          >
            <div className="projects-featured-card-image">
              <Image
                src={hero.src}
                alt={hero.title}
                fill
                priority
                sizes="(max-width: 860px) 100vw, (max-width: 1024px) 60vw, 720px"
                className="projects-featured-img"
              />
              {/* Floating year badge */}
              <span className="projects-featured-year">{hero.year}</span>
            </div>

            <div className="projects-featured-card-body">
              <div className="projects-featured-card-meta">
                <span className="projects-featured-category">{hero.category}</span>
                <div className="projects-featured-tags">
                  {hero.tags.map((tag) => (
                    <span key={tag} className="projects-featured-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <h3 className="projects-featured-card-title">{hero.title}</h3>
              <p className="projects-featured-card-desc">{hero.description}</p>
              <a href="#" className="projects-featured-cta" aria-label={`View ${hero.title}`}>
                View project
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </article>

          {/* Stacked cards — right column */}
          <div className="projects-featured-stack">
            {stacked.map((proj, i) => (
              <article
                key={proj.id}
                className={`projects-featured-card projects-featured-card--stack sr-child sr-child--${i + 3}`}
                role="listitem"
                aria-label={proj.title}
              >
                <div className="projects-featured-card-image projects-featured-card-image--stack">
                  <Image
                    src={proj.src}
                    alt={proj.title}
                    fill
                    sizes="(max-width: 860px) 100vw, (max-width: 1024px) 40vw, 380px"
                    className="projects-featured-img"
                  />
                  <span className="projects-featured-year">{proj.year}</span>
                </div>

                <div className="projects-featured-card-body projects-featured-card-body--stack">
                  <div className="projects-featured-card-meta">
                    <span className="projects-featured-category">{proj.category}</span>
                    <div className="projects-featured-tags">
                      {proj.tags.map((tag) => (
                        <span key={tag} className="projects-featured-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <h3 className="projects-featured-card-title projects-featured-card-title--stack">
                    {proj.title}
                  </h3>
                  <a href="#" className="projects-featured-cta projects-featured-cta--sm" aria-label={`View ${proj.title}`}>
                    View project
                    <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
