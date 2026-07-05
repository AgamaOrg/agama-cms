"use client";

import { useState, useCallback } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import ProjectCard from "@/components/ui/ProjectCard";

type Category = "All" | "Website" | "System" | "Interface";

interface Project {
  id: number;
  title: string;
  category: Exclude<Category, "All">;
  src: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Agama CMS",
    category: "System",
    src: "/featured/verde.png",
  },

  {
    id: 2,
    title: "Client Portal",
    category: "Website",
    src: "/featured/verde.png",
  },
  {
    id: 3,
    title: "Operations Dashboard",
    category: "System",
    src: "/featured/verde.png",
  },
  {
    id: 4,
    title: "Launch Microsite",
    category: "Website",
    src: "/featured/verde.png",
  },
  {
    id: 5,
    title: "Content Engine",
    category: "System",
    src: "/featured/verde.png",
  },
  {
    id: 6,
    title: "Landing Page Kit",
    category: "Website",
    src: "/featured/verde.png",
  },
  {
    id: 7,
    title: "Admin Console",
    category: "System",
    src: "/featured/verde.png",
  },
  {
    id: 8,
    title: "Design System",
    category: "Interface",
    src: "/featured/verde.png",
  },
];


const FILTERS: { label: string; value: Category }[] = [
  { label: "All", value: "All" },
  { label: "Websites", value: "Website" },
  { label: "Systems", value: "System" },
  { label: "Interfaces", value: "Interface" },
];

export default function ProjectsGrid() {
  const [ref, isRevealed] = useScrollReveal<HTMLElement>();
  const [activeFilter, setActiveFilter] = useState<Category>("All");
  // Bump this key whenever filter changes to re-trigger the card entrance animation
  const [gridKey, setGridKey] = useState(0);

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const handleFilter = useCallback((cat: Category) => {
    setActiveFilter(cat);
    setGridKey((k) => k + 1);
  }, []);

  return (
    <section
      ref={ref}
      className={`projects-shell scroll-reveal${isRevealed ? " revealed" : ""}`}
      aria-label="Project grid"
    >
      {/* ── Sticky filter bar ── */}
      <nav className="projects-filter-bar" aria-label="Filter projects by category">
        <div className="projects-filter-bar-inner">
          <div className="projects-filter-chips">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => handleFilter(f.value)}
                className={`projects-filter-chip${
                  activeFilter === f.value ? " projects-filter-chip--active" : ""
                }`}
                aria-pressed={activeFilter === f.value}
              >
                {f.label}
              </button>
            ))}
          </div>

          <span className="projects-filter-count" aria-live="polite">
            {filtered.length} project{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>
      </nav>

      {/* ── Grid ── */}
      <div className="projects-inner">
        {filtered.length > 0 ? (
          <div
            key={gridKey}
            className="projects-editorial-grid"
            role="list"
          >
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                category={project.category}
                src={project.src}
                variant="default"
                className={`sr-child sr-child--${Math.min(i + 1, 5)}`}
                priority={i < 2}
                sizes={
                  i === 0
                    ? "(max-width: 860px) 100vw, (max-width: 1024px) 100vw, 800px"
                    : "(max-width: 860px) 100vw, (max-width: 1024px) 50vw, 400px"
                }
              />
            ))}
          </div>
        ) : (
          <div className="projects-empty" role="status">
            <p className="projects-empty-text">
              No projects in this category yet.
            </p>
            <button
              type="button"
              className="projects-empty-reset"
              onClick={() => handleFilter("All")}
            >
              Show all projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
