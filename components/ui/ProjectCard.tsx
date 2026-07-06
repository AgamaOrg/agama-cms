"use client";

import Image from "next/image";
import React from "react";

type ProjectCardProps = {
  title: string;
  category?: string;
  src: string;
  variant?: "default" | "tall" | "wide";
  className?: string;
  priority?: boolean;
  sizes?: string;
  href?: string;
  interactive?: boolean;
};

export default function ProjectCard({
  title,
  category,
  src,
  variant = "default",
  className = "",
  priority = false,
  sizes,
  href,
  interactive = true,
}: ProjectCardProps) {
  const wrapperClass = `${className} projects-item`.trim();
  const wrapperStyle = {
    position: "relative" as const,
    display: "block",
    width: "100%",
  };


  const inner = (
    <>
      <Image
        src={src}
        alt={title}
        fill
        sizes={sizes}
        className="projects-image"
        priority={priority}
      />

      {/* Bottom drawer — always visible, expands on hover */}
      <div className="projects-drawer" aria-hidden="true">
        {category && (
          <span className="projects-drawer-tag">{category}</span>
        )}
        <span className="projects-drawer-title">{title}</span>

        {/* CTA pill — slides up on hover */}
        <span className="projects-drawer-cta">
          View project
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 7h10M8 3l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={wrapperClass}
        style={wrapperStyle}
        aria-label={title}
      >
        {inner}
      </a>
    );
  }

  return (
    <div
      tabIndex={interactive ? 0 : undefined}
      role={interactive ? "button" : undefined}
      aria-label={title}
      className={wrapperClass}
      style={wrapperStyle}
    >
      {inner}
    </div>
  );
}
