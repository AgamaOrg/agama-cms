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
    title: "Agama CMS",
    category: "Platform",
    description:
      "Content management and admin platform built for Agama — fast, focused, and tailored to cross-stack workflows.",
    year: "2026",
    tags: ["CMS", "Dashboard", "Internal"],
    src: "/featured/auto.jpg",
    size: "hero",
  },
  {
    id: 2,
    title: "Verde",
    category: "Product",
    description:
      "Verde helps construction teams automate ESG tracking and reporting with a lightweight client portal and data pipeline.",
    year: "2025",
    tags: ["Next.js", "Research", "Sustainability"],
    src: "/featured/verde.png",
    size: "stack",
  },
  {
    id: 3,
    title: "FrameIt",
    category: "Web App",
    description:
      "A creative tool and lightweight media platform for producing frame-based visuals and exports.",
    year: "2024",
    tags: ["React", "Design"],
    src: "/featured/frameit.png",
    size: "stack",
  },
  {
    id: 4,
    title: "Arduino Day PH Website",
    category: "Event",
    description:
      "Registration and event infrastructure for Arduino Day PH — handled thousands of live registrants and merch storefront integration.",
    year: "2026",
    tags: ["Events", "Hardware", "Integrations"],
    src: "/featured/ADPHWebsite.png",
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
